---
layout: post
title: "From CartPole to Real Robots: Where to Go After Spinning Up"
categories: journal
tags: [robotics, reinforcement-learning, mujoco, isaac-lab, beginners]
image: from-spinning-up-to-real-robots.jpg
---

You finished [Spinning Up](https://github.com/tkiethuynh/spinningup) on `CartPole-v1` and `HalfCheetah-v5` and now want to train real robots — arms, quadrupeds, humanoids, or mini-bipeds. Here are the open-source repos to jump into next, plus what changes when moving from toy environments to hardware.

## The Best Repos to Use Next

![Roadmap diagram showing Spinning Up branching to MuJoCo Playground, Isaac Lab + RSL-RL, CleanRL, MicroDuck, Unitree, and LeRobot]({{ site.github.url }}/assets/img/rl-to-robotics-roadmap.svg)

### Real robot models
- **[`google-deepmind/mujoco_menagerie`](https://github.com/google-deepmind/mujoco_menagerie)** — Ready-to-run MuJoCo models for real arms (Franka, UR, SO-101), quadrupeds (Unitree Go2), humanoids (Unitree G1), and dexterous hands.

### MuJoCo RL with real robots
- **[`google-deepmind/mujoco_playground`](https://github.com/google-deepmind/mujoco_playground)** — Clean, self-contained tasks built on Menagerie models with fast GPU training and sim-to-real examples.

### Large-scale GPU training (NVIDIA RTX)
- **[`isaac-sim/IsaacLab`](https://github.com/isaac-sim/IsaacLab)** — Train thousands of robots in parallel on a single GPU. Includes tasks for Go2, ANYmal, G1, H1, and Franka arms.
- **[`leggedrobotics/rsl_rl`](https://github.com/leggedrobotics/rsl_rl)** — Minimal, readable PyTorch PPO used across Isaac Lab locomotion demos.
- **[`fan-ziqi/robot_lab`](https://github.com/fan-ziqi/robot_lab)** — Community Isaac Lab extension with focused real-robot locomotion configs.

### Single-file RL with production tricks
- **[`vwxyzjn/cleanrl`](https://github.com/vwxyzjn/cleanrl)** — Single-file implementations that add vectorized environments, observation/reward normalization, and value clipping.

### Robot-specific projects
- **MicroDuck / mini-bipeds:** **[`apirrone/Open_Duck_Playground`](https://github.com/apirrone/Open_Duck_Playground)** and **[`pollen-robotics/Open_Duck_Mini`](https://github.com/pollen-robotics/Open_Duck_Mini)**.
- **Unitree quadrupeds & humanoids:** **[`unitreerobotics/unitree_rl_lab`](https://github.com/unitreerobotics/unitree_rl_lab)** (and `unitree_rl_gym`).
- **Low-cost arms (imitation learning):** **[`huggingface/lerobot`](https://github.com/huggingface/lerobot)** — ACT, Diffusion Policy, and VLAs for arms like SO-100/SO-101 and Aloha.

## What Changes on Real Hardware

![Side-by-side comparison of Spinning Up learning simulation versus real robot sim-to-real deployment]({{ site.github.url }}/assets/img/sim-to-real-gap.svg)

1. **Parallel simulation:** Train 1,000+ robots at once on a GPU instead of one environment on CPU.
2. **Normalization:** Normalize observations and rewards to keep gradients stable.
3. **Domain randomization:** Randomize friction, mass, and external pushes so policies handle real-world mismatch.
4. **Delay & limits:** Add small sensor/action delays in sim and enforce joint/torque limits on hardware.

## Beginner Roadmap

![Three-step beginner roadmap: Weekend 1 Core Loop, Week 2 Real Robot in Sim, Next Tweak and Deploy]({{ site.github.url }}/assets/img/rl-beginner-path.svg)

1. **Weekend 1:** Run `ppo` on `CartPole-v1` and `sac` on `Pendulum-v1` in [Spinning Up](https://github.com/tkiethuynh/spinningup), then read `ppo.py` once.
2. **Week 2:** Pick **`mujoco_playground`** (MuJoCo) or **`IsaacLab` + `rsl_rl`** (RTX GPU) and run one stock robot task as-is.
3. **Next:** Change one thing at a time — reward term, friction randomization, or a small robot like Open Duck Mini.
