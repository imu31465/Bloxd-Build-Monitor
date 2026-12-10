export const id = 301;
export const ids = [301];
export const modules = {
  41798: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => vI
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef);
    const nf = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      Ef = 3e3;

    function af(ff) {
      return ff.down && ff.inPlay && !ff.bound
    }

    function df(ff, tf) {
      let If = 0,
        bf = ff.length;
      for (; If < bf;) {
        const ef = If + bf >> 1;
        ff[ef].atMs <= tf ? If = ef + 1 : bf = ef
      }
      return If - 1
    }

    function sf(ff) {
      let {
        code: tf,
        unbound: If
      } = ff;
      return `${tf}:${If}`
    }

    function Df(ff, tf) {
      return tf[1] - ff[1] || (ff[0] < tf[0] ? -1 : 1)
    }
    const zf = {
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

    function uf(ff) {
      var tf;
      const If = zf[ff];
      if (void 0 !== If) return If;
      const bf = null !== (tf = /^(?:Key|Digit)(.)$/.exec(ff)) && void 0 !== tf ? tf : /^Numpad(.+)$/.exec(ff);
      return null !== bf ? ff.startsWith("Numpad") ? `Num ${bf[1]}` : bf[1] : ff
    }
    const Xf = 250,
      of = 60;
    var Cf = If(1474);
    const wf = 6;

    function Uf(ff) {
      const tf = Math.max(0, Math.floor(ff / 1e3)),
        If = Math.floor(tf / 3600),
        bf = Math.floor(tf % 3600 / 60),
        ef = String(tf % 60).padStart(2, "0");
      return If > 0 ? `${If}:${String(bf).padStart(2,"0")}:${ef}` : `${bf}:${ef}`
    }

    function Jf(ff, tf) {
      return getComputedStyle(ff).getPropertyValue(tf).trim()
    }

    function rf(ff, tf) {
      switch (ff.kind) {
        case "note":
          return ff.label;
        case "hidden":
          return tf.tabHidden;
        default:
          return tf[ff.kind]
      }
    }

    function Tf(ff) {
      let {
        draw: tf,
        className: If
      } = ff;
      const ef = (0, bf.useRef)(null);
      return (0, bf.useEffect)((() => {
        const ff = ef.current,
          If = ff.getContext("2d");
        if (null === tf || null === If) return;
        const {
          clientWidth: bf,
          clientHeight: Lf
        } = ff, nf = window.devicePixelRatio;
        ff.width = Math.round(bf * nf), ff.height = Math.round(Lf * nf), If.setTransform(nf, 0, 0, nf, 0, 0), tf(If, bf, Lf, ff)
      }), [tf]), (0, Cf.jsx)("canvas", {
        ref: ef,
        className: If
      })
    }

    function Of(ff) {
      let {
        controller: tf,
        frames: If,
        input: ef,
        markers: Lf,
        inactiveRanges: nf,
        videoGaps: df,
        labels: sf
      } = ff;
      const {
        timeline: zf
      } = tf, Of = (0, bf.useRef)(null), [kf, Kf] = (0, bf.useState)(0), [lf, Bf] = (0, bf.useState)(null), Qf = (0, bf.useRef)(null), Yf = Math.max(1, zf.durationMs);
      ! function(ff, tf, If) {
        (0, bf.useEffect)((() => {
          let bf = 0,
            ef = NaN;
          const Lf = () => {
            var nf;
            bf = requestAnimationFrame(Lf);
            const Ef = (null !== (nf = tf.current) && void 0 !== nf ? nf : ff.getPositionMs()) / Math.max(1, ff.timeline.durationMs) * 100;
            Ef !== ef && (ef = Ef, If.current.style.setProperty("--brv-position", `${Ef}%`))
          };
          return Lf(), () => {
            cancelAnimationFrame(bf)
          }
        }), [ff])
      }(tf, Qf, Of), (0, bf.useEffect)((() => {
        const ff = Of.current,
          tf = new ResizeObserver((() => {
            Kf(ff.clientWidth)
          }));
        return tf.observe(ff), () => {
          tf.disconnect()
        }
      }), []);
      const Af = (0, bf.useMemo)((() => 0 === kf ? null : function(ff, tf, If) {
          const bf = Math.max(1, Math.min(If, Math.floor(tf.durationMs / Xf))),
            ef = tf.durationMs / bf,
            Lf = new Array(bf).fill(0);
          for (const nf of ff) tf.contains(nf.atMs) && Lf[Math.min(bf - 1, Math.floor(tf.toPosition(nf.atMs) / ef))]++;
          return {
            bucketMs: ef,
            fps: Lf.map((ff => 0 === ff ? null : 1e3 * ff / ef))
          }
        }(If, zf, Math.round(kf))), [If, zf, kf]),
        Sf = tf.lowFps,
        Vf = (0, bf.useMemo)((() => null === Af ? null : (ff, tf, If, bf) => {
          ! function(ff, tf, If, bf, ef, Lf) {
            ff.clearRect(0, 0, If, bf);
            const nf = If / tf.fps.length;
            tf.fps.forEach(((tf, If) => {
              if (null === tf) return;
              const Ef = Math.max(1, Math.min(tf, of) / of * bf);
              ff.fillStyle = tf < ef ? Lf.lowFps : Lf.fps, ff.fillRect(If * nf, bf - Ef, Math.max(1, nf), Ef)
            }))
          }(ff, Af, tf, If, Sf, {
            fps: Jf(bf, "--brv-fps"),
            lowFps: Jf(bf, "--brv-low-fps")
          })
        }), [Af, Sf]),
        jf = (0, bf.useMemo)((() => {
          if (0 === kf || !ef.inputRecorded) return null;
          const ff = function(ff, tf, If) {
            const bf = Math.max(1, tf.durationMs) / If,
              ef = new Array(If).fill(0),
              Lf = new Array(If).fill(0);
            for (const nf of ff) {
              if (!nf.down || !tf.contains(nf.atMs)) continue;
              const ff = Math.min(If - 1, Math.floor(tf.toPosition(nf.atMs) / bf));
              ef[ff]++, af(nf) && Lf[ff]++
            }
            return {
              presses: ef,
              unbound: Lf
            }
          }(ef.keys, zf, Math.max(1, Math.round(kf)));
          return (tf, If, bf, ef) => {
            ! function(ff, tf, If, bf, ef) {
              ff.clearRect(0, 0, If, bf);
              const Lf = If / tf.presses.length;
              tf.presses.forEach(((If, nf) => {
                if (0 === If) return;
                const Ef = tf.unbound[nf] > 0;
                ff.globalAlpha = Ef ? 1 : Math.min(1, .35 + .15 * If), ff.fillStyle = Ef ? ef.unbound : ef.presses, ff.fillRect(nf * Lf, 0, Math.max(Ef ? 2 : 1, Lf), bf)
              })), ff.globalAlpha = 1
            }(tf, ff, If, bf, {
              presses: Jf(ef, "--brv-key-press"),
              unbound: Jf(ef, "--brv-key-unbound")
            })
          }
        }), [ef, zf, kf]),
        Rf = (0, bf.useMemo)((() => function(ff) {
          const tf = [];
          for (const bf of ff) {
            var If;
            if (!af(bf)) continue;
            let ff = tf.at(-1);
            (void 0 === ff || bf.atMs - ff.endMs > Ef) && (ff = {
              startMs: bf.atMs,
              endMs: bf.atMs,
              counts: new Map
            }, tf.push(ff)), ff.endMs = bf.atMs, ff.counts.set(bf.code, (null !== (If = ff.counts.get(bf.code)) && void 0 !== If ? If : 0) + 1)
          }
          return tf.map((ff => {
            let {
              startMs: tf,
              endMs: If,
              counts: bf
            } = ff;
            return {
              startMs: tf,
              endMs: If,
              keys: [...bf].sort(Df)
            }
          }))
        }(ef.keys.filter((ff => zf.contains(ff.atMs))))), [ef.keys, zf]),
        Pf = ff => zf.toPosition(ff) / Yf * 100,
        yf = ff => Pf(ff) / 100 * kf,
        mf = ff => {
          const tf = Of.current.getBoundingClientRect();
          return {
            px: ff - tf.left,
            positionMs: Math.max(0, Math.min(tf.width, ff - tf.left)) / tf.width * Yf
          }
        },
        hf = null === lf || 0 === kf ? null : {
          px: lf,
          positionMs: Math.max(0, Math.min(kf, lf)) / kf * Yf
        },
        vf = null === hf || null === Af ? null : function(ff, tf) {
          const If = Math.max(0, Math.min(ff.fps.length - 1, Math.floor(tf / ff.bucketMs))),
            bf = ff.fps[If];
          return null === bf ? null : Math.round(bf)
        }(Af, hf.positionMs),
        Nf = null !== hf && df.some((ff => hf.px >= yf(ff.startMs) && hf.px < yf(ff.endMs))),
        Gf = null === hf ? void 0 : Lf.find((ff => {
          var tf;
          return hf.px >= yf(ff.atMs) - wf && hf.px <= yf(null !== (tf = ff.endMs) && void 0 !== tf ? tf : ff.atMs) + wf
        })),
        Zf = null === hf ? void 0 : Rf.find((ff => hf.px >= yf(ff.startMs) - wf && hf.px <= yf(ff.endMs) + wf));
      return (0, Cf.jsxs)("div", {
        ref: Of,
        className: ef.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: ff => {
          ff.currentTarget.setPointerCapture(ff.pointerId);
          const tf = mf(ff.clientX);
          Bf(tf.px), Qf.current = tf.positionMs
        },
        onPointerMove: ff => {
          const tf = mf(ff.clientX);
          Bf(tf.px), null !== Qf.current && (Qf.current = tf.positionMs)
        },
        onPointerUp: ff => {
          null !== Qf.current && (tf.seekToPosition(mf(ff.clientX).positionMs), Qf.current = null)
        },
        onPointerCancel: () => {
          Qf.current = null, Bf(null)
        },
        onPointerLeave: () => {
          Bf(null)
        },
        children: [(0, Cf.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, Cf.jsx)(Tf, {
            draw: Vf,
            className: "brv-seekbar-canvas"
          }), nf.map((ff => {
            const tf = Pf(ff.startMs);
            return (0, Cf.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${tf}%`,
                width: Pf(ff.endMs) - tf + "%"
              }
            }, ff.startMs)
          })), df.map((ff => {
            const tf = Pf(ff.startMs);
            return (0, Cf.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${tf}%`,
                width: Pf(ff.endMs) - tf + "%"
              }
            }, ff.startMs)
          })), (0, Cf.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== hf && (0, Cf.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: hf.px
            }
          })]
        }), ef.inputRecorded && (0, Cf.jsx)(Tf, {
          draw: jf,
          className: "brv-seekbar-input"
        }), (0, Cf.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Lf.map(((ff, tf) => {
            var If;
            const bf = Pf(ff.atMs),
              ef = void 0 !== ff.endMs;
            return (0, Cf.jsx)("div", {
              className: `brv-marker brv-marker-${ff.kind}${ef?" brv-marker-range":""}`,
              style: {
                left: `${bf}%`,
                width: ef ? Pf(null !== (If = ff.endMs) && void 0 !== If ? If : ff.atMs) - bf + "%" : void 0
              }
            }, tf)
          }))
        }), (0, Cf.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== hf && (0, Cf.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: hf.px
          },
          children: [Uf(hf.positionMs), null !== vf && ` \xb7 ${sf.fps(vf)}`, void 0 !== Gf && ` \xb7 ${rf(Gf,sf)}`, Nf && ` \xb7 ${sf.videoGap}`, void 0 !== Zf && ` \xb7 ${sf.unboundKeys((xf=Zf.keys,xf.map((ff=>{let[tf,If]=ff;return If>1?`${uf(tf)} \xd7${If}`:uf(tf)})).join(", ")))}`]
        })]
      });
      var xf
    }
    var kf = If(6504),
      Kf = If(1379),
      lf = If(6313),
      Bf = If(1776),
      Qf = If(1768),
      Yf = If(1686),
      Af = If(8620),
      Sf = If(7212),
      Vf = If(7209);
    const jf = [.5, 1, 2, 4, 8, 16];
    var Rf = If(41802);

    function Pf(ff) {
      const tf = ff.filter((ff => ff.endMs > ff.startMs)).sort(((ff, tf) => ff.startMs - tf.startMs)),
        If = [];
      for (const bf of tf) {
        const ff = If.at(-1);
        void 0 !== ff && bf.startMs <= ff.endMs ? ff.endMs = Math.max(ff.endMs, bf.endMs) : If.push({
          ...bf
        })
      }
      return If
    }
    class yf {
      constructor(ff) {
        this.zD = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.zD = Pf(ff), this.positionStarts = [];
        let tf = 0;
        for (const If of this.zD) this.positionStarts.push(tf), tf += If.endMs - If.startMs;
        this.durationMs = tf
      }
      get startMs() {
        var ff, tf;
        return null !== (ff = null === (tf = this.zD[0]) || void 0 === tf ? void 0 : tf.startMs) && void 0 !== ff ? ff : 0
      }
      get endMs() {
        var ff, tf;
        return null !== (ff = null === (tf = this.zD.at(-1)) || void 0 === tf ? void 0 : tf.endMs) && void 0 !== ff ? ff : 0
      }
      toPosition(ff) {
        for (let tf = 0; tf < this.zD.length; tf++) {
          const If = this.zD[tf];
          if (ff < If.endMs) return this.positionStarts[tf] + Math.max(0, ff - If.startMs)
        }
        return this.durationMs
      }
      toTime(ff) {
        const tf = Math.max(0, Math.min(this.durationMs, ff));
        for (let If = this.zD.length - 1; If >= 0; If--)
          if (tf >= this.positionStarts[If]) return this.zD[If].startMs + (tf - this.positionStarts[If]);
        return this.startMs
      }
      contains(ff) {
        return this.zD.some((tf => ff >= tf.startMs && ff < tf.endMs))
      }
      nextPlayableTime(ff) {
        for (const tf of this.zD) {
          if (ff < tf.startMs) return tf.startMs;
          if (ff < tf.endMs) return ff
        }
        return null
      }
    }

    function mf(ff) {
      return [...ff].sort(((ff, tf) => ff.startMs - tf.startMs))
    }

    function hf(ff, tf) {
      let If = 1 / 0,
        bf = -1 / 0;
      const ef = ff => {
        If = Math.min(If, ff), bf = Math.max(bf, ff)
      };
      for (const Lf of [...ff.videoSegments, ...ff.telemetryChunks]) ef(Lf.startMs), ef(Lf.endMs);
      for (const Lf of ff.domEvents) ef(tf.toEpoch(Lf.timestamp));
      return If < bf ? {
        startMs: If,
        endMs: bf
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class vf {
      constructor(ff, tf) {
        this.wallNowMs = tf, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = ff, this.anchorWallMs = tf()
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
      timeAtWall(ff) {
        return this.playingState ? this.anchorTimeMs + (ff - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(ff) {
        this.anchorTimeMs = ff, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(ff) {
        this.reanchor(), this.speedState = ff
      }
      reanchor() {
        const ff = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(ff), this.anchorWallMs = ff
      }
    }
    const Nf = "bloxd-clock";
    class Gf {
      constructor(ff) {
        this.samples = void 0, this.samples = [];
        for (const If of ff) {
          var tf;
          const ff = If.data;
          If.type === Rf.b.Custom && (null === ff || void 0 === ff ? void 0 : ff.tag) === Nf && "number" === typeof(null === (tf = ff.payload) || void 0 === tf ? void 0 : tf.epochMs) && this.samples.push({
            domMs: If.timestamp,
            offsetMs: ff.payload.epochMs - If.timestamp
          })
        }
        this.samples.sort(((ff, tf) => ff.domMs - tf.domMs))
      }
      toEpoch(ff) {
        return ff + this.offsetAtDom(ff)
      }
      toDom(ff) {
        return ff - this.offsetAtDom(ff)
      }
      offsetAtDom(ff) {
        var tf, If;
        let bf = 0,
          ef = this.samples.length - 1;
        for (; bf < ef;) {
          const tf = Math.ceil((bf + ef) / 2);
          this.samples[tf].domMs <= ff ? bf = tf : ef = tf - 1
        }
        return null !== (tf = null === (If = this.samples[bf]) || void 0 === If ? void 0 : If.offsetMs) && void 0 !== tf ? tf : 0
      }
    }
    const Zf = new Set([Rf.e.MouseMove, Rf.e.MouseInteraction, Rf.e.Scroll, Rf.e.Input, Rf.e.TouchMove, Rf.e.Drag]),
      xf = "bloxd-active",
      Mf = "player_death",
      Wf = "error",
      qf = {
        $exception: "error",
        [Wf]: "error",
        death: "death",
        [Mf]: "death"
      };

    function gf(ff, tf, If) {
      return function(ff, tf) {
        const If = [];
        for (const bf of ff) {
          let ff = bf.startMs;
          for (const ef of tf) ef.endMs <= ff || ef.startMs >= bf.endMs || (ef.startMs > ff && If.push({
            startMs: ff,
            endMs: ef.startMs
          }), ff = Math.max(ff, ef.endMs));
          ff < bf.endMs && If.push({
            startMs: ff,
            endMs: bf.endMs
          })
        }
        return If
      }(function(ff) {
        const tf = [];
        for (const If of ff) {
          const ff = tf.at(-1);
          void 0 !== ff && If.atMs - ff.endMs <= 5e3 ? ff.endMs = If.atMs : tf.push({
            startMs: If.atMs,
            endMs: If.atMs
          })
        }
        return tf
      }(ff), Pf([...tf, ...If])).filter((ff => ff.endMs - ff.startMs >= 1e3))
    }

    function pf(ff) {
      var tf, If, bf;
      return ff.type === Rf.b.IncrementalSnapshot ? Zf.has(null !== (If = null === (bf = ff.data) || void 0 === bf ? void 0 : bf.source) && void 0 !== If ? If : -1) : ff.type === Rf.b.Custom && (null === (tf = ff.data) || void 0 === tf ? void 0 : tf.tag) === xf
    }
    const Ff = {
        [Rf.h.MouseDown]: "mouse",
        [Rf.h.TouchStart]: "touch"
      },
      Hf = {
        [Rf.h.MouseUp]: "mouse",
        [Rf.h.TouchEnd]: "touch",
        [Rf.h.TouchCancel]: "touch"
      };

    function ft(ff) {
      var tf, If;
      const bf = ff.data;
      if (ff.type !== Rf.b.IncrementalSnapshot || (null === bf || void 0 === bf ? void 0 : bf.source) !== Rf.e.MouseInteraction) return null;
      const ef = Ff[null !== (tf = bf.type) && void 0 !== tf ? tf : -1],
        Lf = null !== ef && void 0 !== ef ? ef : Hf[null !== (If = bf.type) && void 0 !== If ? If : -1];
      return void 0 === Lf ? null : {
        kind: 1 === bf.pointerType ? "touch" : Lf,
        change: void 0 === ef ? -1 : 1
      }
    }

    function tt(ff) {
      var tf;
      return ff.type === Rf.b.IncrementalSnapshot && (null === (tf = ff.data) || void 0 === tf ? void 0 : tf.source) === Rf.e.Scroll
    }

    function It(ff, tf, If) {
      const bf = [],
        ef = {},
        Lf = (ff, tf) => {
          const If = ef[ff];
          void 0 !== If && (bf.push({
            startMs: If.sinceMs,
            endMs: Math.min(tf, If.sinceMs + 6e4)
          }), delete ef[ff])
        };
      let nf = 0;
      const Ef = ff => {
        for (; nf < If.length && If[nf].startMs <= ff; nf++) Lf("mouse", If[nf].startMs), Lf("touch", If[nf].startMs)
      };
      for (const af of ff) {
        const ff = tf.toEpoch(af.timestamp);
        Ef(ff);
        for (const tf of ["mouse", "touch"]) void 0 !== ef[tf] && ff - ef[tf].sinceMs > 6e4 && Lf(tf, ff);
        if (tt(af)) Lf("touch", ff);
        else {
          const tf = ft(af),
            If = null === tf ? void 0 : ef[tf.kind];
          1 === (null === tf || void 0 === tf ? void 0 : tf.change) && void 0 === If ? ef[tf.kind] = {
            count: 1,
            sinceMs: ff
          } : null !== tf && void 0 !== If && (If.count += tf.change, 0 === If.count && Lf(tf.kind, ff))
        }
        pf(af) && bf.push({
          startMs: ff,
          endMs: ff
        })
      }
      return Ef(1 / 0), Lf("mouse", 1 / 0), Lf("touch", 1 / 0), bf.sort(((ff, tf) => ff.startMs - tf.startMs))
    }

    function bt(ff, tf) {
      const If = [];
      for (const nf of ff)
        if (nf.type === Rf.b.Custom) {
          var bf;
          const ff = null === (bf = nf.data) || void 0 === bf ? void 0 : bf.tag,
            ef = void 0 === ff ? void 0 : qf[ff];
          void 0 !== ef && If.push({
            kind: ef,
            atMs: tf.toEpoch(nf.timestamp)
          })
        } else if (nf.type === Rf.b.Plugin) {
        var ef, Lf;
        const ff = nf.data;
        "rrweb/console@1" !== (null === ff || void 0 === ff ? void 0 : ff.plugin) || "error" !== (null === (ef = ff.payload) || void 0 === ef ? void 0 : ef.level) && "assert" !== (null === (Lf = ff.payload) || void 0 === Lf ? void 0 : Lf.level) || If.push({
          kind: "error",
          atMs: tf.toEpoch(nf.timestamp)
        })
      }
      return If
    }
    const et = 3e6;
    class Lt {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : et;
        this.fetchUrls = ff, this.onUrls = tf, this.wallNowMs = If, this.refreshableAfterMs = bf, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = If()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const ff = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        ff > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), ff) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(ff) {
        this.inFlight = !0;
        const tf = this.wallNowMs();
        this.lastRefreshWallMs = tf;
        let If = !1;
        ff().then((ff => {
          this.destroyed || (this.urlsFetchedAtWallMs = tf, this.onUrls(ff))
        })).catch((ff => {
          console.error("Failed to refresh the replay's URLs.", ff), If = !0
        })).finally((() => {
          this.inFlight = !1, If && this.request()
        }))
      }
    }
    class nt {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : et;
        this.source = ff, this.description = tf, this.wallNowMs = If, this.refreshableAfterMs = bf, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(ff) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const tf = this.wallNowMs();
        for (const If of ff) this.entries.set(If.sequence, {
          urls: If,
          fetchedAtWallMs: tf
        })
      }
      get(ff) {
        const tf = this.getFresh(ff);
        return null !== tf ? tf : null === this.source || this.unavailable.has(ff) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(ff) {
        return null === this.getFresh(ff) && !this.unavailable.has(ff)
      }
      request(ff) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const tf = ff.filter((ff => this.needs(ff)));
        tf.length > 0 && this.fetch(this.source, tf.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(ff) {
        const tf = this.entries.get(ff);
        return void 0 === tf ? null : null === this.source || this.wallNowMs() - tf.fetchedAtWallMs < this.refreshableAfterMs ? tf.urls : null
      }
      fetch(ff, tf) {
        this.inFlight = !0;
        const If = this.wallNowMs();
        ff.load(tf).then((ff => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const bf = new Set;
          for (const tf of ff) this.entries.set(tf.sequence, {
            urls: tf,
            fetchedAtWallMs: If
          }), bf.add(tf.sequence);
          for (const If of tf) bf.has(If) || (console.warn(`Replay sequence ${If} has no ${this.description}.`), this.unavailable.add(If))
        })).catch((ff => {
          console.error(`Failed to fetch the replay's ${this.description}.`, ff), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class Et {
      constructor(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          nf = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : et;
        this.load = tf, this.onLoaded = If, this.onFailed = bf, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = dt([]), this.hidden = [], this.destroyed = !1, this.chunks = [...ff].sort(((ff, tf) => ff.startMs - tf.startMs)).map((ff => ({
          chunk: ff,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new nt(ef, "telemetry URLs", Lf, nf), this.urls.reset(Dt(ff))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((ff => "loaded" === ff.status)).length
      }
      update(ff, tf, If) {
        if (null === this.load || this.destroyed) return;
        const bf = tf.toPosition(ff),
          ef = tf.toTime(bf - 1e4),
          Lf = tf.toTime(bf + 6e4 * Math.max(1, If)),
          nf = tf.toTime(bf + 12e4 * Math.max(1, If)),
          Ef = this.chunks.filter((ff => "idle" === ff.status && ff.chunk.endMs >= ef && ff.chunk.startMs <= nf)).sort(((tf, If) => zt(ff, tf.chunk) - zt(ff, If.chunk)));
        this.urls.request(Ef.flatMap((ff => {
          var tf;
          let {
            chunk: If
          } = ff;
          return null !== (tf = If.sequence) && void 0 !== tf ? tf : []
        })));
        for (const af of Ef) {
          if (this.loading >= 3) return;
          const ff = af.chunk.startMs <= Lf ? this.getUrl(af.chunk) : null;
          null !== ff && this.startLoad(af, ff, this.load)
        }
      }
      replaceUrls(ff) {
        this.urls.reset(Dt(ff));
        for (const tf of this.chunks) {
          const If = ff.find((ff => ff.startMs === tf.chunk.startMs && ff.endMs === tf.chunk.endMs));
          void 0 !== If && (tf.chunk = If, "failed" === tf.status && (tf.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(ff) {
        var tf;
        if (void 0 === ff.sequence) return null !== (tf = ff.url) && void 0 !== tf ? tf : null;
        const If = this.urls.get(ff.sequence);
        return "string" === typeof If ? null : If.url
      }
      startLoad(ff, tf, If) {
        ff.status = "loading", ff.attempts++, this.loading++, If(tf).then((tf => {
          this.destroyed || (ff.status = "loaded", ff.telemetry = tf, this.merge(), this.onLoaded())
        })).catch((tf => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${ff.chunk.startMs}-${ff.chunk.endMs}.`, tf), ff.status = ff.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const ff = function(ff) {
          const tf = [];
          let If = !1;
          for (const bf of ff) {
            const ff = tf.at(-1);
            if (null === bf.telemetry) {
              If = !1;
              continue
            }
            const ef = ct(bf.telemetry, bf.chunk);
            void 0 !== ff && If && bf.chunk.startMs <= ff.endMs + 1e3 ? (ff.telemetry.push(ef), ff.endMs = bf.chunk.endMs) : (tf.push({
              telemetry: [ef],
              endMs: bf.chunk.endMs
            }), If = !0)
          }
          return tf.map((ff => ({
            telemetry: st(dt(ff.telemetry), ff.endMs),
            endMs: ff.endMs
          })))
        }(this.chunks);
        this.merged = dt(ff.map((ff => ff.telemetry))), this.hidden = ff.flatMap((ff => function(ff, tf) {
          const If = [];
          let bf = null;
          for (const {
              atMs: ef,
              event: Lf
            }
            of ff.events) "hidden" === Lf && null === bf ? bf = ef : "visible" === Lf && null !== bf && (If.push({
            startMs: bf,
            endMs: ef
          }), bf = null);
          return null !== bf && If.push({
            startMs: bf,
            endMs: tf
          }), Pf(If)
        }(ff.telemetry, ff.endMs)))
      }
    }

    function dt(ff) {
      return {
        inputRecorded: ff.some((ff => ff.keys.length > 0)),
        frames: ff.flatMap((ff => ff.frames)),
        states: ff.flatMap((ff => ff.states)),
        events: ff.flatMap((ff => ff.events)),
        actions: ff.flatMap((ff => ff.actions)),
        keys: ff.flatMap((ff => ff.keys))
      }
    }

    function ct(ff, tf) {
      const {
        actions: If
      } = ff;
      return !ff.inputRecorded || If.length > 0 && If[0].atMs <= tf.startMs + 1 ? ff : {
        ...ff,
        actions: [{
          atMs: tf.startMs,
          bits: 0
        }, ...If]
      }
    }

    function st(ff, tf) {
      const If = ff.actions.at(-1);
      return void 0 === If || 0 === If.bits ? ff : {
        ...ff,
        actions: [...ff.actions, {
          atMs: tf,
          bits: 0
        }]
      }
    }

    function Dt(ff) {
      return ff.flatMap((ff => {
        let {
          sequence: tf,
          url: If
        } = ff;
        return void 0 === tf || void 0 === If ? [] : [{
          sequence: tf,
          url: If
        }]
      }))
    }

    function zt(ff, tf) {
      return ff < tf.startMs ? tf.startMs - ff : ff > tf.endMs ? 2 * (ff - tf.endMs) : 0
    }
    class ut {
      constructor(ff, tf, If, bf) {
        this.data = ff, this.domClock = tf, this.timeline = If, this.options = bf, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new Et(ff.telemetryChunks, bf.loadTelemetryChunk, (() => {
          this.rebuild()
        }), bf.onTelemetryFailed, bf.telemetryUrls), this.rebuild()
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
      update(ff, tf) {
        this.telemetry.update(ff, this.timeline, tf)
      }
      replaceTelemetryUrls(ff) {
        this.telemetry.replaceUrls(ff)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(ff) {
        return this.telemetry.hiddenRanges.some(Xt(ff))
      }
      isVideoGapAt(ff) {
        return this.videoGapRanges.some(Xt(ff))
      }
      rebuild() {
        const ff = this.telemetry.telemetry,
          tf = this.telemetry.hiddenRanges;
        var If, bf;
        this.videoGapRanges = gf(ff.frames, this.data.videoSegments, tf), null !== this.activity && (If = this.activity.hidden, bf = tf, If.length === bf.length && If.every(((ff, tf) => ff.startMs === bf[tf].startMs && ff.endMs === bf[tf].endMs))) || (this.activity = {
          hidden: tf,
          zD: It(this.data.domEvents, this.domClock, tf)
        }), this.inactiveRangeList = function(ff, tf, If, bf) {
          const ef = [...tf];
          if (ff.length > 0) {
            let tf = If.startMs;
            for (const Lf of [...ff, {
                startMs: If.endMs,
                endMs: If.endMs
              }]) {
              const ff = Lf.startMs - 1e3;
              ff - tf >= bf && ef.push({
                startMs: tf,
                endMs: ff
              }), tf = Math.max(tf, Lf.endMs)
            }
          }
          return Pf(ef).filter((ff => ff.endMs - ff.startMs >= bf))
        }(this.activity.zD, tf, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(ff) {
          const {
            timeline: tf
          } = ff;
          return [...bt(ff.domEvents, ff.domClock), ...ff.telemetry.events.filter((ff => {
            let {
              event: tf
            } = ff;
            return "contextLost" === tf
          })).map((ff => {
            let {
              atMs: tf
            } = ff;
            return {
              kind: "graphicsCrash",
              atMs: tf
            }
          })), ...ff.hidden.map((ff => ({
            kind: "hidden",
            atMs: ff.startMs,
            endMs: ff.endMs
          }))), ...ff.extraMarkers].filter((ff => ff.atMs >= tf.startMs && ff.atMs <= tf.endMs && (tf.contains(ff.atMs) || tf.contains(ff.atMs - 1)))).sort(((ff, tf) => ff.atMs - tf.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: ff,
          extraMarkers: this.data.markers,
          hidden: tf,
          timeline: this.timeline
        })
      }
    }

    function Xt(ff) {
      return tf => ff >= tf.startMs && ff < tf.endMs
    }
    class ot {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (ff, tf, If) => {
            let {
              replayer: bf
            } = If;
            this.record(ff), tf && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(bf)
            })))
          }
        }
      }
      settle(ff) {
        const tf = ff.iframe.contentDocument;
        if (null === tf || void 0 === tf || !tf.documentElement.classList.contains("rrweb-paused")) return;
        const If = ff.getMetaData().startTime + ff.getCurrentTime();
        ! function(ff, tf, If, bf) {
          for (const ef of ff) {
            const ff = ef.effect,
              Lf = If.get(tf.getId(ff.target)),
              nf = void 0 === Lf ? 1 / 0 : bf - Lf,
              Ef = Math.min(Math.max(nf, Number(ef.currentTime)), Number(ff.getComputedTiming().endTime));
            Number.isFinite(Ef) && (ef.currentTime = Ef)
          }
        }(tf.getAnimations(), ff.getMirror(), this.addedAt, If)
      }
      record(ff) {
        if (ff.type === Rf.b.FullSnapshot) this.addedAt.clear();
        else if (ff.type === Rf.b.IncrementalSnapshot && ff.data.source === Rf.e.Mutation) {
          for (const {
              id: tf
            }
            of ff.data.removes) this.addedAt.delete(tf);
          for (const {
              node: tf
            }
            of ff.data.adds) this.addedAt.set(tf.id, ff.timestamp)
        }
      }
    }
    const Ct = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      wt = new Set(["srcset", "imagesrcset"]),
      Ut = new Set(["to", "from", "by", "values"]),
      Jt = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      rt = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      Tt = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      Ot = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      kt = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      Kt = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      lt = /^data:image\/(?!svg)/i,
      Bt = "about:invalid";

    function Qt(ff, tf) {
      let {
        hosts: If
      } = tf, bf = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const ef = ff.trim();
      if (/[\\\u0000-\u001f]/.test(ef)) return !1;
      if (!Kt.test(ef)) return !0;
      let Lf;
      try {
        Lf = new URL(ef.startsWith("//") ? `https:${ef}` : ef)
      } catch {
        return !1
      }
      return "data:" === Lf.protocol ? bf ? "text/css" !== ef.slice(5).split(/[,;]/)[0].trim().toLowerCase() : lt.test(ef) : "blob:" === Lf.protocol || ("http:" === Lf.protocol || "https:" === Lf.protocol) && If.some((ff => Lf.hostname === ff || Lf.hostname.endsWith(`.${ff}`)))
    }

    function Yt(ff, tf) {
      return ff.replace(rt, (function(ff) {
        for (var If = arguments.length, bf = new Array(If > 1 ? If - 1 : 0), ef = 1; ef < If; ef++) bf[ef - 1] = arguments[ef];
        if (Qt(bf.slice(0, 7).find((ff => "string" === typeof ff)), tf, !0)) return ff;
        const Lf = ff.slice(0, 4).toLowerCase();
        return "url(" === Lf ? `url("${Bt}")` : "@imp" === Lf ? `@import "${Bt}"` : `"${Bt}"`
      }))
    }

    function At(ff) {
      return kt.test(ff.replace(rt, '""'))
    }

    function St(ff) {
      let tf = "between";
      for (let If = 0; If < ff.length; If++) {
        const bf = ff[If];
        if ("/" === bf && "*" === ff[If + 1]) {
          if (If = ff.indexOf("*/", If + 2), -1 === If) return "open";
          If++, tf = "between"
        } else if ('"' === bf || "'" === bf) {
          for (If++; If < ff.length && ff[If] !== bf && !/[\n\r\f]/.test(ff[If]); If++) "\\" === ff[If] && If++;
          if (If >= ff.length) return "open";
          tf = "token"
        } else "\\" === bf ? (If++, tf = "token") : ";" === bf || "{" === bf || "}" === bf ? tf = "between" : /\s/.test(bf) || (tf = "token")
      }
      return tf
    }

    function Vt(ff, tf) {
      const If = Yt(ff, tf);
      if (At(If) || "open" === St(If)) return "";
      if (!If.includes("\\")) return If;
      const bf = function(ff) {
        return ff.replace(Ot, ((ff, tf, If) => void 0 !== tf ? String.fromCodePoint(Math.min(parseInt(tf, 16), 1114111)) : null !== If && void 0 !== If ? If : ""))
      }(If);
      return Yt(bf, tf) !== bf || At(bf) ? "" : If
    }

    function jt(ff, tf) {
      const If = Tt.test(ff) ? Vt(ff, tf) : ff;
      return If.split("/* rr_split */").every((ff => "between" === St(ff))) ? If : ""
    }

    function Rt(ff, tf, If) {
      if ("string" === typeof tf) {
        const bf = ff.toLowerCase();
        if (Jt.has(bf)) return null;
        if (wt.has(bf)) return function(ff, tf) {
          return ff.split(",").every((ff => {
            const If = ff.trim().split(/\s+/)[0];
            return void 0 === If || "" === If || Qt(If, tf)
          }))
        }(tf, If) ? tf : null;
        if (Ut.has(bf)) {
          return tf.split(";").every((ff => Qt(ff, If))) ? Rt("", tf, If) : null
        }
        return Ct.has(bf) ? Qt(tf, If) ? tf : null : "_csstext" === bf ? jt(tf, If) : Tt.test(tf) ? Vt(tf, If) : tf
      }
      if (Array.isArray(tf)) return tf.map((ff => Rt("", ff, If)));
      if (null !== tf && "object" === typeof tf) {
        const bf = "style" === ff.toLowerCase(),
          ef = {};
        for (const [ff, nf] of Object.entries(tf)) ef[ff] = Rt(bf ? "" : ff, nf, If);
        const {
          id: Lf
        } = ef;
        if ("number" === typeof Lf && If.styleTextIds.has(Lf))
          for (const ff of ["textContent", "value"]) {
            const tf = ef[ff];
            "string" === typeof tf && (ef[ff] = jt(tf, If))
          }
        return ef
      }
      return tf
    }

    function Pt(ff, tf) {
      const If = (ff, bf) => {
        if (null === ff || "object" !== typeof ff) return;
        const ef = ff;
        if (tf(ef, bf), Array.isArray(ef.childNodes))
          for (const tf of ef.childNodes) If(tf, ef.id)
      };
      for (const bf of ff) {
        const ff = bf.data;
        if (bf.type === Rf.b.FullSnapshot) If(null === ff || void 0 === ff ? void 0 : ff.node, null);
        else if (bf.type === Rf.b.IncrementalSnapshot && Array.isArray(null === ff || void 0 === ff ? void 0 : ff.adds))
          for (const tf of ff.adds) If(null === tf || void 0 === tf ? void 0 : tf.node, null === tf || void 0 === tf ? void 0 : tf.parentId)
      }
    }

    function yt(ff) {
      const tf = new Set,
        If = [];
      Pt(ff, ((ff, bf) => {
        let {
          id: ef,
          tagName: Lf
        } = ff;
        "number" === typeof ef && ("string" === typeof Lf && "style" === Lf.toLowerCase() && tf.add(ef), If.push({
          id: ef,
          parentId: bf
        }))
      }));
      const bf = new Set;
      for (const {
          id: ef,
          parentId: Lf
        }
        of If) "number" === typeof Lf && tf.has(Lf) && bf.add(ef);
      return bf
    }
    const mt = {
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
      ht = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      vt = "(min-width: 0px)",
      Nt = "(not (min-width: 0px))",
      Gt = /@media\b[^{;]*/gi,
      Zt = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      xt = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      it = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function Mt(ff) {
      const tf = ff.attributes,
        If = null === tf || void 0 === tf ? void 0 : tf.rel,
        bf = null === tf || void 0 === tf ? void 0 : tf.href;
      return "link" === ff.tagName && "string" === typeof If && If.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof bf ? bf : null
    }

    function Wt(ff) {
      const tf = new Map;
      Pt(ff, (ff => {
        const If = Mt(ff);
        null !== If && tf.set(ff.id, If)
      }));
      const If = new Map;
      for (const ef of ff) {
        const ff = ef.data;
        if (ef.type === Rf.b.IncrementalSnapshot && (null === ff || void 0 === ff ? void 0 : ff.source) === Rf.e.Mutation)
          for (const ef of null !== (bf = ff.attributes) && void 0 !== bf ? bf : []) {
            var bf;
            const ff = ef.attributes._cssText,
              Lf = tf.get(ef.id);
            "string" !== typeof ff || void 0 === Lf || If.has(Lf) || If.set(Lf, ff)
          }
      }
      return If
    }

    function qt(ff, tf, If) {
      var bf;
      if ("string" === typeof ff) {
        if (!tf) return ff;
        const bf = function(ff) {
          return ff.replace(xt, "$1-webkit-mask-clip: $3; $2")
        }(ff);
        return null === If.pointer ? bf : function(ff, tf) {
          return ff.replace(Gt, (ff => ff.replace(Zt, ((ff, If, bf) => {
            const ef = If.toLowerCase(),
              Lf = mt[tf][ef];
            if (void 0 === bf) return "none" === Lf ? Nt : vt;
            const nf = bf.toLowerCase();
            return ht[ef].includes(nf) ? nf === Lf ? vt : Nt : ff
          }))))
        }(bf, If.pointer)
      }
      if (Array.isArray(ff)) {
        let tf = !1;
        const bf = ff.map((ff => {
          const bf = qt(ff, !1, If);
          return tf ||= bf !== ff, bf
        }));
        return tf ? bf : ff
      }
      if (null === ff || "object" !== typeof ff) return ff;
      const ef = function(ff, tf) {
          const If = ff.attributes,
            bf = Mt(ff),
            ef = null !== bf && void 0 === (null === If || void 0 === If ? void 0 : If._cssText) ? tf.sheets.get(bf) : void 0;
          return void 0 === ef ? ff : {
            ...ff,
            attributes: {
              ...If,
              _cssText: ef
            }
          }
        }(ff, If),
        {
          id: Lf
        } = ef,
        nf = "number" === typeof Lf && If.styleTextIds.has(Lf);
      let Ef = null;
      for (const [af, df] of Object.entries(ef)) {
        const ff = qt(df, it.has(af) || nf && ("textContent" === af || "value" === af), If);
        ff !== df && (Ef ??= {
          ...ef
        }, Ef[af] = ff)
      }
      return null !== (bf = Ef) && void 0 !== bf ? bf : ef
    }
    const gt = "brv-styles",
      pt = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      Ft = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${pt.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class Ht {
      static create(ff, tf, If, bf, ef, Lf, nf, Ef) {
        if (!tf.some((ff => ff.type === Rf.b.FullSnapshot))) return null;
        const af = function(ff, tf) {
          const If = {
            sheets: Wt(ff),
            styleTextIds: yt(ff),
            pointer: tf
          };
          return ff.map((ff => {
            if (ff.type !== Rf.b.FullSnapshot && ff.type !== Rf.b.IncrementalSnapshot) return ff;
            const tf = qt(ff.data, !1, If);
            return tf === ff.data ? ff : {
              ...ff,
              data: tf
            }
          }))
        }(function(ff, tf) {
          const If = {
            hosts: tf,
            styleTextIds: yt(ff)
          };
          return ff.map((ff => ff.type === Rf.b.Meta ? ff : {
            ...ff,
            data: Rt("data", ff.data, If)
          }))
        }(tf, Lf), If);
        return new Ht(ff, af, bf, ef, nf, Ef)
      }
      constructor(ff, tf, If, bf, ef, Lf) {
        var nf, Ef, af, df;
        this.domClock = If, this.canvasSelectors = bf, this.videoLayer = ef, this.replayer = void 0, this.pausedAnimations = new ot, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (nf = null === (Ef = tf[0]) || void 0 === Ef ? void 0 : Ef.timestamp) && void 0 !== nf ? nf : 0, this.lastDomMs = null !== (af = null === (df = tf.at(-1)) || void 0 === df ? void 0 : df.timestamp) && void 0 !== af ? af : 0, this.replayer = new Rf.l(tf, {
          root: ff,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: pt
        }), this.replayer.on("resize", (ff => {
          const {
            width: tf,
            height: If
          } = ff;
          Lf({
            width: tf,
            height: If
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(ff, tf) {
        const If = this.domOffsetAt(ff);
        tf ? this.replayer.play(If) : this.replayer.pause(If), this.lastDomCheckMs = performance.now()
      }
      update(ff, tf, If) {
        If - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = If, this.placeVideoOverCanvas()), tf && If - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = If, this.checkDrift(ff))
      }
      setSpeed(ff) {
        this.replayer.setConfig({
          speed: ff
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(ff) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(ff)) - this.firstDomMs)
      }
      checkDrift(ff) {
        const tf = this.domOffsetAt(ff);
        tf >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - tf) > 400 && this.replayer.play(tf)
      }
      placeVideoOverCanvas() {
        const ff = this.replayer.iframe.contentDocument,
          tf = null === ff ? null : function(ff, tf) {
            for (const If of tf) {
              const tf = ff.querySelector(If);
              if (null !== tf) return tf
            }
            return null
          }(ff, this.canvasSelectors),
          If = this.videoLayer.element;
        null !== tf ? (If.previousSibling !== tf && tf.after(If), If.style.display = "", If.style.left = `${tf.offsetLeft}px`, If.style.top = `${tf.offsetTop}px`, If.style.width = `${tf.offsetWidth}px`, If.style.height = `${tf.offsetHeight}px`) : If.style.display = "none"
      }
    }
    const fI = {
      width: 1280,
      height: 720
    };
    class tI {
      constructor(ff, tf) {
        this.root = ff, this.onViewportChanged = tf, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", ff.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(ff)
      }
      setViewport(ff) {
        var tf;
        null === ff || ff.width <= 0 || ff.height <= 0 || ff.width === (null === (tf = this.viewport) || void 0 === tf ? void 0 : tf.width) && ff.height === this.viewport.height || (this.viewport = ff, this.element.style.width = `${ff.width}px`, this.element.style.height = `${ff.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var ff;
        const tf = null !== (ff = this.viewport) && void 0 !== ff ? ff : fI,
          If = this.root.getBoundingClientRect(),
          bf = Math.min(If.width / tf.width, If.height / tf.height),
          ef = (If.width - tf.width * bf) / 2,
          Lf = (If.height - tf.height * bf) / 2;
        this.element.style.transform = `translate(${ef}px, ${Lf}px) scale(${bf})`
      }
    }
    class II {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : et;
        this.urls = void 0, this.urls = new nt(ff, "video URLs", tf, If)
      }
      reset(ff) {
        this.urls.reset(ff.flatMap((ff => {
          var tf;
          return null !== (tf = function(ff) {
            return "url" in ff ? null === ff.url ? null : {
              sequence: ff.sequence,
              url: ff.url
            } : void 0 === ff.partUrls ? null : {
              sequence: ff.sequence,
              partUrls: ff.partUrls
            }
          }(ff)) && void 0 !== tf ? tf : []
        })))
      }
      get(ff) {
        return this.urls.get(ff)
      }
      update(ff, tf, If) {
        this.urls.request(function(ff, tf, If, bf) {
          return ff.filter((ff => ff.endMs > tf && ff.startMs < tf + If && bf(ff.sequence))).map((ff => ff.sequence))
        }(ff, tf, 12e4 * Math.max(1, If), (ff => this.urls.needs(ff))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function bI(ff, tf, If) {
      const bf = [];
      let ef = ff.length,
        Lf = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, ff.length)
      }, (() => (async () => {
        for (; Lf < ef;) {
          const Ef = Lf++;
          try {
            bf[Ef] = await tf(ff[Ef], If)
          } catch (nf) {
            if (If.aborted) throw nf;
            console.warn(`Replay video part ${Ef} failed to load; playing the parts before it.`, nf), ef = Math.min(ef, Ef)
          }
        }
      })()))), bf.slice(0, ef)
    }

    function eI(ff) {
      const tf = [];
      let If = 0;
      for (const sf of ff) tf.push(If), If += sf.byteLength;
      let bf = 0;
      const ef = If => {
          for (; tf[bf] > If;) bf--;
          for (; bf + 1 < tf.length && tf[bf + 1] <= If;) bf++;
          return ff[bf][If - tf[bf]]
        },
        Lf = ff => ef(ff) * 2 ** 24 + 65536 * ef(ff + 1) + 256 * ef(ff + 2) + ef(ff + 3);
      let nf = 0,
        Ef = !1,
        af = !1,
        df = 0;
      for (; nf + 8 <= If;) {
        const ff = String.fromCharCode(ef(nf + 4), ef(nf + 5), ef(nf + 6), ef(nf + 7));
        let tf = Lf(nf);
        if (1 === tf) {
          if (nf + 16 > If) break;
          tf = Lf(nf + 8) * 2 ** 32 + Lf(nf + 12)
        } else 0 === tf && (tf = If - nf);
        if (tf < 8 || nf + tf > If) break;
        nf += tf, "moov" === ff ? Ef = !0 : "moof" === ff ? af = !0 : "mdat" === ff && af ? (af = !1, df = nf) : !af && df > 0 && (df = nf)
      }
      return Ef && df > 0 ? df : null
    }
    async function LI(ff, tf) {
      const If = await fetch(ff, {
        signal: tf
      });
      if (!If.ok) throw new Error(`HTTP ${If.status}`);
      return If.arrayBuffer()
    }
    class nI {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LI,
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = ff, this.capacity = tf, this.blobs = new Map
      }
      get(ff, tf) {
        const If = EI(ff, tf),
          bf = this.blobs.get(If);
        return void 0 === bf ? null : (this.remember(If, bf), bf)
      }
      async load(ff, tf, If) {
        const bf = await bI(tf, this.fetchPart, If),
          ef = function(ff) {
            const tf = ff.map((ff => new Uint8Array(ff))),
              If = eI(tf);
            return null === If ? null : new Blob(function(ff, tf) {
              const If = [];
              let bf = tf;
              for (const ef of ff) {
                if (bf <= 0) break;
                If.push(ef.byteLength <= bf ? ef : ef.subarray(0, bf)), bf -= ef.byteLength
              }
              return If
            }(tf, If), {
              type: "video/mp4"
            })
          }(bf);
        return null !== ef && bf.length === tf.length && this.remember(EI(ff, tf.length), ef), ef
      }
      remember(ff, tf) {
        this.blobs.delete(ff), this.blobs.set(ff, tf), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function EI(ff, tf) {
      return `${ff}/${tf}`
    }

    function aI(ff) {
      const tf = function(ff) {
        return ff.map(((tf, If) => {
          const bf = ff[If + 1];
          return void 0 === bf ? tf.endMs : Math.min(tf.endMs, bf.startMs)
        }))
      }(ff);
      return ff.map(((ff, If) => ({
        ...ff,
        endMs: tf[If]
      }))).filter((ff => ff.endMs > ff.startMs))
    }

    function dI(ff, tf) {
      let If = 0,
        bf = ff.length - 1;
      for (; If <= bf;) {
        const ef = If + bf >> 1,
          Lf = ff[ef];
        if (tf < Lf.startMs) bf = ef - 1;
        else {
          if (!(tf >= Lf.endMs)) return Lf;
          If = ef + 1
        }
      }
      return null
    }

    function cI(ff, tf) {
      return (tf - ff.startMs) / 1e3
    }

    function sI(ff) {
      return Math.max(.4, .1 * ff)
    }

    function DI(ff) {
      return Math.max(.0625, Math.min(16, ff))
    }
    class zI {
      constructor(ff, tf, If, bf, ef, Lf, nf) {
        this.still = tf, this.clock = If, this.frameDurationS = bf, this.wallNowMs = ef, this.onLoadFailed = nf, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new nI, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = aI(ff), this.segmentUrls = new II(Lf), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(ff) {
        var tf, If;
        const bf = null !== (tf = null !== (If = dI(this.segments, ff)) && void 0 !== If ? If : this.segments.find((tf => tf.startMs > ff))) && void 0 !== tf ? tf : this.segments.at(-1);
        return void 0 === bf ? null : {
          width: bf.width,
          height: bf.height
        }
      }
      failedAt(ff) {
        const tf = dI(this.segments, ff);
        return null !== tf && this.failed.has(tf.sequence)
      }
      replaceSegments(ff, tf) {
        for (const If of this.slots.values()) this.release(If);
        this.slots.clear(), this.failed.clear(), this.segments = aI(ff), this.segmentUrls.reset(this.segments), this.still = tf
      }
      update(ff) {
        var tf, If;
        this.segmentUrls.update(this.segments, ff, this.clock.speed);
        const bf = dI(this.segments, ff),
          ef = function(ff, tf) {
            const If = ff.find((ff => ff.startMs > tf));
            return void 0 === If ? null : If.startMs - tf <= ("parts" in If ? 15e3 : 8e3) ? If : null
          }(this.segments, ff);
        this.evictExcept([bf, ef, null !== (tf = null === (If = this.shown) || void 0 === If ? void 0 : If.segment) && void 0 !== tf ? tf : null]), null !== ef && this.getSlot(ef), this.showStill(null === bf ? function(ff, tf, If) {
          if (null === tf) return null;
          const bf = ff.at(-1);
          return void 0 === bf ? If >= tf.atMs - 1e4 ? tf : null : If >= bf.endMs && Math.abs(tf.atMs - bf.endMs) <= 1e4 ? tf : null
        }(this.segments, this.still, ff) : null);
        const Lf = null === bf ? null : this.getSlot(bf);
        if (null !== Lf) {
          this.sync(Lf, cI(Lf.segment, ff)), Lf.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Lf.video.seeking && this.show(Lf);
          for (const ff of this.slots.values()) ff === Lf || ff.video.paused || ff.video.pause()
        } else {
          null === bf && this.show(null);
          for (const ff of this.slots.values()) ff.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: ff,
          sumAbsDriftMs: tf,
          maxAbsDriftMs: If,
          withinOneFrame: bf,
          seeks: ef
        } = this.stats;
        return {
          frames: ff,
          meanAbsDriftMs: 0 === ff ? 0 : tf / ff,
          maxAbsDriftMs: If,
          withinOneFrame: 0 === ff ? 1 : bf / ff,
          seeks: ef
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
        for (const ff of this.slots.values()) this.release(ff);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(ff, tf) {
        const {
          video: If
        } = ff;
        if (If.seeking) return;
        const {
          playing: bf,
          speed: ef
        } = this.clock, Lf = bf && ef < 16, nf = function(ff) {
          let {
            targetS: tf,
            currentS: If,
            playing: bf,
            speed: ef,
            frameDurationS: Lf
          } = ff;
          const nf = If - tf;
          if (!bf) return Math.abs(nf) > Lf / 2 ? {
            kind: "seek",
            mediaTimeS: tf
          } : {
            kind: "none"
          };
          if (Math.abs(nf) > sI(ef)) return {
            kind: "seek",
            mediaTimeS: tf
          };
          if (Math.abs(nf) < Lf / 4) return {
            kind: "rate",
            playbackRate: DI(ef)
          };
          const Ef = ef - nf / .5;
          return {
            kind: "rate",
            playbackRate: DI(Math.max(.5 * ef, Math.min(1.5 * ef, Ef)))
          }
        }({
          targetS: tf,
          currentS: If.currentTime,
          playing: Lf,
          speed: ef,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === nf.kind) {
          const tf = this.seekLatencyS * ef,
            Ef = bf ? Lf ? Math.min(tf, sI(ef) / 2) : tf : 0;
          ff.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Lf && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), If.currentTime = Math.max(0, nf.mediaTimeS + Ef)
        } else "rate" === nf.kind && Math.abs(If.playbackRate - nf.playbackRate) > .001 && (If.playbackRate = nf.playbackRate);
        Lf && If.paused && If.currentTime < If.duration ? (If.playbackRate = DI(ef), If.play().catch((ff => {
          console.warn("Replay video refused to play.", ff)
        }))) : Lf || If.paused || If.pause()
      }
      getSlot(ff) {
        const tf = this.slots.get(ff.sequence);
        if (void 0 !== tf) return tf;
        const If = "parts" in ff ? this.blobs.get(ff.sequence, ff.parts) : null,
          bf = null === If ? this.segmentUrls.get(ff.sequence) : null;
        if ("pending" === bf) return null;
        if ("failed" === bf) return this.failed.has(ff.sequence) || (console.error(`Replay video segment ${ff.sequence} has no URLs to load.`), this.markFailed(ff)), null;
        const ef = document.createElement("video");
        ef.className = "brv-video", ef.muted = !0, ef.playsInline = !0, ef.preload = "auto", ef.disablePictureInPicture = !0;
        const Lf = {
          segment: ff,
          video: ef,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== If ? this.playBlob(Lf, If) : null !== bf && ("url" in bf ? ef.src = bf.url : this.loadParts(Lf, bf.partUrls)), ef.addEventListener("seeked", (() => {
          if (null !== Lf.seekStartedWallMs) {
            const ff = (this.wallNowMs() - Lf.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, ff), Lf.seekStartedWallMs = null
          }
        })), ef.addEventListener("loadeddata", (() => {
          this.slots.get(ff.sequence) === Lf && this.failed.delete(ff.sequence)
        })), ef.addEventListener("error", (() => {
          this.slots.get(ff.sequence) === Lf && (console.error(`Replay video segment ${ff.sequence} failed to load.`, ef.error), this.markFailed(ff))
        })), this.watchFrames(Lf), this.element.appendChild(ef), this.slots.set(ff.sequence, Lf), Lf
      }
      loadParts(ff, tf) {
        this.blobs.load(ff.segment.sequence, tf, ff.abort.signal).then((tf => {
          if (this.slots.get(ff.segment.sequence) === ff) return null === tf ? (console.error(`Replay video segment ${ff.segment.sequence} has no playable parts.`), void this.markFailed(ff.segment)) : void this.playBlob(ff, tf)
        }), (tf => {
          this.slots.get(ff.segment.sequence) === ff && (console.error(`Replay video segment ${ff.segment.sequence} failed to load.`, tf), this.markFailed(ff.segment))
        }))
      }
      playBlob(ff, tf) {
        ff.objectUrl = URL.createObjectURL(tf), ff.video.src = ff.objectUrl
      }
      markFailed(ff) {
        this.failed.add(ff.sequence), this.onLoadFailed()
      }
      showStill(ff) {
        const tf = null !== ff && ff.url !== this.failedStillUrl ? ff : null;
        null !== tf && this.stillImage.getAttribute("src") !== tf.url && (this.stillImage.src = tf.url);
        const If = null !== tf && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        If !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", If), this.stillShown = If)
      }
      show(ff) {
        var tf;
        this.shown !== ff && (null === (tf = this.shown) || void 0 === tf || tf.video.classList.remove("brv-video-shown"), null === ff || void 0 === ff || ff.video.classList.add("brv-video-shown"), this.shown = ff)
      }
      evictExcept(ff) {
        for (const [tf, If] of this.slots) ff.includes(If.segment) || (this.release(If), this.slots.delete(tf))
      }
      release(ff) {
        this.shown === ff && (this.shown = null), ff.abort.abort(), ff.video.pause(), ff.video.removeAttribute("src"), ff.video.load(), ff.video.remove(), null !== ff.objectUrl && URL.revokeObjectURL(ff.objectUrl)
      }
      watchFrames(ff) {
        const {
          video: tf
        } = ff;
        if ("function" !== typeof tf.requestVideoFrameCallback) return;
        const If = (bf, ef) => {
          if (!this.slots.has(ff.segment.sequence)) return;
          const Lf = tf.ownerDocument.defaultView,
            nf = null === Lf ? 0 : Lf.performance.timeOrigin - performance.timeOrigin,
            Ef = cI(ff.segment, this.clock.timeAtWall(ef.expectedDisplayTime + nf)),
            af = this.lastPresented,
            df = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== af && af.slot === ff && df && this.clock.playing && ef.mediaTime > af.mediaTimeS) {
            const ff = Math.abs(function(ff, tf, If) {
              return If < ff ? 1e3 * (If - ff) : 1e3 * Math.max(0, If - tf)
            }(af.mediaTimeS, ef.mediaTime, af.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += ff, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, ff), ff <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: ff,
            mediaTimeS: ef.mediaTime,
            clockMediaTimeS: Ef
          }, tf.requestVideoFrameCallback(If)
        };
        tf.requestVideoFrameCallback(If)
      }
    }
    const uI = 1 / 30,
      XI = ["#noa-canvas", "#noa-container"];
    class oI {
      constructor(ff, tf) {
        var If, bf, ef, Lf, nf, Ef, af, df;
        let sf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.tD = () => {
          this.frame = requestAnimationFrame(this.tD);
          const ff = performance.now();
          this.applySkips();
          const tf = this.clock.timeMs();
          this.annotations.update(tf, this.clock.speed), this.videoLayer.update(tf), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(tf)) : this.domLayer.update(tf, this.clock.playing, ff);
          const If = this.getState();
          (null === this.lastState || function(ff, tf) {
            return Object.keys(ff).some((If => "positionMs" === If ? Math.floor(ff.positionMs / 1e3) !== Math.floor(tf.positionMs / 1e3) : ff[If] !== tf[If]))
          }(If, this.lastState)) && this.emitState(If)
        };
        const Df = () => performance.now();
        this.lowFps = null !== (If = sf.lowFps) && void 0 !== If ? If : 25;
        const zf = new Gf(tf.domEvents);
        this.timeline = new yf(tf.windows.length > 0 ? tf.windows : [hf(tf, zf)]), this.chapters = [...tf.chapters].sort(((ff, tf) => ff.startMs - tf.startMs)), this.annotations = new ut(tf, zf, this.timeline, {
          inactivityThresholdMs: null !== (bf = sf.inactivityThresholdMs) && void 0 !== bf ? bf : 1e4,
          loadTelemetryChunk: null !== (ef = sf.loadTelemetryChunk) && void 0 !== ef ? ef : null,
          telemetryUrls: null !== (Lf = sf.telemetryUrls) && void 0 !== Lf ? Lf : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new Lt(null !== (nf = sf.refreshUrls) && void 0 !== nf ? nf : null, (ff => {
          this.videoLayer.replaceSegments(mf(ff.videoSegments), ff.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(ff.telemetryChunks)
        })), this.clock = new vf(this.timeline.startMs, Df), this.stage = new tI(ff, (() => {
          var ff;
          null === (ff = this.domLayer) || void 0 === ff || ff.invalidateCanvasRect()
        })), this.videoLayer = new zI(mf(tf.videoSegments), tf.still, this.clock, uI, Df, null !== (Ef = sf.segmentUrls) && void 0 !== Ef ? Ef : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = Ht.create(this.stage.element, tf.domEvents, tf.recordedPointer, zf, null !== (af = sf.canvasSelectors) && void 0 !== af ? af : XI, null !== (df = sf.resourceHosts) && void 0 !== df ? df : [], this.videoLayer, (ff => {
          this.stage.setViewport(ff)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.tD()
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
      subscribe(ff) {
        return this.listeners.add(ff), ff(this.getState()), () => {
          this.listeners.delete(ff)
        }
      }
      getState() {
        const ff = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(ff),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(ff),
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
      seekToPosition(ff) {
        this.seekToTime(this.timeline.toTime(ff))
      }
      seekBy(ff) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + ff)
      }
      stepFrame(ff) {
        this.clock.pause(), this.seekBy(ff * uI * 1e3)
      }
      setSpeed(ff) {
        var tf;
        this.clock.setSpeed(ff), null === (tf = this.domLayer) || void 0 === tf || tf.setSpeed(ff), this.emit()
      }
      setSkipInactive(ff) {
        this.skipInactive = ff, this.emit()
      }
      goToChapter(ff) {
        const tf = this.clock.timeMs(),
          If = 1 === ff ? this.chapters.find((ff => ff.startMs > tf + 500)) : this.chapters.findLast((ff => ff.startMs < tf - 2e3));
        void 0 !== If && this.seekToTime(If.startMs)
      }
      destroy() {
        var ff;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (ff = this.domLayer) || void 0 === ff || ff.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(ff) {
        return this.annotations.isHiddenAt(ff) ? "tabHidden" : this.videoLayer.failedAt(ff) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(ff) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var ff;
        if (!this.clock.playing) return;
        const tf = this.clock.timeMs(),
          If = this.timeline.nextPlayableTime(tf);
        if (null === If) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const bf = this.skipInactive ? this.annotations.inactiveRanges.find((ff => If >= ff.startMs && If < ff.endMs - 500)) : void 0,
          ef = null !== (ff = null === bf || void 0 === bf ? void 0 : bf.endMs) && void 0 !== ff ? ff : If;
        ef !== tf && this.seekToTime(ef)
      }
      seekToTime(ff) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, ff))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var ff;
        null === (ff = this.domLayer) || void 0 === ff || ff.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(ff) {
        this.lastState = ff;
        for (const tf of this.listeners) tf(ff)
      }
    }
    const CI = 2500,
      wI = 5;

    function UI(ff) {
      let {
        label: tf,
        held: If,
        wide: bf = !1
      } = ff;
      return (0, Cf.jsx)("span", {
        className: `brv-key${If?" brv-key-held":""}${bf?" brv-key-wide":""}`,
        children: tf
      })
    }
    const JI = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function rI(ff) {
      const [tf, If] = (0, bf.useState)({
        bits: 0,
        presses: []
      });
      return (0, bf.useEffect)((() => {
        let tf = 0,
          bf = "";
        const ef = () => {
          tf = requestAnimationFrame(ef);
          const Lf = ff.timeline.toTime(ff.getPositionMs()),
            {
              actions: nf,
              keys: Ef
            } = ff.input,
            zf = function(ff, tf) {
              const If = df(ff, tf);
              return If < 0 ? 0 : ff[If].bits
            }(nf, Lf),
            uf = function(ff, tf, If, bf) {
              const ef = Math.floor(tf / If) * If,
                Lf = new Map;
              for (let nf = df(ff, ef + If); nf >= 0 && ff[nf].atMs >= ef; nf--) {
                const tf = ff[nf];
                if (!tf.down || !tf.inPlay || tf.atMs === ef + If) continue;
                const bf = {
                    code: tf.code,
                    unbound: af(tf)
                  },
                  Ef = sf(bf),
                  df = Lf.get(Ef);
                void 0 === df ? Lf.set(Ef, {
                  key: bf,
                  presses: 1
                }) : df.presses++
              }
              return [...Lf].sort(((ff, tf) => Df([ff[0], ff[1].presses], [tf[0], tf[1].presses]))).slice(0, bf).map((ff => {
                let [, {
                  key: tf
                }] = ff;
                return tf
              }))
            }(Ef, Lf, CI, wI),
            Xf = `${zf};${uf.map((ff=>sf(ff))).join(",")}`;
          Xf !== bf && (bf = Xf, If({
            bits: zf,
            presses: uf
          }))
        };
        return ef(), () => {
          cancelAnimationFrame(tf)
        }
      }), [ff]), tf
    }

    function TI(ff) {
      let {
        controller: tf,
        labels: If
      } = ff;
      const {
        bits: bf,
        presses: ef
      } = rI(tf), Lf = ff => function(ff, tf) {
        return 0 !== (ff & 1 << nf.indexOf(tf))
      }(bf, ff);
      return (0, Cf.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, Cf.jsx)("div", {
          className: "brv-input-slot",
          children: ef.map((ff => {
            const tf = uf(ff.code);
            return (0, Cf.jsx)("span", {
              className: ff.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: ff.unbound ? If.unboundKey(tf) : tf
            }, sf(ff))
          }))
        }), (0, Cf.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, Cf.jsxs)("div", {
            className: "brv-keys",
            children: [(0, Cf.jsx)("div", {
              className: "brv-keys-row",
              children: (0, Cf.jsx)(UI, {
                label: "W",
                held: Lf("forward")
              })
            }), (0, Cf.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Cf.jsx)(UI, {
                label: "A",
                held: Lf("left")
              }), (0, Cf.jsx)(UI, {
                label: "S",
                held: Lf("backward")
              }), (0, Cf.jsx)(UI, {
                label: "D",
                held: Lf("right")
              })]
            }), (0, Cf.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, Cf.jsx)(UI, {
                label: "Shift",
                held: Lf("sprint")
              }), (0, Cf.jsx)(UI, {
                label: "Ctrl",
                held: Lf("crouch")
              }), (0, Cf.jsx)(UI, {
                label: "Space",
                held: Lf("jump"),
                wide: !0
              })]
            })]
          }), (0, Cf.jsx)("div", {
            className: "brv-mouse",
            children: JI.map((ff => {
              let {
                action: tf,
                className: If
              } = ff;
              return (0, Cf.jsx)("span", {
                className: `${If}${Lf(tf)?" brv-key-held":""}`
              }, tf)
            }))
          })]
        })]
      })
    }
    const OI = {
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
      fps: ff => `${ff} FPS`,
      keys: "Keys",
      unboundKey: ff => `${ff} does nothing here`,
      unboundKeys: ff => `${ff} did nothing`
    };

    function kI(ff) {
      let {
        path: tf
      } = ff;
      return (0, Cf.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, Cf.jsx)("path", {
          d: tf
        })
      })
    }
    const KI = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function lI(ff) {
      let {
        label: tf,
        onClick: If,
        children: bf
      } = ff;
      return (0, Cf.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: tf,
        "aria-label": tf,
        onClick: If,
        children: bf
      })
    }

    function BI(ff) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === ff ? document.exitFullscreen() : ff.requestFullscreen()).catch((ff => {
        console.warn("Couldn't toggle fullscreen.", ff)
      }))
    }

    function QI(ff) {
      let {
        data: tf,
        className: If,
        autoPlay: ef = !1,
        options: Lf,
        labels: nf = OI,
        onController: Ef
      } = ff;
      const af = (0, bf.useRef)(null),
        df = (0, bf.useRef)(null),
        sf = (0, bf.useRef)(Lf);
      sf.current = Lf;
      const Df = (0, bf.useRef)(ef);
      Df.current = ef;
      const zf = (0, bf.useRef)(Ef);
      zf.current = Ef;
      const [uf, Xf] = (0, bf.useState)(null), [of, wf] = (0, bf.useState)(null), [Jf, rf] = (0, bf.useState)(!0), Tf = () => {
        rf((ff => !ff))
      };
      (0, bf.useEffect)((() => {
        var ff;
        ! function(ff) {
          if (null !== ff.getElementById(gt)) return;
          const tf = ff.createElement("style");
          tf.id = gt, tf.textContent = Ft, ff.head.appendChild(tf)
        }(document);
        const If = new oI(af.current, tf, sf.current),
          bf = If.subscribe(wf);
        return Xf(If), null === (ff = zf.current) || void 0 === ff || ff.call(zf, If), Df.current && If.play(), df.current.focus({
          preventScroll: !0
        }), () => {
          var ff;
          bf(), If.destroy(), null === (ff = zf.current) || void 0 === ff || ff.call(zf, null)
        }
      }), [tf]);
      const kf = null !== uf && uf.input.inputRecorded,
        Kf = null === uf || null === of ? void 0 : uf.chapters.findLast((ff => uf.timeline.toPosition(ff.startMs) <= of.positionMs));
      return (0, Cf.jsxs)("div", {
        ref: df,
        className: void 0 === If ? "brv-player" : `brv-player ${If}`,
        tabIndex: 0,
        onKeyDown: ff => {
          if (ff.target instanceof HTMLSelectElement) return;
          if (" " === ff.key && ff.target !== ff.currentTarget && ff.target instanceof HTMLButtonElement) return;
          const tf = function(ff) {
            let {
              key: tf,
              shiftKey: If,
              ctrlKey: bf,
              metaKey: ef,
              altKey: Lf
            } = ff;
            if (bf || ef || Lf) return null;
            const nf = Number(tf) - 1;
            if (/^[1-9]$/.test(tf) && nf < jf.length) return {
              type: "setSpeed",
              speed: jf[nf]
            };
            switch (tf.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: If ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: If ? 1e3 : 5e3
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
                  type: "chapter", direction: If ? -1 : 1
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
          }(ff);
          null !== tf && null !== uf && null !== of && (ff.preventDefault(), function(ff, tf, If, bf) {
            switch (tf.type) {
              case "togglePlay":
                ff.togglePlay();
                break;
              case "seekBy":
                ff.seekBy(tf.deltaMs);
                break;
              case "stepFrame":
                ff.stepFrame(tf.direction);
                break;
              case "setSpeed":
                ff.setSpeed(tf.speed);
                break;
              case "chapter":
                ff.goToChapter(tf.direction);
                break;
              case "toggleSkipInactive":
                ff.setSkipInactive(!If.skipInactive);
                break;
              case "toggleFullscreen":
                BI(bf.root);
                break;
              case "toggleKeys":
                bf.toggleKeys()
            }
          }(uf, tf, of, {
            root: ff.currentTarget,
            toggleKeys: Tf
          }))
        },
        children: [(0, Cf.jsxs)("div", {
          ref: af,
          className: "brv-viewport",
          onClick: () => {
            null === uf || void 0 === uf || uf.togglePlay()
          },
          children: [null !== of && null !== of.notice && (0, Cf.jsx)("div", {
            className: "brv-overlay",
            children: nf[of.notice]
          }), null !== uf && Jf && kf && (0, Cf.jsx)(TI, {
            controller: uf,
            labels: nf
          })]
        }), null !== uf && null !== of && (0, Cf.jsxs)(Cf.Fragment, {
          children: [(0, Cf.jsx)(Of, {
            controller: uf,
            frames: uf.frames,
            input: uf.input,
            markers: uf.markers,
            inactiveRanges: uf.inactiveRanges,
            videoGaps: uf.videoGaps,
            labels: nf
          }), uf.chapters.length > 1 && (0, Cf.jsx)("div", {
            className: "brv-chapters",
            children: uf.chapters.map((ff => (0, Cf.jsxs)("button", {
              type: "button",
              className: ff === Kf ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                uf.seekToPosition(uf.timeline.toPosition(ff.startMs))
              },
              children: [ff.label, " \xb7 ", Uf(ff.endMs - ff.startMs)]
            }, ff.startMs)))
          }), (0, Cf.jsxs)("div", {
            className: "brv-controls",
            children: [(0, Cf.jsx)(lI, {
              label: of.playing ? nf.pause : nf.play,
              onClick: () => {
                uf.togglePlay()
              },
              children: (0, Cf.jsx)(kI, {
                path: of.playing ? KI.pause : KI.play
              })
            }), (0, Cf.jsxs)("span", {
              className: "brv-time",
              children: [Uf(of.positionMs), " / ", Uf(of.durationMs)]
            }), (0, Cf.jsx)("select", {
              className: "brv-speed",
              value: of.speed,
              title: `${nf.speed} (1-${jf.length})`,
              "aria-label": nf.speed,
              onChange: ff => {
                uf.setSpeed(Number(ff.target.value))
              },
              children: jf.map((ff => (0, Cf.jsxs)("option", {
                value: ff,
                children: [ff, "x"]
              }, ff)))
            }), (0, Cf.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": of.skipInactive,
              title: `${nf.skipInactive} (S)`,
              onClick: () => {
                uf.setSkipInactive(!of.skipInactive)
              },
              children: [(0, Cf.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), nf.skipInactive]
            }), kf && (0, Cf.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": Jf,
              title: `${nf.keys} (I)`,
              onClick: Tf,
              children: [(0, Cf.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), nf.keys]
            }), document.fullscreenEnabled && (0, Cf.jsx)(lI, {
              label: nf.fullscreen,
              onClick: () => {
                BI(df.current)
              },
              children: (0, Cf.jsx)(kI, {
                path: KI.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var YI = If(7205);
    const AI = ["bloxd.io", window.location.hostname];

    function SI(ff) {
      let {
        gameAnalyticsId: tf,
        recordingId: If,
        userContext: ef,
        autoPlay: Lf
      } = ff;
      const {
        t: nf
      } = (0, Kf.B)(), [Ef, af] = (0, bf.useState)({
        status: "loading"
      }), [df, sf] = (0, bf.useState)(0), Df = (0, bf.useMemo)((() => function(ff) {
        return {
          play: ff("studio:replayPlay"),
          pause: ff("studio:replayPause"),
          speed: ff("studio:replaySpeed"),
          skipInactive: ff("studio:replaySkipIdle"),
          fullscreen: ff("studio:replayFullscreen"),
          tabHidden: ff("studio:replayTabHidden"),
          videoFailed: ff("studio:replayVideoFailed"),
          nothingToShow: ff("studio:replayNothingToShow"),
          videoGap: ff("studio:replayVideoGap"),
          error: ff("general:error"),
          graphicsCrash: ff("studio:replayMarkerGraphicsCrash"),
          death: ff("studio:replayMarkerDeath"),
          fps: tf => ff("studio:replayFps", {
            fps: tf
          }),
          keys: ff("studio:replayKeys"),
          unboundKey: tf => ff("studio:replayUnboundKey", {
            key: tf
          }),
          unboundKeys: tf => ff("studio:replayUnboundKeys", {
            keys: tf
          })
        }
      }(nf)), [nf]), zf = (0, bf.useMemo)((() => ({
        resourceHosts: AI,
        loadTelemetryChunk: Af.A,
        refreshUrls: async () => (0, Af.r)(await YI.e.getReplay(ef, tf, If)),
        segmentUrls: {
          load: async ff => (await YI.e.getReplaySegmentUrls(ef, tf, If, ff, [])).videoSegments,
          maxSequences: Vf.d
        },
        telemetryUrls: {
          load: async ff => (await YI.e.getReplaySegmentUrls(ef, tf, If, [], ff)).telemetrySegments,
          maxSequences: Vf.k
        }
      })), [tf, If]);
      return (0, bf.useEffect)((() => {
        let ff = !1;
        return af({
          status: "loading"
        }), (0, Af.C)({
          getReplay: () => YI.e.getReplay(ef, tf, If),
          loadDomEvents: Af.x,
          onPreparing: () => {
            af({
              status: "preparing"
            })
          },
          wait: ff => new Promise((tf => {
            setTimeout(tf, ff)
          })),
          isCancelled: () => ff
        }).then((tf => {
          if (!ff && null !== tf) {
            const ff = (0, Af.t)(tf.replay, tf.domEvents, (ff => nf("studio:replayVisit", {
              number: ff
            })));
            af({
              status: "loaded",
              value: ff
            })
          }
        })).catch((tf => {
          console.error("Failed to load studio replay", tf), ff || af({
            status: "error",
            message: (0, Af.m)(tf, nf("studio:replayLoadFailed"))
          })
        })), () => {
          ff = !0
        }
      }), [tf, If, df]), "loading" === Ef.status ? (0, Cf.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, Cf.jsx)(Bf.d, {})
      }) : "preparing" === Ef.status ? (0, Cf.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, Cf.jsx)(Bf.d, {}), nf("studio:replayPreparing")]
      }) : "error" === Ef.status ? (0, Cf.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [Ef.message, (0, Cf.jsx)(Qf.db, {
          onClick: () => {
            sf((ff => ff + 1))
          },
          children: nf("general:tryAgain")
        })]
      }) : (0, Cf.jsx)(QI, {
        className: "StudioReplayPlayer",
        data: Ef.value,
        labels: Df,
        options: zf,
        autoPlay: Lf || df > 0
      })
    }

    function VI(ff) {
      let {
        onPlay: tf
      } = ff;
      const {
        t: If
      } = (0, Kf.B)();
      return (0, Cf.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": If("general:play"),
        onClick: tf,
        children: (0, Cf.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, Cf.jsx)(Yf.b, {
            name: "play"
          })
        })
      })
    }
    const jI = Af.Q.replay,
      RI = Af.Q.filters,
      PI = Af.Q.endedAt,
      yI = {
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
      mI = {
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

    function hI(ff) {
      let {
        item: tf,
        selected: If,
        onSelect: bf
      } = ff;
      const {
        t: ef
      } = (0, Kf.B)(), nf = (0, Af.q)(tf);
      return (0, Cf.jsxs)("button", {
        type: "button",
        className: Lf()("StudioReplayListItem", {
          StudioReplayListItemSelected: If
        }),
        onClick: bf,
        children: [(0, Cf.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, Cf.jsx)("span", {
            children: (0, Af.i)(tf.startedAtMs)
          }), (0, Cf.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: Uf(tf.inGameDurationMs)
          })]
        }), nf.length > 0 && (0, Cf.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: nf.map((ff => (0, Cf.jsx)("span", {
            className: Lf()("StudioReplayTag", `StudioReplayTag-${ff}`),
            children: ef(mI[ff])
          }, ff)))
        })]
      })
    }

    function vI(ff) {
      let {
        gameAnalyticsId: tf,
        userContext: If,
        availability: bf
      } = ff;
      const {
        t: ef
      } = (0, Kf.B)();
      return "on" === bf ? (0, Cf.jsx)(NI, {
        gameAnalyticsId: tf,
        userContext: If
      }) : "failed" === bf ? (0, Cf.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Cf.jsx)(Yf.b, {
          name: "face-dizzy"
        }), ef("studio:replaysStartFailed"), (0, Cf.jsx)(Qf.db, {
          onClick: () => {
            kf.d.startNow()
          },
          children: ef("general:tryAgain")
        })]
      }) : (0, Cf.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Cf.jsx)(Bf.d, {})
      })
    }

    function NI(ff) {
      var tf, If;
      let {
        gameAnalyticsId: ef,
        userContext: nf
      } = ff;
      const {
        t: Ef
      } = (0, Kf.B)(), af = function(ff, tf) {
        const {
          t: If
        } = (0, Kf.B)(), [ef, Lf] = (0, bf.useState)({
          status: "loading"
        });
        return (0, bf.useEffect)((() => {
          let bf = !1;
          return Lf({
            status: "loading"
          }), YI.e.listReplays(tf, ff).then((ff => {
            bf || Lf({
              status: "loaded",
              value: ff
            })
          })).catch((ff => {
            console.error("Failed to list studio replays", ff), bf || Lf({
              status: "error",
              message: (0, Af.m)(ff, If("studio:replaysLoadFailed"))
            })
          })), () => {
            bf = !0
          }
        }), [ff]), ef
      }(ef, nf), [df, sf] = (0, lf.l)(), Df = (0, Af.N)(df.get(RI)), zf = (0, Af.K)(df.get(PI)), uf = df.get(jI), Xf = "loaded" === af.status ? (0, Af.b)(af.value.recordings, Df, zf) : [], of = "loaded" === af.status ? (0, Af.S)(af.value.recordings, Xf, uf) : [], wf = null !== (tf = null !== uf && void 0 !== uf ? uf : null === (If = of [0]) || void 0 === If ? void 0 : If.recordingId) && void 0 !== tf ? tf : null, [Uf, Jf] = (0, bf.useState)(uf), [rf, Tf] = (0, bf.useState)(!1), Of = (0, bf.useRef)(null), kf = (0, bf.useRef)(null !== uf), Vf = (0, bf.useRef)(null);

      function jf(ff) {
        ff === Uf && ff === wf || (Vf.current = null, kf.current = !0, Tf(!0), Jf(ff), sf((tf => {
          (0, lf.i)(tf, jI, ff)
        }), {
          push: !0
        }))
      }

      function Rf(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        wf !== Uf && (Vf.current = wf), sf((If => {
          (0, lf.i)(If, jI, wf), (0, lf.i)(If, RI, (0, Af.e)(ff)), tf && (0, lf.i)(If, PI, null)
        }))
      }
      if ((0, bf.useEffect)((() => {
          null !== uf && uf !== Vf.current && Jf(uf)
        }), [uf]), (0, bf.useEffect)((() => {
          kf.current && null !== Of.current && (kf.current = !1, Of.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [Uf, af.status]), "loading" === af.status) return (0, Cf.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, Cf.jsx)(Bf.d, {})
      });
      if ("error" === af.status) return (0, Cf.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Cf.jsx)(Yf.b, {
          name: "face-dizzy"
        }), af.message]
      });
      const {
        recordings: Pf,
        dailyQuota: yf
      } = af.value;
      if (0 === Pf.length) return (0, Cf.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, Cf.jsx)(Yf.b, {
          name: "video"
        }), Ef(0 === yf ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const mf = Af.P.filter((ff => Pf.some((tf => (0, Af.G)(tf, ff))))),
        hf = wf !== Uf;
      return (0, Cf.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, Cf.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== zf && (0, Cf.jsxs)(Qf.db, {
            active: !0,
            onClick: () => {
              Rf(Df, !0)
            },
            children: [Ef("studio:replaysFilterEndedAt", {
              minutes: (0, Sf.v)(zf.minute, zf.orLonger ? zf.minute : 1 / 0)
            }), (0, Cf.jsx)(Yf.b, {
              name: "xmark"
            })]
          }), mf.map((ff => (0, Cf.jsx)(Qf.db, {
            active: Df.includes(ff),
            onClick: () => {
              ! function(ff) {
                Rf(Df.includes(ff) ? Df.filter((tf => tf !== ff)) : [...Df, ff])
              }(ff)
            },
            children: Ef(yI[ff])
          }, ff))), yf > 0 && (0, Cf.jsx)("span", {
            className: "StudioReplaysQuota",
            children: Ef("studio:replaysQuota", {
              count: yf
            })
          })]
        }), (0, Cf.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, Cf.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Xf.length && (0, Cf.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [Ef("studio:replaysNoMatch"), (0, Cf.jsx)(Qf.db, {
                onClick: () => {
                  Rf([], !0)
                },
                children: Ef("studio:replaysClearFilters")
              })]
            }), of.map((ff => (0, Cf.jsx)(hI, {
              item: ff,
              selected: ff.recordingId === wf,
              onSelect: () => {
                jf(ff.recordingId)
              }
            }, ff.recordingId)))]
          }), null !== wf && (0, Cf.jsxs)("div", {
            ref: Of,
            className: Lf()("StudioReplayViewer", {
              StudioReplayViewerWaiting: hf
            }),
            children: [!hf && (0, Cf.jsx)(SI, {
              gameAnalyticsId: ef,
              recordingId: wf,
              userContext: nf,
              autoPlay: rf
            }, wf), hf && (0, Cf.jsx)(VI, {
              onPlay: () => {
                jf(wf)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);