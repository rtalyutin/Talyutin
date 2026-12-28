"""Pack one 32 s ambience loop, a guard interval, then eleven footsteps from Sound."""

import subprocess
import sys
from pathlib import Path

import numpy as np
from scipy.io.wavfile import read, write
from scipy.signal import butter, sosfilt


def highpass(v, freq, hz):
    return sosfilt(butter(2, freq, "highpass", fs=hz, output="sos"), v, axis=0)


hz, samples = read(sys.argv[1])
assert samples.shape == (36 * hz, 2)
audio = highpass(samples.astype("f") * (10 ** (32 / 20) / 32768), 105, hz)
width = 4 * hz
t = np.linspace(0, np.pi / 2, width)[:, None]
loop = audio[width:].copy()
loop[-width:] = audio[-width:] * np.cos(t) + audio[:width] * np.sin(t)

fr, impacts = read(sys.argv[2])
assert fr == hz
impacts = highpass(impacts.astype("f").mean(axis=1) / 32768, 61, hz)
events = [loop, np.zeros((hz // 2, 2))]
for peak in [0.39, 1.29, 2.23, 3.12, 4.10, 5.09, 6.0, 6.91, 7.81, 8.69, 9.64]:
    start = int((peak - 0.068) * hz)
    sample = impacts[start : start + int(hz * 0.424)].copy()
    sample[: hz // 45] *= np.linspace(0, 1, hz // 45)
    sample[-hz // 8 :] *= np.linspace(1, 0, hz // 8) ** 1.5
    rms = np.mean(sample[: hz // 5] ** 2) ** 0.5
    sample = 0.55 * np.tanh(sample * 0.064 / (rms * 0.55))
    event = np.zeros_like(events[1])
    event[: len(sample)] = sample[:, None]
    events.append(event)

bank = np.concatenate(events).astype("f")
assert np.max(np.abs(bank)) < 1 and len(bank) == hz * 38
path = Path("work/garden/ambience.wav")
path.parent.mkdir(parents=True, exist_ok=True)
write(path, hz, bank)
subprocess.run(
    [
        "ffmpeg",
        "-v",
        "error",
        "-y",
        "-i",
        str(path),
        "-ar",
        "44100",
        "-b:a",
        "128k",
        "-map_metadata",
        "-1",
        "yaroslavl-walk/ultra/garden.mp3",
    ],
    check=True,
)
