---
layout: post
title: "Modernized Spinning Up in Deep RL (v0.3.0)"
categories: journal
tags: [reinforcement-learning, pytorch, tensorflow, gymnasium]
image: spinning-up.png
---

OpenAI's **Spinning Up in Deep RL** remains one of the clearest educational codebases for bridging reinforcement learning theory to working Python. However, the original 2018 repository targeted Python 3.6, legacy `gym`, and TensorFlow 1.

**[Spinning Up in Deep RL (Modernized) — `v0.3.0`](https://github.com/tkiethuynh/spinningup)** brings the curriculum to **Python 3.10–3.13**, **Gymnasium (`>=1.0.0`)** (open-source MuJoCo `v5`, Box2D, and bundled `ale-py` Atari), **PyTorch 2.10**, and **TensorFlow 2.20 / Keras 3** while preserving OpenAI's short, standalone, heavily annotated algorithm files.

- **Repository**: [`github.com/tkiethuynh/spinningup`](https://github.com/tkiethuynh/spinningup) (Release [`v0.3.0`](https://github.com/tkiethuynh/spinningup/releases/tag/v0.3.0))
- **Documentation**: [`tkiethuynh.github.io/spinningup/`](https://tkiethuynh.github.io/spinningup/)

## What Was Modernized

- **True Gymnasium Termination vs. Truncation Semantics**: All 12 algorithms, `pg_math` tutorials, and exercises separate `terminated` from `truncated`, bootstrapping $V(s_T)$ and $Q_{\text{targ}}$ on horizon cutoffs instead of zeroing future value.
- **Symmetric PyTorch & TensorFlow 2 Implementations**: Complete `vpg`, `trpo`, `ppo`, `ddpg`, `td3`, and `sac` implementations in both frameworks—including newly added `trpo_pytorch` and `tf2/pg_math` starter scripts (`1_simple_pg.py`, `2_rtg_pg.py`)—with `.pt` and `.keras` checkpoint save/load parity.
- **Lazy Backends & Aligned CUDA 12 / cuDNN 9**: PEP 562 lazy exports keep `[pytorch]` and `[tf2]` installs independent, while `[all]` runs both backends on the same GPU (`RTX 3070` verified) with automatic MPI rank GPU sharding.
- **35-Test Suite & Zero-Warning Docs**: Verified across on/off-policy algorithms, MPI synchronization, Box2D (`LunarLander-v3`), Atari (`ALE/Pong-v5`), and seeded MuJoCo `v5` convergence.

## Quickstart

```bash
git clone https://github.com/tkiethuynh/spinningup.git
cd spinningup
pip install -e ".[pytorch]"

# Run PPO on CartPole-v1 or MuJoCo Walker2d-v5
python -m spinup.run ppo --env CartPole-v1 --exp_name hello_ppo
python -m spinup.run plot data/hello_ppo
```
