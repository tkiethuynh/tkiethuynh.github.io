---
layout: post
title: "Modernized Spinning Up in Deep RL (v0.3.3)"
categories: journal
tags: [reinforcement-learning, pytorch, tensorflow, gymnasium]
image: spinning-up.png
---

OpenAI's **Spinning Up in Deep RL** remains one of the clearest educational codebases for bridging reinforcement learning theory to working Python. However, the original 2018 repository targeted Python 3.6, legacy `gym`, and TensorFlow 1.

**[Spinning Up in Deep RL (Modernized) — `v0.3.3`](https://github.com/tkiethuynh/spinningup)** brings the curriculum to **Python 3.10–3.13**, **Gymnasium (`>=1.0.0`)** (open-source MuJoCo `v5`, Box2D, and bundled `ale-py` Atari), **PyTorch 2.10**, and **TensorFlow 2.20 / Keras 3** while preserving OpenAI's short, standalone, heavily annotated algorithm files.

- **Repository**: [`github.com/tkiethuynh/spinningup`](https://github.com/tkiethuynh/spinningup) (Latest release: [`v0.3.3`](https://github.com/tkiethuynh/spinningup/releases/tag/v0.3.3))
- **Documentation**: [`tkiethuynh.github.io/spinningup/`](https://tkiethuynh.github.io/spinningup/)

## What Was Modernized

- **True Gymnasium Termination vs. Truncation Semantics**: All 12 algorithms, `pg_math` tutorials, and exercises separate `terminated` from `truncated`, bootstrapping $V(s_T)$ and $Q_{\text{targ}}$ on horizon cutoffs instead of zeroing future value.
- **Symmetric PyTorch & TensorFlow 2 Implementations**: Complete `vpg`, `trpo`, `ppo`, `ddpg`, `td3`, and `sac` implementations in both frameworks—including newly added `trpo_pytorch` and `tf2/pg_math` starter scripts (`1_simple_pg.py`, `2_rtg_pg.py`)—with `.pt` and `.keras` checkpoint save/load parity.
- **Lazy Backends & Aligned CUDA 12 / cuDNN 9**: PEP 562 lazy exports keep `[pytorch]` and `[tf2]` installs independent, while `[all]` runs both backends on the same GPU (`RTX 3070` verified) with automatic MPI rank GPU sharding.
- **35-Test Suite & Zero-Warning Docs**: Verified across on/off-policy algorithms, MPI synchronization, Box2D (`LunarLander-v3`), Atari (`ALE/Pong-v5`), and seeded MuJoCo `v5` convergence. Optional TF2 imports are guarded so `pytest -v test/` passes cleanly on `[pytorch]`-only installs.

## Updates Since `v0.3.0` (`v0.3.1`–`v0.3.3`)

- **OpenMPI & Headless Fixes (`v0.3.1`–`v0.3.2`)**: Disabled the `hwloc` X11 GL probe before `MPI_Init` to prevent hangs, added headless `--save_video` (GIF) and `--savefig` (PNG) workflows, and fixed environment reconstruction and plot/CLI bugs.
- **Algorithm & Checkpoint Fixes (`v0.3.3`)**:
  - Materialized `q_params = list(itertools.chain(...))` in PyTorch **TD3**, **SAC**, and Exercise 1.3 so Q-networks actually freeze during policy updates.
  - Moved `logger.save_state()` **after** `update()` in on-policy algorithms (`vpg`, `trpo`, `ppo` in both PyTorch and TF2) so checkpoints include the epoch's final update.
  - Clamped `np.dot(x, hvp(x))` at `0.0` before `np.sqrt(...)` in TRPO step-size computation.
  - Wrapped `active_env.render()` on subsequent resets in `test_policy.py`, added `estimator` validation in `plot.py`, and fixed multi-dimensional diagonal Gaussian `entropy()` in Exercise 1.2.
- **Docker / Dev Container & Doc Sync (`v0.3.3`)**: Added optional `Dockerfile`, `.dockerignore`, and `.devcontainer/devcontainer.json`, synced RST docs (`trpo.rst`, `exercises.rst`, `saving_and_loading.rst`, `rl_intro3.rst`, `extra_tf_pg_implementation.rst`), and expanded the README with a **Suggested Study Path** and **Scope & Intentionally Omitted Tricks**.

## Quickstart

```bash
git clone https://github.com/tkiethuynh/spinningup.git
cd spinningup
pip install -e ".[pytorch]"

# Run PPO on CartPole-v1 (defaults to --device cpu, fastest for small MLPs)
python -m spinup.run ppo --env CartPole-v1 --exp_name hello_ppo

# Over headless SSH, export plots and videos directly
python -m spinup.run test_policy data/hello_ppo/hello_ppo_s0 --save_video videos/hello_ppo
python -m spinup.run plot data/hello_ppo --savefig data/hello_ppo/performance.png
```

For a zero-setup environment without installing OpenMPI locally, use the included **Docker** image or VS Code **Dev Container**:

```bash
docker build -t spinningup .
docker run --rm -it -v "$PWD/data:/workspace/data" spinningup \
  python -m spinup.run ppo --env CartPole-v1 --exp_name docker_ppo --epochs 10
```

> **Tip (CPU-only laptop install):** Install CPU PyTorch first to avoid pulling CUDA wheels: `pip install torch==2.10.0 --index-url https://download.pytorch.org/whl/cpu && pip install -e .`

## Suggested Study Path

1. **Policy gradient basics**: `1_simple_pg.py` → `2_rtg_pg.py` (`CartPole-v1` climbs from ~20 toward ~400–500 over 50 epochs).
2. **On-policy actor-critic**: `vpg` → `ppo` → `trpo`.
3. **Off-policy continuous control**: `ddpg` → `td3` → `sac` (`HalfCheetah-v5` or `Pendulum-v1`).
4. **Hands-on exercises**: Problem Set 1 (`exercise1_1.py` → `1_2` → `1_3`) and Problem Set 2 (`exercise2_2.py`, debugging a silent DDPG bug).

Finished the curriculum? Check out [From CartPole to Real Robots: Where to Go After Spinning Up](/from-spinning-up-to-real-robots) for MuJoCo Playground, Isaac Lab, CleanRL, and hardware deployment.
