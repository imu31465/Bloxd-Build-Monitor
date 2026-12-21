export const id = 343;
export const ids = [343];
export const modules = {
  43780: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => vj
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk);
    const wk = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Tk = 3e3;

    function ck(kk) {
      return kk.down && kk.inPlay && !kk.bound
    }

    function yk(kk, Rk) {
      let jk = 0,
        rk = kk.length;
      for (; jk < rk;) {
        const Yk = jk + rk >> 1;
        kk[Yk].atMs <= Rk ? jk = Yk + 1 : rk = Yk
      }
      return jk - 1
    }

    function Uk(kk) {
      let {
        code: Rk,
        unbound: jk
      } = kk;
      return `${Rk}:${jk}`
    }

    function Ak(kk, Rk) {
      return Rk[1] - kk[1] || (kk[0] < Rk[0] ? -1 : 1)
    }
    const Ck = {
      Mouse1: "Left click",
      Mouse2: "Middle click",
      Mouse3: "Right click",
      Mouse4: "Back button",
      Mouse5: "Forward button",
      Space: "Space",
      Escape: "Esc",
      ShiftLeft: "Shift",
      ShiftRight: "Right Shift",
      ControlLeft: "Ctrl",
      ControlRight: "Right Ctrl",
      AltLeft: "Alt",
      AltRight: "Right Alt",
      MetaLeft: "Meta",
      MetaRight: "Right Meta",
      ArrowUp: "\u2191",
      ArrowDown: "\u2193",
      ArrowLeft: "\u2190",
      ArrowRight: "\u2192",
      Minus: "-",
      Equal: "=",
      BracketLeft: "[",
      BracketRight: "]",
      Backslash: "\\",
      IntlBackslash: "\\",
      Semicolon: ";",
      Quote: "'",
      Backquote: "`",
      Comma: ",",
      Period: ".",
      Slash: "/",
      Unidentified: "Another key"
    };

    function Ek(kk) {
      var Rk;
      const jk = Ck[kk];
      if (void 0 !== jk) return jk;
      const rk = null !== (Rk = /^(?:Key|Digit)(.)$/.exec(kk)) && void 0 !== Rk ? Rk : /^Numpad(.+)$/.exec(kk);
      return null !== rk ? kk.startsWith("Numpad") ? `Num ${rk[1]}` : rk[1] : kk
    }
    const Gk = 250,
      Lk = 60;
    var Dk = jk(1413);
    const bk = 6;

    function Bk(kk) {
      const Rk = Math.max(0, Math.floor(kk / 1e3)),
        jk = Math.floor(Rk / 3600),
        rk = Math.floor(Rk % 3600 / 60),
        Yk = String(Rk % 60).padStart(2, "0");
      return jk > 0 ? `${jk}:${String(rk).padStart(2,"0")}:${Yk}` : `${rk}:${Yk}`
    }

    function Ik(kk, Rk) {
      return getComputedStyle(kk).getPropertyValue(Rk).trim()
    }

    function dk(kk, Rk) {
      switch (kk.kind) {
        case "note":
          return kk.label;
        case "hidden":
          return Rk.tabHidden;
        default:
          return Rk[kk.kind]
      }
    }

    function lk(kk) {
      let {
        draw: Rk,
        className: jk
      } = kk;
      const Yk = (0, rk.useRef)(null);
      return (0, rk.useEffect)((() => {
        const kk = Yk.current,
          jk = kk.getContext("2d");
        if (null === Rk || null === jk) return;
        const {
          clientWidth: rk,
          clientHeight: Qk
        } = kk, wk = window.devicePixelRatio;
        kk.width = Math.round(rk * wk), kk.height = Math.round(Qk * wk), jk.setTransform(wk, 0, 0, wk, 0, 0), Rk(jk, rk, Qk, kk)
      }), [Rk]), (0, Dk.jsx)("canvas", {
        ref: Yk,
        className: jk
      })
    }

    function Sk(kk) {
      let {
        controller: Rk,
        frames: jk,
        input: Yk,
        markers: Qk,
        inactiveRanges: wk,
        videoGaps: yk,
        labels: Uk
      } = kk;
      const {
        timeline: Ck
      } = Rk, Sk = (0, rk.useRef)(null), [qk, nk] = (0, rk.useState)(0), [Kk, ak] = (0, rk.useState)(null), pk = (0, rk.useRef)(null), zk = Math.max(1, Ck.durationMs);
      ! function(kk, Rk, jk) {
        (0, rk.useEffect)((() => {
          let rk = 0,
            Yk = NaN;
          const Qk = () => {
            var wk;
            rk = requestAnimationFrame(Qk);
            const Tk = (null !== (wk = Rk.current) && void 0 !== wk ? wk : kk.getPositionMs()) / Math.max(1, kk.timeline.durationMs) * 100;
            Tk !== Yk && (Yk = Tk, jk.current.style.setProperty("--brv-position", `${Tk}%`))
          };
          return Qk(), () => {
            cancelAnimationFrame(rk)
          }
        }), [kk])
      }(Rk, pk, Sk), (0, rk.useEffect)((() => {
        const kk = Sk.current,
          Rk = new ResizeObserver((() => {
            nk(kk.clientWidth)
          }));
        return Rk.observe(kk), () => {
          Rk.disconnect()
        }
      }), []);
      const Fk = (0, rk.useMemo)((() => 0 === qk ? null : function(kk, Rk, jk) {
          const rk = Math.max(1, Math.min(jk, Math.floor(Rk.durationMs / Gk))),
            Yk = Rk.durationMs / rk,
            Qk = new Array(rk).fill(0);
          for (const wk of kk) Rk.contains(wk.atMs) && Qk[Math.min(rk - 1, Math.floor(Rk.toPosition(wk.atMs) / Yk))]++;
          return {
            bucketMs: Yk,
            fps: Qk.map((kk => 0 === kk ? null : 1e3 * kk / Yk))
          }
        }(jk, Ck, Math.round(qk))), [jk, Ck, qk]),
        Hk = Rk.lowFps,
        Zk = (0, rk.useMemo)((() => null === Fk ? null : (kk, Rk, jk, rk) => {
          ! function(kk, Rk, jk, rk, Yk, Qk) {
            kk.clearRect(0, 0, jk, rk);
            const wk = jk / Rk.fps.length;
            Rk.fps.forEach(((Rk, jk) => {
              if (null === Rk) return;
              const Tk = Math.max(1, Math.min(Rk, Lk) / Lk * rk);
              kk.fillStyle = Rk < Yk ? Qk.lowFps : Qk.fps, kk.fillRect(jk * wk, rk - Tk, Math.max(1, wk), Tk)
            }))
          }(kk, Fk, Rk, jk, Hk, {
            fps: Ik(rk, "--brv-fps"),
            lowFps: Ik(rk, "--brv-low-fps")
          })
        }), [Fk, Hk]),
        tk = (0, rk.useMemo)((() => {
          if (0 === qk || !Yk.inputRecorded) return null;
          const kk = function(kk, Rk, jk) {
            const rk = Math.max(1, Rk.durationMs) / jk,
              Yk = new Array(jk).fill(0),
              Qk = new Array(jk).fill(0);
            for (const wk of kk) {
              if (!wk.down || !Rk.contains(wk.atMs)) continue;
              const kk = Math.min(jk - 1, Math.floor(Rk.toPosition(wk.atMs) / rk));
              Yk[kk]++, ck(wk) && Qk[kk]++
            }
            return {
              presses: Yk,
              unbound: Qk
            }
          }(Yk.keys, Ck, Math.max(1, Math.round(qk)));
          return (Rk, jk, rk, Yk) => {
            ! function(kk, Rk, jk, rk, Yk) {
              kk.clearRect(0, 0, jk, rk);
              const Qk = jk / Rk.presses.length;
              Rk.presses.forEach(((jk, wk) => {
                if (0 === jk) return;
                const Tk = Rk.unbound[wk] > 0;
                kk.globalAlpha = Tk ? 1 : Math.min(1, .35 + .15 * jk), kk.fillStyle = Tk ? Yk.unbound : Yk.presses, kk.fillRect(wk * Qk, 0, Math.max(Tk ? 2 : 1, Qk), rk)
              })), kk.globalAlpha = 1
            }(Rk, kk, jk, rk, {
              presses: Ik(Yk, "--brv-key-press"),
              unbound: Ik(Yk, "--brv-key-unbound")
            })
          }
        }), [Yk, Ck, qk]),
        Xk = (0, rk.useMemo)((() => function(kk) {
          const Rk = [];
          for (const rk of kk) {
            var jk;
            if (!ck(rk)) continue;
            let kk = Rk.at(-1);
            (void 0 === kk || rk.atMs - kk.endMs > Tk) && (kk = {
              startMs: rk.atMs,
              endMs: rk.atMs,
              counts: new Map
            }, Rk.push(kk)), kk.endMs = rk.atMs, kk.counts.set(rk.code, (null !== (jk = kk.counts.get(rk.code)) && void 0 !== jk ? jk : 0) + 1)
          }
          return Rk.map((kk => {
            let {
              startMs: Rk,
              endMs: jk,
              counts: rk
            } = kk;
            return {
              startMs: Rk,
              endMs: jk,
              keys: [...rk].sort(Ak)
            }
          }))
        }(Yk.keys.filter((kk => Ck.contains(kk.atMs))))), [Yk.keys, Ck]),
        xk = kk => Ck.toPosition(kk) / zk * 100,
        Jk = kk => xk(kk) / 100 * qk,
        Nk = kk => {
          const Rk = Sk.current.getBoundingClientRect();
          return {
            px: kk - Rk.left,
            positionMs: Math.max(0, Math.min(Rk.width, kk - Rk.left)) / Rk.width * zk
          }
        },
        vk = null === Kk || 0 === qk ? null : {
          px: Kk,
          positionMs: Math.max(0, Math.min(qk, Kk)) / qk * zk
        },
        fk = null === vk || null === Fk ? null : function(kk, Rk) {
          const jk = Math.max(0, Math.min(kk.fps.length - 1, Math.floor(Rk / kk.bucketMs))),
            rk = kk.fps[jk];
          return null === rk ? null : Math.round(rk)
        }(Fk, vk.positionMs),
        ik = null !== vk && yk.some((kk => vk.px >= Jk(kk.startMs) && vk.px < Jk(kk.endMs))),
        Vk = null === vk ? void 0 : Qk.find((kk => {
          var Rk;
          return vk.px >= Jk(kk.atMs) - bk && vk.px <= Jk(null !== (Rk = kk.endMs) && void 0 !== Rk ? Rk : kk.atMs) + bk
        })),
        sk = null === vk ? void 0 : Xk.find((kk => vk.px >= Jk(kk.startMs) - bk && vk.px <= Jk(kk.endMs) + bk));
      return (0, Dk.jsxs)("div", {
        ref: Sk,
        className: Yk.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: kk => {
          kk.currentTarget.setPointerCapture(kk.pointerId);
          const Rk = Nk(kk.clientX);
          ak(Rk.px), pk.current = Rk.positionMs
        },
        onPointerMove: kk => {
          const Rk = Nk(kk.clientX);
          ak(Rk.px), null !== pk.current && (pk.current = Rk.positionMs)
        },
        onPointerUp: kk => {
          null !== pk.current && (Rk.seekToPosition(Nk(kk.clientX).positionMs), pk.current = null)
        },
        onPointerCancel: () => {
          pk.current = null, ak(null)
        },
        onPointerLeave: () => {
          ak(null)
        },
        children: [(0, Dk.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Dk.jsx)(lk, {
            draw: Zk,
            className: "brv-seekbar-canvas"
          }), wk.map((kk => {
            const Rk = xk(kk.startMs);
            return (0, Dk.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Rk}%`,
                width: xk(kk.endMs) - Rk + "%"
              }
            }, kk.startMs)
          })), yk.map((kk => {
            const Rk = xk(kk.startMs);
            return (0, Dk.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Rk}%`,
                width: xk(kk.endMs) - Rk + "%"
              }
            }, kk.startMs)
          })), (0, Dk.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== vk && (0, Dk.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: vk.px
            }
          })]
        }), Yk.inputRecorded && (0, Dk.jsx)(lk, {
          draw: tk,
          className: "brv-seekbar-input"
        }), (0, Dk.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Qk.map(((kk, Rk) => {
            var jk;
            const rk = xk(kk.atMs),
              Yk = void 0 !== kk.endMs;
            return (0, Dk.jsx)("div", {
              className: `brv-marker brv-marker-${kk.kind}${Yk?" brv-marker-range":""}`,
              style: {
                left: `${rk}%`,
                width: Yk ? xk(null !== (jk = kk.endMs) && void 0 !== jk ? jk : kk.atMs) - rk + "%" : void 0
              }
            }, Rk)
          }))
        }), (0, Dk.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== vk && (0, Dk.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: vk.px
          },
          children: [Bk(vk.positionMs), null !== fk && ` \xb7 ${Uk.fps(fk)}`, void 0 !== Vk && ` \xb7 ${dk(Vk,Uk)}`, ik && ` \xb7 ${Uk.videoGap}`, void 0 !== sk && ` \xb7 ${Uk.unboundKeys((uk=sk.keys,uk.map((kk=>{let[Rk,jk]=kk;return jk>1?`${Ek(Rk)} \xd7${jk}`:Ek(Rk)})).join(", ")))}`]
        })]
      });
      var uk
    }
    var qk = jk(7303),
      nk = jk(1528),
      Kk = jk(7029),
      ak = jk(1982),
      pk = jk(1970),
      zk = jk(1867),
      Fk = jk(9582),
      Hk = jk(8077),
      Zk = jk(8074);
    const tk = [.5, 1, 2, 4, 8, 16];
    var Xk = jk(43785);

    function xk(kk) {
      const Rk = kk.filter((kk => kk.endMs > kk.startMs)).sort(((kk, Rk) => kk.startMs - Rk.startMs)),
        jk = [];
      for (const rk of Rk) {
        const kk = jk.at(-1);
        void 0 !== kk && rk.startMs <= kk.endMs ? kk.endMs = Math.max(kk.endMs, rk.endMs) : jk.push({
          ...rk
        })
      }
      return jk
    }
    class Jk {
      constructor(kk) {
        this.AC = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.AC = xk(kk), this.positionStarts = [];
        let Rk = 0;
        for (const jk of this.AC) this.positionStarts.push(Rk), Rk += jk.endMs - jk.startMs;
        this.durationMs = Rk
      }
      get startMs() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.AC[0]) || void 0 === Rk ? void 0 : Rk.startMs) && void 0 !== kk ? kk : 0
      }
      get endMs() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.AC.at(-1)) || void 0 === Rk ? void 0 : Rk.endMs) && void 0 !== kk ? kk : 0
      }
      toPosition(kk) {
        for (let Rk = 0; Rk < this.AC.length; Rk++) {
          const jk = this.AC[Rk];
          if (kk < jk.endMs) return this.positionStarts[Rk] + Math.max(0, kk - jk.startMs)
        }
        return this.durationMs
      }
      toTime(kk) {
        const Rk = Math.max(0, Math.min(this.durationMs, kk));
        for (let jk = this.AC.length - 1; jk >= 0; jk--)
          if (Rk >= this.positionStarts[jk]) return this.AC[jk].startMs + (Rk - this.positionStarts[jk]);
        return this.startMs
      }
      contains(kk) {
        return this.AC.some((Rk => kk >= Rk.startMs && kk < Rk.endMs))
      }
      nextPlayableTime(kk) {
        for (const Rk of this.AC) {
          if (kk < Rk.startMs) return Rk.startMs;
          if (kk < Rk.endMs) return kk
        }
        return null
      }
    }

    function Nk(kk) {
      return [...kk].sort(((kk, Rk) => kk.startMs - Rk.startMs))
    }

    function vk(kk, Rk) {
      let jk = 1 / 0,
        rk = -1 / 0;
      const Yk = kk => {
        jk = Math.min(jk, kk), rk = Math.max(rk, kk)
      };
      for (const Qk of [...kk.videoSegments, ...kk.telemetryChunks]) Yk(Qk.startMs), Yk(Qk.endMs);
      for (const Qk of kk.domEvents) Yk(Rk.toEpoch(Qk.timestamp));
      return jk < rk ? {
        startMs: jk,
        endMs: rk
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class fk {
      constructor(kk, Rk) {
        this.wallNowMs = Rk, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = kk, this.anchorWallMs = Rk()
      }
      get playing() {
        return this.playingState
      }
      get speed() {
        return this.speedState
      }
      timeMs() {
        return this.timeAtWall(this.wallNowMs())
      }
      timeAtWall(kk) {
        return this.playingState ? this.anchorTimeMs + (kk - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(kk) {
        this.anchorTimeMs = kk, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(kk) {
        this.reanchor(), this.speedState = kk
      }
      reanchor() {
        const kk = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(kk), this.anchorWallMs = kk
      }
    }
    const ik = "bloxd-clock";
    class Vk {
      constructor(kk) {
        this.samples = void 0, this.samples = [];
        for (const jk of kk) {
          var Rk;
          const kk = jk.data;
          jk.type === Xk.e.Custom && (null === kk || void 0 === kk ? void 0 : kk.tag) === ik && "number" === typeof(null === (Rk = kk.payload) || void 0 === Rk ? void 0 : Rk.epochMs) && this.samples.push({
            domMs: jk.timestamp,
            offsetMs: kk.payload.epochMs - jk.timestamp
          })
        }
        this.samples.sort(((kk, Rk) => kk.domMs - Rk.domMs))
      }
      toEpoch(kk) {
        return kk + this.offsetAtDom(kk)
      }
      toDom(kk) {
        return kk - this.offsetAtDom(kk)
      }
      offsetAtDom(kk) {
        var Rk, jk;
        let rk = 0,
          Yk = this.samples.length - 1;
        for (; rk < Yk;) {
          const Rk = Math.ceil((rk + Yk) / 2);
          this.samples[Rk].domMs <= kk ? rk = Rk : Yk = Rk - 1
        }
        return null !== (Rk = null === (jk = this.samples[rk]) || void 0 === jk ? void 0 : jk.offsetMs) && void 0 !== Rk ? Rk : 0
      }
    }
    const sk = new Set([Xk.f.MouseMove, Xk.f.MouseInteraction, Xk.f.Scroll, Xk.f.Input, Xk.f.TouchMove, Xk.f.Drag]),
      uk = "bloxd-active",
      Pk = "player_death",
      mk = "error",
      hk = {
        $exception: "error",
        [mk]: "error",
        death: "death",
        [Pk]: "death"
      };

    function gk(kk, Rk, jk) {
      return function(kk, Rk) {
        const jk = [];
        for (const rk of kk) {
          let kk = rk.startMs;
          for (const Yk of Rk) Yk.endMs <= kk || Yk.startMs >= rk.endMs || (Yk.startMs > kk && jk.push({
            startMs: kk,
            endMs: Yk.startMs
          }), kk = Math.max(kk, Yk.endMs));
          kk < rk.endMs && jk.push({
            startMs: kk,
            endMs: rk.endMs
          })
        }
        return jk
      }(function(kk) {
        const Rk = [];
        for (const jk of kk) {
          const kk = Rk.at(-1);
          void 0 !== kk && jk.atMs - kk.endMs <= 5e3 ? kk.endMs = jk.atMs : Rk.push({
            startMs: jk.atMs,
            endMs: jk.atMs
          })
        }
        return Rk
      }(kk), xk([...Rk, ...jk])).filter((kk => kk.endMs - kk.startMs >= 1e3))
    }

    function ek(kk) {
      var Rk, jk, rk;
      return kk.type === Xk.e.IncrementalSnapshot ? sk.has(null !== (jk = null === (rk = kk.data) || void 0 === rk ? void 0 : rk.source) && void 0 !== jk ? jk : -1) : kk.type === Xk.e.Custom && (null === (Rk = kk.data) || void 0 === Rk ? void 0 : Rk.tag) === uk
    }
    const Wk = {
        [Xk.j.MouseDown]: "mouse",
        [Xk.j.TouchStart]: "touch"
      },
      Ok = {
        [Xk.j.MouseUp]: "mouse",
        [Xk.j.TouchEnd]: "touch",
        [Xk.j.TouchCancel]: "touch"
      };

    function Mk(kk) {
      var Rk, jk;
      const rk = kk.data;
      if (kk.type !== Xk.e.IncrementalSnapshot || (null === rk || void 0 === rk ? void 0 : rk.source) !== Xk.f.MouseInteraction) return null;
      const Yk = Wk[null !== (Rk = rk.type) && void 0 !== Rk ? Rk : -1],
        Qk = null !== Yk && void 0 !== Yk ? Yk : Ok[null !== (jk = rk.type) && void 0 !== jk ? jk : -1];
      return void 0 === Qk ? null : {
        kind: 1 === rk.pointerType ? "touch" : Qk,
        change: void 0 === Yk ? -1 : 1
      }
    }

    function kR(kk) {
      var Rk;
      return kk.type === Xk.e.IncrementalSnapshot && (null === (Rk = kk.data) || void 0 === Rk ? void 0 : Rk.source) === Xk.f.Scroll
    }

    function RR(kk, Rk, jk) {
      const rk = [],
        Yk = {},
        Qk = (kk, Rk) => {
          const jk = Yk[kk];
          void 0 !== jk && (rk.push({
            startMs: jk.sinceMs,
            endMs: Math.min(Rk, jk.sinceMs + 6e4)
          }), delete Yk[kk])
        };
      let wk = 0;
      const Tk = kk => {
        for (; wk < jk.length && jk[wk].startMs <= kk; wk++) Qk("mouse", jk[wk].startMs), Qk("touch", jk[wk].startMs)
      };
      for (const ck of kk) {
        const kk = Rk.toEpoch(ck.timestamp);
        Tk(kk);
        for (const Rk of ["mouse", "touch"]) void 0 !== Yk[Rk] && kk - Yk[Rk].sinceMs > 6e4 && Qk(Rk, kk);
        if (kR(ck)) Qk("touch", kk);
        else {
          const Rk = Mk(ck),
            jk = null === Rk ? void 0 : Yk[Rk.kind];
          1 === (null === Rk || void 0 === Rk ? void 0 : Rk.change) && void 0 === jk ? Yk[Rk.kind] = {
            count: 1,
            sinceMs: kk
          } : null !== Rk && void 0 !== jk && (jk.count += Rk.change, 0 === jk.count && Qk(Rk.kind, kk))
        }
        ek(ck) && rk.push({
          startMs: kk,
          endMs: kk
        })
      }
      return Tk(1 / 0), Qk("mouse", 1 / 0), Qk("touch", 1 / 0), rk.sort(((kk, Rk) => kk.startMs - Rk.startMs))
    }

    function jR(kk, Rk) {
      const jk = [];
      for (const wk of kk)
        if (wk.type === Xk.e.Custom) {
          var rk;
          const kk = null === (rk = wk.data) || void 0 === rk ? void 0 : rk.tag,
            Yk = void 0 === kk ? void 0 : hk[kk];
          void 0 !== Yk && jk.push({
            kind: Yk,
            atMs: Rk.toEpoch(wk.timestamp)
          })
        } else if (wk.type === Xk.e.Plugin) {
        var Yk, Qk;
        const kk = wk.data;
        "rrweb/console@1" !== (null === kk || void 0 === kk ? void 0 : kk.plugin) || "error" !== (null === (Yk = kk.payload) || void 0 === Yk ? void 0 : Yk.level) && "assert" !== (null === (Qk = kk.payload) || void 0 === Qk ? void 0 : Qk.level) || jk.push({
          kind: "error",
          atMs: Rk.toEpoch(wk.timestamp)
        })
      }
      return jk
    }
    const rR = 3e6;
    class YR {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rR;
        this.fetchUrls = kk, this.onUrls = Rk, this.wallNowMs = jk, this.refreshableAfterMs = rk, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = jk()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const kk = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        kk > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), kk) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(kk) {
        this.inFlight = !0;
        const Rk = this.wallNowMs();
        this.lastRefreshWallMs = Rk;
        let jk = !1;
        kk().then((kk => {
          this.destroyed || (this.urlsFetchedAtWallMs = Rk, this.onUrls(kk))
        })).catch((kk => {
          console.error("Failed to refresh the replay's URLs.", kk), jk = !0
        })).finally((() => {
          this.inFlight = !1, jk && this.request()
        }))
      }
    }
    class QR {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rR;
        this.source = kk, this.description = Rk, this.wallNowMs = jk, this.refreshableAfterMs = rk, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(kk) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Rk = this.wallNowMs();
        for (const jk of kk) this.entries.set(jk.sequence, {
          urls: jk,
          fetchedAtWallMs: Rk
        })
      }
      get(kk) {
        const Rk = this.getFresh(kk);
        return null !== Rk ? Rk : null === this.source || this.unavailable.has(kk) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(kk) {
        return null === this.getFresh(kk) && !this.unavailable.has(kk)
      }
      request(kk) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Rk = kk.filter((kk => this.needs(kk)));
        Rk.length > 0 && this.fetch(this.source, Rk.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(kk) {
        const Rk = this.entries.get(kk);
        return void 0 === Rk ? null : null === this.source || this.wallNowMs() - Rk.fetchedAtWallMs < this.refreshableAfterMs ? Rk.urls : null
      }
      fetch(kk, Rk) {
        this.inFlight = !0;
        const jk = this.wallNowMs();
        kk.load(Rk).then((kk => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const rk = new Set;
          for (const Rk of kk) this.entries.set(Rk.sequence, {
            urls: Rk,
            fetchedAtWallMs: jk
          }), rk.add(Rk.sequence);
          for (const jk of Rk) rk.has(jk) || (console.warn(`Replay sequence ${jk} has no ${this.description}.`), this.unavailable.add(jk))
        })).catch((kk => {
          console.error(`Failed to fetch the replay's ${this.description}.`, kk), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class wR {
      constructor(kk, Rk, jk, rk) {
        let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          wk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : rR;
        this.load = Rk, this.onLoaded = jk, this.onFailed = rk, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = TR([]), this.hidden = [], this.destroyed = !1, this.chunks = [...kk].sort(((kk, Rk) => kk.startMs - Rk.startMs)).map((kk => ({
          chunk: kk,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new QR(Yk, "telemetry URLs", Qk, wk), this.urls.reset(UR(kk))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((kk => "loaded" === kk.status)).length
      }
      update(kk, Rk, jk) {
        if (null === this.load || this.destroyed) return;
        const rk = Rk.toPosition(kk),
          Yk = Rk.toTime(rk - 1e4),
          Qk = Rk.toTime(rk + 6e4 * Math.max(1, jk)),
          wk = Rk.toTime(rk + 12e4 * Math.max(1, jk)),
          Tk = this.chunks.filter((kk => "idle" === kk.status && kk.chunk.endMs >= Yk && kk.chunk.startMs <= wk)).sort(((Rk, jk) => AR(kk, Rk.chunk) - AR(kk, jk.chunk)));
        this.urls.request(Tk.flatMap((kk => {
          var Rk;
          let {
            chunk: jk
          } = kk;
          return null !== (Rk = jk.sequence) && void 0 !== Rk ? Rk : []
        })));
        for (const ck of Tk) {
          if (this.loading >= 3) return;
          const kk = ck.chunk.startMs <= Qk ? this.getUrl(ck.chunk) : null;
          null !== kk && this.startLoad(ck, kk, this.load)
        }
      }
      replaceUrls(kk) {
        this.urls.reset(UR(kk));
        for (const Rk of this.chunks) {
          const jk = kk.find((kk => kk.startMs === Rk.chunk.startMs && kk.endMs === Rk.chunk.endMs));
          void 0 !== jk && (Rk.chunk = jk, "failed" === Rk.status && (Rk.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(kk) {
        var Rk;
        if (void 0 === kk.sequence) return null !== (Rk = kk.url) && void 0 !== Rk ? Rk : null;
        const jk = this.urls.get(kk.sequence);
        return "string" === typeof jk ? null : jk.url
      }
      startLoad(kk, Rk, jk) {
        kk.status = "loading", kk.attempts++, this.loading++, jk(Rk).then((Rk => {
          this.destroyed || (kk.status = "loaded", kk.telemetry = Rk, this.merge(), this.onLoaded())
        })).catch((Rk => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${kk.chunk.startMs}-${kk.chunk.endMs}.`, Rk), kk.status = kk.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const kk = function(kk) {
          const Rk = [];
          let jk = !1;
          for (const rk of kk) {
            const kk = Rk.at(-1);
            if (null === rk.telemetry) {
              jk = !1;
              continue
            }
            const Yk = cR(rk.telemetry, rk.chunk);
            void 0 !== kk && jk && rk.chunk.startMs <= kk.endMs + 1e3 ? (kk.telemetry.push(Yk), kk.endMs = rk.chunk.endMs) : (Rk.push({
              telemetry: [Yk],
              endMs: rk.chunk.endMs
            }), jk = !0)
          }
          return Rk.map((kk => ({
            telemetry: yR(TR(kk.telemetry), kk.endMs),
            endMs: kk.endMs
          })))
        }(this.chunks);
        this.merged = TR(kk.map((kk => kk.telemetry))), this.hidden = kk.flatMap((kk => function(kk, Rk) {
          const jk = [];
          let rk = null;
          for (const {
              atMs: Yk,
              event: Qk
            }
            of kk.events) "hidden" === Qk && null === rk ? rk = Yk : "visible" === Qk && null !== rk && (jk.push({
            startMs: rk,
            endMs: Yk
          }), rk = null);
          return null !== rk && jk.push({
            startMs: rk,
            endMs: Rk
          }), xk(jk)
        }(kk.telemetry, kk.endMs)))
      }
    }

    function TR(kk) {
      return {
        inputRecorded: kk.some((kk => kk.keys.length > 0)),
        frames: kk.flatMap((kk => kk.frames)),
        states: kk.flatMap((kk => kk.states)),
        events: kk.flatMap((kk => kk.events)),
        actions: kk.flatMap((kk => kk.actions)),
        keys: kk.flatMap((kk => kk.keys))
      }
    }

    function cR(kk, Rk) {
      const {
        actions: jk
      } = kk;
      return !kk.inputRecorded || jk.length > 0 && jk[0].atMs <= Rk.startMs + 1 ? kk : {
        ...kk,
        actions: [{
          atMs: Rk.startMs,
          bits: 0
        }, ...jk]
      }
    }

    function yR(kk, Rk) {
      const jk = kk.actions.at(-1);
      return void 0 === jk || 0 === jk.bits ? kk : {
        ...kk,
        actions: [...kk.actions, {
          atMs: Rk,
          bits: 0
        }]
      }
    }

    function UR(kk) {
      return kk.flatMap((kk => {
        let {
          sequence: Rk,
          url: jk
        } = kk;
        return void 0 === Rk || void 0 === jk ? [] : [{
          sequence: Rk,
          url: jk
        }]
      }))
    }

    function AR(kk, Rk) {
      return kk < Rk.startMs ? Rk.startMs - kk : kk > Rk.endMs ? 2 * (kk - Rk.endMs) : 0
    }
    class CR {
      constructor(kk, Rk, jk, rk) {
        this.data = kk, this.domClock = Rk, this.timeline = jk, this.options = rk, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new wR(kk.telemetryChunks, rk.loadTelemetryChunk, (() => {
          this.rebuild()
        }), rk.onTelemetryFailed, rk.telemetryUrls), this.rebuild()
      }
      get markers() {
        return this.markerList
      }
      get inactiveRanges() {
        return this.inactiveRangeList
      }
      get videoGaps() {
        return this.videoGapRanges
      }
      get frames() {
        return this.telemetry.telemetry.frames
      }
      get input() {
        return this.telemetry.telemetry
      }
      get telemetryChunksLoaded() {
        return this.telemetry.loadedCount
      }
      update(kk, Rk) {
        this.telemetry.update(kk, this.timeline, Rk)
      }
      replaceTelemetryUrls(kk) {
        this.telemetry.replaceUrls(kk)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(kk) {
        return this.telemetry.hiddenRanges.some(ER(kk))
      }
      isVideoGapAt(kk) {
        return this.videoGapRanges.some(ER(kk))
      }
      rebuild() {
        const kk = this.telemetry.telemetry,
          Rk = this.telemetry.hiddenRanges;
        var jk, rk;
        this.videoGapRanges = gk(kk.frames, this.data.videoSegments, Rk), null !== this.activity && (jk = this.activity.hidden, rk = Rk, jk.length === rk.length && jk.every(((kk, Rk) => kk.startMs === rk[Rk].startMs && kk.endMs === rk[Rk].endMs))) || (this.activity = {
          hidden: Rk,
          AC: RR(this.data.domEvents, this.domClock, Rk)
        }), this.inactiveRangeList = function(kk, Rk, jk, rk) {
          const Yk = [...Rk];
          if (kk.length > 0) {
            let Rk = jk.startMs;
            for (const Qk of [...kk, {
                startMs: jk.endMs,
                endMs: jk.endMs
              }]) {
              const kk = Qk.startMs - 1e3;
              kk - Rk >= rk && Yk.push({
                startMs: Rk,
                endMs: kk
              }), Rk = Math.max(Rk, Qk.endMs)
            }
          }
          return xk(Yk).filter((kk => kk.endMs - kk.startMs >= rk))
        }(this.activity.AC, Rk, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(kk) {
          const {
            timeline: Rk
          } = kk;
          return [...jR(kk.domEvents, kk.domClock), ...kk.telemetry.events.filter((kk => {
            let {
              event: Rk
            } = kk;
            return "contextLost" === Rk
          })).map((kk => {
            let {
              atMs: Rk
            } = kk;
            return {
              kind: "graphicsCrash",
              atMs: Rk
            }
          })), ...kk.hidden.map((kk => ({
            kind: "hidden",
            atMs: kk.startMs,
            endMs: kk.endMs
          }))), ...kk.extraMarkers].filter((kk => kk.atMs >= Rk.startMs && kk.atMs <= Rk.endMs && (Rk.contains(kk.atMs) || Rk.contains(kk.atMs - 1)))).sort(((kk, Rk) => kk.atMs - Rk.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: kk,
          extraMarkers: this.data.markers,
          hidden: Rk,
          timeline: this.timeline
        })
      }
    }

    function ER(kk) {
      return Rk => kk >= Rk.startMs && kk < Rk.endMs
    }
    class GR {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (kk, Rk, jk) => {
            let {
              replayer: rk
            } = jk;
            this.record(kk), Rk && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(rk)
            })))
          }
        }
      }
      settle(kk) {
        const Rk = kk.iframe.contentDocument;
        if (null === Rk || void 0 === Rk || !Rk.documentElement.classList.contains("rrweb-paused")) return;
        const jk = kk.getMetaData().startTime + kk.getCurrentTime();
        ! function(kk, Rk, jk, rk) {
          for (const Yk of kk) {
            const kk = Yk.effect,
              Qk = jk.get(Rk.getId(kk.target)),
              wk = void 0 === Qk ? 1 / 0 : rk - Qk,
              Tk = Math.min(Math.max(wk, Number(Yk.currentTime)), Number(kk.getComputedTiming().endTime));
            Number.isFinite(Tk) && (Yk.currentTime = Tk)
          }
        }(Rk.getAnimations(), kk.getMirror(), this.addedAt, jk)
      }
      record(kk) {
        if (kk.type === Xk.e.FullSnapshot) this.addedAt.clear();
        else if (kk.type === Xk.e.IncrementalSnapshot && kk.data.source === Xk.f.Mutation) {
          for (const {
              id: Rk
            }
            of kk.data.removes) this.addedAt.delete(Rk);
          for (const {
              node: Rk
            }
            of kk.data.adds) this.addedAt.set(Rk.id, kk.timestamp)
        }
      }
    }
    const LR = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      DR = new Set(["srcset", "imagesrcset"]),
      bR = new Set(["to", "from", "by", "values"]),
      BR = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      IR = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      dR = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      lR = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      SR = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      qR = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      nR = /^data:image\/(?!svg)/i,
      KR = "about:invalid";

    function aR(kk, Rk) {
      let {
        hosts: jk
      } = Rk, rk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Yk = kk.trim();
      if (/[\\\u0000-\u001f]/.test(Yk)) return !1;
      if (!qR.test(Yk)) return !0;
      let Qk;
      try {
        Qk = new URL(Yk.startsWith("//") ? `https:${Yk}` : Yk)
      } catch {
        return !1
      }
      return "data:" === Qk.protocol ? rk ? "text/css" !== Yk.slice(5).split(/[,;]/)[0].trim().toLowerCase() : nR.test(Yk) : "blob:" === Qk.protocol || ("http:" === Qk.protocol || "https:" === Qk.protocol) && jk.some((kk => Qk.hostname === kk || Qk.hostname.endsWith(`.${kk}`)))
    }

    function pR(kk, Rk) {
      return kk.replace(IR, (function(kk) {
        for (var jk = arguments.length, rk = new Array(jk > 1 ? jk - 1 : 0), Yk = 1; Yk < jk; Yk++) rk[Yk - 1] = arguments[Yk];
        if (aR(rk.slice(0, 7).find((kk => "string" === typeof kk)), Rk, !0)) return kk;
        const Qk = kk.slice(0, 4).toLowerCase();
        return "url(" === Qk ? `url("${KR}")` : "@imp" === Qk ? `@import "${KR}"` : `"${KR}"`
      }))
    }

    function zR(kk) {
      return SR.test(kk.replace(IR, '""'))
    }

    function FR(kk) {
      let Rk = "between";
      for (let jk = 0; jk < kk.length; jk++) {
        const rk = kk[jk];
        if ("/" === rk && "*" === kk[jk + 1]) {
          if (jk = kk.indexOf("*/", jk + 2), -1 === jk) return "open";
          jk++, Rk = "between"
        } else if ('"' === rk || "'" === rk) {
          for (jk++; jk < kk.length && kk[jk] !== rk && !/[\n\r\f]/.test(kk[jk]); jk++) "\\" === kk[jk] && jk++;
          if (jk >= kk.length) return "open";
          Rk = "token"
        } else "\\" === rk ? (jk++, Rk = "token") : ";" === rk || "{" === rk || "}" === rk ? Rk = "between" : /\s/.test(rk) || (Rk = "token")
      }
      return Rk
    }

    function HR(kk, Rk) {
      const jk = pR(kk, Rk);
      if (zR(jk) || "open" === FR(jk)) return "";
      if (!jk.includes("\\")) return jk;
      const rk = function(kk) {
        return kk.replace(lR, ((kk, Rk, jk) => void 0 !== Rk ? String.fromCodePoint(Math.min(parseInt(Rk, 16), 1114111)) : null !== jk && void 0 !== jk ? jk : ""))
      }(jk);
      return pR(rk, Rk) !== rk || zR(rk) ? "" : jk
    }

    function ZR(kk, Rk) {
      const jk = dR.test(kk) ? HR(kk, Rk) : kk;
      return jk.split("/* rr_split */").every((kk => "between" === FR(kk))) ? jk : ""
    }

    function oR(kk, Rk, jk) {
      if ("string" === typeof Rk) {
        const rk = kk.toLowerCase();
        if (BR.has(rk)) return null;
        if (DR.has(rk)) return function(kk, Rk) {
          return kk.split(",").every((kk => {
            const jk = kk.trim().split(/\s+/)[0];
            return void 0 === jk || "" === jk || aR(jk, Rk)
          }))
        }(Rk, jk) ? Rk : null;
        if (bR.has(rk)) {
          return Rk.split(";").every((kk => aR(kk, jk))) ? oR("", Rk, jk) : null
        }
        return LR.has(rk) ? aR(Rk, jk) ? Rk : null : "_csstext" === rk ? ZR(Rk, jk) : dR.test(Rk) ? HR(Rk, jk) : Rk
      }
      if (Array.isArray(Rk)) return Rk.map((kk => oR("", kk, jk)));
      if (null !== Rk && "object" === typeof Rk) {
        const rk = "style" === kk.toLowerCase(),
          Yk = {};
        for (const [kk, wk] of Object.entries(Rk)) Yk[kk] = oR(rk ? "" : kk, wk, jk);
        const {
          id: Qk
        } = Yk;
        if ("number" === typeof Qk && jk.styleTextIds.has(Qk))
          for (const kk of ["textContent", "value"]) {
            const Rk = Yk[kk];
            "string" === typeof Rk && (Yk[kk] = ZR(Rk, jk))
          }
        return Yk
      }
      return Rk
    }

    function tR(kk, Rk) {
      const jk = (kk, rk) => {
        if (null === kk || "object" !== typeof kk) return;
        const Yk = kk;
        if (Rk(Yk, rk), Array.isArray(Yk.childNodes))
          for (const Rk of Yk.childNodes) jk(Rk, Yk.id)
      };
      for (const rk of kk) {
        const kk = rk.data;
        if (rk.type === Xk.e.FullSnapshot) jk(null === kk || void 0 === kk ? void 0 : kk.node, null);
        else if (rk.type === Xk.e.IncrementalSnapshot && Array.isArray(null === kk || void 0 === kk ? void 0 : kk.adds))
          for (const Rk of kk.adds) jk(null === Rk || void 0 === Rk ? void 0 : Rk.node, null === Rk || void 0 === Rk ? void 0 : Rk.parentId)
      }
    }

    function XR(kk) {
      const Rk = new Set,
        jk = [];
      tR(kk, ((kk, rk) => {
        let {
          id: Yk,
          tagName: Qk
        } = kk;
        "number" === typeof Yk && ("string" === typeof Qk && "style" === Qk.toLowerCase() && Rk.add(Yk), jk.push({
          id: Yk,
          parentId: rk
        }))
      }));
      const rk = new Set;
      for (const {
          id: Yk,
          parentId: Qk
        }
        of jk) "number" === typeof Qk && Rk.has(Qk) && rk.add(Yk);
      return rk
    }
    const xR = {
        coarse: {
          pointer: "coarse",
          "any-pointer": "coarse",
          hover: "none",
          "any-hover": "none"
        },
        fine: {
          pointer: "fine",
          "any-pointer": "fine",
          hover: "hover",
          "any-hover": "hover"
        }
      },
      JR = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      NR = "(min-width: 0px)",
      vR = "(not (min-width: 0px))",
      fR = /@media\b[^{;]*/gi,
      iR = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      VR = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      sR = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function uR(kk) {
      const Rk = kk.attributes,
        jk = null === Rk || void 0 === Rk ? void 0 : Rk.rel,
        rk = null === Rk || void 0 === Rk ? void 0 : Rk.href;
      return "link" === kk.tagName && "string" === typeof jk && jk.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof rk ? rk : null
    }

    function PR(kk) {
      const Rk = new Map;
      tR(kk, (kk => {
        const jk = uR(kk);
        null !== jk && Rk.set(kk.id, jk)
      }));
      const jk = new Map;
      for (const Yk of kk) {
        const kk = Yk.data;
        if (Yk.type === Xk.e.IncrementalSnapshot && (null === kk || void 0 === kk ? void 0 : kk.source) === Xk.f.Mutation)
          for (const Yk of null !== (rk = kk.attributes) && void 0 !== rk ? rk : []) {
            var rk;
            const kk = Yk.attributes._cssText,
              Qk = Rk.get(Yk.id);
            "string" !== typeof kk || void 0 === Qk || jk.has(Qk) || jk.set(Qk, kk)
          }
      }
      return jk
    }

    function mR(kk, Rk, jk) {
      var rk;
      if ("string" === typeof kk) {
        if (!Rk) return kk;
        const rk = function(kk) {
          return kk.replace(VR, "$1-webkit-mask-clip: $3; $2")
        }(kk);
        return null === jk.pointer ? rk : function(kk, Rk) {
          return kk.replace(fR, (kk => kk.replace(iR, ((kk, jk, rk) => {
            const Yk = jk.toLowerCase(),
              Qk = xR[Rk][Yk];
            if (void 0 === rk) return "none" === Qk ? vR : NR;
            const wk = rk.toLowerCase();
            return JR[Yk].includes(wk) ? wk === Qk ? NR : vR : kk
          }))))
        }(rk, jk.pointer)
      }
      if (Array.isArray(kk)) {
        let Rk = !1;
        const rk = kk.map((kk => {
          const rk = mR(kk, !1, jk);
          return Rk ||= rk !== kk, rk
        }));
        return Rk ? rk : kk
      }
      if (null === kk || "object" !== typeof kk) return kk;
      const Yk = function(kk, Rk) {
          const jk = kk.attributes,
            rk = uR(kk),
            Yk = null !== rk && void 0 === (null === jk || void 0 === jk ? void 0 : jk._cssText) ? Rk.sheets.get(rk) : void 0;
          return void 0 === Yk ? kk : {
            ...kk,
            attributes: {
              ...jk,
              _cssText: Yk
            }
          }
        }(kk, jk),
        {
          id: Qk
        } = Yk,
        wk = "number" === typeof Qk && jk.styleTextIds.has(Qk);
      let Tk = null;
      for (const [ck, yk] of Object.entries(Yk)) {
        const kk = mR(yk, sR.has(ck) || wk && ("textContent" === ck || "value" === ck), jk);
        kk !== yk && (Tk ??= {
          ...Yk
        }, Tk[ck] = kk)
      }
      return null !== (rk = Tk) && void 0 !== rk ? rk : Yk
    }
    const hR = "brv-styles",
      gR = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      eR = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${gR.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class WR {
      static create(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
        if (!Rk.some((kk => kk.type === Xk.e.FullSnapshot))) return null;
        const ck = function(kk, Rk) {
          const jk = {
            sheets: PR(kk),
            styleTextIds: XR(kk),
            pointer: Rk
          };
          return kk.map((kk => {
            if (kk.type !== Xk.e.FullSnapshot && kk.type !== Xk.e.IncrementalSnapshot) return kk;
            const Rk = mR(kk.data, !1, jk);
            return Rk === kk.data ? kk : {
              ...kk,
              data: Rk
            }
          }))
        }(function(kk, Rk) {
          const jk = {
            hosts: Rk,
            styleTextIds: XR(kk)
          };
          return kk.map((kk => kk.type === Xk.e.Meta ? kk : {
            ...kk,
            data: oR("data", kk.data, jk)
          }))
        }(Rk, Qk), jk);
        return new WR(kk, ck, rk, Yk, wk, Tk)
      }
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        var wk, Tk, ck, yk;
        this.domClock = jk, this.canvasSelectors = rk, this.videoLayer = Yk, this.replayer = void 0, this.pausedAnimations = new GR, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (wk = null === (Tk = Rk[0]) || void 0 === Tk ? void 0 : Tk.timestamp) && void 0 !== wk ? wk : 0, this.lastDomMs = null !== (ck = null === (yk = Rk.at(-1)) || void 0 === yk ? void 0 : yk.timestamp) && void 0 !== ck ? ck : 0, this.replayer = new Xk.k(Rk, {
          root: kk,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: gR
        }), this.replayer.on("resize", (kk => {
          const {
            width: Rk,
            height: jk
          } = kk;
          Qk({
            width: Rk,
            height: jk
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(kk, Rk) {
        const jk = this.domOffsetAt(kk);
        Rk ? this.replayer.play(jk) : this.replayer.pause(jk), this.lastDomCheckMs = performance.now()
      }
      update(kk, Rk, jk) {
        jk - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = jk, this.placeVideoOverCanvas()), Rk && jk - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = jk, this.checkDrift(kk))
      }
      setSpeed(kk) {
        this.replayer.setConfig({
          speed: kk
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(kk) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(kk)) - this.firstDomMs)
      }
      checkDrift(kk) {
        const Rk = this.domOffsetAt(kk);
        Rk >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Rk) > 400 && this.replayer.play(Rk)
      }
      placeVideoOverCanvas() {
        const kk = this.replayer.iframe.contentDocument,
          Rk = null === kk ? null : function(kk, Rk) {
            for (const jk of Rk) {
              const Rk = kk.querySelector(jk);
              if (null !== Rk) return Rk
            }
            return null
          }(kk, this.canvasSelectors),
          jk = this.videoLayer.element;
        null !== Rk ? (jk.previousSibling !== Rk && Rk.after(jk), jk.style.display = "", jk.style.left = `${Rk.offsetLeft}px`, jk.style.top = `${Rk.offsetTop}px`, jk.style.width = `${Rk.offsetWidth}px`, jk.style.height = `${Rk.offsetHeight}px`) : jk.style.display = "none"
      }
    }
    const OR = {
      width: 1280,
      height: 720
    };
    class MR {
      constructor(kk, Rk) {
        this.root = kk, this.onViewportChanged = Rk, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", kk.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(kk)
      }
      setViewport(kk) {
        var Rk;
        null === kk || kk.width <= 0 || kk.height <= 0 || kk.width === (null === (Rk = this.viewport) || void 0 === Rk ? void 0 : Rk.width) && kk.height === this.viewport.height || (this.viewport = kk, this.element.style.width = `${kk.width}px`, this.element.style.height = `${kk.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var kk;
        const Rk = null !== (kk = this.viewport) && void 0 !== kk ? kk : OR,
          jk = this.root.getBoundingClientRect(),
          rk = Math.min(jk.width / Rk.width, jk.height / Rk.height),
          Yk = (jk.width - Rk.width * rk) / 2,
          Qk = (jk.height - Rk.height * rk) / 2;
        this.element.style.transform = `translate(${Yk}px, ${Qk}px) scale(${rk})`
      }
    }
    class kj {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rR;
        this.urls = void 0, this.urls = new QR(kk, "video URLs", Rk, jk)
      }
      reset(kk) {
        this.urls.reset(kk.flatMap((kk => {
          var Rk;
          return null !== (Rk = function(kk) {
            return "url" in kk ? null === kk.url ? null : {
              sequence: kk.sequence,
              url: kk.url
            } : void 0 === kk.partUrls ? null : {
              sequence: kk.sequence,
              partUrls: kk.partUrls
            }
          }(kk)) && void 0 !== Rk ? Rk : []
        })))
      }
      get(kk) {
        return this.urls.get(kk)
      }
      update(kk, Rk, jk) {
        this.urls.request(function(kk, Rk, jk, rk) {
          return kk.filter((kk => kk.endMs > Rk && kk.startMs < Rk + jk && rk(kk.sequence))).map((kk => kk.sequence))
        }(kk, Rk, 12e4 * Math.max(1, jk), (kk => this.urls.needs(kk))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function Rj(kk, Rk, jk) {
      const rk = [];
      let Yk = kk.length,
        Qk = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, kk.length)
      }, (() => (async () => {
        for (; Qk < Yk;) {
          const Tk = Qk++;
          try {
            rk[Tk] = await Rk(kk[Tk], jk)
          } catch (wk) {
            if (jk.aborted) throw wk;
            console.warn(`Replay video part ${Tk} failed to load; playing the parts before it.`, wk), Yk = Math.min(Yk, Tk)
          }
        }
      })()))), rk.slice(0, Yk)
    }

    function jj(kk) {
      const Rk = [];
      let jk = 0;
      for (const Uk of kk) Rk.push(jk), jk += Uk.byteLength;
      let rk = 0;
      const Yk = jk => {
          for (; Rk[rk] > jk;) rk--;
          for (; rk + 1 < Rk.length && Rk[rk + 1] <= jk;) rk++;
          return kk[rk][jk - Rk[rk]]
        },
        Qk = kk => Yk(kk) * 2 ** 24 + 65536 * Yk(kk + 1) + 256 * Yk(kk + 2) + Yk(kk + 3);
      let wk = 0,
        Tk = !1,
        ck = !1,
        yk = 0;
      for (; wk + 8 <= jk;) {
        const kk = String.fromCharCode(Yk(wk + 4), Yk(wk + 5), Yk(wk + 6), Yk(wk + 7));
        let Rk = Qk(wk);
        if (1 === Rk) {
          if (wk + 16 > jk) break;
          Rk = Qk(wk + 8) * 2 ** 32 + Qk(wk + 12)
        } else 0 === Rk && (Rk = jk - wk);
        if (Rk < 8 || wk + Rk > jk) break;
        wk += Rk, "moov" === kk ? Tk = !0 : "moof" === kk ? ck = !0 : "mdat" === kk && ck ? (ck = !1, yk = wk) : !ck && yk > 0 && (yk = wk)
      }
      return Tk && yk > 0 ? yk : null
    }
    async function rj(kk, Rk) {
      const jk = await fetch(kk, {
        signal: Rk
      });
      if (!jk.ok) throw new Error(`HTTP ${jk.status}`);
      return jk.arrayBuffer()
    }
    class Yj {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rj,
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = kk, this.capacity = Rk, this.blobs = new Map
      }
      get(kk, Rk) {
        const jk = Qj(kk, Rk),
          rk = this.blobs.get(jk);
        return void 0 === rk ? null : (this.remember(jk, rk), rk)
      }
      async load(kk, Rk, jk) {
        const rk = await Rj(Rk, this.fetchPart, jk),
          Yk = function(kk) {
            const Rk = kk.map((kk => new Uint8Array(kk))),
              jk = jj(Rk);
            return null === jk ? null : new Blob(function(kk, Rk) {
              const jk = [];
              let rk = Rk;
              for (const Yk of kk) {
                if (rk <= 0) break;
                jk.push(Yk.byteLength <= rk ? Yk : Yk.subarray(0, rk)), rk -= Yk.byteLength
              }
              return jk
            }(Rk, jk), {
              type: "video/mp4"
            })
          }(rk);
        return null !== Yk && rk.length === Rk.length && this.remember(Qj(kk, Rk.length), Yk), Yk
      }
      remember(kk, Rk) {
        this.blobs.delete(kk), this.blobs.set(kk, Rk), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function Qj(kk, Rk) {
      return `${kk}/${Rk}`
    }

    function wj(kk) {
      const Rk = function(kk) {
        return kk.map(((Rk, jk) => {
          const rk = kk[jk + 1];
          return void 0 === rk ? Rk.endMs : Math.min(Rk.endMs, rk.startMs)
        }))
      }(kk);
      return kk.map(((kk, jk) => ({
        ...kk,
        endMs: Rk[jk]
      }))).filter((kk => kk.endMs > kk.startMs))
    }

    function Tj(kk, Rk) {
      let jk = 0,
        rk = kk.length - 1;
      for (; jk <= rk;) {
        const Yk = jk + rk >> 1,
          Qk = kk[Yk];
        if (Rk < Qk.startMs) rk = Yk - 1;
        else {
          if (!(Rk >= Qk.endMs)) return Qk;
          jk = Yk + 1
        }
      }
      return null
    }

    function cj(kk, Rk) {
      return (Rk - kk.startMs) / 1e3
    }

    function yj(kk) {
      return Math.max(.4, .1 * kk)
    }

    function Uj(kk) {
      return Math.max(.0625, Math.min(16, kk))
    }
    class Aj {
      constructor(kk, Rk, jk, rk, Yk, Qk, wk) {
        this.still = Rk, this.clock = jk, this.frameDurationS = rk, this.wallNowMs = Yk, this.onLoadFailed = wk, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new Yj, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = wj(kk), this.segmentUrls = new kj(Qk), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(kk) {
        var Rk, jk;
        const rk = null !== (Rk = null !== (jk = Tj(this.segments, kk)) && void 0 !== jk ? jk : this.segments.find((Rk => Rk.startMs > kk))) && void 0 !== Rk ? Rk : this.segments.at(-1);
        return void 0 === rk ? null : {
          width: rk.width,
          height: rk.height
        }
      }
      failedAt(kk) {
        const Rk = Tj(this.segments, kk);
        return null !== Rk && this.failed.has(Rk.sequence)
      }
      replaceSegments(kk, Rk) {
        for (const jk of this.slots.values()) this.release(jk);
        this.slots.clear(), this.failed.clear(), this.segments = wj(kk), this.segmentUrls.reset(this.segments), this.still = Rk
      }
      update(kk) {
        var Rk, jk;
        this.segmentUrls.update(this.segments, kk, this.clock.speed);
        const rk = Tj(this.segments, kk),
          Yk = function(kk, Rk) {
            const jk = kk.find((kk => kk.startMs > Rk));
            return void 0 === jk ? null : jk.startMs - Rk <= ("parts" in jk ? 15e3 : 8e3) ? jk : null
          }(this.segments, kk);
        this.evictExcept([rk, Yk, null !== (Rk = null === (jk = this.shown) || void 0 === jk ? void 0 : jk.segment) && void 0 !== Rk ? Rk : null]), null !== Yk && this.getSlot(Yk), this.showStill(null === rk ? function(kk, Rk, jk) {
          if (null === Rk) return null;
          const rk = kk.at(-1);
          return void 0 === rk ? jk >= Rk.atMs - 1e4 ? Rk : null : jk >= rk.endMs && Math.abs(Rk.atMs - rk.endMs) <= 1e4 ? Rk : null
        }(this.segments, this.still, kk) : null);
        const Qk = null === rk ? null : this.getSlot(rk);
        if (null !== Qk) {
          this.sync(Qk, cj(Qk.segment, kk)), Qk.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Qk.video.seeking && this.show(Qk);
          for (const kk of this.slots.values()) kk === Qk || kk.video.paused || kk.video.pause()
        } else {
          null === rk && this.show(null);
          for (const kk of this.slots.values()) kk.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: kk,
          sumAbsDriftMs: Rk,
          maxAbsDriftMs: jk,
          withinOneFrame: rk,
          seeks: Yk
        } = this.stats;
        return {
          frames: kk,
          meanAbsDriftMs: 0 === kk ? 0 : Rk / kk,
          maxAbsDriftMs: jk,
          withinOneFrame: 0 === kk ? 1 : rk / kk,
          seeks: Yk
        }
      }
      resetSyncStats() {
        this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }
      }
      noteClockJump() {
        this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null
      }
      destroy() {
        for (const kk of this.slots.values()) this.release(kk);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(kk, Rk) {
        const {
          video: jk
        } = kk;
        if (jk.seeking) return;
        const {
          playing: rk,
          speed: Yk
        } = this.clock, Qk = rk && Yk < 16, wk = function(kk) {
          let {
            targetS: Rk,
            currentS: jk,
            playing: rk,
            speed: Yk,
            frameDurationS: Qk
          } = kk;
          const wk = jk - Rk;
          if (!rk) return Math.abs(wk) > Qk / 2 ? {
            kind: "seek",
            mediaTimeS: Rk
          } : {
            kind: "none"
          };
          if (Math.abs(wk) > yj(Yk)) return {
            kind: "seek",
            mediaTimeS: Rk
          };
          if (Math.abs(wk) < Qk / 4) return {
            kind: "rate",
            playbackRate: Uj(Yk)
          };
          const Tk = Yk - wk / .5;
          return {
            kind: "rate",
            playbackRate: Uj(Math.max(.5 * Yk, Math.min(1.5 * Yk, Tk)))
          }
        }({
          targetS: Rk,
          currentS: jk.currentTime,
          playing: Qk,
          speed: Yk,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === wk.kind) {
          const Rk = this.seekLatencyS * Yk,
            Tk = rk ? Qk ? Math.min(Rk, yj(Yk) / 2) : Rk : 0;
          kk.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Qk && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), jk.currentTime = Math.max(0, wk.mediaTimeS + Tk)
        } else "rate" === wk.kind && Math.abs(jk.playbackRate - wk.playbackRate) > .001 && (jk.playbackRate = wk.playbackRate);
        Qk && jk.paused && jk.currentTime < jk.duration ? (jk.playbackRate = Uj(Yk), jk.play().catch((kk => {
          console.warn("Replay video refused to play.", kk)
        }))) : Qk || jk.paused || jk.pause()
      }
      getSlot(kk) {
        const Rk = this.slots.get(kk.sequence);
        if (void 0 !== Rk) return Rk;
        const jk = "parts" in kk ? this.blobs.get(kk.sequence, kk.parts) : null,
          rk = null === jk ? this.segmentUrls.get(kk.sequence) : null;
        if ("pending" === rk) return null;
        if ("failed" === rk) return this.failed.has(kk.sequence) || (console.error(`Replay video segment ${kk.sequence} has no URLs to load.`), this.markFailed(kk)), null;
        const Yk = document.createElement("video");
        Yk.className = "brv-video", Yk.muted = !0, Yk.playsInline = !0, Yk.preload = "auto", Yk.disablePictureInPicture = !0;
        const Qk = {
          segment: kk,
          video: Yk,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== jk ? this.playBlob(Qk, jk) : null !== rk && ("url" in rk ? Yk.src = rk.url : this.loadParts(Qk, rk.partUrls)), Yk.addEventListener("seeked", (() => {
          if (null !== Qk.seekStartedWallMs) {
            const kk = (this.wallNowMs() - Qk.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, kk), Qk.seekStartedWallMs = null
          }
        })), Yk.addEventListener("loadeddata", (() => {
          this.slots.get(kk.sequence) === Qk && this.failed.delete(kk.sequence)
        })), Yk.addEventListener("error", (() => {
          this.slots.get(kk.sequence) === Qk && (console.error(`Replay video segment ${kk.sequence} failed to load.`, Yk.error), this.markFailed(kk))
        })), this.watchFrames(Qk), this.element.appendChild(Yk), this.slots.set(kk.sequence, Qk), Qk
      }
      loadParts(kk, Rk) {
        this.blobs.load(kk.segment.sequence, Rk, kk.abort.signal).then((Rk => {
          if (this.slots.get(kk.segment.sequence) === kk) return null === Rk ? (console.error(`Replay video segment ${kk.segment.sequence} has no playable parts.`), void this.markFailed(kk.segment)) : void this.playBlob(kk, Rk)
        }), (Rk => {
          this.slots.get(kk.segment.sequence) === kk && (console.error(`Replay video segment ${kk.segment.sequence} failed to load.`, Rk), this.markFailed(kk.segment))
        }))
      }
      playBlob(kk, Rk) {
        kk.objectUrl = URL.createObjectURL(Rk), kk.video.src = kk.objectUrl
      }
      markFailed(kk) {
        this.failed.add(kk.sequence), this.onLoadFailed()
      }
      showStill(kk) {
        const Rk = null !== kk && kk.url !== this.failedStillUrl ? kk : null;
        null !== Rk && this.stillImage.getAttribute("src") !== Rk.url && (this.stillImage.src = Rk.url);
        const jk = null !== Rk && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        jk !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", jk), this.stillShown = jk)
      }
      show(kk) {
        var Rk;
        this.shown !== kk && (null === (Rk = this.shown) || void 0 === Rk || Rk.video.classList.remove("brv-video-shown"), null === kk || void 0 === kk || kk.video.classList.add("brv-video-shown"), this.shown = kk)
      }
      evictExcept(kk) {
        for (const [Rk, jk] of this.slots) kk.includes(jk.segment) || (this.release(jk), this.slots.delete(Rk))
      }
      release(kk) {
        this.shown === kk && (this.shown = null), kk.abort.abort(), kk.video.pause(), kk.video.removeAttribute("src"), kk.video.load(), kk.video.remove(), null !== kk.objectUrl && URL.revokeObjectURL(kk.objectUrl)
      }
      watchFrames(kk) {
        const {
          video: Rk
        } = kk;
        if ("function" !== typeof Rk.requestVideoFrameCallback) return;
        const jk = (rk, Yk) => {
          if (!this.slots.has(kk.segment.sequence)) return;
          const Qk = Rk.ownerDocument.defaultView,
            wk = null === Qk ? 0 : Qk.performance.timeOrigin - performance.timeOrigin,
            Tk = cj(kk.segment, this.clock.timeAtWall(Yk.expectedDisplayTime + wk)),
            ck = this.lastPresented,
            yk = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== ck && ck.slot === kk && yk && this.clock.playing && Yk.mediaTime > ck.mediaTimeS) {
            const kk = Math.abs(function(kk, Rk, jk) {
              return jk < kk ? 1e3 * (jk - kk) : 1e3 * Math.max(0, jk - Rk)
            }(ck.mediaTimeS, Yk.mediaTime, ck.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += kk, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, kk), kk <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: kk,
            mediaTimeS: Yk.mediaTime,
            clockMediaTimeS: Tk
          }, Rk.requestVideoFrameCallback(jk)
        };
        Rk.requestVideoFrameCallback(jk)
      }
    }
    const Cj = 1 / 30,
      Ej = ["#noa-canvas", "#noa-container"];
    class Gj {
      constructor(kk, Rk) {
        var jk, rk, Yk, Qk, wk, Tk, ck, yk;
        let Uk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.vA = () => {
          this.frame = requestAnimationFrame(this.vA);
          const kk = performance.now();
          this.applySkips();
          const Rk = this.clock.timeMs();
          this.annotations.update(Rk, this.clock.speed), this.videoLayer.update(Rk), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Rk)) : this.domLayer.update(Rk, this.clock.playing, kk);
          const jk = this.getState();
          (null === this.lastState || function(kk, Rk) {
            return Object.keys(kk).some((jk => "positionMs" === jk ? Math.floor(kk.positionMs / 1e3) !== Math.floor(Rk.positionMs / 1e3) : kk[jk] !== Rk[jk]))
          }(jk, this.lastState)) && this.emitState(jk)
        };
        const Ak = () => performance.now();
        this.lowFps = null !== (jk = Uk.lowFps) && void 0 !== jk ? jk : 25;
        const Ck = new Vk(Rk.domEvents);
        this.timeline = new Jk(Rk.windows.length > 0 ? Rk.windows : [vk(Rk, Ck)]), this.chapters = [...Rk.chapters].sort(((kk, Rk) => kk.startMs - Rk.startMs)), this.annotations = new CR(Rk, Ck, this.timeline, {
          inactivityThresholdMs: null !== (rk = Uk.inactivityThresholdMs) && void 0 !== rk ? rk : 1e4,
          loadTelemetryChunk: null !== (Yk = Uk.loadTelemetryChunk) && void 0 !== Yk ? Yk : null,
          telemetryUrls: null !== (Qk = Uk.telemetryUrls) && void 0 !== Qk ? Qk : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new YR(null !== (wk = Uk.refreshUrls) && void 0 !== wk ? wk : null, (kk => {
          this.videoLayer.replaceSegments(Nk(kk.videoSegments), kk.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(kk.telemetryChunks)
        })), this.clock = new fk(this.timeline.startMs, Ak), this.stage = new MR(kk, (() => {
          var kk;
          null === (kk = this.domLayer) || void 0 === kk || kk.invalidateCanvasRect()
        })), this.videoLayer = new Aj(Nk(Rk.videoSegments), Rk.still, this.clock, Cj, Ak, null !== (Tk = Uk.segmentUrls) && void 0 !== Tk ? Tk : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = WR.create(this.stage.element, Rk.domEvents, Rk.recordedPointer, Ck, null !== (ck = Uk.canvasSelectors) && void 0 !== ck ? ck : Ej, null !== (yk = Uk.resourceHosts) && void 0 !== yk ? yk : [], this.videoLayer, (kk => {
          this.stage.setViewport(kk)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.vA()
      }
      get markers() {
        return this.annotations.markers
      }
      get inactiveRanges() {
        return this.annotations.inactiveRanges
      }
      get videoGaps() {
        return this.annotations.videoGaps
      }
      get frames() {
        return this.annotations.frames
      }
      get input() {
        return this.annotations.input
      }
      subscribe(kk) {
        return this.listeners.add(kk), kk(this.getState()), () => {
          this.listeners.delete(kk)
        }
      }
      getState() {
        const kk = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(kk),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(kk),
          telemetryChunksLoaded: this.annotations.telemetryChunksLoaded
        }
      }
      getPositionMs() {
        return this.timeline.toPosition(this.clock.timeMs())
      }
      getSyncStats() {
        return this.videoLayer.getSyncStats()
      }
      resetSyncStats() {
        this.videoLayer.resetSyncStats()
      }
      play() {
        this.ended && this.seekToTime(this.timeline.startMs), this.clock.play(), this.syncDom(), this.emit()
      }
      pause() {
        this.clock.pause(), this.syncDom(), this.emit()
      }
      togglePlay() {
        this.clock.playing ? this.pause() : this.play()
      }
      seekToPosition(kk) {
        this.seekToTime(this.timeline.toTime(kk))
      }
      seekBy(kk) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + kk)
      }
      stepFrame(kk) {
        this.clock.pause(), this.seekBy(kk * Cj * 1e3)
      }
      setSpeed(kk) {
        var Rk;
        this.clock.setSpeed(kk), null === (Rk = this.domLayer) || void 0 === Rk || Rk.setSpeed(kk), this.emit()
      }
      setSkipInactive(kk) {
        this.skipInactive = kk, this.emit()
      }
      goToChapter(kk) {
        const Rk = this.clock.timeMs(),
          jk = 1 === kk ? this.chapters.find((kk => kk.startMs > Rk + 500)) : this.chapters.findLast((kk => kk.startMs < Rk - 2e3));
        void 0 !== jk && this.seekToTime(jk.startMs)
      }
      destroy() {
        var kk;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (kk = this.domLayer) || void 0 === kk || kk.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(kk) {
        return this.annotations.isHiddenAt(kk) ? "tabHidden" : this.videoLayer.failedAt(kk) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(kk) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var kk;
        if (!this.clock.playing) return;
        const Rk = this.clock.timeMs(),
          jk = this.timeline.nextPlayableTime(Rk);
        if (null === jk) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const rk = this.skipInactive ? this.annotations.inactiveRanges.find((kk => jk >= kk.startMs && jk < kk.endMs - 500)) : void 0,
          Yk = null !== (kk = null === rk || void 0 === rk ? void 0 : rk.endMs) && void 0 !== kk ? kk : jk;
        Yk !== Rk && this.seekToTime(Yk)
      }
      seekToTime(kk) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, kk))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var kk;
        null === (kk = this.domLayer) || void 0 === kk || kk.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(kk) {
        this.lastState = kk;
        for (const Rk of this.listeners) Rk(kk)
      }
    }
    const Lj = 2500,
      Dj = 5;

    function bj(kk) {
      let {
        label: Rk,
        held: jk,
        wide: rk = !1
      } = kk;
      return (0, Dk.jsx)("span", {
        className: `brv-key${jk?" brv-key-held":""}${rk?" brv-key-wide":""}`,
        children: Rk
      })
    }
    const Bj = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function Ij(kk) {
      const [Rk, jk] = (0, rk.useState)({
        bits: 0,
        presses: []
      });
      return (0, rk.useEffect)((() => {
        let Rk = 0,
          rk = "";
        const Yk = () => {
          Rk = requestAnimationFrame(Yk);
          const Qk = kk.timeline.toTime(kk.getPositionMs()),
            {
              actions: wk,
              keys: Tk
            } = kk.input,
            Ck = function(kk, Rk) {
              const jk = yk(kk, Rk);
              return jk < 0 ? 0 : kk[jk].bits
            }(wk, Qk),
            Ek = function(kk, Rk, jk, rk) {
              const Yk = Math.floor(Rk / jk) * jk,
                Qk = new Map;
              for (let wk = yk(kk, Yk + jk); wk >= 0 && kk[wk].atMs >= Yk; wk--) {
                const Rk = kk[wk];
                if (!Rk.down || !Rk.inPlay || Rk.atMs === Yk + jk) continue;
                const rk = {
                    code: Rk.code,
                    unbound: ck(Rk)
                  },
                  Tk = Uk(rk),
                  yk = Qk.get(Tk);
                void 0 === yk ? Qk.set(Tk, {
                  key: rk,
                  presses: 1
                }) : yk.presses++
              }
              return [...Qk].sort(((kk, Rk) => Ak([kk[0], kk[1].presses], [Rk[0], Rk[1].presses]))).slice(0, rk).map((kk => {
                let [, {
                  key: Rk
                }] = kk;
                return Rk
              }))
            }(Tk, Qk, Lj, Dj),
            Gk = `${Ck};${Ek.map((kk=>Uk(kk))).join(",")}`;
          Gk !== rk && (rk = Gk, jk({
            bits: Ck,
            presses: Ek
          }))
        };
        return Yk(), () => {
          cancelAnimationFrame(Rk)
        }
      }), [kk]), Rk
    }

    function dj(kk) {
      let {
        controller: Rk,
        labels: jk
      } = kk;
      const {
        bits: rk,
        presses: Yk
      } = Ij(Rk), Qk = kk => function(kk, Rk) {
        return 0 !== (kk & 1 << wk.indexOf(Rk))
      }(rk, kk);
      return (0, Dk.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Dk.jsx)("div", {
          className: "brv-input-slot",
          children: Yk.map((kk => {
            const Rk = Ek(kk.code);
            return (0, Dk.jsx)("span", {
              className: kk.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: kk.unbound ? jk.unboundKey(Rk) : Rk
            }, Uk(kk))
          }))
        }), (0, Dk.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Dk.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Dk.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Dk.jsx)(bj, {
                label: "W",
                held: Qk("forward")
              })
            }), (0, Dk.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Dk.jsx)(bj, {
                label: "A",
                held: Qk("left")
              }), (0, Dk.jsx)(bj, {
                label: "S",
                held: Qk("backward")
              }), (0, Dk.jsx)(bj, {
                label: "D",
                held: Qk("right")
              })]
            }), (0, Dk.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Dk.jsx)(bj, {
                label: "Shift",
                held: Qk("sprint")
              }), (0, Dk.jsx)(bj, {
                label: "Ctrl",
                held: Qk("crouch")
              }), (0, Dk.jsx)(bj, {
                label: "Space",
                held: Qk("jump"),
                wide: !0
              })]
            })]
          }), (0, Dk.jsx)("div", {
            className: "brv-mouse",
            children: Bj.map((kk => {
              let {
                action: Rk,
                className: jk
              } = kk;
              return (0, Dk.jsx)("span", {
                className: `${jk}${Qk(Rk)?" brv-key-held":""}`
              }, Rk)
            }))
          })]
        })]
      })
    }
    const lj = {
      play: "Play (space)",
      pause: "Pause (space)",
      speed: "Playback speed",
      skipInactive: "Skip idle",
      fullscreen: "Fullscreen (F)",
      tabHidden: "They switched to another tab.",
      videoFailed: "The video couldn't load.",
      nothingToShow: "Nothing was recorded here.",
      videoGap: "The game's video wasn't recorded here.",
      error: "Error",
      graphicsCrash: "The game's graphics crashed",
      death: "Died",
      fps: kk => `${kk} FPS`,
      keys: "Keys",
      unboundKey: kk => `${kk} does nothing here`,
      unboundKeys: kk => `${kk} did nothing`
    };

    function Sj(kk) {
      let {
        path: Rk
      } = kk;
      return (0, Dk.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Dk.jsx)("path", {
          d: Rk
        })
      })
    }
    const qj = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function nj(kk) {
      let {
        label: Rk,
        onClick: jk,
        children: rk
      } = kk;
      return (0, Dk.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Rk,
        "aria-label": Rk,
        onClick: jk,
        children: rk
      })
    }

    function Kj(kk) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === kk ? document.exitFullscreen() : kk.requestFullscreen()).catch((kk => {
        console.warn("Couldn't toggle fullscreen.", kk)
      }))
    }

    function aj(kk) {
      let {
        data: Rk,
        className: jk,
        autoPlay: Yk = !1,
        options: Qk,
        labels: wk = lj,
        onController: Tk
      } = kk;
      const ck = (0, rk.useRef)(null),
        yk = (0, rk.useRef)(null),
        Uk = (0, rk.useRef)(Qk);
      Uk.current = Qk;
      const Ak = (0, rk.useRef)(Yk);
      Ak.current = Yk;
      const Ck = (0, rk.useRef)(Tk);
      Ck.current = Tk;
      const [Ek, Gk] = (0, rk.useState)(null), [Lk, bk] = (0, rk.useState)(null), [Ik, dk] = (0, rk.useState)(!0), lk = () => {
        dk((kk => !kk))
      };
      (0, rk.useEffect)((() => {
        var kk;
        ! function(kk) {
          if (null !== kk.getElementById(hR)) return;
          const Rk = kk.createElement("style");
          Rk.id = hR, Rk.textContent = eR, kk.head.appendChild(Rk)
        }(document);
        const jk = new Gj(ck.current, Rk, Uk.current),
          rk = jk.subscribe(bk);
        return Gk(jk), null === (kk = Ck.current) || void 0 === kk || kk.call(Ck, jk), Ak.current && jk.play(), yk.current.focus({
          preventScroll: !0
        }), () => {
          var kk;
          rk(), jk.destroy(), null === (kk = Ck.current) || void 0 === kk || kk.call(Ck, null)
        }
      }), [Rk]);
      const qk = null !== Ek && Ek.input.inputRecorded,
        nk = null === Ek || null === Lk ? void 0 : Ek.chapters.findLast((kk => Ek.timeline.toPosition(kk.startMs) <= Lk.positionMs));
      return (0, Dk.jsxs)("div", {
        ref: yk,
        className: void 0 === jk ? "brv-player" : `brv-player ${jk}`,
        tabIndex: 0,
        onKeyDown: kk => {
          if (kk.target instanceof HTMLSelectElement) return;
          if (" " === kk.key && kk.target !== kk.currentTarget && kk.target instanceof HTMLButtonElement) return;
          const Rk = function(kk) {
            let {
              key: Rk,
              shiftKey: jk,
              ctrlKey: rk,
              metaKey: Yk,
              altKey: Qk
            } = kk;
            if (rk || Yk || Qk) return null;
            const wk = Number(Rk) - 1;
            if (/^[1-9]$/.test(Rk) && wk < tk.length) return {
              type: "setSpeed",
              speed: tk[wk]
            };
            switch (Rk.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: jk ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: jk ? 1e3 : 5e3
                };
              case "j":
                return {
                  type: "seekBy", deltaMs: -1e4
                };
              case "l":
                return {
                  type: "seekBy", deltaMs: 1e4
                };
              case ",":
                return {
                  type: "stepFrame", direction: -1
                };
              case ".":
                return {
                  type: "stepFrame", direction: 1
                };
              case "n":
                return {
                  type: "chapter", direction: jk ? -1 : 1
                };
              case "s":
                return {
                  type: "toggleSkipInactive"
                };
              case "f":
                return {
                  type: "toggleFullscreen"
                };
              case "i":
                return {
                  type: "toggleKeys"
                };
              default:
                return null
            }
          }(kk);
          null !== Rk && null !== Ek && null !== Lk && (kk.preventDefault(), function(kk, Rk, jk, rk) {
            switch (Rk.type) {
              case "togglePlay":
                kk.togglePlay();
                break;
              case "seekBy":
                kk.seekBy(Rk.deltaMs);
                break;
              case "stepFrame":
                kk.stepFrame(Rk.direction);
                break;
              case "setSpeed":
                kk.setSpeed(Rk.speed);
                break;
              case "chapter":
                kk.goToChapter(Rk.direction);
                break;
              case "toggleSkipInactive":
                kk.setSkipInactive(!jk.skipInactive);
                break;
              case "toggleFullscreen":
                Kj(rk.root);
                break;
              case "toggleKeys":
                rk.toggleKeys()
            }
          }(Ek, Rk, Lk, {
            root: kk.currentTarget,
            toggleKeys: lk
          }))
        },
        children: [(0, Dk.jsxs)("div", {
          ref: ck,
          className: "brv-viewport",
          onClick: () => {
            null === Ek || void 0 === Ek || Ek.togglePlay()
          },
          children: [null !== Lk && null !== Lk.notice && (0, Dk.jsx)("div", {
            className: "brv-overlay",
            children: wk[Lk.notice]
          }), null !== Ek && Ik && qk && (0, Dk.jsx)(dj, {
            controller: Ek,
            labels: wk
          })]
        }), null !== Ek && null !== Lk && (0, Dk.jsxs)(Dk.Fragment, {
          children: [(0, Dk.jsx)(Sk, {
            controller: Ek,
            frames: Ek.frames,
            input: Ek.input,
            markers: Ek.markers,
            inactiveRanges: Ek.inactiveRanges,
            videoGaps: Ek.videoGaps,
            labels: wk
          }), Ek.chapters.length > 1 && (0, Dk.jsx)("div", {
            className: "brv-chapters",
            children: Ek.chapters.map((kk => (0, Dk.jsxs)("button", {
              type: "button",
              className: kk === nk ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Ek.seekToPosition(Ek.timeline.toPosition(kk.startMs))
              },
              children: [kk.label, " \xb7 ", Bk(kk.endMs - kk.startMs)]
            }, kk.startMs)))
          }), (0, Dk.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Dk.jsx)(nj, {
              label: Lk.playing ? wk.pause : wk.play,
              onClick: () => {
                Ek.togglePlay()
              },
              children: (0, Dk.jsx)(Sj, {
                path: Lk.playing ? qj.pause : qj.play
              })
            }), (0, Dk.jsxs)("span", {
              className: "brv-time",
              children: [Bk(Lk.positionMs), " / ", Bk(Lk.durationMs)]
            }), (0, Dk.jsx)("select", {
              className: "brv-speed",
              value: Lk.speed,
              title: `${wk.speed} (1-${tk.length})`,
              "aria-label": wk.speed,
              onChange: kk => {
                Ek.setSpeed(Number(kk.target.value))
              },
              children: tk.map((kk => (0, Dk.jsxs)("option", {
                value: kk,
                children: [kk, "x"]
              }, kk)))
            }), (0, Dk.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Lk.skipInactive,
              title: `${wk.skipInactive} (S)`,
              onClick: () => {
                Ek.setSkipInactive(!Lk.skipInactive)
              },
              children: [(0, Dk.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), wk.skipInactive]
            }), qk && (0, Dk.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Ik,
              title: `${wk.keys} (I)`,
              onClick: lk,
              children: [(0, Dk.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), wk.keys]
            }), document.fullscreenEnabled && (0, Dk.jsx)(nj, {
              label: wk.fullscreen,
              onClick: () => {
                Kj(yk.current)
              },
              children: (0, Dk.jsx)(Sj, {
                path: qj.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var pj = jk(8070);
    const zj = ["bloxd.io", window.location.hostname];

    function Fj(kk) {
      let {
        gameAnalyticsId: Rk,
        recordingId: jk,
        userContext: Yk,
        autoPlay: Qk
      } = kk;
      const {
        t: wk
      } = (0, nk.D)(), [Tk, ck] = (0, rk.useState)({
        status: "loading"
      }), [yk, Uk] = (0, rk.useState)(0), Ak = (0, rk.useMemo)((() => function(kk) {
        return {
          play: kk("studio:replayPlay"),
          pause: kk("studio:replayPause"),
          speed: kk("studio:replaySpeed"),
          skipInactive: kk("studio:replaySkipIdle"),
          fullscreen: kk("studio:replayFullscreen"),
          tabHidden: kk("studio:replayTabHidden"),
          videoFailed: kk("studio:replayVideoFailed"),
          nothingToShow: kk("studio:replayNothingToShow"),
          videoGap: kk("studio:replayVideoGap"),
          error: kk("general:error"),
          graphicsCrash: kk("studio:replayMarkerGraphicsCrash"),
          death: kk("studio:replayMarkerDeath"),
          fps: Rk => kk("studio:replayFps", {
            fps: Rk
          }),
          keys: kk("studio:replayKeys"),
          unboundKey: Rk => kk("studio:replayUnboundKey", {
            key: Rk
          }),
          unboundKeys: Rk => kk("studio:replayUnboundKeys", {
            keys: Rk
          })
        }
      }(wk)), [wk]), Ck = (0, rk.useMemo)((() => ({
        resourceHosts: zj,
        loadTelemetryChunk: Fk.A,
        refreshUrls: async () => (0, Fk.p)(await pj.b.getReplay(Yk, Rk, jk)),
        segmentUrls: {
          load: async kk => (await pj.b.getReplaySegmentUrls(Yk, Rk, jk, kk, [])).videoSegments,
          maxSequences: Zk.b
        },
        telemetryUrls: {
          load: async kk => (await pj.b.getReplaySegmentUrls(Yk, Rk, jk, [], kk)).telemetrySegments,
          maxSequences: Zk.f
        }
      })), [Rk, jk]);
      return (0, rk.useEffect)((() => {
        let kk = !1;
        return ck({
          status: "loading"
        }), (0, Fk.C)({
          getReplay: () => pj.b.getReplay(Yk, Rk, jk),
          loadDomEvents: Fk.w,
          onPreparing: () => {
            ck({
              status: "preparing"
            })
          },
          wait: kk => new Promise((Rk => {
            setTimeout(Rk, kk)
          })),
          isCancelled: () => kk
        }).then((Rk => {
          if (!kk && null !== Rk) {
            const kk = (0, Fk.s)(Rk.replay, Rk.domEvents, (kk => wk("studio:replayVisit", {
              number: kk
            })));
            ck({
              status: "loaded",
              value: kk
            })
          }
        })).catch((Rk => {
          console.error("Failed to load studio replay", Rk), kk || ck({
            status: "error",
            message: (0, Fk.l)(Rk, wk("studio:replayLoadFailed"))
          })
        })), () => {
          kk = !0
        }
      }), [Rk, jk, yk]), "loading" === Tk.status ? (0, Dk.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Dk.jsx)(ak.c, {})
      }) : "preparing" === Tk.status ? (0, Dk.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Dk.jsx)(ak.c, {}), wk("studio:replayPreparing")]
      }) : "error" === Tk.status ? (0, Dk.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Tk.message, (0, Dk.jsx)(pk._, {
          onClick: () => {
            Uk((kk => kk + 1))
          },
          children: wk("general:tryAgain")
        })]
      }) : (0, Dk.jsx)(aj, {
        className: "StudioReplayPlayer",
        data: Tk.value,
        labels: Ak,
        options: Ck,
        autoPlay: Qk || yk > 0
      })
    }

    function Hj(kk) {
      let {
        onPlay: Rk
      } = kk;
      const {
        t: jk
      } = (0, nk.D)();
      return (0, Dk.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": jk("general:play"),
        onClick: Rk,
        children: (0, Dk.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Dk.jsx)(zk.e, {
            name: "play"
          })
        })
      })
    }
    var Zj = jk(1606);
    const oj = Fk.P.replay,
      tj = Fk.P.filters,
      Xj = Fk.P.endedAt,
      xj = {
        newPlayers: "studio:replaysFilterNewPlayers",
        quickQuits: "studio:replaysFilterQuickQuits",
        neverMoved: "studio:replaysFilterNeverMoved",
        leftAfterDying: "studio:replaysFilterLeftAfterDying",
        unboundKeys: "studio:replaysFilterUnboundKeys",
        lowFps: "studio:replaysFilterLowFps",
        mobile: "studio:replaysFilterMobile",
        chromebooks: "studio:replaysFilterChromebooks",
        errors: "studio:replaysFilterErrors"
      },
      Jj = {
        mobile: "studio:replayTagMobile",
        tablet: "studio:replayTagTablet",
        chromebook: "studio:replayTagChromebook",
        newPlayer: "studio:replayTagNewPlayer",
        quickQuit: "studio:replayTagQuickQuit",
        neverMoved: "studio:replayTagNeverMoved",
        leftAfterDying: "studio:replayTagLeftAfterDying",
        unboundKeys: "studio:replayTagUnboundKeys",
        lowFps: "studio:replayTagLowFps",
        error: "studio:replayTagError"
      };

    function Nj(kk) {
      let {
        item: Rk,
        selected: jk,
        onSelect: rk
      } = kk;
      const {
        t: Yk
      } = (0, nk.D)(), wk = (0, Fk.n)(Rk);
      return (0, Dk.jsxs)("button", {
        type: "button",
        className: Qk()("StudioReplayListItem", {
          StudioReplayListItemSelected: jk
        }),
        onClick: rk,
        children: [(0, Dk.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Dk.jsx)("span", {
            children: (0, Fk.k)(Rk.startedAtMs)
          }), (0, Dk.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: Bk(Rk.inGameDurationMs)
          })]
        }), wk.length > 0 && (0, Dk.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: wk.map((kk => (0, Dk.jsx)("span", {
            className: Qk()("StudioReplayTag", `StudioReplayTag-${kk}`),
            children: Yk(Jj[kk])
          }, kk)))
        })]
      })
    }

    function vj(kk) {
      let {
        gameAnalyticsId: Rk,
        userContext: jk,
        availability: rk
      } = kk;
      const {
        t: Yk
      } = (0, nk.D)();
      return "on" === rk ? (0, Dk.jsx)(fj, {
        gameAnalyticsId: Rk,
        userContext: jk
      }) : "failed" === rk ? (0, Dk.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Dk.jsx)(zk.e, {
          name: "face-dizzy"
        }), Yk("studio:replaysStartFailed"), (0, Dk.jsx)(pk._, {
          onClick: () => {
            qk.b.startNow()
          },
          children: Yk("general:tryAgain")
        })]
      }) : (0, Dk.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Dk.jsx)(ak.c, {})
      })
    }

    function fj(kk) {
      var Rk, jk;
      let {
        gameAnalyticsId: Yk,
        userContext: wk
      } = kk;
      const {
        t: Tk
      } = (0, nk.D)(), ck = function(kk, Rk) {
        const {
          t: jk
        } = (0, nk.D)(), [Yk, Qk] = (0, rk.useState)({
          status: "loading"
        });
        return (0, rk.useEffect)((() => {
          let rk = !1;
          return Qk({
            status: "loading"
          }), pj.b.listReplays(Rk, kk).then((kk => {
            rk || Qk({
              status: "loaded",
              value: kk
            })
          })).catch((kk => {
            console.error("Failed to list studio replays", kk), rk || Qk({
              status: "error",
              message: (0, Fk.l)(kk, jk("studio:replaysLoadFailed"))
            })
          })), () => {
            rk = !0
          }
        }), [kk]), Yk
      }(Yk, wk), [yk, Uk] = (0, Kk.n)(), Ak = (0, Fk.L)(yk.get(tj)), Ck = (0, Fk.I)(yk.get(Xj)), Ek = yk.get(oj), Gk = "loaded" === ck.status ? (0, Fk.d)(ck.value.recordings, Ak, Ck) : [], Lk = "loaded" === ck.status ? (0, Fk.Q)(ck.value.recordings, Gk, Ek) : [], bk = null !== (Rk = null !== Ek && void 0 !== Ek ? Ek : null === (jk = Lk[0]) || void 0 === jk ? void 0 : jk.recordingId) && void 0 !== Rk ? Rk : null, [Bk, Ik] = (0, rk.useState)(Ek), [dk, lk] = (0, rk.useState)(!1), Sk = (0, rk.useRef)(null), qk = (0, rk.useRef)(null !== Ek), Zk = (0, rk.useRef)(null);

      function tk(kk) {
        kk === Bk && kk === bk || (Zk.current = null, qk.current = !0, lk(!0), Ik(kk), Uk((Rk => {
          (0, Kk.j)(Rk, oj, kk)
        }), {
          push: !0
        }))
      }

      function Xk(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        bk !== Bk && (Zk.current = bk), Uk((jk => {
          (0, Kk.j)(jk, oj, bk), (0, Kk.j)(jk, tj, (0, Fk.j)(kk)), Rk && (0, Kk.j)(jk, Xj, null)
        }))
      }
      if ((0, rk.useEffect)((() => {
          null !== Ek && Ek !== Zk.current && Ik(Ek)
        }), [Ek]), (0, rk.useEffect)((() => {
          qk.current && null !== Sk.current && (qk.current = !1, Sk.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [Bk, ck.status]), "loading" === ck.status) return (0, Dk.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Dk.jsx)(ak.c, {})
      });
      if ("error" === ck.status) return (0, Dk.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Dk.jsx)(zk.e, {
          name: "face-dizzy"
        }), ck.message]
      });
      const {
        recordings: xk,
        dailyQuota: Jk
      } = ck.value;
      if (0 === xk.length) return (0, Dk.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Dk.jsx)(zk.e, {
          name: "video"
        }), Tk(0 === Jk ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Nk = Fk.N.filter((kk => xk.some((Rk => (0, Fk.G)(Rk, kk))))),
        vk = bk !== Bk;
      return (0, Dk.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Dk.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== Ck && (0, Dk.jsxs)(pk._, {
            active: !0,
            onClick: () => {
              Xk(Ak, !0)
            },
            children: [Tk("studio:replaysFilterEndedAt", {
              minutes: (0, Hk.w)(Ck.minute, Ck.orLonger ? Ck.minute : 1 / 0)
            }), (0, Dk.jsx)(zk.e, {
              name: "xmark"
            })]
          }), Nk.map((kk => (0, Dk.jsx)(pk._, {
            active: Ak.includes(kk),
            onClick: () => {
              ! function(kk) {
                Xk(Ak.includes(kk) ? Ak.filter((Rk => Rk !== kk)) : [...Ak, kk])
              }(kk)
            },
            children: Tk(xj[kk])
          }, kk))), Jk > 0 && (0, Dk.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Tk("studio:replaysQuota", {
              count: Jk
            })
          })]
        }), (0, Dk.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Dk.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Gk.length && (0, Dk.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Tk("studio:replaysNoMatch"), (0, Dk.jsx)(pk._, {
                onClick: () => {
                  Xk([], !0)
                },
                children: Tk("studio:replaysClearFilters")
              })]
            }), Lk.map((kk => (0, Dk.jsx)(Nj, {
              item: kk,
              selected: kk.recordingId === bk,
              onSelect: () => {
                tk(kk.recordingId)
              }
            }, kk.recordingId)))]
          }), null !== bk && (0, Dk.jsxs)(Zj.b, {
            level: 2,
            surface: "page",
            ref: Sk,
            className: Qk()("StudioReplayViewer", {
              StudioReplayViewerWaiting: vk
            }),
            children: [!vk && (0, Dk.jsx)(Fj, {
              gameAnalyticsId: Yk,
              recordingId: bk,
              userContext: wk,
              autoPlay: dk
            }, bk), vk && (0, Dk.jsx)(Hj, {
              onPlay: () => {
                tk(bk)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);