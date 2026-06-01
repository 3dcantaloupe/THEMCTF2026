# Revenge of The Cute Magical Router Gateway

| Author       | Category | Difficulty | Points | Solves | First Blood |
| ------------ | -------- | ---------- | ------ | ------ | ----------- |
| guavass      | Web      |  Medium    |  1000  |   0    |   null      |

---

### Description

> Yet another router was found in the backrooms of THEM hq.

> Now "stone paper scissors" is etched on the left, whatever that means. I plugged this one into the walls too, visited the default gateway with a slight room for caution this time. Since this was found at a similar spot, I strongly feel that the password might contain the string "them", but I still have no clue honestly.

> Pls help find the password for realsies :3

> hint 1: A little birdie told me that rock is really popular in the password cracking scene. Maybe you should use rock too!

> hint 2: I randomly tried a rlly long username, and somehow it took a lot longer for the router to respond. I wonder if this means something?

> hint 3: The Username and Password are both in the famous rockyou database leak. You can aquire a copy by searching for it online and I'll also attach it to this chall for your convenience.

> ps. this is not really a traditional web challenge (except for a way to make your cracking attempts much easier), and your goal is to "guess" the username and password based on the clues given + info leakage in the chall (timing side channel).



### Build

```bash
cd challenge
docker build -t router ./
docker run -d -p 5962:5962 --name router --cap-add NET_ADMIN router
```

# A Cute Magical Router Gateway

| Author       | Category | Difficulty | Points | Solves | First Blood |
| ------------ | -------- | ---------- | ------ | ------ | ----------- |
| guavass      | Web      |    Easy    |  100   |   210  |   n0l3rain  |

Note: This challenge is a prequel to "Revenge of The Cute Magical Router Gateway", where an unintended vulnerability was found in the form of a `/flag` endpoint that returns the flag as a json response. A side effect of this is confusing all the AI agents that tried to solve this challenge, as they all probably assumed this challenge is a lot more complex than it actually ended up being.

---

### Description

> A Router was found in the backrooms at THEM hq.

> Looks really old, "stone paper scissors" etched on the back, whatever that means. I plugged the router into power, visited the default gateway with no room for caution whatsoever. Since this was found at THEM hq, I feel like the password might contain the string "them", but I have no clue honestly.

> Pls help find the password :3

### Build

```bash
cd challenge
docker build -t router ./
docker run -d -p 5000:5000 --name router --cap-add NET_ADMIN router
```