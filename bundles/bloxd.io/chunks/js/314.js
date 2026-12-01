export const id = 314;
export const ids = [314];
export const modules = {
  43261: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => it
    });
    var pr = tr(72),
      sr = tr(1218),
      Kr = tr.n(sr);
    const Cr = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      br = 3e3;

    function kr(rr) {
      return rr.down && rr.inPlay && !rr.bound
    }

    function Sr(rr, Lr) {
      let tr = 0,
        pr = rr.length;
      for (; tr < pr;) {
        const sr = tr + pr >> 1;
        rr[sr].atMs <= Lr ? tr = sr + 1 : pr = sr
      }
      return tr - 1
    }

    function Rr(rr) {
      let {
        code: Lr,
        unbound: tr
      } = rr;
      return `${Lr}:${tr}`
    }

    function Nr(rr, Lr) {
      return Lr[1] - rr[1] || (rr[0] < Lr[0] ? -1 : 1)
    }
    const yr = {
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

    function qr(rr) {
      var Lr;
      const tr = yr[rr];
      if (void 0 !== tr) return tr;
      const pr = null !== (Lr = /^(?:Key|Digit)(.)$/.exec(rr)) && void 0 !== Lr ? Lr : /^Numpad(.+)$/.exec(rr);
      return null !== pr ? rr.startsWith("Numpad") ? `Num ${pr[1]}` : pr[1] : rr
    }
    const Br = 250,
      ar = 60;
    var er = tr(1423);
    const Zr = 6;

    function vr(rr) {
      const Lr = Math.max(0, Math.floor(rr / 1e3)),
        tr = Math.floor(Lr / 3600),
        pr = Math.floor(Lr % 3600 / 60),
        sr = String(Lr % 60).padStart(2, "0");
      return tr > 0 ? `${tr}:${String(pr).padStart(2,"0")}:${sr}` : `${pr}:${sr}`
    }

    function wr(rr, Lr) {
      return getComputedStyle(rr).getPropertyValue(Lr).trim()
    }

    function xr(rr, Lr) {
      switch (rr.kind) {
        case "note":
          return rr.label;
        case "hidden":
          return Lr.tabHidden;
        default:
          return Lr[rr.kind]
      }
    }

    function jr(rr) {
      let {
        draw: Lr,
        className: tr
      } = rr;
      const sr = (0, pr.useRef)(null);
      return (0, pr.useEffect)((() => {
        const rr = sr.current,
          tr = rr.getContext("2d");
        if (null === Lr || null === tr) return;
        const {
          clientWidth: pr,
          clientHeight: Kr
        } = rr, Cr = window.devicePixelRatio;
        rr.width = Math.round(pr * Cr), rr.height = Math.round(Kr * Cr), tr.setTransform(Cr, 0, 0, Cr, 0, 0), Lr(tr, pr, Kr, rr)
      }), [Lr]), (0, er.jsx)("canvas", {
        ref: sr,
        className: tr
      })
    }

    function gr(rr) {
      let {
        controller: Lr,
        frames: tr,
        input: sr,
        markers: Kr,
        inactiveRanges: Cr,
        videoGaps: Sr,
        labels: Rr
      } = rr;
      const {
        timeline: yr
      } = Lr, gr = (0, pr.useRef)(null), [cr, lr] = (0, pr.useState)(0), [fr, ur] = (0, pr.useState)(null), Hr = (0, pr.useRef)(null), Er = Math.max(1, yr.durationMs);
      ! function(rr, Lr, tr) {
        (0, pr.useEffect)((() => {
          let pr = 0,
            sr = NaN;
          const Kr = () => {
            var Cr;
            pr = requestAnimationFrame(Kr);
            const br = (null !== (Cr = Lr.current) && void 0 !== Cr ? Cr : rr.getPositionMs()) / Math.max(1, rr.timeline.durationMs) * 100;
            br !== sr && (sr = br, tr.current.style.setProperty("--brv-position", `${br}%`))
          };
          return Kr(), () => {
            cancelAnimationFrame(pr)
          }
        }), [rr])
      }(Lr, Hr, gr), (0, pr.useEffect)((() => {
        const rr = gr.current,
          Lr = new ResizeObserver((() => {
            lr(rr.clientWidth)
          }));
        return Lr.observe(rr), () => {
          Lr.disconnect()
        }
      }), []);
      const Yr = (0, pr.useMemo)((() => 0 === cr ? null : function(rr, Lr, tr) {
          const pr = Math.max(1, Math.min(tr, Math.floor(Lr.durationMs / Br))),
            sr = Lr.durationMs / pr,
            Kr = new Array(pr).fill(0);
          for (const Cr of rr) Lr.contains(Cr.atMs) && Kr[Math.min(pr - 1, Math.floor(Lr.toPosition(Cr.atMs) / sr))]++;
          return {
            bucketMs: sr,
            fps: Kr.map((rr => 0 === rr ? null : 1e3 * rr / sr))
          }
        }(tr, yr, Math.round(cr))), [tr, yr, cr]),
        Fr = Lr.lowFps,
        ir = (0, pr.useMemo)((() => null === Yr ? null : (rr, Lr, tr, pr) => {
          ! function(rr, Lr, tr, pr, sr, Kr) {
            rr.clearRect(0, 0, tr, pr);
            const Cr = tr / Lr.fps.length;
            Lr.fps.forEach(((Lr, tr) => {
              if (null === Lr) return;
              const br = Math.max(1, Math.min(Lr, ar) / ar * pr);
              rr.fillStyle = Lr < sr ? Kr.lowFps : Kr.fps, rr.fillRect(tr * Cr, pr - br, Math.max(1, Cr), br)
            }))
          }(rr, Yr, Lr, tr, Fr, {
            fps: wr(pr, "--brv-fps"),
            lowFps: wr(pr, "--brv-low-fps")
          })
        }), [Yr, Fr]),
        nr = (0, pr.useMemo)((() => {
          if (0 === cr || !sr.inputRecorded) return null;
          const rr = function(rr, Lr, tr) {
            const pr = Math.max(1, Lr.durationMs) / tr,
              sr = new Array(tr).fill(0),
              Kr = new Array(tr).fill(0);
            for (const Cr of rr) {
              if (!Cr.down || !Lr.contains(Cr.atMs)) continue;
              const rr = Math.min(tr - 1, Math.floor(Lr.toPosition(Cr.atMs) / pr));
              sr[rr]++, kr(Cr) && Kr[rr]++
            }
            return {
              presses: sr,
              unbound: Kr
            }
          }(sr.keys, yr, Math.max(1, Math.round(cr)));
          return (Lr, tr, pr, sr) => {
            ! function(rr, Lr, tr, pr, sr) {
              rr.clearRect(0, 0, tr, pr);
              const Kr = tr / Lr.presses.length;
              Lr.presses.forEach(((tr, Cr) => {
                if (0 === tr) return;
                const br = Lr.unbound[Cr] > 0;
                rr.globalAlpha = br ? 1 : Math.min(1, .35 + .15 * tr), rr.fillStyle = br ? sr.unbound : sr.presses, rr.fillRect(Cr * Kr, 0, Math.max(br ? 2 : 1, Kr), pr)
              })), rr.globalAlpha = 1
            }(Lr, rr, tr, pr, {
              presses: wr(sr, "--brv-key-press"),
              unbound: wr(sr, "--brv-key-unbound")
            })
          }
        }), [sr, yr, cr]),
        Dr = (0, pr.useMemo)((() => function(rr) {
          const Lr = [];
          for (const pr of rr) {
            var tr;
            if (!kr(pr)) continue;
            let rr = Lr.at(-1);
            (void 0 === rr || pr.atMs - rr.endMs > br) && (rr = {
              startMs: pr.atMs,
              endMs: pr.atMs,
              counts: new Map
            }, Lr.push(rr)), rr.endMs = pr.atMs, rr.counts.set(pr.code, (null !== (tr = rr.counts.get(pr.code)) && void 0 !== tr ? tr : 0) + 1)
          }
          return Lr.map((rr => {
            let {
              startMs: Lr,
              endMs: tr,
              counts: pr
            } = rr;
            return {
              startMs: Lr,
              endMs: tr,
              keys: [...pr].sort(Nr)
            }
          }))
        }(sr.keys.filter((rr => yr.contains(rr.atMs))))), [sr.keys, yr]),
        Tr = rr => yr.toPosition(rr) / Er * 100,
        Jr = rr => Tr(rr) / 100 * cr,
        Wr = rr => {
          const Lr = gr.current.getBoundingClientRect();
          return {
            px: rr - Lr.left,
            positionMs: Math.max(0, Math.min(Lr.width, rr - Lr.left)) / Lr.width * Er
          }
        },
        Pr = null === fr || 0 === cr ? null : {
          px: fr,
          positionMs: Math.max(0, Math.min(cr, fr)) / cr * Er
        },
        or = null === Pr || null === Yr ? null : function(rr, Lr) {
          const tr = Math.max(0, Math.min(rr.fps.length - 1, Math.floor(Lr / rr.bucketMs))),
            pr = rr.fps[tr];
          return null === pr ? null : Math.round(pr)
        }(Yr, Pr.positionMs),
        Or = null !== Pr && Sr.some((rr => Pr.px >= Jr(rr.startMs) && Pr.px < Jr(rr.endMs))),
        Ar = null === Pr ? void 0 : Kr.find((rr => {
          var Lr;
          return Pr.px >= Jr(rr.atMs) - Zr && Pr.px <= Jr(null !== (Lr = rr.endMs) && void 0 !== Lr ? Lr : rr.atMs) + Zr
        })),
        dr = null === Pr ? void 0 : Dr.find((rr => Pr.px >= Jr(rr.startMs) - Zr && Pr.px <= Jr(rr.endMs) + Zr));
      return (0, er.jsxs)("div", {
        ref: gr,
        className: sr.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: rr => {
          rr.currentTarget.setPointerCapture(rr.pointerId);
          const Lr = Wr(rr.clientX);
          ur(Lr.px), Hr.current = Lr.positionMs
        },
        onPointerMove: rr => {
          const Lr = Wr(rr.clientX);
          ur(Lr.px), null !== Hr.current && (Hr.current = Lr.positionMs)
        },
        onPointerUp: rr => {
          null !== Hr.current && (Lr.seekToPosition(Wr(rr.clientX).positionMs), Hr.current = null)
        },
        onPointerCancel: () => {
          Hr.current = null, ur(null)
        },
        onPointerLeave: () => {
          ur(null)
        },
        children: [(0, er.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, er.jsx)(jr, {
            draw: ir,
            className: "brv-seekbar-canvas"
          }), Cr.map((rr => {
            const Lr = Tr(rr.startMs);
            return (0, er.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${Lr}%`,
                width: Tr(rr.endMs) - Lr + "%"
              }
            }, rr.startMs)
          })), Sr.map((rr => {
            const Lr = Tr(rr.startMs);
            return (0, er.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${Lr}%`,
                width: Tr(rr.endMs) - Lr + "%"
              }
            }, rr.startMs)
          })), (0, er.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== Pr && (0, er.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: Pr.px
            }
          })]
        }), sr.inputRecorded && (0, er.jsx)(jr, {
          draw: nr,
          className: "brv-seekbar-input"
        }), (0, er.jsx)("div", {
          className: "brv-seekbar-markers",
          children: Kr.map(((rr, Lr) => {
            var tr;
            const pr = Tr(rr.atMs),
              sr = void 0 !== rr.endMs;
            return (0, er.jsx)("div", {
              className: `brv-marker brv-marker-${rr.kind}${sr?" brv-marker-range":""}`,
              style: {
                left: `${pr}%`,
                width: sr ? Tr(null !== (tr = rr.endMs) && void 0 !== tr ? tr : rr.atMs) - pr + "%" : void 0
              }
            }, Lr)
          }))
        }), (0, er.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== Pr && (0, er.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: Pr.px
          },
          children: [vr(Pr.positionMs), null !== or && ` \xb7 ${Rr.fps(or)}`, void 0 !== Ar && ` \xb7 ${xr(Ar,Rr)}`, Or && ` \xb7 ${Rr.videoGap}`, void 0 !== dr && ` \xb7 ${Rr.unboundKeys((Ir=dr.keys,Ir.map((rr=>{let[Lr,tr]=rr;return tr>1?`${qr(Lr)} \xd7${tr}`:qr(Lr)})).join(", ")))}`]
        })]
      });
      var Ir
    }
    var cr = tr(5865),
      lr = tr(1317),
      fr = tr(5704),
      ur = tr(1548),
      Hr = tr(1678),
      Er = tr(1554),
      Yr = tr(7770),
      Fr = tr(6331),
      ir = tr(6329);
    const nr = [.5, 1, 2, 4, 8, 16];
    var Dr = tr(43269);

    function Tr(rr) {
      const Lr = rr.filter((rr => rr.endMs > rr.startMs)).sort(((rr, Lr) => rr.startMs - Lr.startMs)),
        tr = [];
      for (const pr of Lr) {
        const rr = tr.at(-1);
        void 0 !== rr && pr.startMs <= rr.endMs ? rr.endMs = Math.max(rr.endMs, pr.endMs) : tr.push({
          ...pr
        })
      }
      return tr
    }
    class Jr {
      constructor(rr) {
        this.Ye = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.Ye = Tr(rr), this.positionStarts = [];
        let Lr = 0;
        for (const tr of this.Ye) this.positionStarts.push(Lr), Lr += tr.endMs - tr.startMs;
        this.durationMs = Lr
      }
      get startMs() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.Ye[0]) || void 0 === Lr ? void 0 : Lr.startMs) && void 0 !== rr ? rr : 0
      }
      get endMs() {
        var rr, Lr;
        return null !== (rr = null === (Lr = this.Ye.at(-1)) || void 0 === Lr ? void 0 : Lr.endMs) && void 0 !== rr ? rr : 0
      }
      toPosition(rr) {
        for (let Lr = 0; Lr < this.Ye.length; Lr++) {
          const tr = this.Ye[Lr];
          if (rr < tr.endMs) return this.positionStarts[Lr] + Math.max(0, rr - tr.startMs)
        }
        return this.durationMs
      }
      toTime(rr) {
        const Lr = Math.max(0, Math.min(this.durationMs, rr));
        for (let tr = this.Ye.length - 1; tr >= 0; tr--)
          if (Lr >= this.positionStarts[tr]) return this.Ye[tr].startMs + (Lr - this.positionStarts[tr]);
        return this.startMs
      }
      contains(rr) {
        return this.Ye.some((Lr => rr >= Lr.startMs && rr < Lr.endMs))
      }
      nextPlayableTime(rr) {
        for (const Lr of this.Ye) {
          if (rr < Lr.startMs) return Lr.startMs;
          if (rr < Lr.endMs) return rr
        }
        return null
      }
    }

    function Wr(rr) {
      return [...rr].sort(((rr, Lr) => rr.startMs - Lr.startMs))
    }

    function Pr(rr, Lr) {
      let tr = 1 / 0,
        pr = -1 / 0;
      const sr = rr => {
        tr = Math.min(tr, rr), pr = Math.max(pr, rr)
      };
      for (const Kr of [...rr.videoSegments, ...rr.telemetryChunks]) sr(Kr.startMs), sr(Kr.endMs);
      for (const Kr of rr.domEvents) sr(Lr.toEpoch(Kr.timestamp));
      return tr < pr ? {
        startMs: tr,
        endMs: pr
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class or {
      constructor(rr, Lr) {
        this.wallNowMs = Lr, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = rr, this.anchorWallMs = Lr()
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
      timeAtWall(rr) {
        return this.playingState ? this.anchorTimeMs + (rr - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(rr) {
        this.anchorTimeMs = rr, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(rr) {
        this.reanchor(), this.speedState = rr
      }
      reanchor() {
        const rr = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(rr), this.anchorWallMs = rr
      }
    }
    const Or = "bloxd-clock";
    class Ar {
      constructor(rr) {
        this.samples = void 0, this.samples = [];
        for (const tr of rr) {
          var Lr;
          const rr = tr.data;
          tr.type === Dr.b.Custom && (null === rr || void 0 === rr ? void 0 : rr.tag) === Or && "number" === typeof(null === (Lr = rr.payload) || void 0 === Lr ? void 0 : Lr.epochMs) && this.samples.push({
            domMs: tr.timestamp,
            offsetMs: rr.payload.epochMs - tr.timestamp
          })
        }
        this.samples.sort(((rr, Lr) => rr.domMs - Lr.domMs))
      }
      toEpoch(rr) {
        return rr + this.offsetAtDom(rr)
      }
      toDom(rr) {
        return rr - this.offsetAtDom(rr)
      }
      offsetAtDom(rr) {
        var Lr, tr;
        let pr = 0,
          sr = this.samples.length - 1;
        for (; pr < sr;) {
          const Lr = Math.ceil((pr + sr) / 2);
          this.samples[Lr].domMs <= rr ? pr = Lr : sr = Lr - 1
        }
        return null !== (Lr = null === (tr = this.samples[pr]) || void 0 === tr ? void 0 : tr.offsetMs) && void 0 !== Lr ? Lr : 0
      }
    }
    const dr = new Set([Dr.d.MouseMove, Dr.d.MouseInteraction, Dr.d.Scroll, Dr.d.Input, Dr.d.TouchMove, Dr.d.Drag]),
      Ir = "bloxd-active",
      Xr = "player_death",
      Mr = "error",
      hr = {
        $exception: "error",
        [Mr]: "error",
        death: "death",
        [Xr]: "death"
      };

    function mr(rr, Lr, tr) {
      return function(rr, Lr) {
        const tr = [];
        for (const pr of rr) {
          let rr = pr.startMs;
          for (const sr of Lr) sr.endMs <= rr || sr.startMs >= pr.endMs || (sr.startMs > rr && tr.push({
            startMs: rr,
            endMs: sr.startMs
          }), rr = Math.max(rr, sr.endMs));
          rr < pr.endMs && tr.push({
            startMs: rr,
            endMs: pr.endMs
          })
        }
        return tr
      }(function(rr) {
        const Lr = [];
        for (const tr of rr) {
          const rr = Lr.at(-1);
          void 0 !== rr && tr.atMs - rr.endMs <= 5e3 ? rr.endMs = tr.atMs : Lr.push({
            startMs: tr.atMs,
            endMs: tr.atMs
          })
        }
        return Lr
      }(rr), Tr([...Lr, ...tr])).filter((rr => rr.endMs - rr.startMs >= 1e3))
    }

    function Gr(rr) {
      var Lr, tr, pr;
      return rr.type === Dr.b.IncrementalSnapshot ? dr.has(null !== (tr = null === (pr = rr.data) || void 0 === pr ? void 0 : pr.source) && void 0 !== tr ? tr : -1) : rr.type === Dr.b.Custom && (null === (Lr = rr.data) || void 0 === Lr ? void 0 : Lr.tag) === Ir
    }

    function Qr(rr, Lr) {
      const tr = [];
      for (const Cr of rr)
        if (Cr.type === Dr.b.Custom) {
          var pr;
          const rr = null === (pr = Cr.data) || void 0 === pr ? void 0 : pr.tag,
            sr = void 0 === rr ? void 0 : hr[rr];
          void 0 !== sr && tr.push({
            kind: sr,
            atMs: Lr.toEpoch(Cr.timestamp)
          })
        } else if (Cr.type === Dr.b.Plugin) {
        var sr, Kr;
        const rr = Cr.data;
        "rrweb/console@1" !== (null === rr || void 0 === rr ? void 0 : rr.plugin) || "error" !== (null === (sr = rr.payload) || void 0 === sr ? void 0 : sr.level) && "assert" !== (null === (Kr = rr.payload) || void 0 === Kr ? void 0 : Kr.level) || tr.push({
          kind: "error",
          atMs: Lr.toEpoch(Cr.timestamp)
        })
      }
      return tr
    }
    const Vr = 3e6;
    class zr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vr;
        this.fetchUrls = rr, this.onUrls = Lr, this.wallNowMs = tr, this.refreshableAfterMs = pr, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = tr()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const rr = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        rr > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), rr) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(rr) {
        this.inFlight = !0;
        const Lr = this.wallNowMs();
        this.lastRefreshWallMs = Lr;
        let tr = !1;
        rr().then((rr => {
          this.destroyed || (this.urlsFetchedAtWallMs = Lr, this.onUrls(rr))
        })).catch((rr => {
          console.error("Failed to refresh the replay's URLs.", rr), tr = !0
        })).finally((() => {
          this.inFlight = !1, tr && this.request()
        }))
      }
    }
    class Ur {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vr;
        this.source = rr, this.description = Lr, this.wallNowMs = tr, this.refreshableAfterMs = pr, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(rr) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const Lr = this.wallNowMs();
        for (const tr of rr) this.entries.set(tr.sequence, {
          urls: tr,
          fetchedAtWallMs: Lr
        })
      }
      get(rr) {
        const Lr = this.getFresh(rr);
        return null !== Lr ? Lr : null === this.source || this.unavailable.has(rr) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(rr) {
        return null === this.getFresh(rr) && !this.unavailable.has(rr)
      }
      request(rr) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const Lr = rr.filter((rr => this.needs(rr)));
        Lr.length > 0 && this.fetch(this.source, Lr.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(rr) {
        const Lr = this.entries.get(rr);
        return void 0 === Lr ? null : null === this.source || this.wallNowMs() - Lr.fetchedAtWallMs < this.refreshableAfterMs ? Lr.urls : null
      }
      fetch(rr, Lr) {
        this.inFlight = !0;
        const tr = this.wallNowMs();
        rr.load(Lr).then((rr => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const pr = new Set;
          for (const Lr of rr) this.entries.set(Lr.sequence, {
            urls: Lr,
            fetchedAtWallMs: tr
          }), pr.add(Lr.sequence);
          for (const tr of Lr) pr.has(tr) || (console.warn(`Replay sequence ${tr} has no ${this.description}.`), this.unavailable.add(tr))
        })).catch((rr => {
          console.error(`Failed to fetch the replay's ${this.description}.`, rr), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class rL {
      constructor(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          Cr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Vr;
        this.load = Lr, this.onLoaded = tr, this.onFailed = pr, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = LL([]), this.hidden = [], this.destroyed = !1, this.chunks = [...rr].sort(((rr, Lr) => rr.startMs - Lr.startMs)).map((rr => ({
          chunk: rr,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new Ur(sr, "telemetry URLs", Kr, Cr), this.urls.reset(pL(rr))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((rr => "loaded" === rr.status)).length
      }
      update(rr, Lr, tr) {
        if (null === this.load || this.destroyed) return;
        const pr = Lr.toPosition(rr),
          sr = Lr.toTime(pr - 1e4),
          Kr = Lr.toTime(pr + 6e4 * Math.max(1, tr)),
          Cr = Lr.toTime(pr + 12e4 * Math.max(1, tr)),
          br = this.chunks.filter((rr => "idle" === rr.status && rr.chunk.endMs >= sr && rr.chunk.startMs <= Cr)).sort(((Lr, tr) => sL(rr, Lr.chunk) - sL(rr, tr.chunk)));
        this.urls.request(br.flatMap((rr => {
          var Lr;
          let {
            chunk: tr
          } = rr;
          return null !== (Lr = tr.sequence) && void 0 !== Lr ? Lr : []
        })));
        for (const kr of br) {
          if (this.loading >= 3) return;
          const rr = kr.chunk.startMs <= Kr ? this.getUrl(kr.chunk) : null;
          null !== rr && this.startLoad(kr, rr, this.load)
        }
      }
      replaceUrls(rr) {
        this.urls.reset(pL(rr));
        for (const Lr of this.chunks) {
          const tr = rr.find((rr => rr.startMs === Lr.chunk.startMs && rr.endMs === Lr.chunk.endMs));
          void 0 !== tr && (Lr.chunk = tr, "failed" === Lr.status && (Lr.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(rr) {
        var Lr;
        if (void 0 === rr.sequence) return null !== (Lr = rr.url) && void 0 !== Lr ? Lr : null;
        const tr = this.urls.get(rr.sequence);
        return "string" === typeof tr ? null : tr.url
      }
      startLoad(rr, Lr, tr) {
        rr.status = "loading", rr.attempts++, this.loading++, tr(Lr).then((Lr => {
          this.destroyed || (rr.status = "loaded", rr.telemetry = Lr, this.merge(), this.onLoaded())
        })).catch((Lr => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${rr.chunk.startMs}-${rr.chunk.endMs}.`, Lr), rr.status = rr.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const rr = [];
        let Lr = !1;
        for (const pr of this.chunks) {
          const tr = rr.at(-1);
          if (null === pr.telemetry) {
            Lr = !1;
            continue
          }
          const sr = tL(pr.telemetry, pr.chunk);
          void 0 !== tr && Lr && pr.chunk.startMs <= tr.endMs + 1e3 ? (tr.telemetry.push(sr), tr.endMs = pr.chunk.endMs) : (rr.push({
            telemetry: [sr],
            endMs: pr.chunk.endMs
          }), Lr = !0)
        }
        const tr = rr.map((rr => function(rr, Lr) {
          const tr = rr.actions.at(-1);
          if (void 0 === tr || 0 === tr.bits) return rr;
          return {
            ...rr,
            actions: [...rr.actions, {
              atMs: Lr,
              bits: 0
            }]
          }
        }(LL(rr.telemetry), rr.endMs)));
        this.merged = LL(tr), this.hidden = tr.flatMap(((Lr, tr) => function(rr, Lr) {
          const tr = [];
          let pr = null;
          for (const {
              atMs: sr,
              event: Kr
            }
            of rr.events) "hidden" === Kr && null === pr ? pr = sr : "visible" === Kr && null !== pr && (tr.push({
            startMs: pr,
            endMs: sr
          }), pr = null);
          return null !== pr && tr.push({
            startMs: pr,
            endMs: Lr
          }), Tr(tr)
        }(Lr, rr[tr].endMs)))
      }
    }

    function LL(rr) {
      return {
        inputRecorded: rr.some((rr => rr.keys.length > 0)),
        frames: rr.flatMap((rr => rr.frames)),
        states: rr.flatMap((rr => rr.states)),
        events: rr.flatMap((rr => rr.events)),
        actions: rr.flatMap((rr => rr.actions)),
        keys: rr.flatMap((rr => rr.keys))
      }
    }

    function tL(rr, Lr) {
      const {
        actions: tr
      } = rr;
      return !rr.inputRecorded || tr.length > 0 && tr[0].atMs <= Lr.startMs + 1 ? rr : {
        ...rr,
        actions: [{
          atMs: Lr.startMs,
          bits: 0
        }, ...tr]
      }
    }

    function pL(rr) {
      return rr.flatMap((rr => {
        let {
          sequence: Lr,
          url: tr
        } = rr;
        return void 0 === Lr || void 0 === tr ? [] : [{
          sequence: Lr,
          url: tr
        }]
      }))
    }

    function sL(rr, Lr) {
      return rr < Lr.startMs ? Lr.startMs - rr : rr > Lr.endMs ? 2 * (rr - Lr.endMs) : 0
    }
    class KL {
      constructor(rr, Lr, tr, pr) {
        this.data = rr, this.domClock = Lr, this.timeline = tr, this.options = pr, this.telemetry = void 0, this.activityTimes = void 0, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.activityTimes = function(rr, Lr) {
          return rr.filter(Gr).map((rr => Lr.toEpoch(rr.timestamp)))
        }(rr.domEvents, Lr), this.telemetry = new rL(rr.telemetryChunks, pr.loadTelemetryChunk, (() => {
          this.rebuild()
        }), pr.onTelemetryFailed, pr.telemetryUrls), this.rebuild()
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
      update(rr, Lr) {
        this.telemetry.update(rr, this.timeline, Lr)
      }
      replaceTelemetryUrls(rr) {
        this.telemetry.replaceUrls(rr)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(rr) {
        return this.telemetry.hiddenRanges.some(CL(rr))
      }
      isVideoGapAt(rr) {
        return this.videoGapRanges.some(CL(rr))
      }
      rebuild() {
        const rr = this.telemetry.telemetry,
          Lr = this.telemetry.hiddenRanges;
        this.videoGapRanges = mr(rr.frames, this.data.videoSegments, Lr), this.inactiveRangeList = function(rr, Lr, tr, pr) {
          const sr = [...Lr];
          if (rr.length > 0) {
            const Lr = [tr.startMs, ...rr, tr.endMs];
            for (let rr = 1; rr < Lr.length; rr++) {
              const tr = Lr[rr - 1],
                Kr = Lr[rr] - 1e3;
              Kr - tr >= pr && sr.push({
                startMs: tr,
                endMs: Kr
              })
            }
          }
          return Tr(sr).filter((rr => rr.endMs - rr.startMs >= pr))
        }(this.activityTimes, Lr, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(rr) {
          const {
            timeline: Lr
          } = rr;
          return [...Qr(rr.domEvents, rr.domClock), ...rr.telemetry.events.filter((rr => {
            let {
              event: Lr
            } = rr;
            return "contextLost" === Lr
          })).map((rr => {
            let {
              atMs: Lr
            } = rr;
            return {
              kind: "graphicsCrash",
              atMs: Lr
            }
          })), ...rr.hidden.map((rr => ({
            kind: "hidden",
            atMs: rr.startMs,
            endMs: rr.endMs
          }))), ...rr.extraMarkers].filter((rr => rr.atMs >= Lr.startMs && rr.atMs <= Lr.endMs && (Lr.contains(rr.atMs) || Lr.contains(rr.atMs - 1)))).sort(((rr, Lr) => rr.atMs - Lr.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: rr,
          extraMarkers: this.data.markers,
          hidden: Lr,
          timeline: this.timeline
        })
      }
    }

    function CL(rr) {
      return Lr => rr >= Lr.startMs && rr < Lr.endMs
    }
    class bL {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (rr, Lr, tr) => {
            let {
              replayer: pr
            } = tr;
            this.record(rr), Lr && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(pr)
            })))
          }
        }
      }
      settle(rr) {
        const Lr = rr.iframe.contentDocument;
        if (null === Lr || void 0 === Lr || !Lr.documentElement.classList.contains("rrweb-paused")) return;
        const tr = rr.getMetaData().startTime + rr.getCurrentTime();
        ! function(rr, Lr, tr, pr) {
          for (const sr of rr) {
            const rr = sr.effect,
              Kr = tr.get(Lr.getId(rr.target)),
              Cr = void 0 === Kr ? 1 / 0 : pr - Kr,
              br = Math.min(Math.max(Cr, Number(sr.currentTime)), Number(rr.getComputedTiming().endTime));
            Number.isFinite(br) && (sr.currentTime = br)
          }
        }(Lr.getAnimations(), rr.getMirror(), this.addedAt, tr)
      }
      record(rr) {
        if (rr.type === Dr.b.FullSnapshot) this.addedAt.clear();
        else if (rr.type === Dr.b.IncrementalSnapshot && rr.data.source === Dr.d.Mutation) {
          for (const {
              id: Lr
            }
            of rr.data.removes) this.addedAt.delete(Lr);
          for (const {
              node: Lr
            }
            of rr.data.adds) this.addedAt.set(Lr.id, rr.timestamp)
        }
      }
    }
    const kL = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      SL = new Set(["srcset", "imagesrcset"]),
      RL = new Set(["to", "from", "by", "values"]),
      NL = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      yL = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      qL = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      BL = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      aL = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      eL = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      ZL = /^data:image\/(?!svg)/i,
      vL = "about:invalid";

    function wL(rr, Lr) {
      let {
        hosts: tr
      } = Lr, pr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sr = rr.trim();
      if (/[\\\u0000-\u001f]/.test(sr)) return !1;
      if (!eL.test(sr)) return !0;
      let Kr;
      try {
        Kr = new URL(sr.startsWith("//") ? `https:${sr}` : sr)
      } catch {
        return !1
      }
      return "data:" === Kr.protocol ? pr ? "text/css" !== sr.slice(5).split(/[,;]/)[0].trim().toLowerCase() : ZL.test(sr) : "blob:" === Kr.protocol || ("http:" === Kr.protocol || "https:" === Kr.protocol) && tr.some((rr => Kr.hostname === rr || Kr.hostname.endsWith(`.${rr}`)))
    }

    function xL(rr, Lr) {
      return rr.replace(yL, (function(rr) {
        for (var tr = arguments.length, pr = new Array(tr > 1 ? tr - 1 : 0), sr = 1; sr < tr; sr++) pr[sr - 1] = arguments[sr];
        if (wL(pr.slice(0, 7).find((rr => "string" === typeof rr)), Lr, !0)) return rr;
        const Kr = rr.slice(0, 4).toLowerCase();
        return "url(" === Kr ? `url("${vL}")` : "@imp" === Kr ? `@import "${vL}"` : `"${vL}"`
      }))
    }

    function jL(rr) {
      return aL.test(rr.replace(yL, '""'))
    }

    function gL(rr) {
      let Lr = "between";
      for (let tr = 0; tr < rr.length; tr++) {
        const pr = rr[tr];
        if ("/" === pr && "*" === rr[tr + 1]) {
          if (tr = rr.indexOf("*/", tr + 2), -1 === tr) return "open";
          tr++, Lr = "between"
        } else if ('"' === pr || "'" === pr) {
          for (tr++; tr < rr.length && rr[tr] !== pr && !/[\n\r\f]/.test(rr[tr]); tr++) "\\" === rr[tr] && tr++;
          if (tr >= rr.length) return "open";
          Lr = "token"
        } else "\\" === pr ? (tr++, Lr = "token") : ";" === pr || "{" === pr || "}" === pr ? Lr = "between" : /\s/.test(pr) || (Lr = "token")
      }
      return Lr
    }

    function cL(rr, Lr) {
      const tr = xL(rr, Lr);
      if (jL(tr) || "open" === gL(tr)) return "";
      if (!tr.includes("\\")) return tr;
      const pr = function(rr) {
        return rr.replace(BL, ((rr, Lr, tr) => void 0 !== Lr ? String.fromCodePoint(Math.min(parseInt(Lr, 16), 1114111)) : null !== tr && void 0 !== tr ? tr : ""))
      }(tr);
      return xL(pr, Lr) !== pr || jL(pr) ? "" : tr
    }

    function lL(rr, Lr) {
      const tr = qL.test(rr) ? cL(rr, Lr) : rr;
      return tr.split("/* rr_split */").every((rr => "between" === gL(rr))) ? tr : ""
    }

    function fL(rr, Lr, tr) {
      if ("string" === typeof Lr) {
        const pr = rr.toLowerCase();
        if (NL.has(pr)) return null;
        if (SL.has(pr)) return function(rr, Lr) {
          return rr.split(",").every((rr => {
            const tr = rr.trim().split(/\s+/)[0];
            return void 0 === tr || "" === tr || wL(tr, Lr)
          }))
        }(Lr, tr) ? Lr : null;
        if (RL.has(pr)) {
          return Lr.split(";").every((rr => wL(rr, tr))) ? fL("", Lr, tr) : null
        }
        return kL.has(pr) ? wL(Lr, tr) ? Lr : null : "_csstext" === pr ? lL(Lr, tr) : qL.test(Lr) ? cL(Lr, tr) : Lr
      }
      if (Array.isArray(Lr)) return Lr.map((rr => fL("", rr, tr)));
      if (null !== Lr && "object" === typeof Lr) {
        const pr = "style" === rr.toLowerCase(),
          sr = {};
        for (const [rr, Cr] of Object.entries(Lr)) sr[rr] = fL(pr ? "" : rr, Cr, tr);
        const {
          id: Kr
        } = sr;
        if ("number" === typeof Kr && tr.styleTextIds.has(Kr))
          for (const rr of ["textContent", "value"]) {
            const Lr = sr[rr];
            "string" === typeof Lr && (sr[rr] = lL(Lr, tr))
          }
        return sr
      }
      return Lr
    }

    function uL(rr, Lr) {
      const tr = (rr, pr) => {
        if (null === rr || "object" !== typeof rr) return;
        const sr = rr;
        if (Lr(sr, pr), Array.isArray(sr.childNodes))
          for (const Lr of sr.childNodes) tr(Lr, sr.id)
      };
      for (const pr of rr) {
        const rr = pr.data;
        if (pr.type === Dr.b.FullSnapshot) tr(null === rr || void 0 === rr ? void 0 : rr.node, null);
        else if (pr.type === Dr.b.IncrementalSnapshot && Array.isArray(null === rr || void 0 === rr ? void 0 : rr.adds))
          for (const Lr of rr.adds) tr(null === Lr || void 0 === Lr ? void 0 : Lr.node, null === Lr || void 0 === Lr ? void 0 : Lr.parentId)
      }
    }

    function HL(rr) {
      const Lr = new Set,
        tr = [];
      uL(rr, ((rr, pr) => {
        let {
          id: sr,
          tagName: Kr
        } = rr;
        "number" === typeof sr && ("string" === typeof Kr && "style" === Kr.toLowerCase() && Lr.add(sr), tr.push({
          id: sr,
          parentId: pr
        }))
      }));
      const pr = new Set;
      for (const {
          id: sr,
          parentId: Kr
        }
        of tr) "number" === typeof Kr && Lr.has(Kr) && pr.add(sr);
      return pr
    }
    const EL = {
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
      YL = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      FL = "(min-width: 0px)",
      iL = "(not (min-width: 0px))",
      nL = /@media\b[^{;]*/gi,
      DL = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      TL = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      JL = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function WL(rr) {
      const Lr = rr.attributes,
        tr = null === Lr || void 0 === Lr ? void 0 : Lr.rel,
        pr = null === Lr || void 0 === Lr ? void 0 : Lr.href;
      return "link" === rr.tagName && "string" === typeof tr && tr.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof pr ? pr : null
    }

    function PL(rr) {
      const Lr = new Map;
      uL(rr, (rr => {
        const tr = WL(rr);
        null !== tr && Lr.set(rr.id, tr)
      }));
      const tr = new Map;
      for (const sr of rr) {
        const rr = sr.data;
        if (sr.type === Dr.b.IncrementalSnapshot && (null === rr || void 0 === rr ? void 0 : rr.source) === Dr.d.Mutation)
          for (const sr of null !== (pr = rr.attributes) && void 0 !== pr ? pr : []) {
            var pr;
            const rr = sr.attributes._cssText,
              Kr = Lr.get(sr.id);
            "string" !== typeof rr || void 0 === Kr || tr.has(Kr) || tr.set(Kr, rr)
          }
      }
      return tr
    }

    function oL(rr, Lr, tr) {
      var pr;
      if ("string" === typeof rr) {
        if (!Lr) return rr;
        const pr = function(rr) {
          return rr.replace(TL, "$1-webkit-mask-clip: $3; $2")
        }(rr);
        return null === tr.pointer ? pr : function(rr, Lr) {
          return rr.replace(nL, (rr => rr.replace(DL, ((rr, tr, pr) => {
            const sr = tr.toLowerCase(),
              Kr = EL[Lr][sr];
            if (void 0 === pr) return "none" === Kr ? iL : FL;
            const Cr = pr.toLowerCase();
            return YL[sr].includes(Cr) ? Cr === Kr ? FL : iL : rr
          }))))
        }(pr, tr.pointer)
      }
      if (Array.isArray(rr)) {
        let Lr = !1;
        const pr = rr.map((rr => {
          const pr = oL(rr, !1, tr);
          return Lr ||= pr !== rr, pr
        }));
        return Lr ? pr : rr
      }
      if (null === rr || "object" !== typeof rr) return rr;
      const sr = function(rr, Lr) {
          const tr = rr.attributes,
            pr = WL(rr),
            sr = null !== pr && void 0 === (null === tr || void 0 === tr ? void 0 : tr._cssText) ? Lr.sheets.get(pr) : void 0;
          return void 0 === sr ? rr : {
            ...rr,
            attributes: {
              ...tr,
              _cssText: sr
            }
          }
        }(rr, tr),
        {
          id: Kr
        } = sr,
        Cr = "number" === typeof Kr && tr.styleTextIds.has(Kr);
      let br = null;
      for (const [kr, Sr] of Object.entries(sr)) {
        const rr = oL(Sr, JL.has(kr) || Cr && ("textContent" === kr || "value" === kr), tr);
        rr !== Sr && (br ??= {
          ...sr
        }, br[kr] = rr)
      }
      return null !== (pr = br) && void 0 !== pr ? pr : sr
    }
    const OL = "brv-styles",
      AL = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      dL = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${AL.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class IL {
      static create(rr, Lr, tr, pr, sr, Kr, Cr, br) {
        if (!Lr.some((rr => rr.type === Dr.b.FullSnapshot))) return null;
        const kr = function(rr, Lr) {
          const tr = {
            sheets: PL(rr),
            styleTextIds: HL(rr),
            pointer: Lr
          };
          return rr.map((rr => {
            if (rr.type !== Dr.b.FullSnapshot && rr.type !== Dr.b.IncrementalSnapshot) return rr;
            const Lr = oL(rr.data, !1, tr);
            return Lr === rr.data ? rr : {
              ...rr,
              data: Lr
            }
          }))
        }(function(rr, Lr) {
          const tr = {
            hosts: Lr,
            styleTextIds: HL(rr)
          };
          return rr.map((rr => rr.type === Dr.b.Meta ? rr : {
            ...rr,
            data: fL("data", rr.data, tr)
          }))
        }(Lr, Kr), tr);
        return new IL(rr, kr, pr, sr, Cr, br)
      }
      constructor(rr, Lr, tr, pr, sr, Kr) {
        var Cr, br, kr, Sr;
        this.domClock = tr, this.canvasSelectors = pr, this.videoLayer = sr, this.replayer = void 0, this.pausedAnimations = new bL, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (Cr = null === (br = Lr[0]) || void 0 === br ? void 0 : br.timestamp) && void 0 !== Cr ? Cr : 0, this.lastDomMs = null !== (kr = null === (Sr = Lr.at(-1)) || void 0 === Sr ? void 0 : Sr.timestamp) && void 0 !== kr ? kr : 0, this.replayer = new Dr.f(Lr, {
          root: rr,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: AL
        }), this.replayer.on("resize", (rr => {
          const {
            width: Lr,
            height: tr
          } = rr;
          Kr({
            width: Lr,
            height: tr
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(rr, Lr) {
        const tr = this.domOffsetAt(rr);
        Lr ? this.replayer.play(tr) : this.replayer.pause(tr), this.lastDomCheckMs = performance.now()
      }
      update(rr, Lr, tr) {
        tr - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = tr, this.placeVideoOverCanvas()), Lr && tr - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = tr, this.checkDrift(rr))
      }
      setSpeed(rr) {
        this.replayer.setConfig({
          speed: rr
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(rr) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(rr)) - this.firstDomMs)
      }
      checkDrift(rr) {
        const Lr = this.domOffsetAt(rr);
        Lr >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - Lr) > 400 && this.replayer.play(Lr)
      }
      placeVideoOverCanvas() {
        const rr = this.replayer.iframe.contentDocument,
          Lr = null === rr ? null : function(rr, Lr) {
            for (const tr of Lr) {
              const Lr = rr.querySelector(tr);
              if (null !== Lr) return Lr
            }
            return null
          }(rr, this.canvasSelectors),
          tr = this.videoLayer.element;
        null !== Lr ? (tr.previousSibling !== Lr && Lr.after(tr), tr.style.display = "", tr.style.left = `${Lr.offsetLeft}px`, tr.style.top = `${Lr.offsetTop}px`, tr.style.width = `${Lr.offsetWidth}px`, tr.style.height = `${Lr.offsetHeight}px`) : tr.style.display = "none"
      }
    }
    const XL = {
      width: 1280,
      height: 720
    };
    class ML {
      constructor(rr, Lr) {
        this.root = rr, this.onViewportChanged = Lr, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", rr.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(rr)
      }
      setViewport(rr) {
        var Lr;
        null === rr || rr.width <= 0 || rr.height <= 0 || rr.width === (null === (Lr = this.viewport) || void 0 === Lr ? void 0 : Lr.width) && rr.height === this.viewport.height || (this.viewport = rr, this.element.style.width = `${rr.width}px`, this.element.style.height = `${rr.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var rr;
        const Lr = null !== (rr = this.viewport) && void 0 !== rr ? rr : XL,
          tr = this.root.getBoundingClientRect(),
          pr = Math.min(tr.width / Lr.width, tr.height / Lr.height),
          sr = (tr.width - Lr.width * pr) / 2,
          Kr = (tr.height - Lr.height * pr) / 2;
        this.element.style.transform = `translate(${sr}px, ${Kr}px) scale(${pr})`
      }
    }
    class hL {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Vr;
        this.urls = void 0, this.urls = new Ur(rr, "video URLs", Lr, tr)
      }
      reset(rr) {
        this.urls.reset(rr.flatMap((rr => {
          var Lr;
          return null !== (Lr = function(rr) {
            return "url" in rr ? null === rr.url ? null : {
              sequence: rr.sequence,
              url: rr.url
            } : void 0 === rr.partUrls ? null : {
              sequence: rr.sequence,
              partUrls: rr.partUrls
            }
          }(rr)) && void 0 !== Lr ? Lr : []
        })))
      }
      get(rr) {
        return this.urls.get(rr)
      }
      update(rr, Lr, tr) {
        this.urls.request(function(rr, Lr, tr, pr) {
          return rr.filter((rr => rr.endMs > Lr && rr.startMs < Lr + tr && pr(rr.sequence))).map((rr => rr.sequence))
        }(rr, Lr, 12e4 * Math.max(1, tr), (rr => this.urls.needs(rr))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function mL(rr, Lr, tr) {
      const pr = [];
      let sr = rr.length,
        Kr = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, rr.length)
      }, (() => (async () => {
        for (; Kr < sr;) {
          const br = Kr++;
          try {
            pr[br] = await Lr(rr[br], tr)
          } catch (Cr) {
            if (tr.aborted) throw Cr;
            console.warn(`Replay video part ${br} failed to load; playing the parts before it.`, Cr), sr = Math.min(sr, br)
          }
        }
      })()))), pr.slice(0, sr)
    }

    function GL(rr) {
      const Lr = [];
      let tr = 0;
      for (const Rr of rr) Lr.push(tr), tr += Rr.byteLength;
      let pr = 0;
      const sr = tr => {
          for (; Lr[pr] > tr;) pr--;
          for (; pr + 1 < Lr.length && Lr[pr + 1] <= tr;) pr++;
          return rr[pr][tr - Lr[pr]]
        },
        Kr = rr => sr(rr) * 2 ** 24 + 65536 * sr(rr + 1) + 256 * sr(rr + 2) + sr(rr + 3);
      let Cr = 0,
        br = !1,
        kr = !1,
        Sr = 0;
      for (; Cr + 8 <= tr;) {
        const rr = String.fromCharCode(sr(Cr + 4), sr(Cr + 5), sr(Cr + 6), sr(Cr + 7));
        let Lr = Kr(Cr);
        if (1 === Lr) {
          if (Cr + 16 > tr) break;
          Lr = Kr(Cr + 8) * 2 ** 32 + Kr(Cr + 12)
        } else 0 === Lr && (Lr = tr - Cr);
        if (Lr < 8 || Cr + Lr > tr) break;
        Cr += Lr, "moov" === rr ? br = !0 : "moof" === rr ? kr = !0 : "mdat" === rr && kr ? (kr = !1, Sr = Cr) : !kr && Sr > 0 && (Sr = Cr)
      }
      return br && Sr > 0 ? Sr : null
    }
    async function QL(rr, Lr) {
      const tr = await fetch(rr, {
        signal: Lr
      });
      if (!tr.ok) throw new Error(`HTTP ${tr.status}`);
      return tr.arrayBuffer()
    }
    class VL {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QL,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = rr, this.Ky = Lr, this.blobs = new Map
      }
      get(rr, Lr) {
        const tr = zL(rr, Lr),
          pr = this.blobs.get(tr);
        return void 0 === pr ? null : (this.remember(tr, pr), pr)
      }
      async load(rr, Lr, tr) {
        const pr = await mL(Lr, this.fetchPart, tr),
          sr = function(rr) {
            const Lr = rr.map((rr => new Uint8Array(rr))),
              tr = GL(Lr);
            return null === tr ? null : new Blob(function(rr, Lr) {
              const tr = [];
              let pr = Lr;
              for (const sr of rr) {
                if (pr <= 0) break;
                tr.push(sr.byteLength <= pr ? sr : sr.subarray(0, pr)), pr -= sr.byteLength
              }
              return tr
            }(Lr, tr), {
              type: "video/mp4"
            })
          }(pr);
        return null !== sr && pr.length === Lr.length && this.remember(zL(rr, Lr.length), sr), sr
      }
      remember(rr, Lr) {
        this.blobs.delete(rr), this.blobs.set(rr, Lr), this.blobs.size > this.Ky && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function zL(rr, Lr) {
      return `${rr}/${Lr}`
    }

    function UL(rr) {
      const Lr = function(rr) {
        return rr.map(((Lr, tr) => {
          const pr = rr[tr + 1];
          return void 0 === pr ? Lr.endMs : Math.min(Lr.endMs, pr.startMs)
        }))
      }(rr);
      return rr.map(((rr, tr) => ({
        ...rr,
        endMs: Lr[tr]
      }))).filter((rr => rr.endMs > rr.startMs))
    }

    function rt(rr, Lr) {
      let tr = 0,
        pr = rr.length - 1;
      for (; tr <= pr;) {
        const sr = tr + pr >> 1,
          Kr = rr[sr];
        if (Lr < Kr.startMs) pr = sr - 1;
        else {
          if (!(Lr >= Kr.endMs)) return Kr;
          tr = sr + 1
        }
      }
      return null
    }

    function Lt(rr, Lr) {
      return (Lr - rr.startMs) / 1e3
    }

    function tt(rr) {
      return Math.max(.4, .1 * rr)
    }

    function pt(rr) {
      return Math.max(.0625, Math.min(16, rr))
    }
    class st {
      constructor(rr, Lr, tr, pr, sr, Kr, Cr) {
        this.still = Lr, this.clock = tr, this.frameDurationS = pr, this.wallNowMs = sr, this.onLoadFailed = Cr, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new VL, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = UL(rr), this.segmentUrls = new hL(Kr), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(rr) {
        var Lr, tr;
        const pr = null !== (Lr = null !== (tr = rt(this.segments, rr)) && void 0 !== tr ? tr : this.segments.find((Lr => Lr.startMs > rr))) && void 0 !== Lr ? Lr : this.segments.at(-1);
        return void 0 === pr ? null : {
          width: pr.width,
          height: pr.height
        }
      }
      failedAt(rr) {
        const Lr = rt(this.segments, rr);
        return null !== Lr && this.failed.has(Lr.sequence)
      }
      replaceSegments(rr, Lr) {
        for (const tr of this.slots.values()) this.release(tr);
        this.slots.clear(), this.failed.clear(), this.segments = UL(rr), this.segmentUrls.reset(this.segments), this.still = Lr
      }
      update(rr) {
        var Lr, tr;
        this.segmentUrls.update(this.segments, rr, this.clock.speed);
        const pr = rt(this.segments, rr),
          sr = function(rr, Lr) {
            const tr = rr.find((rr => rr.startMs > Lr));
            return void 0 === tr ? null : tr.startMs - Lr <= ("parts" in tr ? 15e3 : 8e3) ? tr : null
          }(this.segments, rr);
        this.evictExcept([pr, sr, null !== (Lr = null === (tr = this.shown) || void 0 === tr ? void 0 : tr.segment) && void 0 !== Lr ? Lr : null]), null !== sr && this.getSlot(sr), this.showStill(null === pr ? function(rr, Lr, tr) {
          if (null === Lr) return null;
          const pr = rr.at(-1);
          return void 0 === pr ? tr >= Lr.atMs - 1e4 ? Lr : null : tr >= pr.endMs && Math.abs(Lr.atMs - pr.endMs) <= 1e4 ? Lr : null
        }(this.segments, this.still, rr) : null);
        const Kr = null === pr ? null : this.getSlot(pr);
        if (null !== Kr) {
          this.sync(Kr, Lt(Kr.segment, rr)), Kr.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !Kr.video.seeking && this.show(Kr);
          for (const rr of this.slots.values()) rr === Kr || rr.video.paused || rr.video.pause()
        } else {
          null === pr && this.show(null);
          for (const rr of this.slots.values()) rr.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: rr,
          sumAbsDriftMs: Lr,
          maxAbsDriftMs: tr,
          withinOneFrame: pr,
          seeks: sr
        } = this.stats;
        return {
          frames: rr,
          meanAbsDriftMs: 0 === rr ? 0 : Lr / rr,
          maxAbsDriftMs: tr,
          withinOneFrame: 0 === rr ? 1 : pr / rr,
          seeks: sr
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
        for (const rr of this.slots.values()) this.release(rr);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(rr, Lr) {
        const {
          video: tr
        } = rr;
        if (tr.seeking) return;
        const {
          playing: pr,
          speed: sr
        } = this.clock, Kr = pr && sr < 16, Cr = function(rr) {
          let {
            targetS: Lr,
            currentS: tr,
            playing: pr,
            speed: sr,
            frameDurationS: Kr
          } = rr;
          const Cr = tr - Lr;
          if (!pr) return Math.abs(Cr) > Kr / 2 ? {
            kind: "seek",
            mediaTimeS: Lr
          } : {
            kind: "none"
          };
          if (Math.abs(Cr) > tt(sr)) return {
            kind: "seek",
            mediaTimeS: Lr
          };
          if (Math.abs(Cr) < Kr / 4) return {
            kind: "rate",
            playbackRate: pt(sr)
          };
          const br = sr - Cr / .5;
          return {
            kind: "rate",
            playbackRate: pt(Math.max(.5 * sr, Math.min(1.5 * sr, br)))
          }
        }({
          targetS: Lr,
          currentS: tr.currentTime,
          playing: Kr,
          speed: sr,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === Cr.kind) {
          const Lr = this.seekLatencyS * sr,
            br = pr ? Kr ? Math.min(Lr, tt(sr) / 2) : Lr : 0;
          rr.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, Kr && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), tr.currentTime = Math.max(0, Cr.mediaTimeS + br)
        } else "rate" === Cr.kind && Math.abs(tr.playbackRate - Cr.playbackRate) > .001 && (tr.playbackRate = Cr.playbackRate);
        Kr && tr.paused && tr.currentTime < tr.duration ? (tr.playbackRate = pt(sr), tr.play().catch((rr => {
          console.warn("Replay video refused to play.", rr)
        }))) : Kr || tr.paused || tr.pause()
      }
      getSlot(rr) {
        const Lr = this.slots.get(rr.sequence);
        if (void 0 !== Lr) return Lr;
        const tr = "parts" in rr ? this.blobs.get(rr.sequence, rr.parts) : null,
          pr = null === tr ? this.segmentUrls.get(rr.sequence) : null;
        if ("pending" === pr) return null;
        if ("failed" === pr) return this.failed.has(rr.sequence) || (console.error(`Replay video segment ${rr.sequence} has no URLs to load.`), this.markFailed(rr)), null;
        const sr = document.createElement("video");
        sr.className = "brv-video", sr.muted = !0, sr.playsInline = !0, sr.preload = "auto", sr.disablePictureInPicture = !0;
        const Kr = {
          segment: rr,
          video: sr,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== tr ? this.playBlob(Kr, tr) : null !== pr && ("url" in pr ? sr.src = pr.url : this.loadParts(Kr, pr.partUrls)), sr.addEventListener("seeked", (() => {
          if (null !== Kr.seekStartedWallMs) {
            const rr = (this.wallNowMs() - Kr.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, rr), Kr.seekStartedWallMs = null
          }
        })), sr.addEventListener("loadeddata", (() => {
          this.slots.get(rr.sequence) === Kr && this.failed.delete(rr.sequence)
        })), sr.addEventListener("error", (() => {
          this.slots.get(rr.sequence) === Kr && (console.error(`Replay video segment ${rr.sequence} failed to load.`, sr.error), this.markFailed(rr))
        })), this.watchFrames(Kr), this.element.appendChild(sr), this.slots.set(rr.sequence, Kr), Kr
      }
      loadParts(rr, Lr) {
        this.blobs.load(rr.segment.sequence, Lr, rr.abort.signal).then((Lr => {
          if (this.slots.get(rr.segment.sequence) === rr) return null === Lr ? (console.error(`Replay video segment ${rr.segment.sequence} has no playable parts.`), void this.markFailed(rr.segment)) : void this.playBlob(rr, Lr)
        }), (Lr => {
          this.slots.get(rr.segment.sequence) === rr && (console.error(`Replay video segment ${rr.segment.sequence} failed to load.`, Lr), this.markFailed(rr.segment))
        }))
      }
      playBlob(rr, Lr) {
        rr.objectUrl = URL.createObjectURL(Lr), rr.video.src = rr.objectUrl
      }
      markFailed(rr) {
        this.failed.add(rr.sequence), this.onLoadFailed()
      }
      showStill(rr) {
        const Lr = null !== rr && rr.url !== this.failedStillUrl ? rr : null;
        null !== Lr && this.stillImage.getAttribute("src") !== Lr.url && (this.stillImage.src = Lr.url);
        const tr = null !== Lr && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        tr !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", tr), this.stillShown = tr)
      }
      show(rr) {
        var Lr;
        this.shown !== rr && (null === (Lr = this.shown) || void 0 === Lr || Lr.video.classList.remove("brv-video-shown"), null === rr || void 0 === rr || rr.video.classList.add("brv-video-shown"), this.shown = rr)
      }
      evictExcept(rr) {
        for (const [Lr, tr] of this.slots) rr.includes(tr.segment) || (this.release(tr), this.slots.delete(Lr))
      }
      release(rr) {
        this.shown === rr && (this.shown = null), rr.abort.abort(), rr.video.pause(), rr.video.removeAttribute("src"), rr.video.load(), rr.video.remove(), null !== rr.objectUrl && URL.revokeObjectURL(rr.objectUrl)
      }
      watchFrames(rr) {
        const {
          video: Lr
        } = rr;
        if ("function" !== typeof Lr.requestVideoFrameCallback) return;
        const tr = (pr, sr) => {
          if (!this.slots.has(rr.segment.sequence)) return;
          const Kr = Lr.ownerDocument.defaultView,
            Cr = null === Kr ? 0 : Kr.performance.timeOrigin - performance.timeOrigin,
            br = Lt(rr.segment, this.clock.timeAtWall(sr.expectedDisplayTime + Cr)),
            kr = this.lastPresented,
            Sr = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== kr && kr.slot === rr && Sr && this.clock.playing && sr.mediaTime > kr.mediaTimeS) {
            const rr = Math.abs(function(rr, Lr, tr) {
              return tr < rr ? 1e3 * (tr - rr) : 1e3 * Math.max(0, tr - Lr)
            }(kr.mediaTimeS, sr.mediaTime, kr.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += rr, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, rr), rr <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: rr,
            mediaTimeS: sr.mediaTime,
            clockMediaTimeS: br
          }, Lr.requestVideoFrameCallback(tr)
        };
        Lr.requestVideoFrameCallback(tr)
      }
    }
    const Kt = 1 / 30,
      Ct = ["#noa-canvas", "#noa-container"];
    class bt {
      constructor(rr, Lr) {
        var tr, pr, sr, Kr, Cr, br, kr, Sr;
        let Rr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.ON = () => {
          this.frame = requestAnimationFrame(this.ON);
          const rr = performance.now();
          this.applySkips();
          const Lr = this.clock.timeMs();
          this.annotations.update(Lr, this.clock.speed), this.videoLayer.update(Lr), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(Lr)) : this.domLayer.update(Lr, this.clock.playing, rr);
          const tr = this.getState();
          (null === this.lastState || function(rr, Lr) {
            return Object.keys(rr).some((tr => "positionMs" === tr ? Math.floor(rr.positionMs / 1e3) !== Math.floor(Lr.positionMs / 1e3) : rr[tr] !== Lr[tr]))
          }(tr, this.lastState)) && this.emitState(tr)
        };
        const Nr = () => performance.now();
        this.lowFps = null !== (tr = Rr.lowFps) && void 0 !== tr ? tr : 25;
        const yr = new Ar(Lr.domEvents);
        this.timeline = new Jr(Lr.windows.length > 0 ? Lr.windows : [Pr(Lr, yr)]), this.chapters = [...Lr.chapters].sort(((rr, Lr) => rr.startMs - Lr.startMs)), this.annotations = new KL(Lr, yr, this.timeline, {
          inactivityThresholdMs: null !== (pr = Rr.inactivityThresholdMs) && void 0 !== pr ? pr : 1e4,
          loadTelemetryChunk: null !== (sr = Rr.loadTelemetryChunk) && void 0 !== sr ? sr : null,
          telemetryUrls: null !== (Kr = Rr.telemetryUrls) && void 0 !== Kr ? Kr : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new zr(null !== (Cr = Rr.refreshUrls) && void 0 !== Cr ? Cr : null, (rr => {
          this.videoLayer.replaceSegments(Wr(rr.videoSegments), rr.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(rr.telemetryChunks)
        })), this.clock = new or(this.timeline.startMs, Nr), this.stage = new ML(rr, (() => {
          var rr;
          null === (rr = this.domLayer) || void 0 === rr || rr.invalidateCanvasRect()
        })), this.videoLayer = new st(Wr(Lr.videoSegments), Lr.still, this.clock, Kt, Nr, null !== (br = Rr.segmentUrls) && void 0 !== br ? br : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = IL.create(this.stage.element, Lr.domEvents, Lr.recordedPointer, yr, null !== (kr = Rr.canvasSelectors) && void 0 !== kr ? kr : Ct, null !== (Sr = Rr.resourceHosts) && void 0 !== Sr ? Sr : [], this.videoLayer, (rr => {
          this.stage.setViewport(rr)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.ON()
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
      subscribe(rr) {
        return this.listeners.add(rr), rr(this.getState()), () => {
          this.listeners.delete(rr)
        }
      }
      getState() {
        const rr = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(rr),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(rr),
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
      seekToPosition(rr) {
        this.seekToTime(this.timeline.toTime(rr))
      }
      seekBy(rr) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + rr)
      }
      stepFrame(rr) {
        this.clock.pause(), this.seekBy(rr * Kt * 1e3)
      }
      setSpeed(rr) {
        var Lr;
        this.clock.setSpeed(rr), null === (Lr = this.domLayer) || void 0 === Lr || Lr.setSpeed(rr), this.emit()
      }
      setSkipInactive(rr) {
        this.skipInactive = rr, this.emit()
      }
      goToChapter(rr) {
        const Lr = this.clock.timeMs(),
          tr = 1 === rr ? this.chapters.find((rr => rr.startMs > Lr + 500)) : this.chapters.findLast((rr => rr.startMs < Lr - 2e3));
        void 0 !== tr && this.seekToTime(tr.startMs)
      }
      destroy() {
        var rr;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (rr = this.domLayer) || void 0 === rr || rr.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(rr) {
        return this.annotations.isHiddenAt(rr) ? "tabHidden" : this.videoLayer.failedAt(rr) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(rr) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var rr;
        if (!this.clock.playing) return;
        const Lr = this.clock.timeMs(),
          tr = this.timeline.nextPlayableTime(Lr);
        if (null === tr) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const pr = this.skipInactive ? this.annotations.inactiveRanges.find((rr => tr >= rr.startMs && tr < rr.endMs - 500)) : void 0,
          sr = null !== (rr = null === pr || void 0 === pr ? void 0 : pr.endMs) && void 0 !== rr ? rr : tr;
        sr !== Lr && this.seekToTime(sr)
      }
      seekToTime(rr) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, rr))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var rr;
        null === (rr = this.domLayer) || void 0 === rr || rr.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(rr) {
        this.lastState = rr;
        for (const Lr of this.listeners) Lr(rr)
      }
    }
    const kt = 2500,
      St = 5;

    function Rt(rr) {
      let {
        label: Lr,
        QS: tr,
        wide: pr = !1
      } = rr;
      return (0, er.jsx)("span", {
        className: `brv-key${tr?" brv-key-held":""}${pr?" brv-key-wide":""}`,
        children: Lr
      })
    }
    const Nt = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function yt(rr) {
      const [Lr, tr] = (0, pr.useState)({
        bits: 0,
        presses: []
      });
      return (0, pr.useEffect)((() => {
        let Lr = 0,
          pr = "";
        const sr = () => {
          Lr = requestAnimationFrame(sr);
          const Kr = rr.timeline.toTime(rr.getPositionMs()),
            {
              actions: Cr,
              keys: br
            } = rr.input,
            yr = function(rr, Lr) {
              const tr = Sr(rr, Lr);
              return tr < 0 ? 0 : rr[tr].bits
            }(Cr, Kr),
            qr = function(rr, Lr, tr, pr) {
              const sr = Math.floor(Lr / tr) * tr,
                Kr = new Map;
              for (let Cr = Sr(rr, sr + tr); Cr >= 0 && rr[Cr].atMs >= sr; Cr--) {
                const Lr = rr[Cr];
                if (!Lr.down || !Lr.inPlay || Lr.atMs === sr + tr) continue;
                const pr = {
                    code: Lr.code,
                    unbound: kr(Lr)
                  },
                  br = Rr(pr),
                  Sr = Kr.get(br);
                void 0 === Sr ? Kr.set(br, {
                  key: pr,
                  presses: 1
                }) : Sr.presses++
              }
              return [...Kr].sort(((rr, Lr) => Nr([rr[0], rr[1].presses], [Lr[0], Lr[1].presses]))).slice(0, pr).map((rr => {
                let [, {
                  key: Lr
                }] = rr;
                return Lr
              }))
            }(br, Kr, kt, St),
            Br = `${yr};${qr.map((rr=>Rr(rr))).join(",")}`;
          Br !== pr && (pr = Br, tr({
            bits: yr,
            presses: qr
          }))
        };
        return sr(), () => {
          cancelAnimationFrame(Lr)
        }
      }), [rr]), Lr
    }

    function qt(rr) {
      let {
        controller: Lr,
        labels: tr
      } = rr;
      const {
        bits: pr,
        presses: sr
      } = yt(Lr), Kr = rr => function(rr, Lr) {
        return 0 !== (rr & 1 << Cr.indexOf(Lr))
      }(pr, rr);
      return (0, er.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, er.jsx)("div", {
          className: "brv-input-slot",
          children: sr.map((rr => {
            const Lr = qr(rr.code);
            return (0, er.jsx)("span", {
              className: rr.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: rr.unbound ? tr.unboundKey(Lr) : Lr
            }, Rr(rr))
          }))
        }), (0, er.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, er.jsxs)("div", {
            className: "brv-keys",
            children: [(0, er.jsx)("div", {
              className: "brv-keys-row",
              children: (0, er.jsx)(Rt, {
                label: "W",
                QS: Kr("forward")
              })
            }), (0, er.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, er.jsx)(Rt, {
                label: "A",
                QS: Kr("left")
              }), (0, er.jsx)(Rt, {
                label: "S",
                QS: Kr("backward")
              }), (0, er.jsx)(Rt, {
                label: "D",
                QS: Kr("right")
              })]
            }), (0, er.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, er.jsx)(Rt, {
                label: "Shift",
                QS: Kr("sprint")
              }), (0, er.jsx)(Rt, {
                label: "Ctrl",
                QS: Kr("crouch")
              }), (0, er.jsx)(Rt, {
                label: "Space",
                QS: Kr("jump"),
                wide: !0
              })]
            })]
          }), (0, er.jsx)("div", {
            className: "brv-mouse",
            children: Nt.map((rr => {
              let {
                action: Lr,
                className: tr
              } = rr;
              return (0, er.jsx)("span", {
                className: `${tr}${Kr(Lr)?" brv-key-held":""}`
              }, Lr)
            }))
          })]
        })]
      })
    }
    const Bt = {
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
      fps: rr => `${rr} FPS`,
      keys: "Keys",
      unboundKey: rr => `${rr} does nothing here`,
      unboundKeys: rr => `${rr} did nothing`
    };

    function et(rr) {
      let {
        path: Lr
      } = rr;
      return (0, er.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, er.jsx)("path", {
          d: Lr
        })
      })
    }
    const Zt = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function vt(rr) {
      let {
        label: Lr,
        onClick: tr,
        children: pr
      } = rr;
      return (0, er.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: Lr,
        "aria-label": Lr,
        onClick: tr,
        children: pr
      })
    }

    function wt(rr) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === rr ? document.exitFullscreen() : rr.requestFullscreen()).catch((rr => {
        console.warn("Couldn't toggle fullscreen.", rr)
      }))
    }

    function xt(rr) {
      let {
        data: Lr,
        className: tr,
        autoPlay: sr = !1,
        options: Kr,
        labels: Cr = Bt,
        onController: br
      } = rr;
      const kr = (0, pr.useRef)(null),
        Sr = (0, pr.useRef)(null),
        Rr = (0, pr.useRef)(Kr);
      Rr.current = Kr;
      const Nr = (0, pr.useRef)(sr);
      Nr.current = sr;
      const yr = (0, pr.useRef)(br);
      yr.current = br;
      const [qr, Br] = (0, pr.useState)(null), [ar, Zr] = (0, pr.useState)(null), [wr, xr] = (0, pr.useState)(!0), jr = () => {
        xr((rr => !rr))
      };
      (0, pr.useEffect)((() => {
        var rr;
        ! function(rr) {
          if (null !== rr.getElementById(OL)) return;
          const Lr = rr.createElement("style");
          Lr.id = OL, Lr.textContent = dL, rr.head.appendChild(Lr)
        }(document);
        const tr = new bt(kr.current, Lr, Rr.current),
          pr = tr.subscribe(Zr);
        return Br(tr), null === (rr = yr.current) || void 0 === rr || rr.call(yr, tr), Nr.current && tr.play(), Sr.current.focus({
          preventScroll: !0
        }), () => {
          var rr;
          pr(), tr.destroy(), null === (rr = yr.current) || void 0 === rr || rr.call(yr, null)
        }
      }), [Lr]);
      const cr = null !== qr && qr.input.inputRecorded,
        lr = null === qr || null === ar ? void 0 : qr.chapters.findLast((rr => qr.timeline.toPosition(rr.startMs) <= ar.positionMs));
      return (0, er.jsxs)("div", {
        ref: Sr,
        className: void 0 === tr ? "brv-player" : `brv-player ${tr}`,
        tabIndex: 0,
        onKeyDown: rr => {
          if (rr.target instanceof HTMLSelectElement) return;
          if (" " === rr.key && rr.target !== rr.currentTarget && rr.target instanceof HTMLButtonElement) return;
          const Lr = function(rr) {
            let {
              key: Lr,
              shiftKey: tr,
              ctrlKey: pr,
              metaKey: sr,
              altKey: Kr
            } = rr;
            if (pr || sr || Kr) return null;
            const Cr = Number(Lr) - 1;
            if (/^[1-9]$/.test(Lr) && Cr < nr.length) return {
              type: "setSpeed",
              speed: nr[Cr]
            };
            switch (Lr.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: tr ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: tr ? 1e3 : 5e3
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
                  type: "chapter", direction: tr ? -1 : 1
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
          }(rr);
          null !== Lr && null !== qr && null !== ar && (rr.preventDefault(), function(rr, Lr, tr, pr) {
            switch (Lr.type) {
              case "togglePlay":
                rr.togglePlay();
                break;
              case "seekBy":
                rr.seekBy(Lr.deltaMs);
                break;
              case "stepFrame":
                rr.stepFrame(Lr.direction);
                break;
              case "setSpeed":
                rr.setSpeed(Lr.speed);
                break;
              case "chapter":
                rr.goToChapter(Lr.direction);
                break;
              case "toggleSkipInactive":
                rr.setSkipInactive(!tr.skipInactive);
                break;
              case "toggleFullscreen":
                wt(pr.root);
                break;
              case "toggleKeys":
                pr.toggleKeys()
            }
          }(qr, Lr, ar, {
            root: rr.currentTarget,
            toggleKeys: jr
          }))
        },
        children: [(0, er.jsxs)("div", {
          ref: kr,
          className: "brv-viewport",
          onClick: () => {
            null === qr || void 0 === qr || qr.togglePlay()
          },
          children: [null !== ar && null !== ar.notice && (0, er.jsx)("div", {
            className: "brv-overlay",
            children: Cr[ar.notice]
          }), null !== qr && wr && cr && (0, er.jsx)(qt, {
            controller: qr,
            labels: Cr
          })]
        }), null !== qr && null !== ar && (0, er.jsxs)(er.Fragment, {
          children: [(0, er.jsx)(gr, {
            controller: qr,
            frames: qr.frames,
            input: qr.input,
            markers: qr.markers,
            inactiveRanges: qr.inactiveRanges,
            videoGaps: qr.videoGaps,
            labels: Cr
          }), qr.chapters.length > 1 && (0, er.jsx)("div", {
            className: "brv-chapters",
            children: qr.chapters.map((rr => (0, er.jsxs)("button", {
              type: "button",
              className: rr === lr ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                qr.seekToPosition(qr.timeline.toPosition(rr.startMs))
              },
              children: [rr.label, " \xb7 ", vr(rr.endMs - rr.startMs)]
            }, rr.startMs)))
          }), (0, er.jsxs)("div", {
            className: "brv-controls",
            children: [(0, er.jsx)(vt, {
              label: ar.playing ? Cr.pause : Cr.play,
              onClick: () => {
                qr.togglePlay()
              },
              children: (0, er.jsx)(et, {
                path: ar.playing ? Zt.pause : Zt.play
              })
            }), (0, er.jsxs)("span", {
              className: "brv-time",
              children: [vr(ar.positionMs), " / ", vr(ar.durationMs)]
            }), (0, er.jsx)("select", {
              className: "brv-speed",
              value: ar.speed,
              title: `${Cr.speed} (1-${nr.length})`,
              "aria-label": Cr.speed,
              onChange: rr => {
                qr.setSpeed(Number(rr.target.value))
              },
              children: nr.map((rr => (0, er.jsxs)("option", {
                value: rr,
                children: [rr, "x"]
              }, rr)))
            }), (0, er.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": ar.skipInactive,
              title: `${Cr.skipInactive} (S)`,
              onClick: () => {
                qr.setSkipInactive(!ar.skipInactive)
              },
              children: [(0, er.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Cr.skipInactive]
            }), cr && (0, er.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": wr,
              title: `${Cr.keys} (I)`,
              onClick: jr,
              children: [(0, er.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), Cr.keys]
            }), document.fullscreenEnabled && (0, er.jsx)(vt, {
              label: Cr.fullscreen,
              onClick: () => {
                wt(Sr.current)
              },
              children: (0, er.jsx)(et, {
                path: Zt.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var jt = tr(6322);
    const gt = ["bloxd.io", window.location.hostname];

    function ct(rr) {
      let {
        gameAnalyticsId: Lr,
        recordingId: tr,
        userContext: sr,
        autoPlay: Kr
      } = rr;
      const {
        t: Cr
      } = (0, lr.z)(), [br, kr] = (0, pr.useState)({
        status: "loading"
      }), [Sr, Rr] = (0, pr.useState)(0), Nr = (0, pr.useMemo)((() => function(rr) {
        return {
          play: rr("studio:replayPlay"),
          pause: rr("studio:replayPause"),
          speed: rr("studio:replaySpeed"),
          skipInactive: rr("studio:replaySkipIdle"),
          fullscreen: rr("studio:replayFullscreen"),
          tabHidden: rr("studio:replayTabHidden"),
          videoFailed: rr("studio:replayVideoFailed"),
          nothingToShow: rr("studio:replayNothingToShow"),
          videoGap: rr("studio:replayVideoGap"),
          error: rr("general:error"),
          graphicsCrash: rr("studio:replayMarkerGraphicsCrash"),
          death: rr("studio:replayMarkerDeath"),
          fps: Lr => rr("studio:replayFps", {
            fps: Lr
          }),
          keys: rr("studio:replayKeys"),
          unboundKey: Lr => rr("studio:replayUnboundKey", {
            key: Lr
          }),
          unboundKeys: Lr => rr("studio:replayUnboundKeys", {
            keys: Lr
          })
        }
      }(Cr)), [Cr]), yr = (0, pr.useMemo)((() => ({
        resourceHosts: gt,
        loadTelemetryChunk: Yr.D,
        refreshUrls: async () => (0, Yr.u)(await jt.d.getReplay(sr, Lr, tr)),
        segmentUrls: {
          load: async rr => (await jt.d.getReplaySegmentUrls(sr, Lr, tr, rr, [])).videoSegments,
          maxSequences: ir.d
        },
        telemetryUrls: {
          load: async rr => (await jt.d.getReplaySegmentUrls(sr, Lr, tr, [], rr)).telemetrySegments,
          maxSequences: ir.i
        }
      })), [Lr, tr]);
      return (0, pr.useEffect)((() => {
        let rr = !1;
        return kr({
          status: "loading"
        }), (0, Yr.F)({
          getReplay: () => jt.d.getReplay(sr, Lr, tr),
          loadDomEvents: Yr.A,
          onPreparing: () => {
            kr({
              status: "preparing"
            })
          },
          wait: rr => new Promise((Lr => {
            setTimeout(Lr, rr)
          })),
          isCancelled: () => rr
        }).then((Lr => {
          if (!rr && null !== Lr) {
            const rr = (0, Yr.x)(Lr.replay, Lr.domEvents, (rr => Cr("studio:replayVisit", {
              number: rr
            })));
            kr({
              status: "loaded",
              value: rr
            })
          }
        })).catch((Lr => {
          console.error("Failed to load studio replay", Lr), rr || kr({
            status: "error",
            message: (0, Yr.o)(Lr, Cr("studio:replayLoadFailed"))
          })
        })), () => {
          rr = !0
        }
      }), [Lr, tr, Sr]), "loading" === br.status ? (0, er.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, er.jsx)(ur.e, {})
      }) : "preparing" === br.status ? (0, er.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, er.jsx)(ur.e, {}), Cr("studio:replayPreparing")]
      }) : "error" === br.status ? (0, er.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [br.message, (0, er.jsx)(Hr.I, {
          onClick: () => {
            Rr((rr => rr + 1))
          },
          children: Cr("general:tryAgain")
        })]
      }) : (0, er.jsx)(xt, {
        className: "StudioReplayPlayer",
        data: br.value,
        labels: Nr,
        options: yr,
        autoPlay: Kr || Sr > 0
      })
    }

    function lt(rr) {
      let {
        onPlay: Lr
      } = rr;
      const {
        t: tr
      } = (0, lr.z)();
      return (0, er.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": tr("general:play"),
        onClick: Lr,
        children: (0, er.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, er.jsx)(Er.d, {
            name: "play"
          })
        })
      })
    }
    const ft = Yr.W.replay,
      ut = Yr.W.filters,
      Ht = Yr.W.endedAt,
      Et = {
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
      Yt = {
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

    function Ft(rr) {
      let {
        item: Lr,
        selected: tr,
        onSelect: pr
      } = rr;
      const {
        t: sr
      } = (0, lr.z)(), Cr = (0, Yr.q)(Lr);
      return (0, er.jsxs)("button", {
        type: "button",
        className: Kr()("StudioReplayListItem", {
          StudioReplayListItemSelected: tr
        }),
        onClick: pr,
        children: [(0, er.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, er.jsx)("span", {
            children: (0, Yr.k)(Lr.startedAtMs)
          }), (0, er.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: vr(Lr.inGameDurationMs)
          })]
        }), Cr.length > 0 && (0, er.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: Cr.map((rr => (0, er.jsx)("span", {
            className: Kr()("StudioReplayTag", `StudioReplayTag-${rr}`),
            children: sr(Yt[rr])
          }, rr)))
        })]
      })
    }

    function it(rr) {
      let {
        gameAnalyticsId: Lr,
        userContext: tr,
        availability: pr
      } = rr;
      const {
        t: sr
      } = (0, lr.z)();
      return "on" === pr ? (0, er.jsx)(nt, {
        gameAnalyticsId: Lr,
        userContext: tr
      }) : "failed" === pr ? (0, er.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, er.jsx)(Er.d, {
          name: "face-dizzy"
        }), sr("studio:replaysStartFailed"), (0, er.jsx)(Hr.I, {
          onClick: () => {
            cr.e.startNow()
          },
          children: sr("general:tryAgain")
        })]
      }) : (0, er.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, er.jsx)(ur.e, {})
      })
    }

    function nt(rr) {
      var Lr, tr;
      let {
        gameAnalyticsId: sr,
        userContext: Cr
      } = rr;
      const {
        t: br
      } = (0, lr.z)(), kr = function(rr, Lr) {
        const {
          t: tr
        } = (0, lr.z)(), [sr, Kr] = (0, pr.useState)({
          status: "loading"
        });
        return (0, pr.useEffect)((() => {
          let pr = !1;
          return Kr({
            status: "loading"
          }), jt.d.listReplays(Lr, rr).then((rr => {
            pr || Kr({
              status: "loaded",
              value: rr
            })
          })).catch((rr => {
            console.error("Failed to list studio replays", rr), pr || Kr({
              status: "error",
              message: (0, Yr.o)(rr, tr("studio:replaysLoadFailed"))
            })
          })), () => {
            pr = !0
          }
        }), [rr]), sr
      }(sr, Cr), [Sr, Rr] = (0, fr.n)(), Nr = (0, Yr.P)(Sr.get(ut)), yr = (0, Yr.M)(Sr.get(Ht)), qr = Sr.get(ft), Br = "loaded" === kr.status ? (0, Yr.b)(kr.value.recordings, Nr, yr) : [], ar = "loaded" === kr.status ? (0, Yr.X)(kr.value.recordings, Br, qr) : [], Zr = null !== (Lr = null !== qr && void 0 !== qr ? qr : null === (tr = ar[0]) || void 0 === tr ? void 0 : tr.recordingId) && void 0 !== Lr ? Lr : null, [vr, wr] = (0, pr.useState)(qr), [xr, jr] = (0, pr.useState)(!1), gr = (0, pr.useRef)(null), cr = (0, pr.useRef)(null !== qr), ir = (0, pr.useRef)(null);

      function nr(rr) {
        rr === vr && rr === Zr || (ir.current = null, cr.current = !0, jr(!0), wr(rr), Rr((Lr => {
          (0, fr.j)(Lr, ft, rr)
        }), {
          push: !0
        }))
      }

      function Dr(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        Zr !== vr && (ir.current = Zr), Rr((tr => {
          (0, fr.j)(tr, ft, Zr), (0, fr.j)(tr, ut, (0, Yr.i)(rr)), Lr && (0, fr.j)(tr, Ht, null)
        }))
      }
      if ((0, pr.useEffect)((() => {
          null !== qr && qr !== ir.current && wr(qr)
        }), [qr]), (0, pr.useEffect)((() => {
          cr.current && null !== gr.current && (cr.current = !1, gr.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [vr, kr.status]), "loading" === kr.status) return (0, er.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, er.jsx)(ur.e, {})
      });
      if ("error" === kr.status) return (0, er.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, er.jsx)(Er.d, {
          name: "face-dizzy"
        }), kr.message]
      });
      const {
        recordings: Tr,
        dailyQuota: Jr
      } = kr.value;
      if (0 === Tr.length) return (0, er.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, er.jsx)(Er.d, {
          name: "video"
        }), br(0 === Jr ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const Wr = Yr.S.filter((rr => Tr.some((Lr => (0, Yr.J)(Lr, rr))))),
        Pr = Zr !== vr;
      return (0, er.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, er.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== yr && (0, er.jsxs)(Hr.I, {
            active: !0,
            onClick: () => {
              Dr(Nr, !0)
            },
            children: [br("studio:replaysFilterEndedAt", {
              minutes: (0, Fr.B)(yr.minute, yr.orLonger ? yr.minute : 1 / 0)
            }), (0, er.jsx)(Er.d, {
              name: "xmark"
            })]
          }), Wr.map((rr => (0, er.jsx)(Hr.I, {
            active: Nr.includes(rr),
            onClick: () => {
              ! function(rr) {
                Dr(Nr.includes(rr) ? Nr.filter((Lr => Lr !== rr)) : [...Nr, rr])
              }(rr)
            },
            children: br(Et[rr])
          }, rr))), Jr > 0 && (0, er.jsx)("span", {
            className: "StudioReplaysQuota",
            children: br("studio:replaysQuota", {
              count: Jr
            })
          })]
        }), (0, er.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, er.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === Br.length && (0, er.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [br("studio:replaysNoMatch"), (0, er.jsx)(Hr.I, {
                onClick: () => {
                  Dr([], !0)
                },
                children: br("studio:replaysClearFilters")
              })]
            }), ar.map((rr => (0, er.jsx)(Ft, {
              item: rr,
              selected: rr.recordingId === Zr,
              onSelect: () => {
                nr(rr.recordingId)
              }
            }, rr.recordingId)))]
          }), null !== Zr && (0, er.jsxs)("div", {
            ref: gr,
            className: Kr()("StudioReplayViewer", {
              StudioReplayViewerWaiting: Pr
            }),
            children: [!Pr && (0, er.jsx)(ct, {
              gameAnalyticsId: sr,
              recordingId: Zr,
              userContext: Cr,
              autoPlay: xr
            }, Zr), Pr && (0, er.jsx)(lt, {
              onPlay: () => {
                nr(Zr)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);