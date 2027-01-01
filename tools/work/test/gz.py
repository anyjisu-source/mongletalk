# 깃허브 페이지처럼 압축해서 내보내는 서버
import http.server,gzip,os,functools
class H(http.server.SimpleHTTPRequestHandler):
    protocol_version='HTTP/1.1'
    def log_message(s,*a):pass
    def do_GET(s):
        p=s.translate_path(s.path)
        if os.path.isdir(p):p+='/index.html'
        if not os.path.isfile(p):return s.send_error(404)
        d=open(p,'rb').read();s.send_response(200);s.send_header('Content-Type',s.guess_type(p))
        if p.endswith(('.js','.css','.html','.svg')):d=gzip.compress(d,6);s.send_header('Content-Encoding','gzip')
        s.send_header('Content-Length',str(len(d)));s.end_headers();s.wfile.write(d)
os.chdir(os.environ.get('ROOT','/home/claude/mongletalk'));http.server.ThreadingHTTPServer(('127.0.0.1',int(os.environ.get('PORT','8790'))),H).serve_forever()
