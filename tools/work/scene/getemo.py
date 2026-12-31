import os
from PIL import Image
N=dict(wolf='1f43a',moose='1face',fireengine='1f692',camel='1f42a',penguin='1f427',sauropod='1f995',trex='1f996',microbe='1f9a0',ant='1f41c',satellite='1f6f0-fe0f',robot='1f916',rocket='1f680',telescope='1f52d',dna='1f9ec',lungs='1fac1',heart='1fac0',ringedplanet='1fa90',battery='1f50b',plug='1f50c',helmet='1fa96',palace='1f3ef',oilbarrel='1f6e2-fe0f',beaver='1f9ab',monkey='1f412',tiger='1f405',goat='1f410',cactus='1f335',mushroom2='1f344',petri='1f9eb',syringe='1f489',hourglass='23f3',mask='1f637',kite='1fa81',mooncake='1f96e',crownx='1f451',sword='2694-fe0f',shield='1f6e1-fe0f',scroll='1f4dc',ship='1f6a2',sailboat='26f5',statue='1f5fd',mosque='1f54c',church='26ea',hindu='1f6d5',temple='1f3db-fe0f',dove='1f54a-fe0f',factory='1f3ed',tractor='1f69c',rice='1f33e',corn='1f33d',strawberry='1f353',icecream='1f366',popcorn='1f37f',pizza='1f355',lemon='1f34b',salt='1f9c2',candle='1f56f-fe0f',extinguisher='1f9ef',trafficlight='1f6a6',hospital='1f3e5',policecar='1f693',kiosk='1f4df',necktie='1f454',hanbok='1f458',ladder='1fa9c',spoon='1f944',violin='1f3bb',trumpet='1f3ba',drum2='1f941',bucket='1faa3',crystal='1f48e',firecracker='1f9e8',bow='1f3f9',feather='1fab6',comet='2604-fe0f',crab2='1f980',shark='1f988',whale='1f433',dolphin='1f42c',jellyfish='1fabc',coral='1fab8',rope='1faa2',basketball2='1f3c0',skateboard='1f6f9',sled='1f6f7',bee='1f41d',chick='1f423',chick2='1f425',rooster='1f413',caterpillar='1f41b',butterfly2='1f98b',cocoon='1fab2',nest='1faba',acorn='1f330',scissors2='2702-fe0f',pushpin='1f4cc',wheelbarrow='1f6d2',cart='1f6d2',necktie2='1f454',tv='1f4fa',computer='1f5a5-fe0f',gem='1f48e',coin='1fa99',chartup='1f4c8',flagkr='1f1f0-1f1f7',boxing='1f94a',hammer='1f528',nut='1f529',magnetx='1f9f2',thermometer='1f321-fe0f',ice='1f9ca',teapot='1fad6',salt2='1f9c2',tooth='1f9b7',baby2='1f476',oldman='1f474',torii='26e9-fe0f',wood='1fab5',watch='231a',phonebox='260e-fe0f',letterx='1f48c',ring='1f48d',boot='1f97e',onion='1f9c5',garlic='1f9c4',footprints='1f463',horse='1f40e',chestnut='1f330')
n=0;miss=[]
for k,v in N.items():
    for e in (v,v.replace('-fe0f','')):
        for x in ('webp','png'):
            p=f'/tmp/fe/package/assets/{e}.{x}'
            if os.path.exists(p):
                im=Image.open(p).convert('RGBA');im.save(f'/tmp/sc/emo/{k}.png');n+=1;break
        else:continue
        break
    else:miss.append(k)
print(n,miss)
