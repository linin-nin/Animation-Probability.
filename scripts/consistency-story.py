import json
P='src/videos/consistency/story.json'; st=json.load(open(P))
st['scenes']=[s for s in st['scenes'] if str(s['id']).startswith('1')]
ids={c['id'] for c in st['characters']}
for c in [{"id":"alexFit","name":"Alex","style":{"accent":"green","accessory":"headband","hair":"spikes","scale":1.04,"buff":True}},
          {"id":"sam","name":"Sam","style":{"accent":"yellow","accessory":"scarf","hair":"none","scale":1.04,"glasses":True}}]:
    if c['id'] not in ids: st['characters'].append(c)
S=st['scenes'].append
def card(big,small=None,t=0.15,dur=1.6):
    c={"t":t,"dur":dur,"big":big,"corner":True}
    if small: c["small"]=small
    return c
def B(t,**k): k['t']=t; return k
# ── room layout (wide) ──
NS={"name":"nightstand","x":-1.45}; BED=[{"name":"bed","x":-0.62},{"name":"blanket","x":-0.62}]
MAT=lambda lab=None: {"name":"mat","x":0.3,**({"label":lab} if lab else {})}
CAL=lambda n,times=None: {"name":"calendar","x":0.3,"label":str(n),**({"times":times} if times else {})}
DESK=lambda lab=None,on=None: {"name":"desk","x":1.2,"w":0.8,**({"label":lab} if lab else {}),**({"on":on} if on else {})}
CHAIR={"name":"chair","x":0.92,"facing":-1}
SOFA={"name":"sofa","x":0.6,"w":0.8}
def room(extra=[]): return [NS]+BED+extra
def A(id,x,pose="stand",face="neutral",facing=1,beats=[],**k): return {"id":id,"x":x,"pose":pose,"face":face,"facing":facing,"beats":beats,**k}

# ═════════ SCENE 2 — THE MOTIVATION DISAPPEARS ═════════
S({"id":"2a-day1-up","place":"room","dur":3.6,"card":card("DAY 1"),"set":room([{"name":"nightstand","x":-1.45,"on":[0.2,1.0]},MAT(),CAL(0)])[1:],
   "actors":[A("alex",-0.62,"lie","sleepy",1,[B(0.8,pose="sitBedUp",face="determined",emote="!",emote_for=0.7),B(1.5,pose="jump",face="joy"),B(1.75,to=0.0,move="hop",dur=0.45),B(2.3,pose="handsHips",face="determined")])]})
S({"id":"2b-five-pushups","place":"room","dur":6.0,"zoom":1.15,"focus":[0.3,260],"set":[MAT(),CAL(0)],"punch_at":[3.85],
   "card":card("5 PUSH-UPS!",None,3.85,1.8),
   "actors":[A("alex",0.25,"plank","determined",1,[B(0.4,pose="pushups"),B(3.6,pose="stand",face="joy"),B(3.85,pose="cheer",face="laugh",emote="sparkle")])],
   "fx":[{"t":3.85,"kind":"confetti","dur":2.0}]})
S({"id":"2c-read","place":"room","dur":3.0,"zoom":1.4,"focus":[-0.1,330],"set":[MAT()],
   "actors":[A("alex",-0.1,"holdBook","thinking",1,[B(1.6,face="happy",emote="sparkle")],hold="book")]})
S({"id":"2d-study","place":"room","dur":3.2,"zoom":1.45,"focus":[1.05,280],"set":[CHAIR,DESK()],
   "actors":[A("alex",0.92,"typing","determined",1,[B(1.8,face="happy",emote="idea")])]})
S({"id":"2e-checklist","dur":3.4,"insert":{"kind":"notebook","title":"MY PLAN","star":-5,"items":[
   {"text":"Exercise.","t":-9,"check":0.4},{"text":"Read books.","t":-9,"check":0.9},{"text":"Learn programming.","t":-9,"check":1.4},{"text":"Wake up early.","t":-9,"check":1.9},{"text":"Become successful.","t":-9}]},"actors":[]})
S({"id":"2f-proud-night","place":"room","time":"night","dur":2.8,"zoom":1.3,"focus":[-0.8,250],"set":room(),
   "actors":[A("alex",-0.62,"lie","smug",1,[B(0.3,emote="sparkle"),B(1.6,face="sleepy",emote="zzz",emote_for=1.2)])]})
S({"id":"2g-day2-one-eye","place":"room","dur":2.4,"zoom":1.6,"focus":[-1.05,270],"card":card("DAY 2"),"set":[{"name":"nightstand","x":-1.45,"on":[0,2.4]}]+BED,
   "actors":[A("alex",-0.62,"lie","sleepy",1,[B(0.9,face="deadpan",look=[-7,-2],emote="anger",emote_for=1.2)])],"shake_at":[0.3]})
S({"id":"2h-day2-slap","dur":2.6,"insert":{"kind":"alarm","time":"7:00","ring":[0,1.1],"slap":0.9},"actors":[]})
S({"id":"2i-day2-sofa","place":"room","dur":6.0,"card":card("11:40 AM",None,0.1,1.4),"set":room([SOFA]),
   "actors":[A("alex",-0.62,"lie","sleepy",1,[B(1.2,pose="sitBedUp",face="sleepy"),B(1.9,pose="stand"),B(2.1,to=0.6,move="walk",dur=2.6),B(4.7,pose="sitSofa",hold="phone",face="happy")])]})
S({"id":"2j-day2-videos","place":"room","dur":2.8,"zoom":1.5,"focus":[0.6,280],"set":[SOFA],
   "actors":[A("alex",0.6,"sitSofa","laugh",1,[B(1.2,emote="music")],hold="phone")]})
S({"id":"2k-day3-choice","place":"room","dur":6.2,"card":card("DAY 3"),"set":room([MAT()]),
   "actors":[A("alex",-0.05,"stand","thinking",1,[B(0.6,look=[6,2],emote="?"),B(1.5,facing=-1,look=[-6,2],face="love"),B(2.4,facing=1,face="thinking",look=[6,2]),
      B(3.0,facing=-1,face="happy",emote="hearts"),B(3.4,to=-0.62,move="run",dur=0.6),B(4.0,pose="lie",face="happy"),B(4.6,emote="zzz",face="sleepy")])]})
S({"id":"2l-day7-mess","place":"room","dur":4.4,"camera":"pull","card":card("DAY 7"),
   "set":room([MAT("dusty"),{"name":"mess","x":-0.1},{"name":"mess","x":1.25,"facing":-1},SOFA,DESK("dusty")]),
   "actors":[A("alex",0.6,"sitSofaEat","deadpan",1,[],hold="chips")]})
S({"id":"2m-day7-hide","place":"room","dur":4.6,"zoom":1.55,"focus":[0.6,300],"set":[SOFA],
   "actors":[A("alex",0.6,"sitSofa","worried",1,[B(0.2,emote="sweat"),B(1.4,face="embarrassed",look=[-6,0]),B(2.2,pose="reach",hold=None,face="smug"),B(2.8,pose="sitSofa",face="smug",emote="music",emote_for=1.6)],hold="notebook")],
   "fx":[{"t":2.2,"kind":"toss","prop":"notebook","at":"alex.hand","to":"alex.feet","dur":0.5,"height":80},{"t":2.7,"kind":"puff","at":"alex.feet","dur":0.5}]})

# ═════════ SCENE 3 — THE ENCOUNTER ═════════
FM={"name":"farMountain","x":1.25}
S({"id":"3a-park-walk","place":"park","dur":4.6,"transition":"fade","set":[FM],
   "actors":[A("alex",-1.7,"stand","neutral",1,[B(0,to=-0.7,dur=2.6),B(2.7,face="shocked",emote="!",facing="sam")],hold="chips"),
             A("sam",0.45,"pushupsFast","determined",-1,[])]})
S({"id":"3b-sam-trains","place":"park","dur":5.4,"set":[FM],
   "actors":[A("alex",-0.7,"stand","shocked",1,[B(2.6,face="thinking"),B(4.0,face="worried")],hold="chips"),
             A("sam",0.45,"stretch","happy",-1,[B(1.6,pose="touchToes"),B(2.6,to=1.8,move="run",dur=0.8),B(3.6,to=0.45,move="run",dur=0.9,facing=-1),B(4.6,pose="handsHips",face="happy")])]})
S({"id":"3c-belly","place":"park","dur":2.8,"zoom":1.55,"focus":[-0.7,330],"set":[FM],
   "actors":[A("alex",-0.7,"stand","neutral",1,[B(0.3,pose="lookBelly",face="worried",look=[0,8],hold=None),B(1.6,pose="stand",facing=1,look=[6,0],face="sad",emote="sweat")],hold="chips")]})
S({"id":"3d-one-pushup","place":"park","dur":3.6,"zoom":1.3,"focus":[-0.5,200],"set":[FM],"shake_at":[1.5],
   "actors":[A("alex",-0.65,"stand","determined",1,[B(0.3,pose="plank"),B(0.8,pose="pushDown",face="worried",emote="sweat"),B(1.45,pose="faceplant",face="dizzy"),B(2.2,emote="dots")])],
   "fx":[{"t":1.45,"kind":"puff","at":"alex.feet","dur":0.6}]})
S({"id":"3e-pretend","place":"park","dur":4.4,"set":[FM],
   "actors":[A("alex",-0.65,"faceplant","dizzy",1,[B(1.2,pose="restGround",face="smug",emote="music",emote_for=2.4,look=[4,-4])]),
             A("sam",0.6,"handsHips","neutral",-1,[B(0.3,to=-0.05,dur=1.3),B(1.6,pose="stand",face="happy",emote="dots")])]})
CAIRN=lambda times: {"name":"cairn","x":-0.25,"times":times}
S({"id":"3f-stones","place":"park","dur":5.2,"zoom":1.3,"focus":[-0.2,250],"set":[FM,CAIRN([0.6,1.4,2.2,3.0,3.8])],
   "actors":[A("alex",-0.75,"crouch","thinking",1,[B(2.0,look=[4,4]),B(4.0,face="neutral",emote="?")]),
             A("sam",0.05,"stack","happy",-1,[B(0.3,hold="stone"),B(0.6,hold=None),B(1.1,hold="stone"),B(1.4,hold=None),B(1.9,hold="stone"),B(2.2,hold=None),B(2.7,hold="stone"),B(3.0,hold=None),B(3.5,hold="stone"),B(3.8,hold=None)])]})
S({"id":"3g-point-mountain","place":"park","dur":4.4,"camera":"pull","set":[FM,CAIRN([-1,-1,-1,-1,-1])],
   "actors":[A("alex",-0.75,"stand","thinking",1,[B(2.0,facing=1,look=[8,-6],face="shocked"),B(3.2,face="worried",emote="?")]),
             A("sam",0.15,"point","happy",-1,[B(1.6,pose="pointUp",facing=1,look=[6,-6])])]})
S({"id":"3h-sam-thumbs","place":"park","dur":3.4,"zoom":1.35,"focus":[-0.3,330],"set":[FM,CAIRN([-1,-1,-1,-1,-1])],
   "actors":[A("alex",-0.75,"stand","worried",1,[B(1.6,face="thinking"),B(2.4,face="happy",emote="idea")]),
             A("sam",0.15,"thumbsUp","happy",-1,[],hold="thumb")]})

# ═════════ SCENE 4 — START SMALL ═════════
S({"id":"4a-home","place":"room","time":"sunset","dur":2.8,"transition":"fade","zoom":1.4,"focus":[0.0,330],
   "actors":[A("alex",0.0,"holdBook","thinking",1,[B(1.4,face="determined")],hold="notebook")]})
OLD=["Exercise.","Read books.","Learn programming.","Wake up early.","Become successful."]
S({"id":"4b-rewrite","dur":7.0,"insert":{"kind":"notebook","title":"MY PLAN","size":60,"items":
   [{"text":t,"t":-9,"strike":0.4+i*0.35} for i,t in enumerate(OLD)]+[{"text":"1 push-up.","t":2.8},{"text":"1 page of reading.","t":3.7},{"text":"5 minutes of learning.","t":4.8}]},"actors":[]})
S({"id":"4c-first-pushup","place":"room","time":"sunset","dur":5.4,"zoom":1.35,"focus":[0.3,240],"set":[MAT(),CAL(0)],
   "actors":[A("alex",0.3,"holdBook","worried",1,[B(0.2,emote="dots",emote_for=1.4),B(1.8,pose="plank",hold=None,face="determined"),B(2.6,pose="pushDown"),B(3.3,pose="plank"),B(3.9,pose="stand",face="happy",emote="sparkle")],hold="notebook")]})
S({"id":"4d-mark1","place":"room","time":"sunset","dur":2.2,"zoom":1.7,"focus":[0.3,520],"set":[CAL(0,[0.6])],
   "actors":[A("alex",0.05,"markCal","determined",1,[B(1.0,face="happy")],hold="pen")]})
S({"id":"4e-one-page","place":"room","time":"sunset","dur":2.6,"zoom":1.4,"focus":[-0.1,330],
   "actors":[A("alex",-0.1,"holdBook","thinking",1,[B(1.5,face="happy")],hold="book")]})
S({"id":"4f-mark2","place":"room","time":"sunset","dur":1.8,"zoom":1.7,"focus":[0.3,520],"set":[CAL(1,[0.5])],
   "actors":[A("alex",0.05,"markCal","happy",1,[],hold="pen")]})
S({"id":"4g-five-min","place":"room","time":"night","dur":3.0,"zoom":1.45,"focus":[1.05,280],"set":[CHAIR,DESK()],"card":card("5 MIN",None,0.2,2.4),
   "actors":[A("alex",0.92,"typing","determined",1,[B(2.0,face="happy")])]})
S({"id":"4h-mark3","place":"room","time":"night","dur":2.8,"zoom":1.5,"focus":[0.3,450],"set":[CAL(2,[0.5])],
   "actors":[A("alex",0.05,"markCal","happy",1,[B(1.2,pose="stand",hold=None,face="joy",look=[4,-6],emote="sparkle")],hold="pen")]})
S({"id":"4i-next-day-pushup","place":"room","dur":2.2,"zoom":1.35,"focus":[0.3,240],"set":[MAT(),CAL(3)],"card":card("NEXT DAY"),
   "actors":[A("alex",0.3,"plank","determined",1,[B(0.7,pose="pushDown"),B(1.3,pose="plank"),B(1.8,face="happy")])]})
S({"id":"4j-next-day-read","place":"room","dur":2.0,"zoom":1.4,"focus":[-0.1,330],"card":card("NEXT DAY"),
   "actors":[A("alex",-0.1,"holdBook","happy",1,[],hold="book")]})
S({"id":"4k-next-day-study","place":"room","dur":2.0,"zoom":1.45,"focus":[1.05,280],"set":[CHAIR,DESK()],"card":card("NEXT DAY"),
   "actors":[A("alex",0.92,"typing","determined",1,[])]})
S({"id":"4l-calendar-run","dur":5.4,"insert":{"kind":"calendar","title":"MY HABITS","from":6,"to":14,"marks":[0.4,4.6]},"actors":[]})

# ═════════ SCENE 5 — THE HARD DAYS ═════════
S({"id":"5a-day15-tired","place":"room","dur":4.4,"card":card("DAY 15"),"zoom":1.25,"focus":[-0.5,280],"set":room([MAT(),CAL(14)])[1:],
   "actors":[A("alex",-0.62,"lie","sleepy",1,[B(0.6,pose="sitBed",face="sleepy",look=[7,2]),B(1.5,look=[-6,0],face="love"),B(2.1,pose="lie",face="sleepy",emote="zzz"),B(3.3,face="shocked",emote="idea",emote_for=1.0)])],"punch_at":[3.3]})
S({"id":"5b-remember","dur":1.4,"insert":{"kind":"calendar","title":"MY HABITS","from":14,"to":14,"marks":[0,0.1]},"actors":[]})
S({"id":"5c-day15-pushup","place":"room","dur":5.6,"set":room([MAT(),CAL(14)])[1:],
   "actors":[A("alex",-0.62,"lie","sleepy",1,[B(0.3,pose="sitBed",face="sleepy"),B(0.9,pose="stand"),B(1.0,to=0.3,dur=1.6,move="walk"),B(2.7,pose="plank",face="determined"),B(3.4,pose="pushDown",face="worried"),B(4.1,pose="plank"),B(4.6,pose="stand",face="happy",emote="sparkle")])]})
S({"id":"5d-mark15","place":"room","dur":2.0,"zoom":1.7,"focus":[0.3,520],"set":[CAL(14,[0.5])],
   "actors":[A("alex",0.05,"markCal","happy",1,[],hold="pen")]})
S({"id":"5e-day20-rain","place":"street","time":"sunset","weather":"rain","dur":2.2,"card":card("DAY 20"),"camera":"push","actors":[]})
S({"id":"5f-day20-laptop","place":"room","time":"night","dur":8.0,"set":room([CHAIR,DESK(None,[0,1.4]) ,MAT()])[1:],
   "actors":[A("alex",0.92,"sitDeskTired","sleepy",1,[B(1.3,pose="typing",face="deadpan"),B(1.4,pose="sitDeskTired"),B(1.9,pose="stand",face="sleepy",facing=-1),
      B(2.1,to=-0.1,dur=1.6,move="walk"),B(3.8,pose="stand",face="thinking",facing=-1,emote="!",emote_for=0.8),B(4.6,facing=1,face="determined"),
      B(4.8,to=0.92,dur=1.2,move="walk"),B(6.1,pose="typing",face="determined")])]})
S({"id":"5f2-reopen","place":"room","time":"night","dur":2.6,"zoom":1.5,"focus":[1.05,280],"set":[CHAIR,DESK(None,[0.2,9])],"card":card("5 MIN",None,0.4,2.0),
   "actors":[A("alex",0.92,"typing","determined",1,[B(1.6,face="happy")])]})
S({"id":"5g-day30-clock","dur":2.0,"insert":{"kind":"alarm","time":"10:30","ring":[0,0]},"actors":[],"punch_at":[1.0]})
S({"id":"5h-day30-panic","place":"room","dur":4.6,"card":card("DAY 30",None,2.0,1.8),"set":room([MAT(),CAL(29)])[1:],"punch_at":[0.4],
   "actors":[A("alex",-0.62,"lie","sleepy",1,[B(0.4,pose="sitBed",face="shocked",emote="!?",emote_for=0.8),B(1.0,pose="jump",face="scared"),B(1.25,to=0.0,move="hop",dur=0.4),
      B(1.7,pose="panic",face="scared",emote="sweat"),B(3.2,pose="tired",face="sad")])]})
S({"id":"5i-day30-breathe","place":"room","dur":4.8,"zoom":1.4,"focus":[0.2,380],"set":[MAT(),CAL(29)],
   "actors":[A("alex",0.0,"tired","sad",1,[B(0.8,look=[6,-8],face="thinking"),B(1.8,pose="breathe",face="neutral",emote="dots",emote_for=1.6),B(3.6,pose="handsHips",face="determined")])]})
S({"id":"5j-day30-do-it","place":"room","dur":6.6,"set":[MAT(),CAL(29,[5.6])],"zoom":1.25,"focus":[0.25,300],
   "actors":[A("alex",0.3,"plank","determined",1,[B(0.6,pose="pushDown"),B(1.2,pose="plank"),B(1.7,pose="stand",face="happy"),B(2.0,pose="holdBook",hold="book",face="thinking"),
      B(3.4,face="joy"),B(4.2,pose="stand",hold=None),B(4.6,to=0.05,dur=0.5),B(5.2,pose="markCal",hold="pen",face="happy",facing=1)])]})

# ═════════ SCENE 6 — THE TRANSFORMATION ═════════
S({"id":"6a-day45","place":"room","dur":4.4,"transition":"fade","zoom":1.35,"focus":[0.3,240],"set":[MAT(),CAL(35)],"card":card("DAY 45","10 push-ups",0.1,4.2),
   "actors":[A("alex",0.3,"pushupsFast","determined",1,[B(3.5,pose="fistPump",face="joy",emote="sparkle")])]})
S({"id":"6b-day60","place":"room","dur":3.4,"zoom":1.1,"focus":[-0.1,300],"card":card("DAY 60","1 book finished",0.1,3.2),
   "actors":[A("alex",-0.1,"holdBook","thinking",1,[B(1.5,pose="cheer",face="joy",emote="sparkle")],hold="book")],"fx":[{"t":1.5,"kind":"confetti","dur":1.8}]})
S({"id":"6c-day90","place":"room","dur":3.2,"zoom":1.45,"focus":[1.05,280],"set":[CHAIR,DESK()],"card":card("DAY 90",None,0.1,3.0),
   "actors":[A("alex",0.92,"typing","smug",1,[B(1.6,emote="music")])]})
S({"id":"6d-day120-run","place":"park","time":"day","dur":4.0,"camera":"follow:alexFit","card":card("DAY 120",None,0.1,3.0),"set":[FM],
   "actors":[A("alexFit",-1.6,"stand","determined",1,[B(0,to=0.2,move="run",dur=2.0),B(2.1,pose="handsHips",face="smug",emote="sparkle")])],"fx":[{"t":0.2,"kind":"speedlines","dur":1.8}]})
S({"id":"6e-day180","place":"room","dur":4.0,"zoom":1.1,"focus":[0.9,300],"set":[CHAIR,DESK()],"card":card("DAY 180","project complete!",0.1,3.8),
   "actors":[A("alexFit",0.92,"typing","determined",1,[B(1.6,pose="cheer",face="joy",emote="sparkle")])],"fx":[{"t":1.6,"kind":"confetti","dur":2.2}],"punch_at":[1.6]})
S({"id":"6f-day240-photos","dur":4.4,"card":card("DAY 240",None,0.1,1.6),"insert":{"kind":"compare","reveal":1.4,
   "left":{"id":"alex","label":"Day 1","pose":"tired","face":"sleepy"},"right":{"id":"alexFit","label":"Day 240","pose":"proud","face":"smug"}},"actors":[]})
S({"id":"6g-look-calendar","place":"room","dur":2.2,"zoom":1.4,"focus":[0.25,420],"set":[CAL(35)],
   "actors":[A("alexFit",0.0,"stand","happy",1,[B(0.4,look=[5,-8],face="shocked")])]})
S({"id":"6h-hundreds","dur":4.6,"insert":{"kind":"calendar","from":0,"to":240,"marks":[0.2,3.4],"months":8},"actors":[]})
S({"id":"6i-smile","place":"room","dur":2.2,"zoom":1.6,"focus":[0.0,380],
   "actors":[A("alexFit",0.0,"proud","love",1,[B(0.8,face="happy",emote="sparkle")])]})

# ═════════ SCENE 7 — THE FINAL TEST ═════════
S({"id":"7a-heavy-rain","place":"street","time":"day","weather":"storm","dur":2.2,"transition":"fade","camera":"push","actors":[]})
S({"id":"7b-tired","place":"room","dur":4.8,"set":room([MAT(),CAL(34)])[1:],"zoom":1.2,"focus":[-0.4,280],
   "actors":[A("alexFit",-0.62,"lie","sleepy",1,[B(0.5,pose="sitBed",face="sleepy",look=[-6,-4]),B(1.8,look=[7,2],face="worried",emote="sweat"),B(3.2,face="sad",look=[0,4])])]})
S({"id":"7c-calendar","dur":1.8,"insert":{"kind":"calendar","from":239,"to":239,"marks":[0,0.1],"months":8},"actors":[]})
S({"id":"7d-old-notebook","dur":2.6,"insert":{"kind":"notebook","title":"MY PLAN","star":-5,"items":[{"text":t,"t":-9} for t in OLD]},"actors":[]})
S({"id":"7e-breath-and-go","place":"room","dur":8.4,"set":room([MAT(),CAL(34,[7.6])])[1:],
   "actors":[A("alexFit",-0.62,"sitBed","sad",1,[B(0.3,face="neutral",emote="dots",emote_for=1.4),B(1.6,face="determined"),B(2.2,pose="stand"),B(2.4,to=0.3,dur=1.6),
      B(4.1,pose="plank"),B(4.7,pose="pushDown"),B(5.3,pose="plank"),B(5.9,pose="stand",face="happy"),B(6.4,to=0.05,dur=0.5),B(7.0,pose="markCal",hold="pen",face="joy")])]})
S({"id":"7f-satisfied","place":"room","dur":2.4,"zoom":1.6,"focus":[0.05,380],"set":[CAL(35)],
   "actors":[A("alexFit",0.05,"proud","happy",-1,[B(0.6,emote="sparkle")])]})

# ═════════ SCENE 8 — THE ENDING ═════════
BENCH={"name":"bench","x":0.45}
S({"id":"8a-park-sunrise","place":"park at sunrise","dur":3.8,"transition":"fade","set":[FM,BENCH],
   "actors":[A("sam",0.45,"sitBench","neutral",-1,[]),A("alexFit",-1.7,"stand","happy",1,[B(0.2,to=-0.25,dur=2.6),B(2.9,pose="wave",face="joy")])]})
S({"id":"8b-pushups","place":"park at sunrise","dur":5.4,"set":[FM,BENCH],"punch_at":[1.0],
   "actors":[A("sam",0.45,"sitBench","neutral",-1,[B(1.0,face="shocked",emote="!",emote_for=1.0),B(2.6,face="happy"),B(4.2,pose="thumbsUp",hold="thumb",face="joy")]),
             A("alexFit",-0.3,"pushupsFast","determined",1,[B(2.8,pose="thumbsUp",hold="thumb",face="smug",emote="sparkle")])]})
S({"id":"8c-sunrise","place":"park at sunrise","dur":3.0,"set":[FM,BENCH],"camera":"pull",
   "actors":[A("sam",0.45,"sitBench","happy",1,[B(0.2,look=[6,-4])]),A("alexFit",-0.3,"stand","happy",1,[B(0.2,look=[6,-4]),B(1.4,pose="holdBook",hold="notebook",face="neutral")])]})
S({"id":"8d-last-page","dur":3.8,"insert":{"kind":"notebook","size":104,"center":True,"items":[{"text":"JUST SHOW UP.","t":0.3},{"text":"EVERY DAY.","t":1.5}]},"actors":[]})
S({"id":"8e-walk-together","place":"park at sunrise","dur":4.6,"set":[FM,BENCH],
   "actors":[A("sam",0.45,"sitBench","happy",1,[B(0.4,pose="stand"),B(0.7,to=1.85,dur=3.6)]),A("alexFit",-0.3,"holdBook","happy",1,[B(0.3,pose="stand",hold=None),B(0.5,to=1.6,dur=3.8)])]})
S({"id":"8f-titles","dur":6.6,"insert":{"kind":"title","lines":[{"text":"SMALL STEPS.","t":0.4},{"text":"EVERY DAY.","t":1.5},{"text":"BIG CHANGES.","t":2.6}],"fadeOut":5.2},"actors":[]})
json.dump(st,open(P,'w'),indent=1)
fr=0
for s in st['scenes']: fr+=round(s['dur']*30)
print(len(st['scenes']),'scenes',fr,'frames',round(fr/30,1),'s')
