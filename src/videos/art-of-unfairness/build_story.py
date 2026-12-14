"""Builds story.json for "The Art of Unfairness" (6-minute, 16:9).

story.json is what the video reads. This script only exists because a six-minute,
mostly split-screen film is easier to write with a few helpers; edit either one
(if you edit story.json by hand, stop using this script).
Run:  python3 src/videos/art-of-unfairness/build_story.py
"""
import json, os

def B(t, **k): return {"t": t, **k}
def A(i, x, beats=(), **k):
    d = {"id": i, "x": x, **k}
    if beats: d["beats"] = list(beats)
    return d
def shot(dur, place, actors=(), **k): return {"dur": dur, "place": place, "actors": list(actors), **k}
def S(t, text, dur=2.4): return {"t": t, "text": text, "dur": dur}

# Stairs/escalator geometry in a split panel (stageHalf 300, scale 0.9): see SetProps STAIR_SLOPE.
RISE = 300 / 0.9 * 50 / 90          # height gained per stage unit across
def stair_y(x, x0=-1.0, step=True): return round((x - x0) * RISE + (25 if step else 0), 1)

AL, RY = "alex", "ryan"
KID, BABY = 0.68, 0.5
scenes = []

# ───────────────────────── SCENE 1 — TWO DIFFERENT WORLDS (0:00–0:50) ─────────────────────────
scenes.append({"id": "1-black", "place": "black", "dur": 2.0, "actors": []})
scenes.append({"id": "1-cribs", "place": "spotlight", "dur": 6.0, "camera": "push", "zoom": 1.35, "transition": "dissolve",
  "set": [{"name": "crib", "x": -0.5}, {"name": "fancyCrib", "x": 0.5}],
  "actors": [A(AL, -0.5, scale=BABY, rot=-90, y=55, face="sleepy"), A(RY, 0.5, scale=BABY, rot=-90, y=55, face="sleepy")],
  "fx": [{"t": 1.0, "kind": "sparkle", "at": "x:0.5", "dur": 4}]})
scenes.append({"id": "1-worlds", "transition": "dissolve", "split": {
  "left": [
    shot(7, "shack", [A(AL, -0.05, scale=BABY, rot=-90, y=55, face="sleepy")],
      set=[{"name": "fan", "x": -0.85, "label": "broken"}, {"name": "fridge", "x": 0.85}, {"name": "crib", "x": -0.05}, {"name": "bucket", "x": 0.42}],
      fx=[{"t": 0, "kind": "drip", "at": "x:0.42", "dur": 7}], camera="pull"),
    shot(7, "shack", [A(AL, 0.05, scale=BABY, rot=-90, y=55, face="sleepy")],
      set=[{"name": "crib", "x": 0.05}, {"name": "stool", "x": 0.72}, {"name": "money", "x": 0.72, "y": 108, "s": 0.55}],
      fx=[{"t": 0, "kind": "drip", "at": "x:-0.7", "dur": 7}], zoom=1.25, camera="push",
      screens=[{"t": 3.2, "dur": 3.4, "device": "card", "app": "image", "image": "wallet", "caption": "Everything the family has", "size": 0.8, "y": 0.42}]),
  ],
  "right": [
    shot(7, "mansion", [A(RY, 0, scale=BABY, rot=-90, y=55, face="sleepy")],
      set=[{"name": "chandelier", "x": 0}, {"name": "fancyCrib", "x": 0}, {"name": "gifts", "x": 0.82}, {"name": "toys", "x": -0.95}],
      fx=[{"t": 0.5, "kind": "sparkle", "at": "x:0.82", "dur": 6}], camera="pull"),
    shot(7, "mansion", [A(RY, 0, scale=BABY, rot=-90, y=55, face="happy")],
      set=[{"name": "fancyCrib", "x": 0}, {"name": "gifts", "x": 0.85}, {"name": "gifts", "x": -0.9}], zoom=1.25, camera="push",
      fx=[{"t": 0.2, "kind": "sparkle", "at": "x:0", "dur": 6}]),
  ]}})
scenes.append({"id": "1-grow", "transition": "dissolve", "split": {
  "left": [shot(11, "street", [A(AL, -1.6, scale=KID, face="determined", wear=["oldpack"], beats=[
      B(0, to=1.7, dur=10.5)])],
    screens=[{"t": 5.0, "dur": 3.2, "device": "card", "app": "image", "image": "shoes", "caption": "Worn-out shoes", "size": 0.62, "y": 0.3, "dim": 0.15}],
    stamps=[S(0.3, "Years later", 3)])],
  "right": [shot(11, "city", [A(RY, -1.9, scale=KID, face="happy", ride="limo", beats=[
      B(0, to=0.0, dur=3.5), B(3.5, face="smug", look=[-1, 0]), B(6.5, to=2.2, dur=3.5)])],
    stamps=[S(0.3, "Years later", 3)])],
}})
scenes.append({"id": "1-school", "place": "schoolgate", "dur": 15.0, "transition": "dissolve", "freeze_at": 9.5,
  "set": [{"name": "limo", "x": 0.72, "facing": -1, "from": 4.6}],
  "actors": [
    A(AL, -1.7, scale=KID, face="determined", wear=["oldpack"], beats=[B(0, to=-0.35, dur=3.6), B(3.7, pose="stand", face="neutral"),
      B(6.5, facing=RY, face="worried", look=[1, 0]), B(8.2, pose="wave", face="happy")]),
    A(RY, 2.2, scale=KID, face="happy", ride="limo", wear=["backpack"], beats=[B(0.4, to=0.75, dur=3.4), B(4.6, ride=None, to=0.35, dur=0.6, face="smug"),
      B(6.2, facing=AL, pose="handsHips"), B(8.4, pose="wave", face="happy")]),
  ],
  "texts": [{"t": 10.2, "dur": 4.6, "text": "Two people. Same age. Same dreams.", "y": 0.18, "size": 1.0},
            {"t": 11.8, "dur": 3.0, "text": "Completely different starting points.", "y": 0.3, "size": 1.0, "color": "#ffc23c"}]})

# ───────────────────────── SCENE 2 — THE PRICE OF EDUCATION (0:50–1:50) ─────────────────────────
L2 = [
  shot(5, "shack at dawn", [A(AL, 0.2, face="sleepy", pose="tired", beats=[B(0.2, emote="zzz", emote_for=1.6), B(2.0, pose="cheer", face="neutral"), B(3.2, pose="stand", face="determined")])],
       set=[{"name": "bed", "x": -0.7}, {"name": "fan", "x": 0.95, "label": "broken"}], stamps=[S(0.2, "6:00 AM", 4.6)]),
  shot(3.5, "bathroom", [A(AL, 0, pose="wipe", face="sleepy", beats=[B(1.6, pose="stand", face="determined")])], stamps=[S(0, "6:10 AM", 3.4)]),
  shot(3.5, "shack", [A(AL, 0, face="determined", beats=[B(0.6, wear=["delivery"]), B(1.6, to=1.7, dur=1.8)])],
       fx=[{"t": 0.5, "kind": "puff", "at": "alex"}], set=[{"name": "bike", "x": 1.3}]),
  shot(7, "city", [A(AL, -1.9, ride="bike", wear=["delivery"], face="determined", beats=[B(0, to=1.9, dur=6.6)])],
       stamps=[S(0.3, "6:30 AM · deliveries", 4)], fx=[{"t": 0.3, "kind": "speedlines", "dur": 6}]),
  shot(5, "schoolgate", [A(AL, -1.7, face="worried", wear=["oldpack"], beats=[B(0, to=0.55, move="run", dur=2.2), B(2.3, emote="sweat"), B(3.0, to=1.8, move="run", dur=1.6)])],
       set=[{"name": "bike", "x": -0.7}], stamps=[S(0.2, "9:00 AM", 4.6)]),
  shot(6, "classroom", [A(AL, -0.45, pose="eat", hold="sandwich", face="neutral", beats=[B(3.0, pose="study", hold=None, face="thinking")])],
       set=[{"name": "chair", "x": -0.45}, {"name": "table", "x": 0.2}, {"name": "plate", "x": 0.35, "y": 196}],
       stamps=[S(0.2, "12:00 PM · lunch", 4)]),
  shot(6, "supermarket", [A(AL, 0.1, face="neutral", wear=["apron"], facing=1, beats=[B(0.6, pose="give", face="happy"), B(2.6, pose="stand", face="neutral"), B(4.0, pose="tired", face="sleepy"), B(5.4, pose="stand", face="determined")])],
       set=[{"name": "shelf", "x": -0.75}, {"name": "counter", "x": 0.55}], stamps=[S(0.2, "4:00 PM · store shift", 4)]),
  shot(8, "shack at night", [A(AL, -0.45, pose="study", face="thinking", beats=[B(3.0, pose="doze", face="sleepy", emote="zzz", emote_for=2.2), B(5.6, pose="study", face="shocked", emote="!"), B(6.6, face="determined")])],
       set=[{"name": "chair", "x": -0.45}, {"name": "table", "x": 0.2}, {"name": "lamp", "x": 0.42, "y": 196}],
       stamps=[S(0.2, "10:00 PM", 4)], shake_at=[5.6]),
]
R2 = [
  shot(7, "mansion", [A(RY, 0.1, face="sleepy", beats=[B(1.0, pose="cheer", face="joy"), B(3.0, pose="happy", face="happy")])],
       set=[{"name": "bed", "x": -0.7, "w": 1.1}, {"name": "toys", "x": 0.95}], stamps=[S(0.2, "8:00 AM", 5)]),
  shot(7, "kitchen", [A(RY, -0.45, pose="eat", face="happy", beats=[B(3.5, face="joy", emote="hearts")])],
       set=[{"name": "chair", "x": -0.45}, {"name": "table", "x": 0.2, "w": 1.15}, {"name": "plate", "x": 0.25, "y": 196, "label": "feast"}]),
  shot(5, "mansion", [A(RY, 0, face="smug", beats=[B(0.6, wear=["backpack"], pose="proud"), B(2.2, pose="showOff", face="joy")])],
       fx=[{"t": 0.5, "kind": "puff", "at": "ryan"}, {"t": 1.0, "kind": "sparkle", "at": "ryan.head", "dur": 3.5}]),
  shot(7, "city", [A(RY, -2.0, ride="limo", face="happy", beats=[B(0, to=2.0, dur=6.6)])], stamps=[S(0.3, "8:45 AM", 4)]),
  shot(8, "shopping mall", [A(RY, -1.6, face="happy", beats=[B(0, to=-0.2, dur=1.8), B(2.0, pose="showOff", hold="bag", face="joy"), B(4.4, pose="phone", hold="phone", face="love", emote="sparkle")])],
       set=[{"name": "shelf", "x": 0.85}], stamps=[S(0.2, "4:00 PM · shopping", 4)],
       screens=[{"t": 5.4, "dur": 2.5, "device": "phone", "app": "doc", "title": "New phone!", "rows": [{"text": "Latest model ✓", "tone": "good"}, {"text": "Paid in full", "tone": "muted"}], "size": 0.6, "x": 0.72, "y": 0.42, "dim": 0.1}]),
  shot(10, "mansion at night", [A(RY, -0.4, pose="study", face="neutral", beats=[B(3.8, pose="type", face="laugh", emote="music", emote_for=3), B(7.8, pose="study", face="thinking")])],
       set=[{"name": "officeChair", "x": -0.4}, {"name": "bigDesk", "x": 0.35}], stamps=[S(0.2, "Evening", 4)],
       screens=[{"t": 4.2, "dur": 3.2, "device": "laptop", "app": "image", "image": "card", "caption": "Game break", "size": 0.55, "x": 0.5, "y": 0.28, "dim": 0.1}]),
]
scenes.append({"id": "2-days", "transition": "dissolve", "split": {"left": L2, "right": R2}})
scenes.append({"id": "2-exam", "place": "classroom exam", "dur": 17.0, "transition": "dissolve",
  "set": [{"name": "chair", "x": -0.95}, {"name": "table", "x": -0.45, "w": 0.85}, {"name": "chair", "x": 0.35}, {"name": "table", "x": 0.85, "w": 0.85}],
  "actors": [
    A(AL, -0.95, pose="study", face="determined", beats=[B(2.0, emote="sweat", emote_for=2.5), B(8.6, pose="sit", face="worried"), B(12.4, pose="sitHappy", face="happy")]),
    A(RY, 0.35, pose="sitBack", face="smug", facing=1, beats=[B(2.5, pose="study", face="neutral"), B(8.6, pose="sit", face="neutral"), B(12.4, pose="sitHappy", face="joy", hold="watch")]),
  ],
  "screens": [
    {"t": 8.8, "dur": 3.6, "device": "paper", "app": "doc", "title": "Final Results · Alex", "rows": [{"text": "Grade: A", "tone": "good", "at": 0.6}, {"text": "Rank: Top 10%", "at": 1.0}], "size": 0.5, "x": 0.26, "y": 0.3, "dim": 0.2},
    {"t": 8.8, "dur": 3.6, "device": "paper", "app": "doc", "title": "Final Results · Ryan", "rows": [{"text": "Grade: A-", "tone": "good", "at": 0.6}, {"text": "Rank: Top 15%", "at": 1.0}], "size": 0.5, "x": 0.74, "y": 0.3, "dim": 0},
  ],
  "fx": [{"t": 12.6, "kind": "sparkle", "at": "ryan.hand", "dur": 4}],
  "texts": [{"t": 13.0, "dur": 3.8, "text": "Ryan buys himself a new watch.", "y": 0.07, "size": 0.7}],
  "stamps": [S(0.2, "Final exams", 6)]})

# ───────────────────────── SCENE 3 — THE SAME GRADUATION (1:50–2:40) ─────────────────────────
scenes.append({"id": "3-grad", "place": "stage", "dur": 9.0, "transition": "dissolve", "camera": "push",
  "actors": [A(AL, -0.55, pose="proud", face="joy", wear=["gown"], hold="certificate"), A(RY, 0.55, pose="proud", face="joy", wear=["gown"], hold="certificate")],
  "fx": [{"t": 0.5, "kind": "confetti", "dur": 8}], "stamps": [S(0.2, "Graduation day", 4)]})
scenes.append({"id": "3-after", "transition": "dissolve", "split": {
  "left": [
    shot(8, "shack", [A(AL, -0.1, face="happy", hold="certificate", beats=[B(0.8, pose="hangUp"), B(2.0, hold=None, pose="stand"), B(2.8, pose="proud", face="joy")])],
         set=[{"name": "frame", "x": 0.18, "y": 560, "from": 2.0}]),
    shot(6, "shack", [A(AL, -0.1, pose="hold", hold="wallet", face="worried")], set=[{"name": "frame", "x": 0.5, "y": 560}],
         screens=[{"t": 1.0, "dur": 4.6, "device": "card", "app": "image", "image": "wallet", "caption": "$43 left", "size": 0.75, "y": 0.4}]),
    shot(16, "shack", [A(AL, -0.45, pose="type", face="thinking", beats=[B(9, face="determined")])],
         set=[{"name": "chair", "x": -0.45}, {"name": "table", "x": 0.2}, {"name": "laptop", "x": 0.25, "y": 196, "facing": -1}, {"name": "frame", "x": -0.85, "y": 560}],
         screens=[{"t": 0.8, "dur": 7.8, "device": "laptop", "app": "search", "typed": "Jobs for fresh graduates", "rows": [
             {"text": "Junior Analyst – 2 yrs exp. required", "sub": "jobs board", "at": 2.4}, {"text": "Sales Assistant – entry level", "sub": "jobs board", "at": 2.9},
             {"text": "Graduate Trainee Program", "sub": "jobs board", "at": 3.4}], "size": 0.95, "y": 0.4},
           {"t": 9.0, "dur": 6.6, "device": "laptop", "app": "mail", "title": "Sent", "rows": [
             {"text": "Application: Junior Analyst", "sub": "To: Northwind Ltd", "at": 0.4, "tone": "muted"}, {"text": "Application: Sales Assistant", "sub": "To: Brightmart", "at": 1.3, "tone": "muted"},
             {"text": "Application: Graduate Trainee", "sub": "To: Cobalt Group", "at": 2.2, "tone": "muted"}, {"text": "Application: Office Admin", "sub": "To: Harbor & Co", "at": 3.1, "tone": "muted"}], "size": 0.95, "y": 0.4}]),
  ],
  "right": [
    shot(8, "mansion", [A(RY, -0.2, face="happy", hold="certificate", beats=[B(1.2, pose="reach"), B(2.0, hold=None, pose="stand", face="neutral")])],
         set=[{"name": "bigDesk", "x": 0.45}, {"name": "frame", "x": 0.45, "y": 216, "s": 0.6, "from": 2.0, "label": "gold"}]),
    shot(6, "mansion", [A(RY, -0.1, pose="hold", hold="envelope", face="smug")],
         screens=[{"t": 1.0, "dur": 4.6, "device": "card", "app": "image", "image": "card", "size": 0.75, "y": 0.4}]),
    shot(16, "mansion", [A(RY, -0.4, pose="type", face="happy", beats=[B(7.0, pose="sitHappy", face="joy"), B(9.0, pose="stand", face="smug"), B(9.4, to=1.8, dur=2.4), B(11.8, hold="bag")])],
         set=[{"name": "officeChair", "x": -0.4}, {"name": "bigDesk", "x": 0.35}],
         screens=[{"t": 0.8, "dur": 7.6, "device": "laptop", "app": "mail", "title": "Inbox", "rows": [
             {"text": "Welcome to the family business.", "sub": "From: Family Group – Head Office", "at": 0.6, "tone": "good"}, {"text": "Your office is ready on floor 32", "sub": "From: Facilities", "at": 2.2, "tone": "muted"}], "size": 0.95, "y": 0.4}]),
  ]}})
scenes.append({"id": "3-certs", "place": "paper", "dur": 9.0, "transition": "dissolve", "actors": [],
  "screens": [{"t": 0.3, "dur": 8.7, "device": "paper", "app": "certificate", "who": "Alex", "caption": "Class of 2026", "size": 0.55, "x": 0.27, "y": 0.45, "dim": 0},
              {"t": 0.6, "dur": 8.4, "device": "paper", "app": "certificate", "who": "Ryan", "caption": "Class of 2026", "size": 0.55, "x": 0.73, "y": 0.45, "dim": 0}],
  "texts": [{"t": 1.6, "dur": 7.2, "text": "Same degree. Same graduation year.", "y": 0.12, "size": 0.85, "color": "#1c1a24"},
            {"t": 4.6, "dur": 4.2, "text": "Different futures waiting for them.", "y": 0.86, "size": 0.85, "color": "#ff6a3d"}]})

# ───────────────────────── SCENE 4 — STARTING FROM ZERO (2:40–3:35) ─────────────────────────
rej = [{"text": "Unfortunately, we have selected another candidate.", "sub": "Northwind Ltd", "tone": "bad", "at": 0.6},
       {"text": "Position filled.", "sub": "Brightmart", "tone": "bad", "at": 2.2},
       {"text": "More experience required.", "sub": "Cobalt Group", "tone": "bad", "at": 3.8},
       {"text": "Unfortunately, we have selected another candidate.", "sub": "Harbor & Co", "tone": "bad", "at": 5.4},
       {"text": "Congratulations! You're hired.", "sub": "Lumen Logistics", "tone": "good", "at": 8.6}]
scenes.append({"id": "4-start", "transition": "dissolve", "split": {
  "left": [
    shot(15, "shack", [A(AL, -0.45, pose="type", face="neutral", beats=[B(3.0, face="worried"), B(5.0, pose="sitHead", face="sad"), B(7.6, pose="type", face="determined"),
           B(10.8, pose="jump", face="joy", emote="!"), B(11.6, pose="cheer", face="joy")])],
         set=[{"name": "chair", "x": -0.45}, {"name": "table", "x": 0.2}, {"name": "laptop", "x": 0.25, "y": 196, "facing": -1}],
         screens=[{"t": 0.6, "dur": 10.4, "device": "laptop", "app": "mail", "title": "Inbox", "rows": rej, "size": 0.95, "y": 0.38}],
         fx=[{"t": 11.0, "kind": "confetti", "dur": 3.6}]),
    shot(6, "office", [A(AL, -1.7, face="happy", wear=["badge"], beats=[B(0, to=-0.4, dur=2.4), B(2.6, pose="proud", face="joy")])], set=[{"name": "desk", "x": 0.4}],
         stamps=[S(0.2, "First job", 4)]),
    shot(17, "office", [A(AL, -0.45, pose="sitPhone", hold="phone", face="happy", wear=["badge"], beats=[B(5, face="worried"), B(10.5, face="sad"), B(13.5, face="determined")])],
         set=[{"name": "chair", "x": -0.45}, {"name": "desk", "x": 0.35}],
         screens=[{"t": 0.4, "dur": 16.2, "device": "phone", "app": "bank", "title": "My Bank", "size": 0.74, "x": 0.62, "y": 0.47, "dim": 0.25,
           "balance": {"from": 0, "to": 2400, "at": 0.8, "dur": 1.0, "label": "Balance", "steps": [{"at": 3.4, "to": 1500}, {"at": 4.6, "to": 1100}, {"at": 5.8, "to": 950}, {"at": 7.0, "to": 830}, {"at": 8.2, "to": 430}, {"at": 10.6, "to": 130}, {"at": 12.2, "to": 30}]},
           "rows": [{"text": "Salary", "right": "+$2,400", "tone": "good", "at": 0.8}, {"text": "Rent", "right": "-$900", "at": 3.4}, {"text": "Food", "right": "-$400", "at": 4.6},
                    {"text": "Transport", "right": "-$150", "at": 5.8}, {"text": "Electricity", "right": "-$120", "at": 7.0}, {"text": "Family support", "right": "-$400", "at": 8.2},
                    {"text": "Sent to Mom", "right": "-$300", "at": 10.6, "tone": "hot"}, {"text": "Savings", "right": "-$100", "at": 12.2, "tone": "muted"}]}]),
  ],
  "right": [
    shot(8, "skyoffice", [A(RY, -1.7, face="happy", beats=[B(0, to=-0.4, dur=2.4), B(2.6, pose="proud", face="smug")])],
         set=[{"name": "officeChair", "x": -0.4}, {"name": "bigDesk", "x": 0.4}], stamps=[S(0.2, "First job", 4)]),
    shot(18, "skyoffice", [A(RY, -0.4, pose="sitPhone", hold="phone", face="happy", beats=[B(7, face="smug"), B(12, pose="sitBack", face="joy")])],
         set=[{"name": "officeChair", "x": -0.4}, {"name": "bigDesk", "x": 0.4}],
         screens=[{"t": 0.4, "dur": 17.4, "device": "phone", "app": "bank", "title": "Private Bank", "size": 0.74, "x": 0.62, "y": 0.47, "dim": 0.25,
           "balance": {"from": 0, "to": 9800, "at": 0.8, "dur": 1.2, "label": "Balance", "steps": [{"at": 7.0, "to": 6800}, {"at": 10.0, "to": 6500}]},
           "rows": [{"text": "Salary", "right": "+$9,800", "tone": "good", "at": 0.8}, {"text": "Rent", "right": "$0 · family home", "tone": "muted", "at": 3.0},
                    {"text": "Car & phone", "right": "$0 · family pays", "tone": "muted", "at": 4.4}, {"text": "Investment account", "right": "-$3,000", "tone": "good", "at": 7.0},
                    {"text": "Dinner at Maison", "right": "-$300", "at": 10.0}]}]),
    shot(12, "restaurant", [A(RY, -0.45, pose="sitHappy", face="joy", beats=[B(2, pose="eat", face="love", emote="hearts")])],
         set=[{"name": "chair", "x": -0.45}, {"name": "table", "x": 0.2}, {"name": "plate", "x": 0.25, "y": 196, "label": "feast"}],
         fx=[{"t": 0.4, "kind": "sparkle", "at": "x:0.25", "dur": 6}]),
  ]}})
scenes.append({"id": "4-compare", "transition": "dissolve", "split": {
  "left": [shot(9, "shack at night", [A(AL, -0.55, pose="phone", hold="phone", face="sad")], camera="pull",
     screens=[{"t": 0.3, "dur": 8.7, "device": "phone", "app": "bank", "title": "My Bank", "balance": {"from": 30, "to": 30, "label": "Left this month"}, "rows": [{"text": "Savings", "right": "$100", "tone": "muted"}], "size": 0.7, "x": 0.64, "y": 0.45, "dim": 0.15}])],
  "right": [shot(9, "mansion at night", [A(RY, -0.55, pose="phone", hold="phone", face="smug")], camera="pull",
     screens=[{"t": 0.3, "dur": 8.7, "device": "phone", "app": "bank", "title": "Private Bank", "balance": {"from": 6500, "to": 6500, "label": "Left this month"}, "rows": [{"text": "Investments", "right": "$3,000", "tone": "good"}], "size": 0.7, "x": 0.64, "y": 0.45, "dim": 0.15}])],
}})

# ───────────────────────── SCENE 5 — THE GAP GETS BIGGER (3:35–4:35) ─────────────────────────
L5 = [
  shot(6, "office", [A(AL, -0.45, pose="type", face="determined", wear=["badge"])], set=[{"name": "chair", "x": -0.45}, {"name": "desk", "x": 0.35}], stamps=[S(0.2, "Mon – Fri · office", 5)]),
  shot(6, "city at night", [A(AL, -1.9, ride="bike", wear=["delivery"], face="tired" if False else "determined", beats=[B(0, to=1.9, dur=5.6)])], stamps=[S(0.2, "After work · deliveries", 5)]),
  shot(5, "supermarket", [A(AL, 0.1, face="neutral", wear=["apron"], facing=1, beats=[B(1.0, pose="give", face="happy"), B(3.0, pose="stand", face="neutral")])],
       set=[{"name": "shelf", "x": -0.75}, {"name": "counter", "x": 0.55}], stamps=[S(0.2, "Weekend · store", 4.6)]),
  shot(8, "shack at night", [A(AL, -0.45, pose="study", face="thinking")], set=[{"name": "chair", "x": -0.45}, {"name": "table", "x": 0.2}, {"name": "laptop", "x": 0.25, "y": 196, "facing": -1}],
       stamps=[S(0.2, "Midnight · online courses", 4)],
       screens=[{"t": 0.8, "dur": 7.0, "device": "paper", "app": "notes", "title": "Skills", "size": 0.75, "y": 0.42, "dim": 0.2,
                 "rows": [{"text": "Excel & data ✓", "at": 0.6}, {"text": "Digital marketing ✓", "at": 2.0}, {"text": "Coding basics ✓", "at": 3.4}, {"text": "Public speaking…", "at": 4.8}]}]),
  shot(6, "shack at night", [A(AL, -0.2, pose="phone", hold="crackedPhone", face="deadpan", beats=[B(3.0, pose="hold", hold=None, face="determined")])],
       screens=[{"t": 0.4, "dur": 2.6, "device": "card", "app": "image", "image": "phone", "caption": "Cracked. Still works.", "size": 0.62, "y": 0.36, "dim": 0.15},
                {"t": 3.1, "dur": 2.7, "device": "card", "app": "image", "image": "shoes", "caption": "Repaired. Still works.", "size": 0.62, "y": 0.36, "dim": 0.15}]),
  shot(13, "shack at night", [A(AL, -0.55, pose="phone", hold="phone", face="happy", beats=[B(5.8, face="shocked", emote="!"), B(7.6, face="sad"), B(9.6, pose="sitBack", hold=None, face="sleepy")])],
       set=[{"name": "chair", "x": -0.55}],
       screens=[{"t": 0.3, "dur": 9.0, "device": "phone", "app": "bank", "title": "Savings", "size": 0.8, "x": 0.64, "y": 0.47, "dim": 0.2,
                 "balance": {"from": 100, "to": 900, "at": 0.6, "dur": 4.4, "label": "Savings", "steps": [{"at": 5.8, "to": 250}]},
                 "rows": [{"text": "Saved this month", "right": "+$200", "tone": "good", "at": 1.2}, {"text": "Saved this month", "right": "+$300", "tone": "good", "at": 2.6},
                          {"text": "Saved this month", "right": "+$300", "tone": "good", "at": 4.0}, {"text": "Hospital bill", "right": "-$650", "tone": "bad", "at": 5.8}]}]),
]
R5 = [
  shot(8, "skyoffice", [A(RY, -0.4, pose="sitPhone", hold="phone", face="smug")], set=[{"name": "officeChair", "x": -0.4}, {"name": "bigDesk", "x": 0.4}],
       screens=[{"t": 0.5, "dur": 7.2, "device": "laptop", "app": "invest", "title": "Investment report", "balance": {"from": 0, "to": 18}, "size": 0.9, "y": 0.38,
                 "rows": [{"text": "Portfolio value", "right": "$48,200", "at": 1.6}, {"text": "This quarter", "right": "+$7,300", "at": 2.4}]}]),
  shot(8, "skyoffice", [A(RY, -0.4, pose="type", face="happy")], set=[{"name": "officeChair", "x": -0.4}, {"name": "bigDesk", "x": 0.4}],
       screens=[{"t": 0.5, "dur": 7.2, "device": "laptop", "app": "contract", "title": "Property Purchase Agreement", "size": 0.9, "y": 0.38,
                 "rows": [{"text": "2-bedroom apartment, city centre"}, {"text": "Buyer: Ryan"}, {"text": "Deposit paid by family trust"}]}]),
  shot(8, "airport", [A(RY, -1.7, face="happy", hold="briefcase", beats=[B(0, to=0.2, dur=2.6), B(2.8, pose="wave", face="joy")])], stamps=[S(0.2, "Flight to Paris", 4)]),
  shot(10, "beach at sunset", [A(RY, -0.3, pose="phone", hold="phone", face="joy")],
       screens=[{"t": 0.6, "dur": 4.4, "device": "phone", "app": "image", "image": "hotel", "caption": "Ocean view suite", "size": 0.6, "x": 0.7, "y": 0.42, "dim": 0.1},
                {"t": 5.2, "dur": 4.4, "device": "phone", "app": "image", "image": "house", "caption": "New property", "size": 0.6, "x": 0.7, "y": 0.42, "dim": 0.1}]),
  shot(10, "skyoffice", [A(RY, -0.4, pose="sitBack", face="smug")], set=[{"name": "officeChair", "x": -0.4}, {"name": "bigDesk", "x": 0.4}],
       screens=[{"t": 0.4, "dur": 9.4, "device": "phone", "app": "bank", "title": "Private Bank", "size": 0.8, "x": 0.64, "y": 0.47, "dim": 0.2,
                 "balance": {"from": 120000, "to": 186000, "at": 0.6, "dur": 7.0, "label": "Net worth"},
                 "rows": [{"text": "Dividends", "right": "+$4,100", "tone": "good", "at": 1.6}, {"text": "Rental income", "right": "+$2,800", "tone": "good", "at": 3.2}, {"text": "Fund growth", "right": "+$9,900", "tone": "good", "at": 4.8}]}]),
]
scenes.append({"id": "5-gap", "transition": "dissolve", "split": {"left": L5, "right": R5}})
# staircase vs escalator: same slope, very different speed
scenes.append({"id": "5-stairs", "transition": "dissolve", "split": {
  "left": [shot(17, "paper", [A(AL, -1.15, face="determined", wear=["oldpack"], y=0, beats=[
      B(0, to=-1.0, dur=0.6), B(0.6, to=-0.3, dur=7.0, y=stair_y(-0.3)), B(7.6, pose="lookUp", face="worried", look=[1, -1]), B(10.2, face="determined", emote="sweat"),
      B(11.0, to=0.25, dur=5.6, y=stair_y(0.25))])],
     set=[{"name": "stairs", "x": -1.0, "w": 9}], zoom=0.72, camY=150)],
  "right": [shot(17, "paper", [A(RY, -1.15, face="happy", y=0, beats=[
      B(0, to=-1.0, dur=0.4), B(0.4, pose="phone", hold="phone"), B(0.5, to=1.16, move="glide", dur=6.0, y=stair_y(1.16, step=False)),
      B(6.5, to=1.9, dur=1.6, face="joy")])],
     set=[{"name": "escalator", "x": -1.0, "w": 9}], zoom=0.72, camY=150)],
}, "texts": [{"t": 1.0, "dur": 5.0, "text": "Both moving up.", "y": 0.1, "size": 0.9}, {"t": 7.0, "dur": 5.0, "text": "Not at the same speed.", "y": 0.1, "size": 0.9, "color": "#ffc23c"}]})

# ───────────────────────── SCENE 6 — THE BREAKING POINT (4:35–5:20) ─────────────────────────
scenes.append({"id": "6-night", "place": "shack at night", "dur": 49.0, "transition": "dissolve",
  "set": [{"name": "chair", "x": -0.35}, {"name": "table", "x": 0.3}, {"name": "lamp", "x": 0.55, "y": 196, "until": 46.0}, {"name": "lamp", "x": 0.55, "y": 196, "label": "off", "from": 46.0},
          {"name": "frame", "x": -0.95, "y": 560}],
  "actors": [A(AL, -0.35, pose="sitPhone", hold="crackedPhone", face="tired" if False else "sleepy", beats=[
      B(2.6, face="neutral"), B(6.0, face="shocked"), B(8.0, face="sad"),
      B(11.0, pose="sitPhone", face="deadpan"), B(13.6, pose="sitHead", hold=None, face="sad"), B(16.4, pose="sit", face="sad", look=[1, 0]),
      B(19.0, pose="sitSad", face="sad"), B(22.5, pose="sit", face="sad", facing=-1, look=[-1, -1]),
      B(25.0, pose="sitSad", face="cry", facing=1),
      B(33.5, pose="sitHead", face="sad"), B(36.0, pose="sit", face="thinking", emote="idea"), B(37.0, pose="study", face="determined", hold="pen"),
      B(44.0, pose="sit", face="determined", hold=None), B(46.0, face="sleepy")])],
  "screens": [
    {"t": 3.0, "dur": 8.0, "device": "phone", "app": "social", "who": "ryan", "image": "car", "caption": "Another successful year. Hard work always pays off. #blessed", "size": 0.8, "x": 0.66, "y": 0.47, "dim": 0.35},
    {"t": 11.2, "dur": 2.3, "device": "card", "app": "image", "image": "phone", "size": 0.55, "x": 0.68, "y": 0.4, "dim": 0.25},
    {"t": 13.6, "dur": 2.3, "device": "card", "app": "image", "image": "shoes", "size": 0.55, "x": 0.68, "y": 0.4, "dim": 0.25},
    {"t": 16.0, "dur": 2.3, "device": "card", "app": "image", "image": "wallet", "caption": "$12", "size": 0.55, "x": 0.68, "y": 0.4, "dim": 0.25},
    {"t": 37.2, "dur": 7.4, "device": "paper", "app": "notes", "title": "My plan", "size": 0.8, "x": 0.62, "y": 0.44, "dim": 0.3, "write": 3.4,
     "rows": [{"text": "1. Learn data analysis", "at": 0.3}, {"text": "2. Business idea: online shop", "at": 0.9}, {"text": "3. Save $5,000 by next year", "at": 1.5},
              {"text": "Keep going. One step at a time.", "at": 3.0, "tone": "hot"}]},
  ],
  "lines": [{"speaker": AL, "text": "Why does he get to start ten steps ahead... while I have to work ten times harder just to move one step?", "at": 25.4, "dur": 7.8}],
  "camera": "pushin", "dim": 0.0, "punch_at": [6.0],
  "texts": [{"t": 46.6, "dur": 2.4, "text": " ", "y": 0.5}]})
scenes.append({"id": "6-dark", "place": "black", "dur": 1.6, "actors": []})

# ───────────────────────── SCENE 7 — TWO DIFFERENT JOURNEYS (5:20–6:00+) ─────────────────────────
for i, (pl, wx, txt) in enumerate([("park", "clear", "A few years later…"), ("park at sunset", "wind", "A few years later…"), ("park", "snow", "A few years later…"), ("park", "clear", "A few years later…")]):
    scenes.append({"id": f"7-season-{i}", "place": pl, "weather": wx, "dur": 1.6, "actors": [], "transition": "dissolve" if i == 0 else "fade",
                   "texts": [{"t": 0, "dur": 1.6 if i < 3 else 1.6, "text": txt, "y": 0.42, "size": 1.0}]})
scenes.append({"id": "7-later", "transition": "dissolve", "split": {
  "left": [
    shot(9, "office", [A(AL, -0.45, pose="type", face="happy", wear=["badge"], beats=[B(4.6, pose="sitBack", face="joy")])], set=[{"name": "chair", "x": -0.45}, {"name": "desk", "x": 0.35}],
         stamps=[S(0.2, "Senior Analyst", 4)],
         screens=[{"t": 0.6, "dur": 3.8, "device": "laptop", "app": "mail", "title": "Inbox", "rows": [{"text": "Promotion confirmed – new salary $4,800", "sub": "Lumen Logistics", "tone": "good", "at": 0.4}], "size": 0.85, "y": 0.34},
                  {"t": 4.6, "dur": 4.2, "device": "laptop", "app": "mail", "title": "Alex's Shop", "rows": [{"text": "New order #001!", "sub": "Online shop", "tone": "good", "at": 0.3}, {"text": "New order #002!", "sub": "Online shop", "tone": "good", "at": 1.4}, {"text": "New order #003!", "sub": "Online shop", "tone": "good", "at": 2.4}], "size": 0.85, "y": 0.34}]),
    shot(9, "living room", [A(AL, -0.5, pose="phone", hold="phone", face="happy", beats=[B(4.6, face="joy")])],
         screens=[{"t": 0.5, "dur": 8.3, "device": "phone", "app": "bank", "title": "Savings", "balance": {"from": 2400, "to": 12400, "at": 0.6, "dur": 3.4, "label": "Savings"},
                   "rows": [{"text": "Side business", "right": "+$1,900", "tone": "good", "at": 1.2}, {"text": "Monthly saving", "right": "+$800", "tone": "good", "at": 2.2}], "size": 0.75, "x": 0.64, "y": 0.46, "dim": 0.15}],
         fx=[{"t": 4.6, "kind": "sparkle", "at": "alex.head", "dur": 3}]),
  ],
  "right": [
    shot(9, "meeting", [A(RY, 0, pose="explain", face="smug", wear=[])], stamps=[S(0.2, "Managing Director", 4)],
         screens=[{"t": 2.0, "dur": 6.6, "device": "laptop", "app": "invest", "title": "Group portfolio", "balance": {"from": 0, "to": 64}, "size": 0.8, "y": 0.32,
                   "rows": [{"text": "Properties owned", "right": "6", "at": 1.6}, {"text": "Net worth", "right": "$2.4M", "at": 2.4}]}]),
    shot(9, "downtown city", [A(RY, -1.6, face="happy", hold="briefcase", beats=[B(0, to=-0.2, dur=2.6), B(2.8, pose="proud", face="smug")])], camera="pull"),
  ]}})
scenes.append({"id": "7-roof", "transition": "dissolve", "split": {
  "left": [shot(12, "rooftop at sunset", [A(AL, -0.15, pose="handsBack", face="happy", facing=1, beats=[B(5, face="determined")])], set=[{"name": "moto", "x": -0.75}], camera="pullwide")],
  "right": [shot(12, "rooftop at sunset", [A(RY, 0.15, pose="handsBack", face="happy", facing=-1, beats=[B(5, face="neutral")])], set=[{"name": "limo", "x": 0.75, "facing": -1, "s": 0.9}], camera="pullwide")],
}, "texts": [{"t": 3.0, "dur": 8.6, "text": "Two different starting points. Two different journeys.", "y": 0.1, "size": 0.8},
             {"t": 6.4, "dur": 5.2, "text": "Both still moving forward.", "y": 0.2, "size": 0.8, "color": "#ffc23c"}]})
end = [("Life is not fair.", "#fffdf7", 3.4), ("Some people inherit opportunities.", "#fffdf7", 3.6), ("Others have to build them from nothing.", "#ffc23c", 3.8),
       ("Don't compare your chapter one\nto someone else's chapter twenty.", "#fffdf7", 5.0),
       ("Recognize the unfairness.\nLearn the rules.\nBuild your own opportunities.", "#fffdf7", 5.6)]
t = 0.4; texts = []
for txt, col, d in end:
    texts.append({"t": t, "dur": d, "text": txt, "y": 0.5, "size": 1.05, "color": col}); t += d + 0.3
scenes.append({"id": "7-words", "place": "black", "dur": round(t + 0.2, 2), "transition": "dissolve", "actors": [], "texts": texts})
scenes.append({"id": "7-title", "place": "black", "dur": 9.0, "transition": "dissolve", "actors": [], "texts": [
  {"t": 0.3, "dur": 8.4, "text": "THE ART OF UNFAIRNESS", "y": 0.36, "size": 1.6, "color": "#ff6a3d"},
  {"t": 1.8, "dur": 6.9, "text": "You cannot choose where you start.\nBut you can decide what you do with the hand you've been dealt.", "y": 0.6, "size": 0.72, "weight": 800}]})

story = {
  "meta": {"title": "The Art of Unfairness", "fps": 30, "format": "landscape", "captions": True},
  "characters": [
    {"id": AL, "name": "Alex", "style": {"accent": "orange", "accessory": "headband", "hair": "spikes", "scale": 1.0}},
    {"id": RY, "name": "Ryan", "style": {"accent": "violet", "accessory": "tie", "hair": "flat", "scale": 1.0}},
  ],
  "scenes": scenes,
}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "story.json")
with open(out, "w") as f: json.dump(story, f, indent=1, ensure_ascii=False)
def dur(sc):
    if "split" in sc: return max(sum(s["dur"] for s in sc["split"]["left"]), sum(s["dur"] for s in sc["split"]["right"]))
    return sc.get("dur", 0)
tot = 0
for sc in scenes:
    tot += dur(sc)
print(f"{len(scenes)} scenes, {tot:.1f} s ({int(tot // 60)}:{tot % 60:04.1f})")
