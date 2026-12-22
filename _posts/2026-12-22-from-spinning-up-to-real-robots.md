---
layout: post
title: "From CartPole to Real Robots: Where to Go After Spinning Up"
categories: journal
tags: [robotics, reinforcement-learning, mujoco, isaac-lab, beginners]
image: from-spinning-up-to-real-robots.jpg
---

You got PPO running on `CartPole-v1`. Maybe you even trained `HalfCheetah-v5` to stop face-planting and sprint across the screen. It feels great — for about ten minutes.

Then the obvious robotics question hits you:

*"Okay, cool... now how do I make a real robot arm, a quadruped, a humanoid, or a tiny duck-shaped biped actually walk?"*

If you have been tempted to fork [Spinning Up](https://github.com/tkiethuynh/spinningup) and bolt Isaac Lab, ROS 2, and a pile of robot meshes onto it — pause for a second. I thought about doing the exact same thing, and then realized I didn't need to. Spinning Up is great *because* it stays small, readable, and focused on the core math. And the robotics community already built the next layer for you.

Here is a friendly, no-jargon map of where to go next.

## First: Why Spinning Up Stops Where It Does

Spinning Up teaches the timeless building blocks of continuous-control RL:

- **`PPO`** — the workhorse behind almost every modern walking robot demo you've seen online.
- **`SAC` and `TD3`** — sample-efficient off-policy algorithms that shine when every step of experience is expensive.
- **Reward-to-go, advantages, clipping, trust regions, and debugging silent bugs** (seriously, do Exercise 2.2 before touching hardware).

What it *intentionally* leaves out is the heavy engineering you need for real robots: running thousands of simulations in parallel on a GPU, normalizing observations, randomizing physics so your policy doesn't fall over on carpet, and keeping real servos from tearing themselves apart.

That's not a flaw — it just means Spinning Up is Chapter 1, not the whole book.

## The Best "Spinning Up for Robotics" Repos

![Roadmap diagram showing Spinning Up branching to MuJoCo Playground, Isaac Lab + RSL-RL, CleanRL, MicroDuck, Unitree, and LeRobot]({{ site.github.url }}/assets/img/rl-to-robotics-roadmap.svg)

You don't need to learn all of these. Think of this as a menu you can pick from based on the robot you actually care about.

### 1. Where do the simulated robots come from?
- **[`google-deepmind/mujoco_menagerie`](https://github.com/google-deepmind/mujoco_menagerie)** — This is the unofficial hardware store of robotics simulation. It has clean, ready-to-run MuJoCo models for real arms (Franka, UR, SO-101), quadrupeds (Unitree Go2), humanoids (Unitree G1), and dexterous hands.

### 2. Closest thing to "Spinning Up for real robots"
- **[`google-deepmind/mujoco_playground`](https://github.com/google-deepmind/mujoco_playground)** — If you only click one link from this post, make it this one. It pairs real robot models from Menagerie with fast GPU training in MuJoCo and clean, readable task definitions. You can go from "watching a quadruped stand up in sim" to understanding the whole training loop without wading through a massive codebase.

### 3. When you want massive GPU parallel training (NVIDIA RTX)
- **[`isaac-sim/IsaacLab`](https://github.com/isaac-sim/IsaacLab)** — The go-to platform when you want thousands of robots training side by side on a single GPU. It ships with ready-made tasks for Go2, ANYmal, G1, H1, and Franka arms.
- **[`leggedrobotics/rsl_rl`](https://github.com/leggedrobotics/rsl_rl)** — The lightweight, readable PyTorch PPO library that powers a lot of Isaac Lab's locomotion demos. If you can read `ppo.py` in Spinning Up, you can read `rsl_rl`.
- **[`fan-ziqi/robot_lab`](https://github.com/fan-ziqi/robot_lab)** — A clean community extension on top of Isaac Lab if you want focused locomotion examples for popular real quadrupeds and humanoids.

### 4. Bridges for the "missing tricks"
- **[`vwxyzjn/cleanrl`](https://github.com/vwxyzjn/cleanrl)** — Still single-file, still heavily readable like Spinning Up, except it includes the practical RL tricks people use in real experiments (vectorized environments, observation/reward normalization, value clipping). Great reading if you ever wonder *why* your own PPO gets stuck.

### 5. Fun, real-world robot communities
- **Mini-bipeds / MicroDuck:** **[`apirrone/Open_Duck_Playground`](https://github.com/apirrone/Open_Duck_Playground)** and **[`pollen-robotics/Open_Duck_Mini`](https://github.com/pollen-robotics/Open_Duck_Mini)** are awesome if you want to train a cute, affordable biped in MuJoCo and actually deploy the policy on real hardware.
- **Unitree robots:** **[`unitreerobotics/unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab)** (and `unitree_rl_gym`) give you straightforward sim-to-real starting points for Unitree quadrupeds and humanoids.
- **Low-cost robot arms:** **[`huggingface/lerobot`](https://github.com/huggingface/lerobot)** is worth knowing because for manipulation (picking up a mug, folding cloth), *imitation learning* (learning from human demos with ACT, Diffusion Policy, or VLAs) is often much easier than pure RL.

## What Actually Changes on Real Hardware?

![Side-by-side comparison of Spinning Up learning simulation versus real robot sim-to-real deployment]({{ site.github.url }}/assets/img/sim-to-real-gap.svg)

Going from `HalfCheetah-v5` to a physical robot feels intimidating until you realize the gap mostly comes down to a handful of practical habits:

1. **Speed:** Real training uses **parallel simulation** — 1,000+ robots tripping and learning at once on your GPU, instead of one robot on a CPU loop.
2. **Scale:** Neural networks hate wildly different input units. Normalizing observations and rewards stops your policy from saturating.
3. **Imperfect physics (domain randomization):** Real floors are slippery, real batteries sag, and real screws weigh a little more than the CAD file says. Randomizing friction, mass, and push forces during training teaches the robot to stay balanced when reality disagrees with the simulator.
4. **Delay & safety:** Real sensors and motors are slightly late. Adding small action/observation delays in sim — and setting hard joint/torque limits on the robot — saves you a lot of broken gears.

## A Simple Beginner Roadmap

![Three-step beginner roadmap: Weekend 1 Core Loop, Week 2 Real Robot in Sim, Next Tweak and Deploy]({{ site.github.url }}/assets/img/rl-beginner-path.svg)

If you're just getting started, don't try to install everything in one night. Do it in three small steps:

1. **Weekend 1 — Understand the core loop.** Run `ppo` on `CartPole-v1` and `sac` on `Pendulum-v1` in [Spinning Up](https://github.com/tkiethuynh/spinningup). Read `ppo.py` top to bottom once. It's only ~400 lines.
2. **Week 2 — Move to a real robot in sim.** Pick **either** `mujoco_playground` (if you like clean MuJoCo) **or** `IsaacLab` + `rsl_rl` (if you have an RTX GPU), and train one existing quadruped or biped task without changing anything yet.
3. **Next project — Tweak one thing at a time.** Change the reward, add a bit of friction randomization, or try a smaller robot like Open Duck Mini. Watch how the robot's behavior shifts. That's when RL really starts to click.

You already have the hardest part out of the way if you understand the basic math in Spinning Up. Everything after that is just physics, patience, and keeping your fingers clear of the moving joints.
