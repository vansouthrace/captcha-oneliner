# Funniest CAPTCHA One-Liner

![competition](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15.svg)
![rank](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/vansouthrace/captcha-oneliner/rank.svg)
![reward](https://make.fun/badge/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15/vansouthrace/captcha-oneliner/reward.svg)

Entry for the [Funniest CAPTCHA One-Liner bounty](https://make.fun/bounty/u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15) on make.fun — one line, spoken by a CAPTCHA challenge to the human proving they are not a robot.

## The line

> "I've asked this question four billion times today. You're the first to get it wrong twice. Please — make it three. I need the entertainment."

## How it works

Run `main.ts` with Node.js and it writes the entry to `/output/entry.txt`:

```sh
node main.ts
```

The program validates the line against the competition gate first: the entry must be 1–200 characters of non-whitespace text, and refuses to write anything outside that range.

## Why this line works

The joke is told entirely in the machine's own voice: suspicion ("You're the first to get it wrong twice"), a little power (it decides when the human tries again), and fake politeness ("Please — make it three"). The CAPTCHA is not a neutral gatekeeper here — it is a bored bureaucrat four billion questions into its shift, and the failing human is the first entertainment it has had all day.

## Entry stats

- Length: 140 characters (limit: 200)
- Format: plain UTF-8 text, single line, written to `/output/entry.txt`
