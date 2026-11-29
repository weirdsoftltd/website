---
title: How to make custom slash commands in Discord without writing code
description: A practical walkthrough of building your own Discord slash commands, welcome messages and reaction roles with Custom Commands, starting with zero code.
date: "2026-11-04"
tag: Discord
---

Most Discord servers end up needing the same handful of things. A `/rules`
command so you stop pasting the rules by hand. A welcome message. Some way for
people to pick their own roles. Maybe a `/warn` for the mods.

You can build all of that yourself with a bot library and a server to host it
on. We have. It's a fun weekend project and a less fun thing to keep running
for two years.

So we built [Custom Commands](https://ccbot.app) for people who just want the
commands. Here's how to go from nothing to a working setup.

## 1. Invite the bot

Add Custom Commands to your server from the site. There's nothing to host and
no config file to edit. Once it's in, open the dashboard and pick your server.

## 2. Make your first slash command

Create a new slash command, give it a name (`rules`) and a short description,
and write the reply. Hit save.

That's it. The dashboard registers the command with Discord for you, so it
works in your server the moment you save. No redeploying, no waiting.

A good first set of commands for most servers:

- `/rules`, the rules, in an embed so they're easy to read
- `/links`, your website, socials and anything people keep asking for
- `/support`, where to go for help, and who to ping

The embed builder lets you set the title, colour, fields and images without
touching JSON.

## 3. Greet new members

Commands don't have to wait for someone to type them. Events run on their own.
Pick the **Member Join** event, choose a channel, and write a welcome message
that mentions the new member.

If you want to go one step further, combine it with a reaction role: post a
message in `#roles`, pick which emoji gives which role, and turn on "remove
roles on unreact". Members choose their own roles, and you never have to
assign them by hand again.

## 4. Describe it instead of building it

The newest part is Slushy, the built-in AI builder. You describe the command
in plain words and it builds it for you, using your real channels, roles and
emojis. Something like:

> Make /warn. Three warnings and they get timed out.

It fills in the form and writes the logic, and you can check every part of it
before you save. We use it a lot for the boring setup work.

## 5. Add real logic when you need it

At some point a server outgrows "reply with this text". You want XP, a daily
reward, a counter that remembers things.

That's where you can drop into code. Any command can run a few lines of
your own logic, with built-in databases and per-member memory one line away. You can
also connect your own MongoDB. You don't have to start there, but it's there
when the clicks run out.

## What it costs

There's a free plan with no card, which gives you 200 command runs a day.
That's plenty for a small server. Paid plans raise the limits and add things
like daily backups and running the bot under your own name and avatar. Check
[the plans page](https://ccbot.app) for current prices.

## Where to start

Don't try to build everything on day one. Make `/rules`, set up the welcome
message, add one reaction role. Then watch what people ask about in chat.
Every question someone asks twice is a command waiting to be made.
