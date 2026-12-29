export const id = 339;
export const ids = [339];
export const modules = {
  44540: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => DC
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk);
    const wk = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      ik = 3e3;

    function Gk(kk) {
      return kk.down && kk.inPlay && !kk.bound
    }

    function Vk(kk, ek) {
      let Ck = 0,
        Xk = kk.length;
      for (; Ck < Xk;) {
        const Sk = Ck + Xk >> 1;
        kk[Sk].atMs <= ek ? Ck = Sk + 1 : Xk = Sk
      }
      return Ck - 1
    }

    function Yk(kk) {
      let {
        code: ek,
        unbound: Ck
      } = kk;
      return `${ek}:${Ck}`
    }

    function dk(kk, ek) {
      return ek[1] - kk[1] || (kk[0] < ek[0] ? -1 : 1)
    }
    const uk = {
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

    function Kk(kk) {
      var ek;
      const Ck = uk[kk];
      if (void 0 !== Ck) return Ck;
      const Xk = null !== (ek = /^(?:Key|Digit)(.)$/.exec(kk)) && void 0 !== ek ? ek : /^Numpad(.+)$/.exec(kk);
      return null !== Xk ? kk.startsWith("Numpad") ? `Num ${Xk[1]}` : Xk[1] : kk
    }
    const Qk = 250,
      Jk = 60;
    var Pk = Ck(1402);
    const xk = 6;

    function ck(kk) {
      const ek = Math.max(0, Math.floor(kk / 1e3)),
        Ck = Math.floor(ek / 3600),
        Xk = Math.floor(ek % 3600 / 60),
        Sk = String(ek % 60).padStart(2, "0");
      return Ck > 0 ? `${Ck}:${String(Xk).padStart(2,"0")}:${Sk}` : `${Xk}:${Sk}`
    }

    function Ak(kk, ek) {
      return getComputedStyle(kk).getPropertyValue(ek).trim()
    }

    function yk(kk, ek) {
      switch (kk.kind) {
        case "note":
          return kk.label;
        case "hidden":
          return ek.tabHidden;
        default:
          return ek[kk.kind]
      }
    }

    function Uk(kk) {
      let {
        draw: ek,
        className: Ck
      } = kk;
      const Sk = (0, Xk.useRef)(null);
      return (0, Xk.useEffect)((() => {
        const kk = Sk.current,
          Ck = kk.getContext("2d");
        if (null === ek || null === Ck) return;
        const {
          clientWidth: Xk,
          clientHeight: Tk
        } = kk, wk = window.devicePixelRatio;
        kk.width = Math.round(Xk * wk), kk.height = Math.round(Tk * wk), Ck.setTransform(wk, 0, 0, wk, 0, 0), ek(Ck, Xk, Tk, kk)
      }), [ek]), (0, Pk.jsx)("canvas", {
        ref: Sk,
        className: Ck
      })
    }

    function Rk(kk) {
      let {
        controller: ek,
        frames: Ck,
        input: Sk,
        markers: Tk,
        inactiveRanges: wk,
        videoGaps: Vk,
        labels: Yk
      } = kk;
      const {
        timeline: uk
      } = ek, Rk = (0, Xk.useRef)(null), [lk, pk] = (0, Xk.useState)(0), [nk, fk] = (0, Xk.useState)(null), Zk = (0, Xk.useRef)(null), ak = Math.max(1, uk.durationMs);
      ! function(kk, ek, Ck) {
        (0, Xk.useEffect)((() => {
          let Xk = 0,
            Sk = NaN;
          const Tk = () => {
            var wk;
            Xk = requestAnimationFrame(Tk);
            const ik = (null !== (wk = ek.current) && void 0 !== wk ? wk : kk.getPositionMs()) / Math.max(1, kk.timeline.durationMs) * 100;
            ik !== Sk && (Sk = ik, Ck.current.style.setProperty("--brv-position", `${ik}%`))
          };
          return Tk(), () => {
            cancelAnimationFrame(Xk)
          }
        }), [kk])
      }(ek, Zk, Rk), (0, Xk.useEffect)((() => {
        const kk = Rk.current,
          ek = new ResizeObserver((() => {
            pk(kk.clientWidth)
          }));
        return ek.observe(kk), () => {
          ek.disconnect()
        }
      }), []);
      const qk = (0, Xk.useMemo)((() => 0 === lk ? null : function(kk, ek, Ck) {
          const Xk = Math.max(1, Math.min(Ck, Math.floor(ek.durationMs / Qk))),
            Sk = ek.durationMs / Xk,
            Tk = new Array(Xk).fill(0);
          for (const wk of kk) ek.contains(wk.atMs) && Tk[Math.min(Xk - 1, Math.floor(ek.toPosition(wk.atMs) / Sk))]++;
          return {
            bucketMs: Sk,
            fps: Tk.map((kk => 0 === kk ? null : 1e3 * kk / Sk))
          }
        }(Ck, uk, Math.round(lk))), [Ck, uk, lk]),
        bk = ek.lowFps,
        rk = (0, Xk.useMemo)((() => null === qk ? null : (kk, ek, Ck, Xk) => {
          ! function(kk, ek, Ck, Xk, Sk, Tk) {
            kk.clearRect(0, 0, Ck, Xk);
            const wk = Ck / ek.fps.length;
            ek.fps.forEach(((ek, Ck) => {
              if (null === ek) return;
              const ik = Math.max(1, Math.min(ek, Jk) / Jk * Xk);
              kk.fillStyle = ek < Sk ? Tk.lowFps : Tk.fps, kk.fillRect(Ck * wk, Xk - ik, Math.max(1, wk), ik)
            }))
          }(kk, qk, ek, Ck, bk, {
            fps: Ak(Xk, "--brv-fps"),
            lowFps: Ak(Xk, "--brv-low-fps")
          })
        }), [qk, bk]),
        Mk = (0, Xk.useMemo)((() => {
          if (0 === lk || !Sk.inputRecorded) return null;
          const kk = function(kk, ek, Ck) {
            const Xk = Math.max(1, ek.durationMs) / Ck,
              Sk = new Array(Ck).fill(0),
              Tk = new Array(Ck).fill(0);
            for (const wk of kk) {
              if (!wk.down || !ek.contains(wk.atMs)) continue;
              const kk = Math.min(Ck - 1, Math.floor(ek.toPosition(wk.atMs) / Xk));
              Sk[kk]++, Gk(wk) && Tk[kk]++
            }
            return {
              presses: Sk,
              unbound: Tk
            }
          }(Sk.keys, uk, Math.max(1, Math.round(lk)));
          return (ek, Ck, Xk, Sk) => {
            ! function(kk, ek, Ck, Xk, Sk) {
              kk.clearRect(0, 0, Ck, Xk);
              const Tk = Ck / ek.presses.length;
              ek.presses.forEach(((Ck, wk) => {
                if (0 === Ck) return;
                const ik = ek.unbound[wk] > 0;
                kk.globalAlpha = ik ? 1 : Math.min(1, .35 + .15 * Ck), kk.fillStyle = ik ? Sk.unbound : Sk.presses, kk.fillRect(wk * Tk, 0, Math.max(ik ? 2 : 1, Tk), Xk)
              })), kk.globalAlpha = 1
            }(ek, kk, Ck, Xk, {
              presses: Ak(Sk, "--brv-key-press"),
              unbound: Ak(Sk, "--brv-key-unbound")
            })
          }
        }), [Sk, uk, lk]),
        jk = (0, Xk.useMemo)((() => function(kk) {
          const ek = [];
          for (const Xk of kk) {
            var Ck;
            if (!Gk(Xk)) continue;
            let kk = ek.at(-1);
            (void 0 === kk || Xk.atMs - kk.endMs > ik) && (kk = {
              startMs: Xk.atMs,
              endMs: Xk.atMs,
              counts: new Map
            }, ek.push(kk)), kk.endMs = Xk.atMs, kk.counts.set(Xk.code, (null !== (Ck = kk.counts.get(Xk.code)) && void 0 !== Ck ? Ck : 0) + 1)
          }
          return ek.map((kk => {
            let {
              startMs: ek,
              endMs: Ck,
              counts: Xk
            } = kk;
            return {
              startMs: ek,
              endMs: Ck,
              keys: [...Xk].sort(dk)
            }
          }))
        }(Sk.keys.filter((kk => uk.contains(kk.atMs))))), [Sk.keys, uk]),
        Lk = kk => uk.toPosition(kk) / ak * 100,
        zk = kk => Lk(kk) / 100 * lk,
        hk = kk => {
          const ek = Rk.current.getBoundingClientRect();
          return {
            px: kk - ek.left,
            positionMs: Math.max(0, Math.min(ek.width, kk - ek.left)) / ek.width * ak
          }
        },
        Dk = null === nk || 0 === lk ? null : {
          px: nk,
          positionMs: Math.max(0, Math.min(lk, nk)) / lk * ak
        },
        Ek = null === Dk || null === qk ? null : function(kk, ek) {
          const Ck = Math.max(0, Math.min(kk.fps.length - 1, Math.floor(ek / kk.bucketMs))),
            Xk = kk.fps[Ck];
          return null === Xk ? null : Math.round(Xk)
        }(qk, Dk.positionMs),
        sk = null !== Dk && Vk.some((kk => Dk.px >= zk(kk.startMs) && Dk.px < zk(kk.endMs))),
        Ik = null === Dk ? void 0 : Tk.find((kk => {
          var ek;
          return Dk.px >= zk(kk.atMs) - xk && Dk.px <= zk(null !== (ek = kk.endMs) && void 0 !== ek ? ek : kk.atMs) + xk
        })),
        tk = null === Dk ? void 0 : jk.find((kk => Dk.px >= zk(kk.startMs) - xk && Dk.px <= zk(kk.endMs) + xk));
      return (0, Pk.jsxs)("div", {
        ref: Rk,
        className: Sk.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: kk => {
          kk.currentTarget.setPointerCapture(kk.pointerId);
          const ek = hk(kk.clientX);
          fk(ek.px), Zk.current = ek.positionMs
        },
        onPointerMove: kk => {
          const ek = hk(kk.clientX);
          fk(ek.px), null !== Zk.current && (Zk.current = ek.positionMs)
        },
        onPointerUp: kk => {
          null !== Zk.current && (ek.seekToPosition(hk(kk.clientX).positionMs), Zk.current = null)
        },
        onPointerCancel: () => {
          Zk.current = null, fk(null)
        },
        onPointerLeave: () => {
          fk(null)
        },
        children: [(0, Pk.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Pk.jsx)(Uk, {
            draw: rk,
            className: "brv-seekbar-canvas"
          }), wk.map((kk => {
            const ek = Lk(kk.startMs);
            return (0, Pk.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${ek}%`,
                width: Lk(kk.endMs) - ek + "%"
              }
            }, kk.startMs)
          })), Vk.map((kk => {
            const ek = Lk(kk.startMs);
            return (0, Pk.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${ek}%`,
                width: Lk(kk.endMs) - ek + "%"
              }
            }, kk.startMs)
          })), (0, Pk.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== Dk && (0, Pk.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: Dk.px
            }
          })]
        }), Sk.inputRecorded && (0, Pk.jsx)(Uk, {
          draw: Mk,
          className: "brv-seekbar-input"
        }), (0, Pk.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Tk.map(((kk, ek) => {
            var Ck;
            const Xk = Lk(kk.atMs),
              Sk = void 0 !== kk.endMs;
            return (0, Pk.jsx)("div", {
              className: `brv-marker brv-marker-${kk.kind}${Sk?" brv-marker-range":""}`,
              style: {
                left: `${Xk}%`,
                width: Sk ? Lk(null !== (Ck = kk.endMs) && void 0 !== Ck ? Ck : kk.atMs) - Xk + "%" : void 0
              }
            }, ek)
          }))
        }), (0, Pk.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== Dk && (0, Pk.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: Dk.px
          },
          children: [ck(Dk.positionMs), null !== Ek && ` \xb7 ${Yk.fps(Ek)}`, void 0 !== Ik && ` \xb7 ${yk(Ik,Yk)}`, sk && ` \xb7 ${Yk.videoGap}`, void 0 !== tk && ` \xb7 ${Yk.unboundKeys((Wk=tk.keys,Wk.map((kk=>{let[ek,Ck]=kk;return Ck>1?`${Kk(ek)} \xd7${Ck}`:Kk(ek)})).join(", ")))}`]
        })]
      });
      var Wk
    }
    var lk = Ck(7977),
      pk = Ck(1510),
      nk = Ck(7741),
      fk = Ck(2019),
      Zk = Ck(2007),
      ak = Ck(1917),
      qk = Ck(10426),
      bk = Ck(8908),
      rk = Ck(8902);
    const Mk = [.5, 1, 2, 4, 8, 16];
    var jk = Ck(44544);

    function Lk(kk) {
      const ek = kk.filter((kk => kk.endMs > kk.startMs)).sort(((kk, ek) => kk.startMs - ek.startMs)),
        Ck = [];
      for (const Xk of ek) {
        const kk = Ck.at(-1);
        void 0 !== kk && Xk.startMs <= kk.endMs ? kk.endMs = Math.max(kk.endMs, Xk.endMs) : Ck.push({
          ...Xk
        })
      }
      return Ck
    }
    class zk {
      constructor(kk) {
        this.Ld = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Ld = Lk(kk), this.positionStarts = [];
        let ek = 0;
        for (const Ck of this.Ld) this.positionStarts.push(ek), ek += Ck.endMs - Ck.startMs;
        this.durationMs = ek
      }
      get startMs() {
        var kk, ek;
        return null !== (kk = null === (ek = this.Ld[0]) || void 0 === ek ? void 0 : ek.startMs) && void 0 !== kk ? kk : 0
      }
      get endMs() {
        var kk, ek;
        return null !== (kk = null === (ek = this.Ld.at(-1)) || void 0 === ek ? void 0 : ek.endMs) && void 0 !== kk ? kk : 0
      }
      toPosition(kk) {
        for (let ek = 0; ek < this.Ld.length; ek++) {
          const Ck = this.Ld[ek];
          if (kk < Ck.endMs) return this.positionStarts[ek] + Math.max(0, kk - Ck.startMs)
        }
        return this.durationMs
      }
      toTime(kk) {
        const ek = Math.max(0, Math.min(this.durationMs, kk));
        for (let Ck = this.Ld.length - 1; Ck >= 0; Ck--)
          if (ek >= this.positionStarts[Ck]) return this.Ld[Ck].startMs + (ek - this.positionStarts[Ck]);
        return this.startMs
      }
      contains(kk) {
        return this.Ld.some((ek => kk >= ek.startMs && kk < ek.endMs))
      }
      nextPlayableTime(kk) {
        for (const ek of this.Ld) {
          if (kk < ek.startMs) return ek.startMs;
          if (kk < ek.endMs) return kk
        }
        return null
      }
    }

    function hk(kk) {
      return [...kk].sort(((kk, ek) => kk.startMs - ek.startMs))
    }

    function Dk(kk, ek) {
      let Ck = 1 / 0,
        Xk = -1 / 0;
      const Sk = kk => {
        Ck = Math.min(Ck, kk), Xk = Math.max(Xk, kk)
      };
      for (const Tk of [...kk.videoSegments, ...kk.telemetryChunks]) Sk(Tk.startMs), Sk(Tk.endMs);
      for (const Tk of kk.domEvents) Sk(ek.toEpoch(Tk.timestamp));
      return Ck < Xk ? {
        startMs: Ck,
        endMs: Xk
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class Ek {
      constructor(kk, ek) {
        this.wallNowMs = ek, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = kk, this.anchorWallMs = ek()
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
    const sk = "bloxd-clock";
    class Ik {
      constructor(kk) {
        this.samples = void 0, this.samples = [];
        for (const Ck of kk) {
          var ek;
          const kk = Ck.data;
          Ck.type === jk.c.Custom && (null === kk || void 0 === kk ? void 0 : kk.tag) === sk && "number" === typeof(null === (ek = kk.payload) || void 0 === ek ? void 0 : ek.epochMs) && this.samples.push({
            domMs: Ck.timestamp,
            offsetMs: kk.payload.epochMs - Ck.timestamp
          })
        }
        this.samples.sort(((kk, ek) => kk.domMs - ek.domMs))
      }
      toEpoch(kk) {
        return kk + this.offsetAtDom(kk)
      }
      toDom(kk) {
        return kk - this.offsetAtDom(kk)
      }
      offsetAtDom(kk) {
        var ek, Ck;
        let Xk = 0,
          Sk = this.samples.length - 1;
        for (; Xk < Sk;) {
          const ek = Math.ceil((Xk + Sk) / 2);
          this.samples[ek].domMs <= kk ? Xk = ek : Sk = ek - 1
        }
        return null !== (ek = null === (Ck = this.samples[Xk]) || void 0 === Ck ? void 0 : Ck.offsetMs) && void 0 !== ek ? ek : 0
      }
    }
    const tk = new Set([jk.e.MouseMove, jk.e.MouseInteraction, jk.e.Scroll, jk.e.Input, jk.e.TouchMove, jk.e.Drag]),
      Wk = "bloxd-active",
      Hk = "player_death",
      vk = "error",
      mk = {
        $exception: "error",
        [vk]: "error",
        death: "death",
        [Hk]: "death"
      };

    function Ok(kk, ek, Ck) {
      return function(kk, ek) {
        const Ck = [];
        for (const Xk of kk) {
          let kk = Xk.startMs;
          for (const Sk of ek) Sk.endMs <= kk || Sk.startMs >= Xk.endMs || (Sk.startMs > kk && Ck.push({
            startMs: kk,
            endMs: Sk.startMs
          }), kk = Math.max(kk, Sk.endMs));
          kk < Xk.endMs && Ck.push({
            startMs: kk,
            endMs: Xk.endMs
          })
        }
        return Ck
      }(function(kk) {
        const ek = [];
        for (const Ck of kk) {
          const kk = ek.at(-1);
          void 0 !== kk && Ck.atMs - kk.endMs <= 5e3 ? kk.endMs = Ck.atMs : ek.push({
            startMs: Ck.atMs,
            endMs: Ck.atMs
          })
        }
        return ek
      }(kk), Lk([...ek, ...Ck])).filter((kk => kk.endMs - kk.startMs >= 1e3))
    }

    function gk(kk) {
      var ek, Ck, Xk;
      return kk.type === jk.c.IncrementalSnapshot ? tk.has(null !== (Ck = null === (Xk = kk.data) || void 0 === Xk ? void 0 : Xk.source) && void 0 !== Ck ? Ck : -1) : kk.type === jk.c.Custom && (null === (ek = kk.data) || void 0 === ek ? void 0 : ek.tag) === Wk
    }
    const Nk = {
        [jk.h.MouseDown]: "mouse",
        [jk.h.TouchStart]: "touch"
      },
      Bk = {
        [jk.h.MouseUp]: "mouse",
        [jk.h.TouchEnd]: "touch",
        [jk.h.TouchCancel]: "touch"
      };

    function Fk(kk) {
      var ek, Ck;
      const Xk = kk.data;
      if (kk.type !== jk.c.IncrementalSnapshot || (null === Xk || void 0 === Xk ? void 0 : Xk.source) !== jk.e.MouseInteraction) return null;
      const Sk = Nk[null !== (ek = Xk.type) && void 0 !== ek ? ek : -1],
        Tk = null !== Sk && void 0 !== Sk ? Sk : Bk[null !== (Ck = Xk.type) && void 0 !== Ck ? Ck : -1];
      return void 0 === Tk ? null : {
        kind: 1 === Xk.pointerType ? "touch" : Tk,
        change: void 0 === Sk ? -1 : 1
      }
    }

    function ke(kk) {
      var ek;
      return kk.type === jk.c.IncrementalSnapshot && (null === (ek = kk.data) || void 0 === ek ? void 0 : ek.source) === jk.e.Scroll
    }

    function ee(kk, ek, Ck) {
      const Xk = [],
        Sk = {},
        Tk = (kk, ek) => {
          const Ck = Sk[kk];
          void 0 !== Ck && (Xk.push({
            startMs: Ck.sinceMs,
            endMs: Math.min(ek, Ck.sinceMs + 6e4)
          }), delete Sk[kk])
        };
      let wk = 0;
      const ik = kk => {
        for (; wk < Ck.length && Ck[wk].startMs <= kk; wk++) Tk("mouse", Ck[wk].startMs), Tk("touch", Ck[wk].startMs)
      };
      for (const Gk of kk) {
        const kk = ek.toEpoch(Gk.timestamp);
        ik(kk);
        for (const ek of ["mouse", "touch"]) void 0 !== Sk[ek] && kk - Sk[ek].sinceMs > 6e4 && Tk(ek, kk);
        if (ke(Gk)) Tk("touch", kk);
        else {
          const ek = Fk(Gk),
            Ck = null === ek ? void 0 : Sk[ek.kind];
          1 === (null === ek || void 0 === ek ? void 0 : ek.change) && void 0 === Ck ? Sk[ek.kind] = {
            count: 1,
            sinceMs: kk
          } : null !== ek && void 0 !== Ck && (Ck.count += ek.change, 0 === Ck.count && Tk(ek.kind, kk))
        }
        gk(Gk) && Xk.push({
          startMs: kk,
          endMs: kk
        })
      }
      return ik(1 / 0), Tk("mouse", 1 / 0), Tk("touch", 1 / 0), Xk.sort(((kk, ek) => kk.startMs - ek.startMs))
    }

    function Ce(kk, ek) {
      const Ck = [];
      for (const wk of kk)
        if (wk.type === jk.c.Custom) {
          var Xk;
          const kk = null === (Xk = wk.data) || void 0 === Xk ? void 0 : Xk.tag,
            Sk = void 0 === kk ? void 0 : mk[kk];
          void 0 !== Sk && Ck.push({
            kind: Sk,
            atMs: ek.toEpoch(wk.timestamp)
          })
        } else if (wk.type === jk.c.Plugin) {
        var Sk, Tk;
        const kk = wk.data;
        "rrweb/console@1" !== (null === kk || void 0 === kk ? void 0 : kk.plugin) || "error" !== (null === (Sk = kk.payload) || void 0 === Sk ? void 0 : Sk.level) && "assert" !== (null === (Tk = kk.payload) || void 0 === Tk ? void 0 : Tk.level) || Ck.push({
          kind: "error",
          atMs: ek.toEpoch(wk.timestamp)
        })
      }
      return Ck
    }
    const Xe = 3e6;
    class Se {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xe;
        this.fetchUrls = kk, this.onUrls = ek, this.wallNowMs = Ck, this.refreshableAfterMs = Xk, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = Ck()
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
        const ek = this.wallNowMs();
        this.lastRefreshWallMs = ek;
        let Ck = !1;
        kk().then((kk => {
          this.destroyed || (this.urlsFetchedAtWallMs = ek, this.onUrls(kk))
        })).catch((kk => {
          console.error("Failed to refresh the replay's URLs.", kk), Ck = !0
        })).finally((() => {
          this.inFlight = !1, Ck && this.request()
        }))
      }
    }
    class oe {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xe;
        this.source = kk, this.description = ek, this.wallNowMs = Ck, this.refreshableAfterMs = Xk, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(kk) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const ek = this.wallNowMs();
        for (const Ck of kk) this.entries.set(Ck.sequence, {
          urls: Ck,
          fetchedAtWallMs: ek
        })
      }
      get(kk) {
        const ek = this.getFresh(kk);
        return null !== ek ? ek : null === this.source || this.unavailable.has(kk) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(kk) {
        return null === this.getFresh(kk) && !this.unavailable.has(kk)
      }
      request(kk) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const ek = kk.filter((kk => this.needs(kk)));
        ek.length > 0 && this.fetch(this.source, ek.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(kk) {
        const ek = this.entries.get(kk);
        return void 0 === ek ? null : null === this.source || this.wallNowMs() - ek.fetchedAtWallMs < this.refreshableAfterMs ? ek.urls : null
      }
      fetch(kk, ek) {
        this.inFlight = !0;
        const Ck = this.wallNowMs();
        kk.load(ek).then((kk => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const Xk = new Set;
          for (const ek of kk) this.entries.set(ek.sequence, {
            urls: ek,
            fetchedAtWallMs: Ck
          }), Xk.add(ek.sequence);
          for (const Ck of ek) Xk.has(Ck) || (console.warn(`Replay sequence ${Ck} has no ${this.description}.`), this.unavailable.add(Ck))
        })).catch((kk => {
          console.error(`Failed to fetch the replay's ${this.description}.`, kk), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Te {
      constructor(kk, ek, Ck, Xk) {
        let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          wk = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Xe;
        this.load = ek, this.onLoaded = Ck, this.onFailed = Xk, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = we([]), this.hidden = [], this.destroyed = !1, this.chunks = [...kk].sort(((kk, ek) => kk.startMs - ek.startMs)).map((kk => ({
          chunk: kk,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new oe(Sk, "telemetry URLs", Tk, wk), this.urls.reset(Ve(kk))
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
      update(kk, ek, Ck) {
        if (null === this.load || this.destroyed) return;
        const Xk = ek.toPosition(kk),
          Sk = ek.toTime(Xk - 1e4),
          Tk = ek.toTime(Xk + 6e4 * Math.max(1, Ck)),
          wk = ek.toTime(Xk + 12e4 * Math.max(1, Ck)),
          ik = this.chunks.filter((kk => "idle" === kk.status && kk.chunk.endMs >= Sk && kk.chunk.startMs <= wk)).sort(((ek, Ck) => Ye(kk, ek.chunk) - Ye(kk, Ck.chunk)));
        this.urls.request(ik.flatMap((kk => {
          var ek;
          let {
            chunk: Ck
          } = kk;
          return null !== (ek = Ck.sequence) && void 0 !== ek ? ek : []
        })));
        for (const Gk of ik) {
          if (this.loading >= 3) return;
          const kk = Gk.chunk.startMs <= Tk ? this.getUrl(Gk.chunk) : null;
          null !== kk && this.startLoad(Gk, kk, this.load)
        }
      }
      replaceUrls(kk) {
        this.urls.reset(Ve(kk));
        for (const ek of this.chunks) {
          const Ck = kk.find((kk => kk.startMs === ek.chunk.startMs && kk.endMs === ek.chunk.endMs));
          void 0 !== Ck && (ek.chunk = Ck, "failed" === ek.status && (ek.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(kk) {
        var ek;
        if (void 0 === kk.sequence) return null !== (ek = kk.url) && void 0 !== ek ? ek : null;
        const Ck = this.urls.get(kk.sequence);
        return "string" === typeof Ck ? null : Ck.url
      }
      startLoad(kk, ek, Ck) {
        kk.status = "loading", kk.attempts++, this.loading++, Ck(ek).then((ek => {
          this.destroyed || (kk.status = "loaded", kk.telemetry = ek, this.merge(), this.onLoaded())
        })).catch((ek => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${kk.chunk.startMs}-${kk.chunk.endMs}.`, ek), kk.status = kk.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const kk = function(kk) {
          const ek = [];
          let Ck = !1;
          for (const Xk of kk) {
            const kk = ek.at(-1);
            if (null === Xk.telemetry) {
              Ck = !1;
              continue
            }
            const Sk = ie(Xk.telemetry, Xk.chunk);
            void 0 !== kk && Ck && Xk.chunk.startMs <= kk.endMs + 1e3 ? (kk.telemetry.push(Sk), kk.endMs = Xk.chunk.endMs) : (ek.push({
              telemetry: [Sk],
              endMs: Xk.chunk.endMs
            }), Ck = !0)
          }
          return ek.map((kk => ({
            telemetry: Ge(we(kk.telemetry), kk.endMs),
            endMs: kk.endMs
          })))
        }(this.chunks);
        this.merged = we(kk.map((kk => kk.telemetry))), this.hidden = kk.flatMap((kk => function(kk, ek) {
          const Ck = [];
          let Xk = null;
          for (const {
              atMs: Sk,
              event: Tk
            }
            of kk.events) "hidden" === Tk && null === Xk ? Xk = Sk : "visible" === Tk && null !== Xk && (Ck.push({
            startMs: Xk,
            endMs: Sk
          }), Xk = null);
          return null !== Xk && Ck.push({
            startMs: Xk,
            endMs: ek
          }), Lk(Ck)
        }(kk.telemetry, kk.endMs)))
      }
    }

    function we(kk) {
      return {
        inputRecorded: kk.some((kk => kk.keys.length > 0)),
        frames: kk.flatMap((kk => kk.frames)),
        states: kk.flatMap((kk => kk.states)),
        events: kk.flatMap((kk => kk.events)),
        actions: kk.flatMap((kk => kk.actions)),
        keys: kk.flatMap((kk => kk.keys))
      }
    }

    function ie(kk, ek) {
      const {
        actions: Ck
      } = kk;
      return !kk.inputRecorded || Ck.length > 0 && Ck[0].atMs <= ek.startMs + 1 ? kk : {
        ...kk,
        actions: [{
          atMs: ek.startMs,
          bits: 0
        }, ...Ck]
      }
    }

    function Ge(kk, ek) {
      const Ck = kk.actions.at(-1);
      return void 0 === Ck || 0 === Ck.bits ? kk : {
        ...kk,
        actions: [...kk.actions, {
          atMs: ek,
          bits: 0
        }]
      }
    }

    function Ve(kk) {
      return kk.flatMap((kk => {
        let {
          sequence: ek,
          url: Ck
        } = kk;
        return void 0 === ek || void 0 === Ck ? [] : [{
          sequence: ek,
          url: Ck
        }]
      }))
    }

    function Ye(kk, ek) {
      return kk < ek.startMs ? ek.startMs - kk : kk > ek.endMs ? 2 * (kk - ek.endMs) : 0
    }
    class de {
      constructor(kk, ek, Ck, Xk) {
        this.data = kk, this.domClock = ek, this.timeline = Ck, this.options = Xk, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Te(kk.telemetryChunks, Xk.loadTelemetryChunk, (() => {
          this.rebuild()
        }), Xk.onTelemetryFailed, Xk.telemetryUrls), this.rebuild()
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
      update(kk, ek) {
        this.telemetry.update(kk, this.timeline, ek)
      }
      replaceTelemetryUrls(kk) {
        this.telemetry.replaceUrls(kk)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(kk) {
        return this.telemetry.hiddenRanges.some(ue(kk))
      }
      isVideoGapAt(kk) {
        return this.videoGapRanges.some(ue(kk))
      }
      rebuild() {
        const kk = this.telemetry.telemetry,
          ek = this.telemetry.hiddenRanges;
        var Ck, Xk;
        this.videoGapRanges = Ok(kk.frames, this.data.videoSegments, ek), null !== this.activity && (Ck = this.activity.hidden, Xk = ek, Ck.length === Xk.length && Ck.every(((kk, ek) => kk.startMs === Xk[ek].startMs && kk.endMs === Xk[ek].endMs))) || (this.activity = {
          hidden: ek,
          Ld: ee(this.data.domEvents, this.domClock, ek)
        }), this.inactiveRangeList = function(kk, ek, Ck, Xk) {
          const Sk = [...ek];
          if (kk.length > 0) {
            let ek = Ck.startMs;
            for (const Tk of [...kk, {
                startMs: Ck.endMs,
                endMs: Ck.endMs
              }]) {
              const kk = Tk.startMs - 1e3;
              kk - ek >= Xk && Sk.push({
                startMs: ek,
                endMs: kk
              }), ek = Math.max(ek, Tk.endMs)
            }
          }
          return Lk(Sk).filter((kk => kk.endMs - kk.startMs >= Xk))
        }(this.activity.Ld, ek, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(kk) {
          const {
            timeline: ek
          } = kk;
          return [...Ce(kk.domEvents, kk.domClock), ...kk.telemetry.events.filter((kk => {
            let {
              event: ek
            } = kk;
            return "contextLost" === ek
          })).map((kk => {
            let {
              atMs: ek
            } = kk;
            return {
              kind: "graphicsCrash",
              atMs: ek
            }
          })), ...kk.hidden.map((kk => ({
            kind: "hidden",
            atMs: kk.startMs,
            endMs: kk.endMs
          }))), ...kk.extraMarkers].filter((kk => kk.atMs >= ek.startMs && kk.atMs <= ek.endMs && (ek.contains(kk.atMs) || ek.contains(kk.atMs - 1)))).sort(((kk, ek) => kk.atMs - ek.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: kk,
          extraMarkers: this.data.markers,
          hidden: ek,
          timeline: this.timeline
        })
      }
    }

    function ue(kk) {
      return ek => kk >= ek.startMs && kk < ek.endMs
    }
    class Ke {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (kk, ek, Ck) => {
            let {
              replayer: Xk
            } = Ck;
            this.record(kk), ek && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(Xk)
            })))
          }
        }
      }
      settle(kk) {
        const ek = kk.iframe.contentDocument;
        if (null === ek || void 0 === ek || !ek.documentElement.classList.contains("rrweb-paused")) return;
        const Ck = kk.getMetaData().startTime + kk.getCurrentTime();
        ! function(kk, ek, Ck, Xk) {
          for (const Sk of kk) {
            const kk = Sk.effect,
              Tk = Ck.get(ek.getId(kk.target)),
              wk = void 0 === Tk ? 1 / 0 : Xk - Tk,
              ik = Math.min(Math.max(wk, Number(Sk.currentTime)), Number(kk.getComputedTiming().endTime));
            Number.isFinite(ik) && (Sk.currentTime = ik)
          }
        }(ek.getAnimations(), kk.getMirror(), this.addedAt, Ck)
      }
      record(kk) {
        if (kk.type === jk.c.FullSnapshot) this.addedAt.clear();
        else if (kk.type === jk.c.IncrementalSnapshot && kk.data.source === jk.e.Mutation) {
          for (const {
              id: ek
            }
            of kk.data.removes) this.addedAt.delete(ek);
          for (const {
              node: ek
            }
            of kk.data.adds) this.addedAt.set(ek.id, kk.timestamp)
        }
      }
    }
    const Qe = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      Je = new Set(["srcset", "imagesrcset"]),
      Pe = new Set(["to", "from", "by", "values"]),
      xe = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      ce = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Ae = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      ye = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      Ue = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Re = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      le = /^data:image\/(?!svg)/i,
      pe = "about:invalid";

    function ne(kk, ek) {
      let {
        hosts: Ck
      } = ek, Xk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Sk = kk.trim();
      if (/[\\\u0000-\u001f]/.test(Sk)) return !1;
      if (!Re.test(Sk)) return !0;
      let Tk;
      try {
        Tk = new URL(Sk.startsWith("//") ? `https:${Sk}` : Sk)
      } catch {
        return !1
      }
      return "data:" === Tk.protocol ? Xk ? "text/css" !== Sk.slice(5).split(/[,;]/)[0].trim().toLowerCase() : le.test(Sk) : "blob:" === Tk.protocol || ("http:" === Tk.protocol || "https:" === Tk.protocol) && Ck.some((kk => Tk.hostname === kk || Tk.hostname.endsWith(`.${kk}`)))
    }

    function fe(kk, ek) {
      return kk.replace(ce, (function(kk) {
        for (var Ck = arguments.length, Xk = new Array(Ck > 1 ? Ck - 1 : 0), Sk = 1; Sk < Ck; Sk++) Xk[Sk - 1] = arguments[Sk];
        if (ne(Xk.slice(0, 7).find((kk => "string" === typeof kk)), ek, !0)) return kk;
        const Tk = kk.slice(0, 4).toLowerCase();
        return "url(" === Tk ? `url("${pe}")` : "@imp" === Tk ? `@import "${pe}"` : `"${pe}"`
      }))
    }

    function Ze(kk) {
      return Ue.test(kk.replace(ce, '""'))
    }

    function ae(kk) {
      let ek = "between";
      for (let Ck = 0; Ck < kk.length; Ck++) {
        const Xk = kk[Ck];
        if ("/" === Xk && "*" === kk[Ck + 1]) {
          if (Ck = kk.indexOf("*/", Ck + 2), -1 === Ck) return "open";
          Ck++, ek = "between"
        } else if ('"' === Xk || "'" === Xk) {
          for (Ck++; Ck < kk.length && kk[Ck] !== Xk && !/[\n\r\f]/.test(kk[Ck]); Ck++) "\\" === kk[Ck] && Ck++;
          if (Ck >= kk.length) return "open";
          ek = "token"
        } else "\\" === Xk ? (Ck++, ek = "token") : ";" === Xk || "{" === Xk || "}" === Xk ? ek = "between" : /\s/.test(Xk) || (ek = "token")
      }
      return ek
    }

    function qe(kk, ek) {
      const Ck = fe(kk, ek);
      if (Ze(Ck) || "open" === ae(Ck)) return "";
      if (!Ck.includes("\\")) return Ck;
      const Xk = function(kk) {
        return kk.replace(ye, ((kk, ek, Ck) => void 0 !== ek ? String.fromCodePoint(Math.min(parseInt(ek, 16), 1114111)) : null !== Ck && void 0 !== Ck ? Ck : ""))
      }(Ck);
      return fe(Xk, ek) !== Xk || Ze(Xk) ? "" : Ck
    }

    function be(kk, ek) {
      const Ck = Ae.test(kk) ? qe(kk, ek) : kk;
      return Ck.split("/* rr_split */").every((kk => "between" === ae(kk))) ? Ck : ""
    }

    function re(kk, ek, Ck) {
      if ("string" === typeof ek) {
        const Xk = kk.toLowerCase();
        if (xe.has(Xk)) return null;
        if (Je.has(Xk)) return function(kk, ek) {
          return kk.split(",").every((kk => {
            const Ck = kk.trim().split(/\s+/)[0];
            return void 0 === Ck || "" === Ck || ne(Ck, ek)
          }))
        }(ek, Ck) ? ek : null;
        if (Pe.has(Xk)) {
          return ek.split(";").every((kk => ne(kk, Ck))) ? re("", ek, Ck) : null
        }
        return Qe.has(Xk) ? ne(ek, Ck) ? ek : null : "_csstext" === Xk ? be(ek, Ck) : Ae.test(ek) ? qe(ek, Ck) : ek
      }
      if (Array.isArray(ek)) return ek.map((kk => re("", kk, Ck)));
      if (null !== ek && "object" === typeof ek) {
        const Xk = "style" === kk.toLowerCase(),
          Sk = {};
        for (const [kk, wk] of Object.entries(ek)) Sk[kk] = re(Xk ? "" : kk, wk, Ck);
        const {
          id: Tk
        } = Sk;
        if ("number" === typeof Tk && Ck.styleTextIds.has(Tk))
          for (const kk of ["textContent", "value"]) {
            const ek = Sk[kk];
            "string" === typeof ek && (Sk[kk] = be(ek, Ck))
          }
        return Sk
      }
      return ek
    }

    function Me(kk, ek) {
      const Ck = (kk, Xk) => {
        if (null === kk || "object" !== typeof kk) return;
        const Sk = kk;
        if (ek(Sk, Xk), Array.isArray(Sk.childNodes))
          for (const ek of Sk.childNodes) Ck(ek, Sk.id)
      };
      for (const Xk of kk) {
        const kk = Xk.data;
        if (Xk.type === jk.c.FullSnapshot) Ck(null === kk || void 0 === kk ? void 0 : kk.node, null);
        else if (Xk.type === jk.c.IncrementalSnapshot && Array.isArray(null === kk || void 0 === kk ? void 0 : kk.adds))
          for (const ek of kk.adds) Ck(null === ek || void 0 === ek ? void 0 : ek.node, null === ek || void 0 === ek ? void 0 : ek.parentId)
      }
    }

    function je(kk) {
      const ek = new Set,
        Ck = [];
      Me(kk, ((kk, Xk) => {
        let {
          id: Sk,
          tagName: Tk
        } = kk;
        "number" === typeof Sk && ("string" === typeof Tk && "style" === Tk.toLowerCase() && ek.add(Sk), Ck.push({
          id: Sk,
          parentId: Xk
        }))
      }));
      const Xk = new Set;
      for (const {
          id: Sk,
          parentId: Tk
        }
        of Ck) "number" === typeof Tk && ek.has(Tk) && Xk.add(Sk);
      return Xk
    }
    const Le = {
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
      ze = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      he = "(min-width: 0px)",
      De = "(not (min-width: 0px))",
      Ee = /@media\b[^{;]*/gi,
      se = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      Ie = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      te = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function We(kk) {
      const ek = kk.attributes,
        Ck = null === ek || void 0 === ek ? void 0 : ek.rel,
        Xk = null === ek || void 0 === ek ? void 0 : ek.href;
      return "link" === kk.tagName && "string" === typeof Ck && Ck.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof Xk ? Xk : null
    }

    function He(kk) {
      const ek = new Map;
      Me(kk, (kk => {
        const Ck = We(kk);
        null !== Ck && ek.set(kk.id, Ck)
      }));
      const Ck = new Map;
      for (const Sk of kk) {
        const kk = Sk.data;
        if (Sk.type === jk.c.IncrementalSnapshot && (null === kk || void 0 === kk ? void 0 : kk.source) === jk.e.Mutation)
          for (const Sk of null !== (Xk = kk.attributes) && void 0 !== Xk ? Xk : []) {
            var Xk;
            const kk = Sk.attributes._cssText,
              Tk = ek.get(Sk.id);
            "string" !== typeof kk || void 0 === Tk || Ck.has(Tk) || Ck.set(Tk, kk)
          }
      }
      return Ck
    }

    function ve(kk, ek, Ck) {
      var Xk;
      if ("string" === typeof kk) {
        if (!ek) return kk;
        const Xk = function(kk) {
          return kk.replace(Ie, "$1-webkit-mask-clip: $3; $2")
        }(kk);
        return null === Ck.pointer ? Xk : function(kk, ek) {
          return kk.replace(Ee, (kk => kk.replace(se, ((kk, Ck, Xk) => {
            const Sk = Ck.toLowerCase(),
              Tk = Le[ek][Sk];
            if (void 0 === Xk) return "none" === Tk ? De : he;
            const wk = Xk.toLowerCase();
            return ze[Sk].includes(wk) ? wk === Tk ? he : De : kk
          }))))
        }(Xk, Ck.pointer)
      }
      if (Array.isArray(kk)) {
        let ek = !1;
        const Xk = kk.map((kk => {
          const Xk = ve(kk, !1, Ck);
          return ek ||= Xk !== kk, Xk
        }));
        return ek ? Xk : kk
      }
      if (null === kk || "object" !== typeof kk) return kk;
      const Sk = function(kk, ek) {
          const Ck = kk.attributes,
            Xk = We(kk),
            Sk = null !== Xk && void 0 === (null === Ck || void 0 === Ck ? void 0 : Ck._cssText) ? ek.sheets.get(Xk) : void 0;
          return void 0 === Sk ? kk : {
            ...kk,
            attributes: {
              ...Ck,
              _cssText: Sk
            }
          }
        }(kk, Ck),
        {
          id: Tk
        } = Sk,
        wk = "number" === typeof Tk && Ck.styleTextIds.has(Tk);
      let ik = null;
      for (const [Gk, Vk] of Object.entries(Sk)) {
        const kk = ve(Vk, te.has(Gk) || wk && ("textContent" === Gk || "value" === Gk), Ck);
        kk !== Vk && (ik ??= {
          ...Sk
        }, ik[Gk] = kk)
      }
      return null !== (Xk = ik) && void 0 !== Xk ? Xk : Sk
    }
    const me = "brv-styles",
      Oe = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      ge = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${Oe.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class Ne {
      static create(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
        if (!ek.some((kk => kk.type === jk.c.FullSnapshot))) return null;
        const Gk = function(kk, ek) {
          const Ck = {
            sheets: He(kk),
            styleTextIds: je(kk),
            pointer: ek
          };
          return kk.map((kk => {
            if (kk.type !== jk.c.FullSnapshot && kk.type !== jk.c.IncrementalSnapshot) return kk;
            const ek = ve(kk.data, !1, Ck);
            return ek === kk.data ? kk : {
              ...kk,
              data: ek
            }
          }))
        }(function(kk, ek) {
          const Ck = {
            hosts: ek,
            styleTextIds: je(kk)
          };
          return kk.map((kk => kk.type === jk.c.Meta ? kk : {
            ...kk,
            data: re("data", kk.data, Ck)
          }))
        }(ek, Tk), Ck);
        return new Ne(kk, Gk, Xk, Sk, wk, ik)
      }
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        var wk, ik, Gk, Vk;
        this.domClock = Ck, this.canvasSelectors = Xk, this.videoLayer = Sk, this.replayer = void 0, this.pausedAnimations = new Ke, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (wk = null === (ik = ek[0]) || void 0 === ik ? void 0 : ik.timestamp) && void 0 !== wk ? wk : 0, this.lastDomMs = null !== (Gk = null === (Vk = ek.at(-1)) || void 0 === Vk ? void 0 : Vk.timestamp) && void 0 !== Gk ? Gk : 0, this.replayer = new jk.j(ek, {
          root: kk,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: Oe
        }), this.replayer.on("resize", (kk => {
          const {
            width: ek,
            height: Ck
          } = kk;
          Tk({
            width: ek,
            height: Ck
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(kk, ek) {
        const Ck = this.domOffsetAt(kk);
        ek ? this.replayer.play(Ck) : this.replayer.pause(Ck), this.lastDomCheckMs = performance.now()
      }
      update(kk, ek, Ck) {
        Ck - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = Ck, this.placeVideoOverCanvas()), ek && Ck - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = Ck, this.checkDrift(kk))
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
        const ek = this.domOffsetAt(kk);
        ek >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - ek) > 400 && this.replayer.play(ek)
      }
      placeVideoOverCanvas() {
        const kk = this.replayer.iframe.contentDocument,
          ek = null === kk ? null : function(kk, ek) {
            for (const Ck of ek) {
              const ek = kk.querySelector(Ck);
              if (null !== ek) return ek
            }
            return null
          }(kk, this.canvasSelectors),
          Ck = this.videoLayer.element;
        null !== ek ? (Ck.previousSibling !== ek && ek.after(Ck), Ck.style.display = "", Ck.style.left = `${ek.offsetLeft}px`, Ck.style.top = `${ek.offsetTop}px`, Ck.style.width = `${ek.offsetWidth}px`, Ck.style.height = `${ek.offsetHeight}px`) : Ck.style.display = "none"
      }
    }
    const Be = {
      width: 1280,
      height: 720
    };
    class Fe {
      constructor(kk, ek) {
        this.root = kk, this.onViewportChanged = ek, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", kk.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(kk)
      }
      setViewport(kk) {
        var ek;
        null === kk || kk.width <= 0 || kk.height <= 0 || kk.width === (null === (ek = this.viewport) || void 0 === ek ? void 0 : ek.width) && kk.height === this.viewport.height || (this.viewport = kk, this.element.style.width = `${kk.width}px`, this.element.style.height = `${kk.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var kk;
        const ek = null !== (kk = this.viewport) && void 0 !== kk ? kk : Be,
          Ck = this.root.getBoundingClientRect(),
          Xk = Math.min(Ck.width / ek.width, Ck.height / ek.height),
          Sk = (Ck.width - ek.width * Xk) / 2,
          Tk = (Ck.height - ek.height * Xk) / 2;
        this.element.style.transform = `translate(${Sk}px, ${Tk}px) scale(${Xk})`
      }
    }
    class kC {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xe;
        this.urls = void 0, this.urls = new oe(kk, "video URLs", ek, Ck)
      }
      reset(kk) {
        this.urls.reset(kk.flatMap((kk => {
          var ek;
          return null !== (ek = function(kk) {
            return "url" in kk ? null === kk.url ? null : {
              sequence: kk.sequence,
              url: kk.url
            } : void 0 === kk.partUrls ? null : {
              sequence: kk.sequence,
              partUrls: kk.partUrls
            }
          }(kk)) && void 0 !== ek ? ek : []
        })))
      }
      get(kk) {
        return this.urls.get(kk)
      }
      update(kk, ek, Ck) {
        this.urls.request(function(kk, ek, Ck, Xk) {
          return kk.filter((kk => kk.endMs > ek && kk.startMs < ek + Ck && Xk(kk.sequence))).map((kk => kk.sequence))
        }(kk, ek, 12e4 * Math.max(1, Ck), (kk => this.urls.needs(kk))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function eC(kk, ek, Ck) {
      const Xk = [];
      let Sk = kk.length,
        Tk = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, kk.length)
      }, (() => (async () => {
        for (; Tk < Sk;) {
          const ik = Tk++;
          try {
            Xk[ik] = await ek(kk[ik], Ck)
          } catch (wk) {
            if (Ck.aborted) throw wk;
            console.warn(`Replay video part ${ik} failed to load; playing the parts before it.`, wk), Sk = Math.min(Sk, ik)
          }
        }
      })()))), Xk.slice(0, Sk)
    }

    function CC(kk) {
      const ek = [];
      let Ck = 0;
      for (const Yk of kk) ek.push(Ck), Ck += Yk.byteLength;
      let Xk = 0;
      const Sk = Ck => {
          for (; ek[Xk] > Ck;) Xk--;
          for (; Xk + 1 < ek.length && ek[Xk + 1] <= Ck;) Xk++;
          return kk[Xk][Ck - ek[Xk]]
        },
        Tk = kk => Sk(kk) * 2 ** 24 + 65536 * Sk(kk + 1) + 256 * Sk(kk + 2) + Sk(kk + 3);
      let wk = 0,
        ik = !1,
        Gk = !1,
        Vk = 0;
      for (; wk + 8 <= Ck;) {
        const kk = String.fromCharCode(Sk(wk + 4), Sk(wk + 5), Sk(wk + 6), Sk(wk + 7));
        let ek = Tk(wk);
        if (1 === ek) {
          if (wk + 16 > Ck) break;
          ek = Tk(wk + 8) * 2 ** 32 + Tk(wk + 12)
        } else 0 === ek && (ek = Ck - wk);
        if (ek < 8 || wk + ek > Ck) break;
        wk += ek, "moov" === kk ? ik = !0 : "moof" === kk ? Gk = !0 : "mdat" === kk && Gk ? (Gk = !1, Vk = wk) : !Gk && Vk > 0 && (Vk = wk)
      }
      return ik && Vk > 0 ? Vk : null
    }
    async function XC(kk, ek) {
      const Ck = await fetch(kk, {
        signal: ek
      });
      if (!Ck.ok) throw new Error(`HTTP ${Ck.status}`);
      return Ck.arrayBuffer()
    }
    class SC {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XC,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = kk, this.capacity = ek, this.blobs = new Map
      }
      get(kk, ek) {
        const Ck = oC(kk, ek),
          Xk = this.blobs.get(Ck);
        return void 0 === Xk ? null : (this.remember(Ck, Xk), Xk)
      }
      async load(kk, ek, Ck) {
        const Xk = await eC(ek, this.fetchPart, Ck),
          Sk = function(kk) {
            const ek = kk.map((kk => new Uint8Array(kk))),
              Ck = CC(ek);
            return null === Ck ? null : new Blob(function(kk, ek) {
              const Ck = [];
              let Xk = ek;
              for (const Sk of kk) {
                if (Xk <= 0) break;
                Ck.push(Sk.byteLength <= Xk ? Sk : Sk.subarray(0, Xk)), Xk -= Sk.byteLength
              }
              return Ck
            }(ek, Ck), {
              type: "video/mp4"
            })
          }(Xk);
        return null !== Sk && Xk.length === ek.length && this.remember(oC(kk, ek.length), Sk), Sk
      }
      remember(kk, ek) {
        this.blobs.delete(kk), this.blobs.set(kk, ek), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function oC(kk, ek) {
      return `${kk}/${ek}`
    }

    function TC(kk) {
      const ek = function(kk) {
        return kk.map(((ek, Ck) => {
          const Xk = kk[Ck + 1];
          return void 0 === Xk ? ek.endMs : Math.min(ek.endMs, Xk.startMs)
        }))
      }(kk);
      return kk.map(((kk, Ck) => ({
        ...kk,
        endMs: ek[Ck]
      }))).filter((kk => kk.endMs > kk.startMs))
    }

    function wC(kk, ek) {
      let Ck = 0,
        Xk = kk.length - 1;
      for (; Ck <= Xk;) {
        const Sk = Ck + Xk >> 1,
          Tk = kk[Sk];
        if (ek < Tk.startMs) Xk = Sk - 1;
        else {
          if (!(ek >= Tk.endMs)) return Tk;
          Ck = Sk + 1
        }
      }
      return null
    }

    function iC(kk, ek) {
      return (ek - kk.startMs) / 1e3
    }

    function GC(kk) {
      return Math.max(.4, .1 * kk)
    }

    function VC(kk) {
      return Math.max(.0625, Math.min(16, kk))
    }
    class YC {
      constructor(kk, ek, Ck, Xk, Sk, Tk, wk) {
        this.still = ek, this.clock = Ck, this.frameDurationS = Xk, this.wallNowMs = Sk, this.onLoadFailed = wk, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new SC, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = TC(kk), this.segmentUrls = new kC(Tk), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(kk) {
        var ek, Ck;
        const Xk = null !== (ek = null !== (Ck = wC(this.segments, kk)) && void 0 !== Ck ? Ck : this.segments.find((ek => ek.startMs > kk))) && void 0 !== ek ? ek : this.segments.at(-1);
        return void 0 === Xk ? null : {
          width: Xk.width,
          height: Xk.height
        }
      }
      failedAt(kk) {
        const ek = wC(this.segments, kk);
        return null !== ek && this.failed.has(ek.sequence)
      }
      replaceSegments(kk, ek) {
        for (const Ck of this.slots.values()) this.release(Ck);
        this.slots.clear(), this.failed.clear(), this.segments = TC(kk), this.segmentUrls.reset(this.segments), this.still = ek
      }
      update(kk) {
        var ek, Ck;
        this.segmentUrls.update(this.segments, kk, this.clock.speed);
        const Xk = wC(this.segments, kk),
          Sk = function(kk, ek) {
            const Ck = kk.find((kk => kk.startMs > ek));
            return void 0 === Ck ? null : Ck.startMs - ek <= ("parts" in Ck ? 15e3 : 8e3) ? Ck : null
          }(this.segments, kk);
        this.evictExcept([Xk, Sk, null !== (ek = null === (Ck = this.shown) || void 0 === Ck ? void 0 : Ck.segment) && void 0 !== ek ? ek : null]), null !== Sk && this.getSlot(Sk), this.showStill(null === Xk ? function(kk, ek, Ck) {
          if (null === ek) return null;
          const Xk = kk.at(-1);
          return void 0 === Xk ? Ck >= ek.atMs - 1e4 ? ek : null : Ck >= Xk.endMs && Math.abs(ek.atMs - Xk.endMs) <= 1e4 ? ek : null
        }(this.segments, this.still, kk) : null);
        const Tk = null === Xk ? null : this.getSlot(Xk);
        if (null !== Tk) {
          this.sync(Tk, iC(Tk.segment, kk)), Tk.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Tk.video.seeking && this.show(Tk);
          for (const kk of this.slots.values()) kk === Tk || kk.video.paused || kk.video.pause()
        } else {
          null === Xk && this.show(null);
          for (const kk of this.slots.values()) kk.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: kk,
          sumAbsDriftMs: ek,
          maxAbsDriftMs: Ck,
          withinOneFrame: Xk,
          seeks: Sk
        } = this.stats;
        return {
          frames: kk,
          meanAbsDriftMs: 0 === kk ? 0 : ek / kk,
          maxAbsDriftMs: Ck,
          withinOneFrame: 0 === kk ? 1 : Xk / kk,
          seeks: Sk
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
      sync(kk, ek) {
        const {
          video: Ck
        } = kk;
        if (Ck.seeking) return;
        const {
          playing: Xk,
          speed: Sk
        } = this.clock, Tk = Xk && Sk < 16, wk = function(kk) {
          let {
            targetS: ek,
            currentS: Ck,
            playing: Xk,
            speed: Sk,
            frameDurationS: Tk
          } = kk;
          const wk = Ck - ek;
          if (!Xk) return Math.abs(wk) > Tk / 2 ? {
            kind: "seek",
            mediaTimeS: ek
          } : {
            kind: "none"
          };
          if (Math.abs(wk) > GC(Sk)) return {
            kind: "seek",
            mediaTimeS: ek
          };
          if (Math.abs(wk) < Tk / 4) return {
            kind: "rate",
            playbackRate: VC(Sk)
          };
          const ik = Sk - wk / .5;
          return {
            kind: "rate",
            playbackRate: VC(Math.max(.5 * Sk, Math.min(1.5 * Sk, ik)))
          }
        }({
          targetS: ek,
          currentS: Ck.currentTime,
          playing: Tk,
          speed: Sk,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === wk.kind) {
          const ek = this.seekLatencyS * Sk,
            ik = Xk ? Tk ? Math.min(ek, GC(Sk) / 2) : ek : 0;
          kk.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Tk && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), Ck.currentTime = Math.max(0, wk.mediaTimeS + ik)
        } else "rate" === wk.kind && Math.abs(Ck.playbackRate - wk.playbackRate) > .001 && (Ck.playbackRate = wk.playbackRate);
        Tk && Ck.paused && Ck.currentTime < Ck.duration ? (Ck.playbackRate = VC(Sk), Ck.play().catch((kk => {
          console.warn("Replay video refused to play.", kk)
        }))) : Tk || Ck.paused || Ck.pause()
      }
      getSlot(kk) {
        const ek = this.slots.get(kk.sequence);
        if (void 0 !== ek) return ek;
        const Ck = "parts" in kk ? this.blobs.get(kk.sequence, kk.parts) : null,
          Xk = null === Ck ? this.segmentUrls.get(kk.sequence) : null;
        if ("pending" === Xk) return null;
        if ("failed" === Xk) return this.failed.has(kk.sequence) || (console.error(`Replay video segment ${kk.sequence} has no URLs to load.`), this.markFailed(kk)), null;
        const Sk = document.createElement("video");
        Sk.className = "brv-video", Sk.muted = !0, Sk.playsInline = !0, Sk.preload = "auto", Sk.disablePictureInPicture = !0;
        const Tk = {
          segment: kk,
          video: Sk,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== Ck ? this.playBlob(Tk, Ck) : null !== Xk && ("url" in Xk ? Sk.src = Xk.url : this.loadParts(Tk, Xk.partUrls)), Sk.addEventListener("seeked", (() => {
          if (null !== Tk.seekStartedWallMs) {
            const kk = (this.wallNowMs() - Tk.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, kk), Tk.seekStartedWallMs = null
          }
        })), Sk.addEventListener("loadeddata", (() => {
          this.slots.get(kk.sequence) === Tk && this.failed.delete(kk.sequence)
        })), Sk.addEventListener("error", (() => {
          this.slots.get(kk.sequence) === Tk && (console.error(`Replay video segment ${kk.sequence} failed to load.`, Sk.error), this.markFailed(kk))
        })), this.watchFrames(Tk), this.element.appendChild(Sk), this.slots.set(kk.sequence, Tk), Tk
      }
      loadParts(kk, ek) {
        this.blobs.load(kk.segment.sequence, ek, kk.abort.signal).then((ek => {
          if (this.slots.get(kk.segment.sequence) === kk) return null === ek ? (console.error(`Replay video segment ${kk.segment.sequence} has no playable parts.`), void this.markFailed(kk.segment)) : void this.playBlob(kk, ek)
        }), (ek => {
          this.slots.get(kk.segment.sequence) === kk && (console.error(`Replay video segment ${kk.segment.sequence} failed to load.`, ek), this.markFailed(kk.segment))
        }))
      }
      playBlob(kk, ek) {
        kk.objectUrl = URL.createObjectURL(ek), kk.video.src = kk.objectUrl
      }
      markFailed(kk) {
        this.failed.add(kk.sequence), this.onLoadFailed()
      }
      showStill(kk) {
        const ek = null !== kk && kk.url !== this.failedStillUrl ? kk : null;
        null !== ek && this.stillImage.getAttribute("src") !== ek.url && (this.stillImage.src = ek.url);
        const Ck = null !== ek && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        Ck !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", Ck), this.stillShown = Ck)
      }
      show(kk) {
        var ek;
        this.shown !== kk && (null === (ek = this.shown) || void 0 === ek || ek.video.classList.remove("brv-video-shown"), null === kk || void 0 === kk || kk.video.classList.add("brv-video-shown"), this.shown = kk)
      }
      evictExcept(kk) {
        for (const [ek, Ck] of this.slots) kk.includes(Ck.segment) || (this.release(Ck), this.slots.delete(ek))
      }
      release(kk) {
        this.shown === kk && (this.shown = null), kk.abort.abort(), kk.video.pause(), kk.video.removeAttribute("src"), kk.video.load(), kk.video.remove(), null !== kk.objectUrl && URL.revokeObjectURL(kk.objectUrl)
      }
      watchFrames(kk) {
        const {
          video: ek
        } = kk;
        if ("function" !== typeof ek.requestVideoFrameCallback) return;
        const Ck = (Xk, Sk) => {
          if (!this.slots.has(kk.segment.sequence)) return;
          const Tk = ek.ownerDocument.defaultView,
            wk = null === Tk ? 0 : Tk.performance.timeOrigin - performance.timeOrigin,
            ik = iC(kk.segment, this.clock.timeAtWall(Sk.expectedDisplayTime + wk)),
            Gk = this.lastPresented,
            Vk = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== Gk && Gk.slot === kk && Vk && this.clock.playing && Sk.mediaTime > Gk.mediaTimeS) {
            const kk = Math.abs(function(kk, ek, Ck) {
              return Ck < kk ? 1e3 * (Ck - kk) : 1e3 * Math.max(0, Ck - ek)
            }(Gk.mediaTimeS, Sk.mediaTime, Gk.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += kk, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, kk), kk <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: kk,
            mediaTimeS: Sk.mediaTime,
            clockMediaTimeS: ik
          }, ek.requestVideoFrameCallback(Ck)
        };
        ek.requestVideoFrameCallback(Ck)
      }
    }
    const dC = 1 / 30,
      uC = ["#noa-canvas", "#noa-container"];
    class KC {
      constructor(kk, ek) {
        var Ck, Xk, Sk, Tk, wk, ik, Gk, Vk;
        let Yk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.pd = () => {
          this.frame = requestAnimationFrame(this.pd);
          const kk = performance.now();
          this.applySkips();
          const ek = this.clock.timeMs();
          this.annotations.update(ek, this.clock.speed), this.videoLayer.update(ek), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(ek)) : this.domLayer.update(ek, this.clock.playing, kk);
          const Ck = this.getState();
          (null === this.lastState || function(kk, ek) {
            return Object.keys(kk).some((Ck => "positionMs" === Ck ? Math.floor(kk.positionMs / 1e3) !== Math.floor(ek.positionMs / 1e3) : kk[Ck] !== ek[Ck]))
          }(Ck, this.lastState)) && this.emitState(Ck)
        };
        const dk = () => performance.now();
        this.lowFps = null !== (Ck = Yk.lowFps) && void 0 !== Ck ? Ck : 25;
        const uk = new Ik(ek.domEvents);
        this.timeline = new zk(ek.windows.length > 0 ? ek.windows : [Dk(ek, uk)]), this.chapters = [...ek.chapters].sort(((kk, ek) => kk.startMs - ek.startMs)), this.annotations = new de(ek, uk, this.timeline, {
          inactivityThresholdMs: null !== (Xk = Yk.inactivityThresholdMs) && void 0 !== Xk ? Xk : 1e4,
          loadTelemetryChunk: null !== (Sk = Yk.loadTelemetryChunk) && void 0 !== Sk ? Sk : null,
          telemetryUrls: null !== (Tk = Yk.telemetryUrls) && void 0 !== Tk ? Tk : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new Se(null !== (wk = Yk.refreshUrls) && void 0 !== wk ? wk : null, (kk => {
          this.videoLayer.replaceSegments(hk(kk.videoSegments), kk.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(kk.telemetryChunks)
        })), this.clock = new Ek(this.timeline.startMs, dk), this.stage = new Fe(kk, (() => {
          var kk;
          null === (kk = this.domLayer) || void 0 === kk || kk.invalidateCanvasRect()
        })), this.videoLayer = new YC(hk(ek.videoSegments), ek.still, this.clock, dC, dk, null !== (ik = Yk.segmentUrls) && void 0 !== ik ? ik : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = Ne.create(this.stage.element, ek.domEvents, ek.recordedPointer, uk, null !== (Gk = Yk.canvasSelectors) && void 0 !== Gk ? Gk : uC, null !== (Vk = Yk.resourceHosts) && void 0 !== Vk ? Vk : [], this.videoLayer, (kk => {
          this.stage.setViewport(kk)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.pd()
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
        this.clock.pause(), this.seekBy(kk * dC * 1e3)
      }
      setSpeed(kk) {
        var ek;
        this.clock.setSpeed(kk), null === (ek = this.domLayer) || void 0 === ek || ek.setSpeed(kk), this.emit()
      }
      setSkipInactive(kk) {
        this.skipInactive = kk, this.emit()
      }
      goToChapter(kk) {
        const ek = this.clock.timeMs(),
          Ck = 1 === kk ? this.chapters.find((kk => kk.startMs > ek + 500)) : this.chapters.findLast((kk => kk.startMs < ek - 2e3));
        void 0 !== Ck && this.seekToTime(Ck.startMs)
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
        const ek = this.clock.timeMs(),
          Ck = this.timeline.nextPlayableTime(ek);
        if (null === Ck) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const Xk = this.skipInactive ? this.annotations.inactiveRanges.find((kk => Ck >= kk.startMs && Ck < kk.endMs - 500)) : void 0,
          Sk = null !== (kk = null === Xk || void 0 === Xk ? void 0 : Xk.endMs) && void 0 !== kk ? kk : Ck;
        Sk !== ek && this.seekToTime(Sk)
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
        for (const ek of this.listeners) ek(kk)
      }
    }
    const QC = 2500,
      JC = 5;

    function PC(kk) {
      let {
        label: ek,
        held: Ck,
        wide: Xk = !1
      } = kk;
      return (0, Pk.jsx)("span", {
        className: `brv-key${Ck?" brv-key-held":""}${Xk?" brv-key-wide":""}`,
        children: ek
      })
    }
    const xC = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function cC(kk) {
      const [ek, Ck] = (0, Xk.useState)({
        bits: 0,
        presses: []
      });
      return (0, Xk.useEffect)((() => {
        let ek = 0,
          Xk = "";
        const Sk = () => {
          ek = requestAnimationFrame(Sk);
          const Tk = kk.timeline.toTime(kk.getPositionMs()),
            {
              actions: wk,
              keys: ik
            } = kk.input,
            uk = function(kk, ek) {
              const Ck = Vk(kk, ek);
              return Ck < 0 ? 0 : kk[Ck].bits
            }(wk, Tk),
            Kk = function(kk, ek, Ck, Xk) {
              const Sk = Math.floor(ek / Ck) * Ck,
                Tk = new Map;
              for (let wk = Vk(kk, Sk + Ck); wk >= 0 && kk[wk].atMs >= Sk; wk--) {
                const ek = kk[wk];
                if (!ek.down || !ek.inPlay || ek.atMs === Sk + Ck) continue;
                const Xk = {
                    code: ek.code,
                    unbound: Gk(ek)
                  },
                  ik = Yk(Xk),
                  Vk = Tk.get(ik);
                void 0 === Vk ? Tk.set(ik, {
                  key: Xk,
                  presses: 1
                }) : Vk.presses++
              }
              return [...Tk].sort(((kk, ek) => dk([kk[0], kk[1].presses], [ek[0], ek[1].presses]))).slice(0, Xk).map((kk => {
                let [, {
                  key: ek
                }] = kk;
                return ek
              }))
            }(ik, Tk, QC, JC),
            Qk = `${uk};${Kk.map((kk=>Yk(kk))).join(",")}`;
          Qk !== Xk && (Xk = Qk, Ck({
            bits: uk,
            presses: Kk
          }))
        };
        return Sk(), () => {
          cancelAnimationFrame(ek)
        }
      }), [kk]), ek
    }

    function AC(kk) {
      let {
        controller: ek,
        labels: Ck
      } = kk;
      const {
        bits: Xk,
        presses: Sk
      } = cC(ek), Tk = kk => function(kk, ek) {
        return 0 !== (kk & 1 << wk.indexOf(ek))
      }(Xk, kk);
      return (0, Pk.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Pk.jsx)("div", {
          className: "brv-input-slot",
          children: Sk.map((kk => {
            const ek = Kk(kk.code);
            return (0, Pk.jsx)("span", {
              className: kk.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: kk.unbound ? Ck.unboundKey(ek) : ek
            }, Yk(kk))
          }))
        }), (0, Pk.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Pk.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Pk.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Pk.jsx)(PC, {
                label: "W",
                held: Tk("forward")
              })
            }), (0, Pk.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Pk.jsx)(PC, {
                label: "A",
                held: Tk("left")
              }), (0, Pk.jsx)(PC, {
                label: "S",
                held: Tk("backward")
              }), (0, Pk.jsx)(PC, {
                label: "D",
                held: Tk("right")
              })]
            }), (0, Pk.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Pk.jsx)(PC, {
                label: "Shift",
                held: Tk("sprint")
              }), (0, Pk.jsx)(PC, {
                label: "Ctrl",
                held: Tk("crouch")
              }), (0, Pk.jsx)(PC, {
                label: "Space",
                held: Tk("jump"),
                wide: !0
              })]
            })]
          }), (0, Pk.jsx)("div", {
            className: "brv-mouse",
            children: xC.map((kk => {
              let {
                action: ek,
                className: Ck
              } = kk;
              return (0, Pk.jsx)("span", {
                className: `${Ck}${Tk(ek)?" brv-key-held":""}`
              }, ek)
            }))
          })]
        })]
      })
    }
    const yC = {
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

    function UC(kk) {
      let {
        path: ek
      } = kk;
      return (0, Pk.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Pk.jsx)("path", {
          d: ek
        })
      })
    }
    const RC = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function lC(kk) {
      let {
        label: ek,
        onClick: Ck,
        children: Xk
      } = kk;
      return (0, Pk.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: ek,
        "aria-label": ek,
        onClick: Ck,
        children: Xk
      })
    }

    function pC(kk) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === kk ? document.exitFullscreen() : kk.requestFullscreen()).catch((kk => {
        console.warn("Couldn't toggle fullscreen.", kk)
      }))
    }

    function nC(kk) {
      let {
        data: ek,
        className: Ck,
        autoPlay: Sk = !1,
        options: Tk,
        labels: wk = yC,
        onController: ik
      } = kk;
      const Gk = (0, Xk.useRef)(null),
        Vk = (0, Xk.useRef)(null),
        Yk = (0, Xk.useRef)(Tk);
      Yk.current = Tk;
      const dk = (0, Xk.useRef)(Sk);
      dk.current = Sk;
      const uk = (0, Xk.useRef)(ik);
      uk.current = ik;
      const [Kk, Qk] = (0, Xk.useState)(null), [Jk, xk] = (0, Xk.useState)(null), [Ak, yk] = (0, Xk.useState)(!0), Uk = () => {
        yk((kk => !kk))
      };
      (0, Xk.useEffect)((() => {
        var kk;
        ! function(kk) {
          if (null !== kk.getElementById(me)) return;
          const ek = kk.createElement("style");
          ek.id = me, ek.textContent = ge, kk.head.appendChild(ek)
        }(document);
        const Ck = new KC(Gk.current, ek, Yk.current),
          Xk = Ck.subscribe(xk);
        return Qk(Ck), null === (kk = uk.current) || void 0 === kk || kk.call(uk, Ck), dk.current && Ck.play(), Vk.current.focus({
          preventScroll: !0
        }), () => {
          var kk;
          Xk(), Ck.destroy(), null === (kk = uk.current) || void 0 === kk || kk.call(uk, null)
        }
      }), [ek]);
      const lk = null !== Kk && Kk.input.inputRecorded,
        pk = null === Kk || null === Jk ? void 0 : Kk.chapters.findLast((kk => Kk.timeline.toPosition(kk.startMs) <= Jk.positionMs));
      return (0, Pk.jsxs)("div", {
        ref: Vk,
        className: void 0 === Ck ? "brv-player" : `brv-player ${Ck}`,
        tabIndex: 0,
        onKeyDown: kk => {
          if (kk.target instanceof HTMLSelectElement) return;
          if (" " === kk.key && kk.target !== kk.currentTarget && kk.target instanceof HTMLButtonElement) return;
          const ek = function(kk) {
            let {
              key: ek,
              shiftKey: Ck,
              ctrlKey: Xk,
              metaKey: Sk,
              altKey: Tk
            } = kk;
            if (Xk || Sk || Tk) return null;
            const wk = Number(ek) - 1;
            if (/^[1-9]$/.test(ek) && wk < Mk.length) return {
              type: "setSpeed",
              speed: Mk[wk]
            };
            switch (ek.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: Ck ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: Ck ? 1e3 : 5e3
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
                  type: "chapter", direction: Ck ? -1 : 1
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
          null !== ek && null !== Kk && null !== Jk && (kk.preventDefault(), function(kk, ek, Ck, Xk) {
            switch (ek.type) {
              case "togglePlay":
                kk.togglePlay();
                break;
              case "seekBy":
                kk.seekBy(ek.deltaMs);
                break;
              case "stepFrame":
                kk.stepFrame(ek.direction);
                break;
              case "setSpeed":
                kk.setSpeed(ek.speed);
                break;
              case "chapter":
                kk.goToChapter(ek.direction);
                break;
              case "toggleSkipInactive":
                kk.setSkipInactive(!Ck.skipInactive);
                break;
              case "toggleFullscreen":
                pC(Xk.root);
                break;
              case "toggleKeys":
                Xk.toggleKeys()
            }
          }(Kk, ek, Jk, {
            root: kk.currentTarget,
            toggleKeys: Uk
          }))
        },
        children: [(0, Pk.jsxs)("div", {
          ref: Gk,
          className: "brv-viewport",
          "data-click-sound": "on",
          onClick: () => {
            null === Kk || void 0 === Kk || Kk.togglePlay()
          },
          children: [null !== Jk && null !== Jk.notice && (0, Pk.jsx)("div", {
            className: "brv-overlay",
            children: wk[Jk.notice]
          }), null !== Kk && Ak && lk && (0, Pk.jsx)(AC, {
            controller: Kk,
            labels: wk
          })]
        }), null !== Kk && null !== Jk && (0, Pk.jsxs)(Pk.Fragment, {
          children: [(0, Pk.jsx)(Rk, {
            controller: Kk,
            frames: Kk.frames,
            input: Kk.input,
            markers: Kk.markers,
            inactiveRanges: Kk.inactiveRanges,
            videoGaps: Kk.videoGaps,
            labels: wk
          }), Kk.chapters.length > 1 && (0, Pk.jsx)("div", {
            className: "brv-chapters",
            children: Kk.chapters.map((kk => (0, Pk.jsxs)("button", {
              type: "button",
              className: kk === pk ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                Kk.seekToPosition(Kk.timeline.toPosition(kk.startMs))
              },
              children: [kk.label, " \xb7 ", ck(kk.endMs - kk.startMs)]
            }, kk.startMs)))
          }), (0, Pk.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Pk.jsx)(lC, {
              label: Jk.playing ? wk.pause : wk.play,
              onClick: () => {
                Kk.togglePlay()
              },
              children: (0, Pk.jsx)(UC, {
                path: Jk.playing ? RC.pause : RC.play
              })
            }), (0, Pk.jsxs)("span", {
              className: "brv-time",
              children: [ck(Jk.positionMs), " / ", ck(Jk.durationMs)]
            }), (0, Pk.jsx)("select", {
              className: "brv-speed",
              value: Jk.speed,
              title: `${wk.speed} (1-${Mk.length})`,
              "aria-label": wk.speed,
              onChange: kk => {
                Kk.setSpeed(Number(kk.target.value))
              },
              children: Mk.map((kk => (0, Pk.jsxs)("option", {
                value: kk,
                children: [kk, "x"]
              }, kk)))
            }), (0, Pk.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Jk.skipInactive,
              title: `${wk.skipInactive} (S)`,
              onClick: () => {
                Kk.setSkipInactive(!Jk.skipInactive)
              },
              children: [(0, Pk.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), wk.skipInactive]
            }), lk && (0, Pk.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Ak,
              title: `${wk.keys} (I)`,
              onClick: Uk,
              children: [(0, Pk.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), wk.keys]
            }), document.fullscreenEnabled && (0, Pk.jsx)(lC, {
              label: wk.fullscreen,
              onClick: () => {
                pC(Vk.current)
              },
              children: (0, Pk.jsx)(UC, {
                path: RC.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var fC = Ck(8893);
    const ZC = ["bloxd.io", window.location.hostname];

    function aC(kk) {
      let {
        gameAnalyticsId: ek,
        recordingId: Ck,
        userContext: Sk,
        autoPlay: Tk
      } = kk;
      const {
        t: wk
      } = (0, pk.D)(), [ik, Gk] = (0, Xk.useState)({
        status: "loading"
      }), [Vk, Yk] = (0, Xk.useState)(0), dk = (0, Xk.useMemo)((() => function(kk) {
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
          fps: ek => kk("studio:replayFps", {
            fps: ek
          }),
          keys: kk("studio:replayKeys"),
          unboundKey: ek => kk("studio:replayUnboundKey", {
            key: ek
          }),
          unboundKeys: ek => kk("studio:replayUnboundKeys", {
            keys: ek
          })
        }
      }(wk)), [wk]), uk = (0, Xk.useMemo)((() => ({
        resourceHosts: ZC,
        loadTelemetryChunk: qk.u,
        refreshUrls: async () => (0, qk.o)(await fC.c.getReplay(Sk, ek, Ck)),
        segmentUrls: {
          load: async kk => (await fC.c.getReplaySegmentUrls(Sk, ek, Ck, kk, [])).videoSegments,
          maxSequences: rk.c
        },
        telemetryUrls: {
          load: async kk => (await fC.c.getReplaySegmentUrls(Sk, ek, Ck, [], kk)).telemetrySegments,
          maxSequences: rk.h
        }
      })), [ek, Ck]);
      return (0, Xk.useEffect)((() => {
        let kk = !1;
        return Gk({
          status: "loading"
        }), (0, qk.x)({
          getReplay: () => fC.c.getReplay(Sk, ek, Ck),
          loadDomEvents: qk.t,
          onPreparing: () => {
            Gk({
              status: "preparing"
            })
          },
          wait: kk => new Promise((ek => {
            setTimeout(ek, kk)
          })),
          isCancelled: () => kk
        }).then((ek => {
          if (!kk && null !== ek) {
            const kk = (0, qk.q)(ek.replay, ek.domEvents, (kk => wk("studio:replayVisit", {
              number: kk
            })));
            Gk({
              status: "loaded",
              value: kk
            })
          }
        })).catch((ek => {
          console.error("Failed to load studio replay", ek), kk || Gk({
            status: "error",
            message: (0, qk.j)(ek, wk("studio:replayLoadFailed"))
          })
        })), () => {
          kk = !0
        }
      }), [ek, Ck, Vk]), "loading" === ik.status ? (0, Pk.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Pk.jsx)(fk.b, {})
      }) : "preparing" === ik.status ? (0, Pk.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Pk.jsx)(fk.b, {}), wk("studio:replayPreparing")]
      }) : "error" === ik.status ? (0, Pk.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [ik.message, (0, Pk.jsx)(Zk._, {
          onClick: () => {
            Yk((kk => kk + 1))
          },
          children: wk("general:tryAgain")
        })]
      }) : (0, Pk.jsx)(nC, {
        className: "StudioReplayPlayer",
        data: ik.value,
        labels: dk,
        options: uk,
        autoPlay: Tk || Vk > 0
      })
    }

    function qC(kk) {
      let {
        onPlay: ek
      } = kk;
      const {
        t: Ck
      } = (0, pk.D)();
      return (0, Pk.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": Ck("general:play"),
        onClick: ek,
        children: (0, Pk.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Pk.jsx)(ak.c, {
            name: "play"
          })
        })
      })
    }
    var bC = Ck(1579);
    const rC = qk.I.replay,
      MC = qk.I.filters,
      jC = qk.I.endedAt,
      LC = {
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
      zC = {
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

    function hC(kk) {
      let {
        item: ek,
        selected: Ck,
        onSelect: Xk
      } = kk;
      const {
        t: Sk
      } = (0, pk.D)(), wk = (0, qk.l)(ek);
      return (0, Pk.jsxs)("button", {
        type: "button",
        className: Tk()("StudioReplayListItem", {
          StudioReplayListItemSelected: Ck
        }),
        onClick: Xk,
        children: [(0, Pk.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Pk.jsx)("span", {
            children: (0, qk.g)(ek.startedAtMs)
          }), (0, Pk.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: ck(ek.inGameDurationMs)
          })]
        }), wk.length > 0 && (0, Pk.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: wk.map((kk => (0, Pk.jsx)("span", {
            className: Tk()("StudioReplayTag", `StudioReplayTag-${kk}`),
            children: Sk(zC[kk])
          }, kk)))
        })]
      })
    }

    function DC(kk) {
      let {
        gameAnalyticsId: ek,
        userContext: Ck,
        availability: Xk
      } = kk;
      const {
        t: Sk
      } = (0, pk.D)();
      return "on" === Xk ? (0, Pk.jsx)(EC, {
        gameAnalyticsId: ek,
        userContext: Ck
      }) : "failed" === Xk ? (0, Pk.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Pk.jsx)(ak.c, {
          name: "face-dizzy"
        }), Sk("studio:replaysStartFailed"), (0, Pk.jsx)(Zk._, {
          onClick: () => {
            lk.b.startNow()
          },
          children: Sk("general:tryAgain")
        })]
      }) : (0, Pk.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Pk.jsx)(fk.b, {})
      })
    }

    function EC(kk) {
      var ek, Ck;
      let {
        gameAnalyticsId: Sk,
        userContext: wk
      } = kk;
      const {
        t: ik
      } = (0, pk.D)(), Gk = function(kk, ek) {
        const {
          t: Ck
        } = (0, pk.D)(), [Sk, Tk] = (0, Xk.useState)({
          status: "loading"
        });
        return (0, Xk.useEffect)((() => {
          let Xk = !1;
          return Tk({
            status: "loading"
          }), fC.c.listReplays(ek, kk).then((kk => {
            Xk || Tk({
              status: "loaded",
              value: kk
            })
          })).catch((kk => {
            console.error("Failed to list studio replays", kk), Xk || Tk({
              status: "error",
              message: (0, qk.j)(kk, Ck("studio:replaysLoadFailed"))
            })
          })), () => {
            Xk = !0
          }
        }), [kk]), Sk
      }(Sk, wk), [Vk, Yk] = (0, nk.o)(), dk = (0, qk.G)(Vk.get(MC)), uk = (0, qk.E)(Vk.get(jC)), Kk = Vk.get(rC), Qk = "loaded" === Gk.status ? (0, qk.b)(Gk.value.recordings, dk, uk) : [], Jk = "loaded" === Gk.status ? (0, qk.K)(Gk.value.recordings, Qk, Kk) : [], xk = null !== (ek = null !== Kk && void 0 !== Kk ? Kk : null === (Ck = Jk[0]) || void 0 === Ck ? void 0 : Ck.recordingId) && void 0 !== ek ? ek : null, [ck, Ak] = (0, Xk.useState)(Kk), [yk, Uk] = (0, Xk.useState)(!1), Rk = (0, Xk.useRef)(null), lk = (0, Xk.useRef)(null !== Kk), rk = (0, Xk.useRef)(null);

      function Mk(kk) {
        kk === ck && kk === xk || (rk.current = null, lk.current = !0, Uk(!0), Ak(kk), Yk((ek => {
          (0, nk.g)(ek, rC, kk)
        }), {
          push: !0
        }))
      }

      function jk(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        xk !== ck && (rk.current = xk), Yk((Ck => {
          (0, nk.g)(Ck, rC, xk), (0, nk.g)(Ck, MC, (0, qk.e)(kk)), ek && (0, nk.g)(Ck, jC, null)
        }))
      }
      if ((0, Xk.useEffect)((() => {
          null !== Kk && Kk !== rk.current && Ak(Kk)
        }), [Kk]), (0, Xk.useEffect)((() => {
          lk.current && null !== Rk.current && (lk.current = !1, Rk.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [ck, Gk.status]), "loading" === Gk.status) return (0, Pk.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Pk.jsx)(fk.b, {})
      });
      if ("error" === Gk.status) return (0, Pk.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Pk.jsx)(ak.c, {
          name: "face-dizzy"
        }), Gk.message]
      });
      const {
        recordings: Lk,
        dailyQuota: zk
      } = Gk.value;
      if (0 === Lk.length) return (0, Pk.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Pk.jsx)(ak.c, {
          name: "video"
        }), ik(0 === zk ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const hk = qk.H.filter((kk => Lk.some((ek => (0, qk.A)(ek, kk))))),
        Dk = xk !== ck;
      return (0, Pk.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Pk.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== uk && (0, Pk.jsxs)(Zk._, {
            active: !0,
            onClick: () => {
              jk(dk, !0)
            },
            children: [ik("studio:replaysFilterEndedAt", {
              minutes: (0, bk.z)(uk.minute, uk.orLonger ? uk.minute : 1 / 0)
            }), (0, Pk.jsx)(ak.c, {
              name: "xmark"
            })]
          }), hk.map((kk => (0, Pk.jsx)(Zk._, {
            active: dk.includes(kk),
            onClick: () => {
              ! function(kk) {
                jk(dk.includes(kk) ? dk.filter((ek => ek !== kk)) : [...dk, kk])
              }(kk)
            },
            children: ik(LC[kk])
          }, kk))), zk > 0 && (0, Pk.jsx)("span", {
            className: "StudioReplaysQuota",
            children: ik("studio:replaysQuota", {
              count: zk
            })
          })]
        }), (0, Pk.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Pk.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Qk.length && (0, Pk.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [ik("studio:replaysNoMatch"), (0, Pk.jsx)(Zk._, {
                onClick: () => {
                  jk([], !0)
                },
                children: ik("studio:replaysClearFilters")
              })]
            }), Jk.map((kk => (0, Pk.jsx)(hC, {
              item: kk,
              selected: kk.recordingId === xk,
              onSelect: () => {
                Mk(kk.recordingId)
              }
            }, kk.recordingId)))]
          }), null !== xk && (0, Pk.jsxs)(bC.e, {
            level: 2,
            surface: "page",
            ref: Rk,
            className: Tk()("StudioReplayViewer", {
              StudioReplayViewerWaiting: Dk
            }),
            children: [!Dk && (0, Pk.jsx)(aC, {
              gameAnalyticsId: Sk,
              recordingId: xk,
              userContext: wk,
              autoPlay: yk
            }, xk), Dk && (0, Pk.jsx)(qC, {
              onPlay: () => {
                Mk(xk)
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