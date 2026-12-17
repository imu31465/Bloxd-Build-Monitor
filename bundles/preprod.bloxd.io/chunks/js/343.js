export const id = 343;
export const ids = [343];
export const modules = {
  43707: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => qM
    });
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO);
    const IO = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
      uO = 3e3;

    function kO(OO) {
      return OO.down && OO.inPlay && !OO.bound
    }

    function aO(OO, DO) {
      let MO = 0,
        TO = OO.length;
      for (; MO < TO;) {
        const SO = MO + TO >> 1;
        OO[SO].atMs <= DO ? MO = SO + 1 : TO = SO
      }
      return MO - 1
    }

    function QO(OO) {
      let {
        code: DO,
        unbound: MO
      } = OO;
      return `${DO}:${MO}`
    }

    function LO(OO, DO) {
      return DO[1] - OO[1] || (OO[0] < DO[0] ? -1 : 1)
    }
    const gO = {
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

    function zO(OO) {
      var DO;
      const MO = gO[OO];
      if (void 0 !== MO) return MO;
      const TO = null !== (DO = /^(?:Key|Digit)(.)$/.exec(OO)) && void 0 !== DO ? DO : /^Numpad(.+)$/.exec(OO);
      return null !== TO ? OO.startsWith("Numpad") ? `Num ${TO[1]}` : TO[1] : OO
    }
    const EO = 250,
      PO = 60;
    var xO = MO(1386);
    const XO = 6;

    function pO(OO) {
      const DO = Math.max(0, Math.floor(OO / 1e3)),
        MO = Math.floor(DO / 3600),
        TO = Math.floor(DO % 3600 / 60),
        SO = String(DO % 60).padStart(2, "0");
      return MO > 0 ? `${MO}:${String(TO).padStart(2,"0")}:${SO}` : `${TO}:${SO}`
    }

    function wO(OO, DO) {
      return getComputedStyle(OO).getPropertyValue(DO).trim()
    }

    function CO(OO, DO) {
      switch (OO.kind) {
        case "note":
          return OO.label;
        case "hidden":
          return DO.tabHidden;
        default:
          return DO[OO.kind]
      }
    }

    function ZO(OO) {
      let {
        draw: DO,
        className: MO
      } = OO;
      const SO = (0, TO.useRef)(null);
      return (0, TO.useEffect)((() => {
        const OO = SO.current,
          MO = OO.getContext("2d");
        if (null === DO || null === MO) return;
        const {
          clientWidth: TO,
          clientHeight: HO
        } = OO, IO = window.devicePixelRatio;
        OO.width = Math.round(TO * IO), OO.height = Math.round(HO * IO), MO.setTransform(IO, 0, 0, IO, 0, 0), DO(MO, TO, HO, OO)
      }), [DO]), (0, xO.jsx)("canvas", {
        ref: SO,
        className: MO
      })
    }

    function KO(OO) {
      let {
        controller: DO,
        frames: MO,
        input: SO,
        markers: HO,
        inactiveRanges: IO,
        videoGaps: aO,
        labels: QO
      } = OO;
      const {
        timeline: gO
      } = DO, KO = (0, TO.useRef)(null), [UO, sO] = (0, TO.useState)(0), [AO, RO] = (0, TO.useState)(null), jO = (0, TO.useRef)(null), eO = Math.max(1, gO.durationMs);
      ! function(OO, DO, MO) {
        (0, TO.useEffect)((() => {
          let TO = 0,
            SO = NaN;
          const HO = () => {
            var IO;
            TO = requestAnimationFrame(HO);
            const uO = (null !== (IO = DO.current) && void 0 !== IO ? IO : OO.getPositionMs()) / Math.max(1, OO.timeline.durationMs) * 100;
            uO !== SO && (SO = uO, MO.current.style.setProperty("--brv-position", `${uO}%`))
          };
          return HO(), () => {
            cancelAnimationFrame(TO)
          }
        }), [OO])
      }(DO, jO, KO), (0, TO.useEffect)((() => {
        const OO = KO.current,
          DO = new ResizeObserver((() => {
            sO(OO.clientWidth)
          }));
        return DO.observe(OO), () => {
          DO.disconnect()
        }
      }), []);
      const yO = (0, TO.useMemo)((() => 0 === UO ? null : function(OO, DO, MO) {
          const TO = Math.max(1, Math.min(MO, Math.floor(DO.durationMs / EO))),
            SO = DO.durationMs / TO,
            HO = new Array(TO).fill(0);
          for (const IO of OO) DO.contains(IO.atMs) && HO[Math.min(TO - 1, Math.floor(DO.toPosition(IO.atMs) / SO))]++;
          return {
            bucketMs: SO,
            fps: HO.map((OO => 0 === OO ? null : 1e3 * OO / SO))
          }
        }(MO, gO, Math.round(UO))), [MO, gO, UO]),
        iO = DO.lowFps,
        YO = (0, TO.useMemo)((() => null === yO ? null : (OO, DO, MO, TO) => {
          ! function(OO, DO, MO, TO, SO, HO) {
            OO.clearRect(0, 0, MO, TO);
            const IO = MO / DO.fps.length;
            DO.fps.forEach(((DO, MO) => {
              if (null === DO) return;
              const uO = Math.max(1, Math.min(DO, PO) / PO * TO);
              OO.fillStyle = DO < SO ? HO.lowFps : HO.fps, OO.fillRect(MO * IO, TO - uO, Math.max(1, IO), uO)
            }))
          }(OO, yO, DO, MO, iO, {
            fps: wO(TO, "--brv-fps"),
            lowFps: wO(TO, "--brv-low-fps")
          })
        }), [yO, iO]),
        WO = (0, TO.useMemo)((() => {
          if (0 === UO || !SO.inputRecorded) return null;
          const OO = function(OO, DO, MO) {
            const TO = Math.max(1, DO.durationMs) / MO,
              SO = new Array(MO).fill(0),
              HO = new Array(MO).fill(0);
            for (const IO of OO) {
              if (!IO.down || !DO.contains(IO.atMs)) continue;
              const OO = Math.min(MO - 1, Math.floor(DO.toPosition(IO.atMs) / TO));
              SO[OO]++, kO(IO) && HO[OO]++
            }
            return {
              presses: SO,
              unbound: HO
            }
          }(SO.keys, gO, Math.max(1, Math.round(UO)));
          return (DO, MO, TO, SO) => {
            ! function(OO, DO, MO, TO, SO) {
              OO.clearRect(0, 0, MO, TO);
              const HO = MO / DO.presses.length;
              DO.presses.forEach(((MO, IO) => {
                if (0 === MO) return;
                const uO = DO.unbound[IO] > 0;
                OO.globalAlpha = uO ? 1 : Math.min(1, .35 + .15 * MO), OO.fillStyle = uO ? SO.unbound : SO.presses, OO.fillRect(IO * HO, 0, Math.max(uO ? 2 : 1, HO), TO)
              })), OO.globalAlpha = 1
            }(DO, OO, MO, TO, {
              presses: wO(SO, "--brv-key-press"),
              unbound: wO(SO, "--brv-key-unbound")
            })
          }
        }), [SO, gO, UO]),
        fO = (0, TO.useMemo)((() => function(OO) {
          const DO = [];
          for (const TO of OO) {
            var MO;
            if (!kO(TO)) continue;
            let OO = DO.at(-1);
            (void 0 === OO || TO.atMs - OO.endMs > uO) && (OO = {
              startMs: TO.atMs,
              endMs: TO.atMs,
              counts: new Map
            }, DO.push(OO)), OO.endMs = TO.atMs, OO.counts.set(TO.code, (null !== (MO = OO.counts.get(TO.code)) && void 0 !== MO ? MO : 0) + 1)
          }
          return DO.map((OO => {
            let {
              startMs: DO,
              endMs: MO,
              counts: TO
            } = OO;
            return {
              startMs: DO,
              endMs: MO,
              keys: [...TO].sort(LO)
            }
          }))
        }(SO.keys.filter((OO => gO.contains(OO.atMs))))), [SO.keys, gO]),
        NO = OO => gO.toPosition(OO) / eO * 100,
        lO = OO => NO(OO) / 100 * UO,
        dO = OO => {
          const DO = KO.current.getBoundingClientRect();
          return {
            px: OO - DO.left,
            positionMs: Math.max(0, Math.min(DO.width, OO - DO.left)) / DO.width * eO
          }
        },
        qO = null === AO || 0 === UO ? null : {
          px: AO,
          positionMs: Math.max(0, Math.min(UO, AO)) / UO * eO
        },
        hO = null === qO || null === yO ? null : function(OO, DO) {
          const MO = Math.max(0, Math.min(OO.fps.length - 1, Math.floor(DO / OO.bucketMs))),
            TO = OO.fps[MO];
          return null === TO ? null : Math.round(TO)
        }(yO, qO.positionMs),
        rO = null !== qO && aO.some((OO => qO.px >= lO(OO.startMs) && qO.px < lO(OO.endMs))),
        cO = null === qO ? void 0 : HO.find((OO => {
          var DO;
          return qO.px >= lO(OO.atMs) - XO && qO.px <= lO(null !== (DO = OO.endMs) && void 0 !== DO ? DO : OO.atMs) + XO
        })),
        JO = null === qO ? void 0 : fO.find((OO => qO.px >= lO(OO.startMs) - XO && qO.px <= lO(OO.endMs) + XO));
      return (0, xO.jsxs)("div", {
        ref: KO,
        className: SO.inputRecorded ? "brv-seekbar brv-seekbar-with-input" : "brv-seekbar",
        onPointerDown: OO => {
          OO.currentTarget.setPointerCapture(OO.pointerId);
          const DO = dO(OO.clientX);
          RO(DO.px), jO.current = DO.positionMs
        },
        onPointerMove: OO => {
          const DO = dO(OO.clientX);
          RO(DO.px), null !== jO.current && (jO.current = DO.positionMs)
        },
        onPointerUp: OO => {
          null !== jO.current && (DO.seekToPosition(dO(OO.clientX).positionMs), jO.current = null)
        },
        onPointerCancel: () => {
          jO.current = null, RO(null)
        },
        onPointerLeave: () => {
          RO(null)
        },
        children: [(0, xO.jsxs)("div", {
          className: "brv-seekbar-track",
          children: [(0, xO.jsx)(ZO, {
            draw: YO,
            className: "brv-seekbar-canvas"
          }), IO.map((OO => {
            const DO = NO(OO.startMs);
            return (0, xO.jsx)("div", {
              className: "brv-seekbar-inactive",
              style: {
                left: `${DO}%`,
                width: NO(OO.endMs) - DO + "%"
              }
            }, OO.startMs)
          })), aO.map((OO => {
            const DO = NO(OO.startMs);
            return (0, xO.jsx)("div", {
              className: "brv-seekbar-video-gap",
              style: {
                left: `${DO}%`,
                width: NO(OO.endMs) - DO + "%"
              }
            }, OO.startMs)
          })), (0, xO.jsx)("div", {
            className: "brv-seekbar-progress"
          }), null !== qO && (0, xO.jsx)("div", {
            className: "brv-seekbar-hover",
            style: {
              left: qO.px
            }
          })]
        }), SO.inputRecorded && (0, xO.jsx)(ZO, {
          draw: WO,
          className: "brv-seekbar-input"
        }), (0, xO.jsx)("div", {
          className: "brv-seekbar-markers",
          children: HO.map(((OO, DO) => {
            var MO;
            const TO = NO(OO.atMs),
              SO = void 0 !== OO.endMs;
            return (0, xO.jsx)("div", {
              className: `brv-marker brv-marker-${OO.kind}${SO?" brv-marker-range":""}`,
              style: {
                left: `${TO}%`,
                width: SO ? NO(null !== (MO = OO.endMs) && void 0 !== MO ? MO : OO.atMs) - TO + "%" : void 0
              }
            }, DO)
          }))
        }), (0, xO.jsx)("div", {
          className: "brv-seekbar-playhead"
        }), null !== qO && (0, xO.jsxs)("div", {
          className: "brv-tooltip",
          style: {
            left: qO.px
          },
          children: [pO(qO.positionMs), null !== hO && ` \xb7 ${QO.fps(hO)}`, void 0 !== cO && ` \xb7 ${CO(cO,QO)}`, rO && ` \xb7 ${QO.videoGap}`, void 0 !== JO && ` \xb7 ${QO.unboundKeys((BO=JO.keys,BO.map((OO=>{let[DO,MO]=OO;return MO>1?`${zO(DO)} \xd7${MO}`:zO(DO)})).join(", ")))}`]
        })]
      });
      var BO
    }
    var UO = MO(7243),
      sO = MO(1489),
      AO = MO(7012),
      RO = MO(1951),
      jO = MO(1940),
      eO = MO(1844),
      yO = MO(9496),
      iO = MO(7974),
      YO = MO(7971);
    const WO = [.5, 1, 2, 4, 8, 16];
    var fO = MO(43712);

    function NO(OO) {
      const DO = OO.filter((OO => OO.endMs > OO.startMs)).sort(((OO, DO) => OO.startMs - DO.startMs)),
        MO = [];
      for (const TO of DO) {
        const OO = MO.at(-1);
        void 0 !== OO && TO.startMs <= OO.endMs ? OO.endMs = Math.max(OO.endMs, TO.endMs) : MO.push({
          ...TO
        })
      }
      return MO
    }
    class lO {
      constructor(OO) {
        this.nL = void 0, this.durationMs = void 0, this.positionStarts = void 0, this.nL = NO(OO), this.positionStarts = [];
        let DO = 0;
        for (const MO of this.nL) this.positionStarts.push(DO), DO += MO.endMs - MO.startMs;
        this.durationMs = DO
      }
      get startMs() {
        var OO, DO;
        return null !== (OO = null === (DO = this.nL[0]) || void 0 === DO ? void 0 : DO.startMs) && void 0 !== OO ? OO : 0
      }
      get endMs() {
        var OO, DO;
        return null !== (OO = null === (DO = this.nL.at(-1)) || void 0 === DO ? void 0 : DO.endMs) && void 0 !== OO ? OO : 0
      }
      toPosition(OO) {
        for (let DO = 0; DO < this.nL.length; DO++) {
          const MO = this.nL[DO];
          if (OO < MO.endMs) return this.positionStarts[DO] + Math.max(0, OO - MO.startMs)
        }
        return this.durationMs
      }
      toTime(OO) {
        const DO = Math.max(0, Math.min(this.durationMs, OO));
        for (let MO = this.nL.length - 1; MO >= 0; MO--)
          if (DO >= this.positionStarts[MO]) return this.nL[MO].startMs + (DO - this.positionStarts[MO]);
        return this.startMs
      }
      contains(OO) {
        return this.nL.some((DO => OO >= DO.startMs && OO < DO.endMs))
      }
      nextPlayableTime(OO) {
        for (const DO of this.nL) {
          if (OO < DO.startMs) return DO.startMs;
          if (OO < DO.endMs) return OO
        }
        return null
      }
    }

    function dO(OO) {
      return [...OO].sort(((OO, DO) => OO.startMs - DO.startMs))
    }

    function qO(OO, DO) {
      let MO = 1 / 0,
        TO = -1 / 0;
      const SO = OO => {
        MO = Math.min(MO, OO), TO = Math.max(TO, OO)
      };
      for (const HO of [...OO.videoSegments, ...OO.telemetryChunks]) SO(HO.startMs), SO(HO.endMs);
      for (const HO of OO.domEvents) SO(DO.toEpoch(HO.timestamp));
      return MO < TO ? {
        startMs: MO,
        endMs: TO
      } : {
        startMs: 0,
        endMs: 0
      }
    }
    class hO {
      constructor(OO, DO) {
        this.wallNowMs = DO, this.anchorTimeMs = void 0, this.anchorWallMs = void 0, this.playingState = !1, this.speedState = 1, this.anchorTimeMs = OO, this.anchorWallMs = DO()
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
      timeAtWall(OO) {
        return this.playingState ? this.anchorTimeMs + (OO - this.anchorWallMs) * this.speedState : this.anchorTimeMs
      }
      play() {
        this.reanchor(), this.playingState = !0
      }
      pause() {
        this.reanchor(), this.playingState = !1
      }
      seek(OO) {
        this.anchorTimeMs = OO, this.anchorWallMs = this.wallNowMs()
      }
      setSpeed(OO) {
        this.reanchor(), this.speedState = OO
      }
      reanchor() {
        const OO = this.wallNowMs();
        this.anchorTimeMs = this.timeAtWall(OO), this.anchorWallMs = OO
      }
    }
    const rO = "bloxd-clock";
    class cO {
      constructor(OO) {
        this.samples = void 0, this.samples = [];
        for (const MO of OO) {
          var DO;
          const OO = MO.data;
          MO.type === fO.c.Custom && (null === OO || void 0 === OO ? void 0 : OO.tag) === rO && "number" === typeof(null === (DO = OO.payload) || void 0 === DO ? void 0 : DO.epochMs) && this.samples.push({
            domMs: MO.timestamp,
            offsetMs: OO.payload.epochMs - MO.timestamp
          })
        }
        this.samples.sort(((OO, DO) => OO.domMs - DO.domMs))
      }
      toEpoch(OO) {
        return OO + this.offsetAtDom(OO)
      }
      toDom(OO) {
        return OO - this.offsetAtDom(OO)
      }
      offsetAtDom(OO) {
        var DO, MO;
        let TO = 0,
          SO = this.samples.length - 1;
        for (; TO < SO;) {
          const DO = Math.ceil((TO + SO) / 2);
          this.samples[DO].domMs <= OO ? TO = DO : SO = DO - 1
        }
        return null !== (DO = null === (MO = this.samples[TO]) || void 0 === MO ? void 0 : MO.offsetMs) && void 0 !== DO ? DO : 0
      }
    }
    const JO = new Set([fO.f.MouseMove, fO.f.MouseInteraction, fO.f.Scroll, fO.f.Input, fO.f.TouchMove, fO.f.Drag]),
      BO = "bloxd-active",
      mO = "player_death",
      FO = "error",
      tO = {
        $exception: "error",
        [FO]: "error",
        death: "death",
        [mO]: "death"
      };

    function oO(OO, DO, MO) {
      return function(OO, DO) {
        const MO = [];
        for (const TO of OO) {
          let OO = TO.startMs;
          for (const SO of DO) SO.endMs <= OO || SO.startMs >= TO.endMs || (SO.startMs > OO && MO.push({
            startMs: OO,
            endMs: SO.startMs
          }), OO = Math.max(OO, SO.endMs));
          OO < TO.endMs && MO.push({
            startMs: OO,
            endMs: TO.endMs
          })
        }
        return MO
      }(function(OO) {
        const DO = [];
        for (const MO of OO) {
          const OO = DO.at(-1);
          void 0 !== OO && MO.atMs - OO.endMs <= 5e3 ? OO.endMs = MO.atMs : DO.push({
            startMs: MO.atMs,
            endMs: MO.atMs
          })
        }
        return DO
      }(OO), NO([...DO, ...MO])).filter((OO => OO.endMs - OO.startMs >= 1e3))
    }

    function vO(OO) {
      var DO, MO, TO;
      return OO.type === fO.c.IncrementalSnapshot ? JO.has(null !== (MO = null === (TO = OO.data) || void 0 === TO ? void 0 : TO.source) && void 0 !== MO ? MO : -1) : OO.type === fO.c.Custom && (null === (DO = OO.data) || void 0 === DO ? void 0 : DO.tag) === BO
    }
    const VO = {
        [fO.g.MouseDown]: "mouse",
        [fO.g.TouchStart]: "touch"
      },
      bO = {
        [fO.g.MouseUp]: "mouse",
        [fO.g.TouchEnd]: "touch",
        [fO.g.TouchCancel]: "touch"
      };

    function GO(OO) {
      var DO, MO;
      const TO = OO.data;
      if (OO.type !== fO.c.IncrementalSnapshot || (null === TO || void 0 === TO ? void 0 : TO.source) !== fO.f.MouseInteraction) return null;
      const SO = VO[null !== (DO = TO.type) && void 0 !== DO ? DO : -1],
        HO = null !== SO && void 0 !== SO ? SO : bO[null !== (MO = TO.type) && void 0 !== MO ? MO : -1];
      return void 0 === HO ? null : {
        kind: 1 === TO.pointerType ? "touch" : HO,
        change: void 0 === SO ? -1 : 1
      }
    }

    function nO(OO) {
      var DO;
      return OO.type === fO.c.IncrementalSnapshot && (null === (DO = OO.data) || void 0 === DO ? void 0 : DO.source) === fO.f.Scroll
    }

    function OD(OO, DO, MO) {
      const TO = [],
        SO = {},
        HO = (OO, DO) => {
          const MO = SO[OO];
          void 0 !== MO && (TO.push({
            startMs: MO.sinceMs,
            endMs: Math.min(DO, MO.sinceMs + 6e4)
          }), delete SO[OO])
        };
      let IO = 0;
      const uO = OO => {
        for (; IO < MO.length && MO[IO].startMs <= OO; IO++) HO("mouse", MO[IO].startMs), HO("touch", MO[IO].startMs)
      };
      for (const kO of OO) {
        const OO = DO.toEpoch(kO.timestamp);
        uO(OO);
        for (const DO of ["mouse", "touch"]) void 0 !== SO[DO] && OO - SO[DO].sinceMs > 6e4 && HO(DO, OO);
        if (nO(kO)) HO("touch", OO);
        else {
          const DO = GO(kO),
            MO = null === DO ? void 0 : SO[DO.kind];
          1 === (null === DO || void 0 === DO ? void 0 : DO.change) && void 0 === MO ? SO[DO.kind] = {
            count: 1,
            sinceMs: OO
          } : null !== DO && void 0 !== MO && (MO.count += DO.change, 0 === MO.count && HO(DO.kind, OO))
        }
        vO(kO) && TO.push({
          startMs: OO,
          endMs: OO
        })
      }
      return uO(1 / 0), HO("mouse", 1 / 0), HO("touch", 1 / 0), TO.sort(((OO, DO) => OO.startMs - DO.startMs))
    }

    function DD(OO, DO) {
      const MO = [];
      for (const IO of OO)
        if (IO.type === fO.c.Custom) {
          var TO;
          const OO = null === (TO = IO.data) || void 0 === TO ? void 0 : TO.tag,
            SO = void 0 === OO ? void 0 : tO[OO];
          void 0 !== SO && MO.push({
            kind: SO,
            atMs: DO.toEpoch(IO.timestamp)
          })
        } else if (IO.type === fO.c.Plugin) {
        var SO, HO;
        const OO = IO.data;
        "rrweb/console@1" !== (null === OO || void 0 === OO ? void 0 : OO.plugin) || "error" !== (null === (SO = OO.payload) || void 0 === SO ? void 0 : SO.level) && "assert" !== (null === (HO = OO.payload) || void 0 === HO ? void 0 : HO.level) || MO.push({
          kind: "error",
          atMs: DO.toEpoch(IO.timestamp)
        })
      }
      return MO
    }
    const MD = 3e6;
    class TD {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : MD;
        this.fetchUrls = OO, this.onUrls = DO, this.wallNowMs = MO, this.refreshableAfterMs = TO, this.lastRefreshWallMs = -1 / 0, this.urlsFetchedAtWallMs = void 0, this.inFlight = !1, this.timer = null, this.destroyed = !1, this.urlsFetchedAtWallMs = MO()
      }
      get refreshing() {
        return this.inFlight
      }
      request() {
        if (null === this.fetchUrls || this.destroyed || null !== this.timer || this.inFlight) return;
        if (this.wallNowMs() - this.urlsFetchedAtWallMs < this.refreshableAfterMs) return;
        const OO = this.lastRefreshWallMs + 6e4 - this.wallNowMs();
        OO > 0 ? this.timer = setTimeout((() => {
          this.timer = null, this.request()
        }), OO) : this.start(this.fetchUrls)
      }
      destroy() {
        this.destroyed = !0, null !== this.timer && clearTimeout(this.timer)
      }
      start(OO) {
        this.inFlight = !0;
        const DO = this.wallNowMs();
        this.lastRefreshWallMs = DO;
        let MO = !1;
        OO().then((OO => {
          this.destroyed || (this.urlsFetchedAtWallMs = DO, this.onUrls(OO))
        })).catch((OO => {
          console.error("Failed to refresh the replay's URLs.", OO), MO = !0
        })).finally((() => {
          this.inFlight = !1, MO && this.request()
        }))
      }
    }
    class SD {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : MD;
        this.source = OO, this.description = DO, this.wallNowMs = MO, this.refreshableAfterMs = TO, this.entries = new Map, this.unavailable = new Set, this.inFlight = !1, this.failedFetches = 0, this.retryAtWallMs = -1 / 0, this.destroyed = !1
      }
      reset(OO) {
        this.entries.clear(), this.unavailable.clear(), this.failedFetches = 0, this.retryAtWallMs = -1 / 0;
        const DO = this.wallNowMs();
        for (const MO of OO) this.entries.set(MO.sequence, {
          urls: MO,
          fetchedAtWallMs: DO
        })
      }
      get(OO) {
        const DO = this.getFresh(OO);
        return null !== DO ? DO : null === this.source || this.unavailable.has(OO) || this.failedFetches > 0 ? "failed" : "pending"
      }
      needs(OO) {
        return null === this.getFresh(OO) && !this.unavailable.has(OO)
      }
      request(OO) {
        if (null === this.source || this.inFlight || this.failedFetches >= 3 || this.wallNowMs() < this.retryAtWallMs) return;
        const DO = OO.filter((OO => this.needs(OO)));
        DO.length > 0 && this.fetch(this.source, DO.slice(0, this.source.maxSequences))
      }
      destroy() {
        this.destroyed = !0
      }
      getFresh(OO) {
        const DO = this.entries.get(OO);
        return void 0 === DO ? null : null === this.source || this.wallNowMs() - DO.fetchedAtWallMs < this.refreshableAfterMs ? DO.urls : null
      }
      fetch(OO, DO) {
        this.inFlight = !0;
        const MO = this.wallNowMs();
        OO.load(DO).then((OO => {
          if (this.destroyed) return;
          this.failedFetches = 0;
          const TO = new Set;
          for (const DO of OO) this.entries.set(DO.sequence, {
            urls: DO,
            fetchedAtWallMs: MO
          }), TO.add(DO.sequence);
          for (const MO of DO) TO.has(MO) || (console.warn(`Replay sequence ${MO} has no ${this.description}.`), this.unavailable.add(MO))
        })).catch((OO => {
          console.error(`Failed to fetch the replay's ${this.description}.`, OO), this.failedFetches++, this.retryAtWallMs = this.wallNowMs() + 6e4
        })).finally((() => {
          this.inFlight = !1
        }))
      }
    }
    class HD {
      constructor(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
          HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Date.now,
          IO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : MD;
        this.load = DO, this.onLoaded = MO, this.onFailed = TO, this.chunks = void 0, this.urls = void 0, this.loading = 0, this.merged = ID([]), this.hidden = [], this.destroyed = !1, this.chunks = [...OO].sort(((OO, DO) => OO.startMs - DO.startMs)).map((OO => ({
          chunk: OO,
          status: "idle",
          attempts: 0,
          telemetry: null
        }))), this.urls = new SD(SO, "telemetry URLs", HO, IO), this.urls.reset(aD(OO))
      }
      get telemetry() {
        return this.merged
      }
      get hiddenRanges() {
        return this.hidden
      }
      get loadedCount() {
        return this.chunks.filter((OO => "loaded" === OO.status)).length
      }
      update(OO, DO, MO) {
        if (null === this.load || this.destroyed) return;
        const TO = DO.toPosition(OO),
          SO = DO.toTime(TO - 1e4),
          HO = DO.toTime(TO + 6e4 * Math.max(1, MO)),
          IO = DO.toTime(TO + 12e4 * Math.max(1, MO)),
          uO = this.chunks.filter((OO => "idle" === OO.status && OO.chunk.endMs >= SO && OO.chunk.startMs <= IO)).sort(((DO, MO) => QD(OO, DO.chunk) - QD(OO, MO.chunk)));
        this.urls.request(uO.flatMap((OO => {
          var DO;
          let {
            chunk: MO
          } = OO;
          return null !== (DO = MO.sequence) && void 0 !== DO ? DO : []
        })));
        for (const kO of uO) {
          if (this.loading >= 3) return;
          const OO = kO.chunk.startMs <= HO ? this.getUrl(kO.chunk) : null;
          null !== OO && this.startLoad(kO, OO, this.load)
        }
      }
      replaceUrls(OO) {
        this.urls.reset(aD(OO));
        for (const DO of this.chunks) {
          const MO = OO.find((OO => OO.startMs === DO.chunk.startMs && OO.endMs === DO.chunk.endMs));
          void 0 !== MO && (DO.chunk = MO, "failed" === DO.status && (DO.status = "idle"))
        }
      }
      destroy() {
        this.destroyed = !0, this.urls.destroy()
      }
      getUrl(OO) {
        var DO;
        if (void 0 === OO.sequence) return null !== (DO = OO.url) && void 0 !== DO ? DO : null;
        const MO = this.urls.get(OO.sequence);
        return "string" === typeof MO ? null : MO.url
      }
      startLoad(OO, DO, MO) {
        OO.status = "loading", OO.attempts++, this.loading++, MO(DO).then((DO => {
          this.destroyed || (OO.status = "loaded", OO.telemetry = DO, this.merge(), this.onLoaded())
        })).catch((DO => {
          this.destroyed || (console.error(`Failed to load replay telemetry for ${OO.chunk.startMs}-${OO.chunk.endMs}.`, DO), OO.status = OO.attempts < 2 ? "idle" : "failed", this.onFailed())
        })).finally((() => {
          this.loading--
        }))
      }
      merge() {
        const OO = function(OO) {
          const DO = [];
          let MO = !1;
          for (const TO of OO) {
            const OO = DO.at(-1);
            if (null === TO.telemetry) {
              MO = !1;
              continue
            }
            const SO = uD(TO.telemetry, TO.chunk);
            void 0 !== OO && MO && TO.chunk.startMs <= OO.endMs + 1e3 ? (OO.telemetry.push(SO), OO.endMs = TO.chunk.endMs) : (DO.push({
              telemetry: [SO],
              endMs: TO.chunk.endMs
            }), MO = !0)
          }
          return DO.map((OO => ({
            telemetry: kD(ID(OO.telemetry), OO.endMs),
            endMs: OO.endMs
          })))
        }(this.chunks);
        this.merged = ID(OO.map((OO => OO.telemetry))), this.hidden = OO.flatMap((OO => function(OO, DO) {
          const MO = [];
          let TO = null;
          for (const {
              atMs: SO,
              event: HO
            }
            of OO.events) "hidden" === HO && null === TO ? TO = SO : "visible" === HO && null !== TO && (MO.push({
            startMs: TO,
            endMs: SO
          }), TO = null);
          return null !== TO && MO.push({
            startMs: TO,
            endMs: DO
          }), NO(MO)
        }(OO.telemetry, OO.endMs)))
      }
    }

    function ID(OO) {
      return {
        inputRecorded: OO.some((OO => OO.keys.length > 0)),
        frames: OO.flatMap((OO => OO.frames)),
        states: OO.flatMap((OO => OO.states)),
        events: OO.flatMap((OO => OO.events)),
        actions: OO.flatMap((OO => OO.actions)),
        keys: OO.flatMap((OO => OO.keys))
      }
    }

    function uD(OO, DO) {
      const {
        actions: MO
      } = OO;
      return !OO.inputRecorded || MO.length > 0 && MO[0].atMs <= DO.startMs + 1 ? OO : {
        ...OO,
        actions: [{
          atMs: DO.startMs,
          bits: 0
        }, ...MO]
      }
    }

    function kD(OO, DO) {
      const MO = OO.actions.at(-1);
      return void 0 === MO || 0 === MO.bits ? OO : {
        ...OO,
        actions: [...OO.actions, {
          atMs: DO,
          bits: 0
        }]
      }
    }

    function aD(OO) {
      return OO.flatMap((OO => {
        let {
          sequence: DO,
          url: MO
        } = OO;
        return void 0 === DO || void 0 === MO ? [] : [{
          sequence: DO,
          url: MO
        }]
      }))
    }

    function QD(OO, DO) {
      return OO < DO.startMs ? DO.startMs - OO : OO > DO.endMs ? 2 * (OO - DO.endMs) : 0
    }
    class LD {
      constructor(OO, DO, MO, TO) {
        this.data = OO, this.domClock = DO, this.timeline = MO, this.options = TO, this.telemetry = void 0, this.activity = null, this.markerList = [], this.inactiveRangeList = [], this.videoGapRanges = [], this.telemetry = new HD(OO.telemetryChunks, TO.loadTelemetryChunk, (() => {
          this.rebuild()
        }), TO.onTelemetryFailed, TO.telemetryUrls), this.rebuild()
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
      update(OO, DO) {
        this.telemetry.update(OO, this.timeline, DO)
      }
      replaceTelemetryUrls(OO) {
        this.telemetry.replaceUrls(OO)
      }
      destroy() {
        this.telemetry.destroy()
      }
      isHiddenAt(OO) {
        return this.telemetry.hiddenRanges.some(gD(OO))
      }
      isVideoGapAt(OO) {
        return this.videoGapRanges.some(gD(OO))
      }
      rebuild() {
        const OO = this.telemetry.telemetry,
          DO = this.telemetry.hiddenRanges;
        var MO, TO;
        this.videoGapRanges = oO(OO.frames, this.data.videoSegments, DO), null !== this.activity && (MO = this.activity.hidden, TO = DO, MO.length === TO.length && MO.every(((OO, DO) => OO.startMs === TO[DO].startMs && OO.endMs === TO[DO].endMs))) || (this.activity = {
          hidden: DO,
          nL: OD(this.data.domEvents, this.domClock, DO)
        }), this.inactiveRangeList = function(OO, DO, MO, TO) {
          const SO = [...DO];
          if (OO.length > 0) {
            let DO = MO.startMs;
            for (const HO of [...OO, {
                startMs: MO.endMs,
                endMs: MO.endMs
              }]) {
              const OO = HO.startMs - 1e3;
              OO - DO >= TO && SO.push({
                startMs: DO,
                endMs: OO
              }), DO = Math.max(DO, HO.endMs)
            }
          }
          return NO(SO).filter((OO => OO.endMs - OO.startMs >= TO))
        }(this.activity.nL, DO, this.timeline, this.options.inactivityThresholdMs), this.markerList = function(OO) {
          const {
            timeline: DO
          } = OO;
          return [...DD(OO.domEvents, OO.domClock), ...OO.telemetry.events.filter((OO => {
            let {
              event: DO
            } = OO;
            return "contextLost" === DO
          })).map((OO => {
            let {
              atMs: DO
            } = OO;
            return {
              kind: "graphicsCrash",
              atMs: DO
            }
          })), ...OO.hidden.map((OO => ({
            kind: "hidden",
            atMs: OO.startMs,
            endMs: OO.endMs
          }))), ...OO.extraMarkers].filter((OO => OO.atMs >= DO.startMs && OO.atMs <= DO.endMs && (DO.contains(OO.atMs) || DO.contains(OO.atMs - 1)))).sort(((OO, DO) => OO.atMs - DO.atMs))
        }({
          domEvents: this.data.domEvents,
          domClock: this.domClock,
          telemetry: OO,
          extraMarkers: this.data.markers,
          hidden: DO,
          timeline: this.timeline
        })
      }
    }

    function gD(OO) {
      return DO => OO >= DO.startMs && OO < DO.endMs
    }
    class zD {
      constructor() {
        this.addedAt = new Map, this.settleQueued = !1, this.plugin = {
          handler: (OO, DO, MO) => {
            let {
              replayer: TO
            } = MO;
            this.record(OO), DO && !this.settleQueued && (this.settleQueued = !0, queueMicrotask((() => {
              this.settleQueued = !1, this.settle(TO)
            })))
          }
        }
      }
      settle(OO) {
        const DO = OO.iframe.contentDocument;
        if (null === DO || void 0 === DO || !DO.documentElement.classList.contains("rrweb-paused")) return;
        const MO = OO.getMetaData().startTime + OO.getCurrentTime();
        ! function(OO, DO, MO, TO) {
          for (const SO of OO) {
            const OO = SO.effect,
              HO = MO.get(DO.getId(OO.target)),
              IO = void 0 === HO ? 1 / 0 : TO - HO,
              uO = Math.min(Math.max(IO, Number(SO.currentTime)), Number(OO.getComputedTiming().endTime));
            Number.isFinite(uO) && (SO.currentTime = uO)
          }
        }(DO.getAnimations(), OO.getMirror(), this.addedAt, MO)
      }
      record(OO) {
        if (OO.type === fO.c.FullSnapshot) this.addedAt.clear();
        else if (OO.type === fO.c.IncrementalSnapshot && OO.data.source === fO.f.Mutation) {
          for (const {
              id: DO
            }
            of OO.data.removes) this.addedAt.delete(DO);
          for (const {
              node: DO
            }
            of OO.data.adds) this.addedAt.set(DO.id, OO.timestamp)
        }
      }
    }
    const ED = new Set(["src", "href", "xlink:href", "poster", "data", "background", "lowsrc", "dynsrc", "manifest", "icon", "action", "formaction", "ping", "codebase", "archive", "longdesc", "rr_src", "rr_dataurl"]),
      PD = new Set(["srcset", "imagesrcset"]),
      xD = new Set(["to", "from", "by", "values"]),
      XD = new Set(["srcdoc", "http-equiv", "attributionsrc"]),
      pD = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')\s]*))\s*\)|@import\s*(?:"([^"]*)"|'([^']*)')|"\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^"]*)"|'\s*((?:[a-z][a-z\d+.-]*:|\/\/)[^']*)'/gi,
      wD = /url\(|@import|image-set|\\|["']\s*(?:[a-z][a-z\d+.-]*:|\/\/)/i,
      CD = /\\(?:([\da-f]{1,6})\s?|(.))/gis,
      ZD = /url\(|@import(?!\s*"")|\/\\|\\[/\\]/i,
      KD = /^(?:[a-z][a-z\d+.-]*:|\/\/|\\\\)/i,
      UD = /^data:image\/(?!svg)/i,
      sD = "about:invalid";

    function AD(OO, DO) {
      let {
        hosts: MO
      } = DO, TO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const SO = OO.trim();
      if (/[\\\u0000-\u001f]/.test(SO)) return !1;
      if (!KD.test(SO)) return !0;
      let HO;
      try {
        HO = new URL(SO.startsWith("//") ? `https:${SO}` : SO)
      } catch {
        return !1
      }
      return "data:" === HO.protocol ? TO ? "text/css" !== SO.slice(5).split(/[,;]/)[0].trim().toLowerCase() : UD.test(SO) : "blob:" === HO.protocol || ("http:" === HO.protocol || "https:" === HO.protocol) && MO.some((OO => HO.hostname === OO || HO.hostname.endsWith(`.${OO}`)))
    }

    function RD(OO, DO) {
      return OO.replace(pD, (function(OO) {
        for (var MO = arguments.length, TO = new Array(MO > 1 ? MO - 1 : 0), SO = 1; SO < MO; SO++) TO[SO - 1] = arguments[SO];
        if (AD(TO.slice(0, 7).find((OO => "string" === typeof OO)), DO, !0)) return OO;
        const HO = OO.slice(0, 4).toLowerCase();
        return "url(" === HO ? `url("${sD}")` : "@imp" === HO ? `@import "${sD}"` : `"${sD}"`
      }))
    }

    function jD(OO) {
      return ZD.test(OO.replace(pD, '""'))
    }

    function eD(OO) {
      let DO = "between";
      for (let MO = 0; MO < OO.length; MO++) {
        const TO = OO[MO];
        if ("/" === TO && "*" === OO[MO + 1]) {
          if (MO = OO.indexOf("*/", MO + 2), -1 === MO) return "open";
          MO++, DO = "between"
        } else if ('"' === TO || "'" === TO) {
          for (MO++; MO < OO.length && OO[MO] !== TO && !/[\n\r\f]/.test(OO[MO]); MO++) "\\" === OO[MO] && MO++;
          if (MO >= OO.length) return "open";
          DO = "token"
        } else "\\" === TO ? (MO++, DO = "token") : ";" === TO || "{" === TO || "}" === TO ? DO = "between" : /\s/.test(TO) || (DO = "token")
      }
      return DO
    }

    function yD(OO, DO) {
      const MO = RD(OO, DO);
      if (jD(MO) || "open" === eD(MO)) return "";
      if (!MO.includes("\\")) return MO;
      const TO = function(OO) {
        return OO.replace(CD, ((OO, DO, MO) => void 0 !== DO ? String.fromCodePoint(Math.min(parseInt(DO, 16), 1114111)) : null !== MO && void 0 !== MO ? MO : ""))
      }(MO);
      return RD(TO, DO) !== TO || jD(TO) ? "" : MO
    }

    function iD(OO, DO) {
      const MO = wD.test(OO) ? yD(OO, DO) : OO;
      return MO.split("/* rr_split */").every((OO => "between" === eD(OO))) ? MO : ""
    }

    function YD(OO, DO, MO) {
      if ("string" === typeof DO) {
        const TO = OO.toLowerCase();
        if (XD.has(TO)) return null;
        if (PD.has(TO)) return function(OO, DO) {
          return OO.split(",").every((OO => {
            const MO = OO.trim().split(/\s+/)[0];
            return void 0 === MO || "" === MO || AD(MO, DO)
          }))
        }(DO, MO) ? DO : null;
        if (xD.has(TO)) {
          return DO.split(";").every((OO => AD(OO, MO))) ? YD("", DO, MO) : null
        }
        return ED.has(TO) ? AD(DO, MO) ? DO : null : "_csstext" === TO ? iD(DO, MO) : wD.test(DO) ? yD(DO, MO) : DO
      }
      if (Array.isArray(DO)) return DO.map((OO => YD("", OO, MO)));
      if (null !== DO && "object" === typeof DO) {
        const TO = "style" === OO.toLowerCase(),
          SO = {};
        for (const [OO, IO] of Object.entries(DO)) SO[OO] = YD(TO ? "" : OO, IO, MO);
        const {
          id: HO
        } = SO;
        if ("number" === typeof HO && MO.styleTextIds.has(HO))
          for (const OO of ["textContent", "value"]) {
            const DO = SO[OO];
            "string" === typeof DO && (SO[OO] = iD(DO, MO))
          }
        return SO
      }
      return DO
    }

    function WD(OO, DO) {
      const MO = (OO, TO) => {
        if (null === OO || "object" !== typeof OO) return;
        const SO = OO;
        if (DO(SO, TO), Array.isArray(SO.childNodes))
          for (const DO of SO.childNodes) MO(DO, SO.id)
      };
      for (const TO of OO) {
        const OO = TO.data;
        if (TO.type === fO.c.FullSnapshot) MO(null === OO || void 0 === OO ? void 0 : OO.node, null);
        else if (TO.type === fO.c.IncrementalSnapshot && Array.isArray(null === OO || void 0 === OO ? void 0 : OO.adds))
          for (const DO of OO.adds) MO(null === DO || void 0 === DO ? void 0 : DO.node, null === DO || void 0 === DO ? void 0 : DO.parentId)
      }
    }

    function fD(OO) {
      const DO = new Set,
        MO = [];
      WD(OO, ((OO, TO) => {
        let {
          id: SO,
          tagName: HO
        } = OO;
        "number" === typeof SO && ("string" === typeof HO && "style" === HO.toLowerCase() && DO.add(SO), MO.push({
          id: SO,
          parentId: TO
        }))
      }));
      const TO = new Set;
      for (const {
          id: SO,
          parentId: HO
        }
        of MO) "number" === typeof HO && DO.has(HO) && TO.add(SO);
      return TO
    }
    const ND = {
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
      lD = {
        pointer: ["none", "coarse", "fine"],
        "any-pointer": ["none", "coarse", "fine"],
        hover: ["none", "hover"],
        "any-hover": ["none", "hover"]
      },
      dD = "(min-width: 0px)",
      qD = "(not (min-width: 0px))",
      hD = /@media\b[^{;]*/gi,
      rD = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
      cD = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
      JD = new Set(["_cssText", "rule", "replace", "replaceSync"]);

    function BD(OO) {
      const DO = OO.attributes,
        MO = null === DO || void 0 === DO ? void 0 : DO.rel,
        TO = null === DO || void 0 === DO ? void 0 : DO.href;
      return "link" === OO.tagName && "string" === typeof MO && MO.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof TO ? TO : null
    }

    function mD(OO) {
      const DO = new Map;
      WD(OO, (OO => {
        const MO = BD(OO);
        null !== MO && DO.set(OO.id, MO)
      }));
      const MO = new Map;
      for (const SO of OO) {
        const OO = SO.data;
        if (SO.type === fO.c.IncrementalSnapshot && (null === OO || void 0 === OO ? void 0 : OO.source) === fO.f.Mutation)
          for (const SO of null !== (TO = OO.attributes) && void 0 !== TO ? TO : []) {
            var TO;
            const OO = SO.attributes._cssText,
              HO = DO.get(SO.id);
            "string" !== typeof OO || void 0 === HO || MO.has(HO) || MO.set(HO, OO)
          }
      }
      return MO
    }

    function FD(OO, DO, MO) {
      var TO;
      if ("string" === typeof OO) {
        if (!DO) return OO;
        const TO = function(OO) {
          return OO.replace(cD, "$1-webkit-mask-clip: $3; $2")
        }(OO);
        return null === MO.pointer ? TO : function(OO, DO) {
          return OO.replace(hD, (OO => OO.replace(rD, ((OO, MO, TO) => {
            const SO = MO.toLowerCase(),
              HO = ND[DO][SO];
            if (void 0 === TO) return "none" === HO ? qD : dD;
            const IO = TO.toLowerCase();
            return lD[SO].includes(IO) ? IO === HO ? dD : qD : OO
          }))))
        }(TO, MO.pointer)
      }
      if (Array.isArray(OO)) {
        let DO = !1;
        const TO = OO.map((OO => {
          const TO = FD(OO, !1, MO);
          return DO ||= TO !== OO, TO
        }));
        return DO ? TO : OO
      }
      if (null === OO || "object" !== typeof OO) return OO;
      const SO = function(OO, DO) {
          const MO = OO.attributes,
            TO = BD(OO),
            SO = null !== TO && void 0 === (null === MO || void 0 === MO ? void 0 : MO._cssText) ? DO.sheets.get(TO) : void 0;
          return void 0 === SO ? OO : {
            ...OO,
            attributes: {
              ...MO,
              _cssText: SO
            }
          }
        }(OO, MO),
        {
          id: HO
        } = SO,
        IO = "number" === typeof HO && MO.styleTextIds.has(HO);
      let uO = null;
      for (const [kO, aO] of Object.entries(SO)) {
        const OO = FD(aO, JD.has(kO) || IO && ("textContent" === kO || "value" === kO), MO);
        OO !== aO && (uO ??= {
          ...SO
        }, uO[kO] = OO)
      }
      return null !== (TO = uO) && void 0 !== TO ? TO : SO
    }
    const tD = "brv-styles",
      oD = [".brv-video-layer { position: absolute !important; margin: 0 !important; padding: 0 !important; border: 0 !important; }", ".brv-video-layer { overflow: hidden !important; pointer-events: none !important; background: none !important; transform: none !important; }", ".brv-video { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-video { object-fit: fill !important; visibility: hidden !important; }", ".brv-video.brv-video-shown { visibility: visible !important; }", ".brv-still { position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important; margin: 0 !important; }", ".brv-still { object-fit: fill !important; visibility: hidden !important; max-width: none !important; }", ".brv-still.brv-still-shown { visibility: visible !important; }"],
      vD = `\n.brv-player {\n\t--brv-bg: #22283b;\n\t--brv-panel: #2b3249;\n\t--brv-text: #f2f2f2;\n\t--brv-muted: #a4a4a4;\n\t--brv-accent: #ffb914;\n\t--brv-track: #3c4b68;\n\t--brv-fps: #1dd06d;\n\t--brv-low-fps: #e34f4f;\n\t--brv-inactive: rgba(164, 164, 164, 0.18);\n\t--brv-video-gap: rgba(10, 12, 20, 0.62);\n\t--brv-marker-error: #fc6464;\n\t--brv-marker-death: #6ec1ff;\n\t--brv-marker-note: #fcd373;\n\t--brv-key-press: #a4a4a4;\n\t--brv-key-unbound: #ff5a5a;\n\tdisplay: flex;\n\tflex-direction: column;\n\tmin-height: 0;\n\tbackground: var(--brv-bg);\n\tcolor: var(--brv-text);\n\tfont: inherit;\n\toutline: none;\n\tuser-select: none;\n}\n.brv-player:focus-visible { box-shadow: inset 0 0 0 2px var(--brv-accent); }\n.brv-player:fullscreen { width: 100%; height: 100%; }\n.brv-viewport { position: relative; flex: 1 1 auto; min-height: 12rem; overflow: hidden; background: #000; cursor: pointer; }\n.brv-stage { position: absolute; left: 0; top: 0; transform-origin: 0 0; }\n.brv-stage .replayer-wrapper { position: relative; }\n.brv-stage .replayer-wrapper > iframe { position: relative; z-index: 1; display: block; border: 0; background: transparent; color-scheme: normal; pointer-events: none; }\n.brv-stage .replayer-mouse { position: absolute; z-index: 2; width: 20px; height: 20px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 2l15 11-7 1 4 8-3 1-4-8-5 5z' fill='%23fff' stroke='%23000' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat center / contain; transition: left 0.05s linear, top 0.05s linear; }\n.brv-stage .replayer-mouse.touch-device { width: 48px; height: 48px; margin: -24px 0 0 -24px; background: none; border: 3px solid transparent; border-radius: 50%; }\n.brv-stage .replayer-mouse.touch-device.touch-active { border-color: color-mix(in srgb, var(--brv-accent) 90%, transparent); }\n.brv-stage .replayer-mouse-tail { position: absolute; pointer-events: none; }\n${oD.join("\n")}\n.brv-video-layer { z-index: 0; }\n.brv-stage-video-only .brv-video-layer { inset: 0; }\n.brv-overlay { position: absolute; inset: 0; z-index: 3; display: flex; align-items: center; justify-content: center; padding: 1rem; text-align: center; color: var(--brv-text); background: rgba(0, 0, 0, 0.55); pointer-events: none; }\n.brv-seekbar { position: relative; height: 2.75rem; margin: 0.5rem 0.75rem 0; cursor: pointer; touch-action: none; }\n.brv-seekbar-track { position: absolute; left: 0; right: 0; top: 0; height: 1.75rem; background: var(--brv-track); overflow: hidden; }\n.brv-seekbar-canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.85; }\n.brv-seekbar-video-gap { position: absolute; top: 0; bottom: 0; background: var(--brv-video-gap); box-shadow: inset 0 -2px 0 var(--brv-muted); }\n.brv-seekbar-inactive { position: absolute; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, var(--brv-inactive) 0 4px, transparent 4px 8px); }\n.brv-seekbar-progress { position: absolute; left: 0; top: 0; bottom: 0; width: var(--brv-position, 0); background: color-mix(in srgb, var(--brv-accent) 18%, transparent); pointer-events: none; }\n.brv-seekbar-hover { position: absolute; top: 0; bottom: 0; width: 1px; background: rgba(255, 255, 255, 0.6); pointer-events: none; }\n.brv-seekbar-playhead { position: absolute; left: var(--brv-position, 0); top: -3px; bottom: -3px; width: 3px; margin-left: -1px; background: var(--brv-accent); pointer-events: none; }\n.brv-seekbar-markers { position: absolute; left: 0; right: 0; top: 1.75rem; height: 1rem; }\n.brv-seekbar-with-input { height: 3.25rem; }\n.brv-seekbar-input { position: absolute; left: 0; top: calc(1.75rem + 2px); width: 100%; height: 0.4rem; background: color-mix(in srgb, var(--brv-track) 55%, transparent); }\n.brv-seekbar-with-input .brv-seekbar-markers { top: calc(2.15rem + 4px); }\n.brv-input { position: absolute; right: 0.75rem; bottom: 0.75rem; z-index: 3; display: flex; flex-direction: column; align-items: flex-end; gap: 0.4rem; pointer-events: none; font-size: 0.8rem; }\n.brv-input-slot { display: flex; flex-direction: column; align-items: flex-end; gap: 0.2rem; }\n.brv-input-press { padding: 0.15rem 0.5rem; color: var(--brv-text); background: rgba(0, 0, 0, 0.7); white-space: nowrap; }\n.brv-input-press-unbound { background: color-mix(in srgb, var(--brv-key-unbound) 85%, black); font-weight: bold; }\n.brv-input-devices { display: flex; align-items: flex-end; gap: 0.5rem; padding: 0.4rem; background: rgba(0, 0, 0, 0.7); }\n.brv-keys { display: flex; flex-direction: column; align-items: center; gap: 0.2rem; }\n.brv-keys-row { display: flex; gap: 0.2rem; }\n.brv-key { min-width: 1.6rem; height: 1.6rem; padding: 0 0.3rem; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box; color: var(--brv-muted); border: 1px solid var(--brv-muted); font-size: 0.7rem; }\n.brv-key-wide { min-width: 4.5rem; }\n.brv-key-held { color: #000; background: var(--brv-accent); border-color: var(--brv-accent); }\n.brv-mouse { position: relative; width: 2.4rem; height: 3.4rem; border: 1px solid var(--brv-muted); border-radius: 1.05rem 1.05rem 0.9rem 0.9rem; overflow: hidden; } /* round by design: the mouse's body */\n.brv-mouse-left, .brv-mouse-right { position: absolute; top: 0; width: 50%; height: 45%; box-sizing: border-box; border-bottom: 1px solid var(--brv-muted); }\n.brv-mouse-left { left: 0; border-right: 1px solid var(--brv-muted); }\n.brv-mouse-right { right: 0; }\n.brv-mouse-middle { position: absolute; left: calc(50% - 0.2rem); top: 0.35rem; z-index: 1; width: 0.4rem; height: 0.7rem; box-sizing: border-box; border: 1px solid var(--brv-muted); border-radius: 0.2rem; background: var(--brv-bg); } /* round by design: the scroll wheel */\n.brv-mouse .brv-key-held { background: var(--brv-accent); }\n.brv-marker { position: absolute; top: 2px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--brv-marker-note); }\n.brv-marker-range { margin-left: 0; height: 4px; top: 4px; min-width: 3px; }\n.brv-marker-error, .brv-marker-graphicsCrash { background: var(--brv-marker-error); }\n.brv-marker-death { background: var(--brv-marker-death); }\n.brv-marker-hidden { background: var(--brv-muted); }\n.brv-tooltip { position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); padding: 0.2rem 0.45rem; white-space: nowrap; font-size: 0.75rem; background: rgba(0, 0, 0, 0.85); pointer-events: none; z-index: 4; }\n.brv-chapters { display: flex; gap: 0.35rem; flex-wrap: wrap; margin: 0.25rem 0.75rem 0; }\n.brv-chapter { padding: 0.15rem 0.5rem; font: inherit; font-size: 0.75rem; color: var(--brv-text); background: var(--brv-panel); border: 1px solid transparent; cursor: pointer; }\n.brv-chapter.brv-chapter-current { border-color: var(--brv-accent); }\n.brv-controls { display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap; padding: 0.5rem 0.75rem 0.75rem; }\n.brv-button { display: inline-flex; align-items: center; justify-content: center; gap: 0.3rem; min-width: 2.25rem; height: 2.25rem; padding: 0 0.55rem; font: inherit; font-size: 0.85rem; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-button:hover { filter: brightness(1.2); }\n.brv-button svg { width: 1.1rem; height: 1.1rem; fill: currentColor; }\n.brv-time { font-variant-numeric: tabular-nums; font-size: 0.85rem; color: var(--brv-muted); margin-right: auto; }\n.brv-speed { height: 2.25rem; padding: 0 0.4rem; font: inherit; font-size: 0.85rem; font-variant-numeric: tabular-nums; color: var(--brv-text); background: var(--brv-panel); border: 0; cursor: pointer; }\n.brv-speed:hover { filter: brightness(1.2); }\n.brv-speed option { color: var(--brv-text); background: var(--brv-bg); }\n.brv-switch { display: inline-flex; align-items: center; gap: 0.45rem; height: 2.25rem; padding: 0 0.6rem; font: inherit; font-size: 0.85rem; color: var(--brv-muted); background: transparent; border: 0; cursor: pointer; }\n.brv-switch:hover { color: var(--brv-text); }\n.brv-switch[aria-checked="true"] { color: var(--brv-text); }\n.brv-switch-track { position: relative; width: 1.9rem; height: 1.05rem; background: var(--brv-track); transition: background 0.15s; }\n.brv-switch-track::after { content: ""; position: absolute; top: 2px; left: 2px; width: calc(1.05rem - 4px); height: calc(1.05rem - 4px); background: var(--brv-text); transition: transform 0.15s; }\n.brv-switch[aria-checked="true"] .brv-switch-track { background: var(--brv-accent); }\n.brv-switch[aria-checked="true"] .brv-switch-track::after { transform: translateX(0.85rem); }\n.brv-player button:focus-visible, .brv-speed:focus-visible { outline: 2px solid var(--brv-accent); outline-offset: 1px; }\n`;
    class VD {
      static create(OO, DO, MO, TO, SO, HO, IO, uO) {
        if (!DO.some((OO => OO.type === fO.c.FullSnapshot))) return null;
        const kO = function(OO, DO) {
          const MO = {
            sheets: mD(OO),
            styleTextIds: fD(OO),
            pointer: DO
          };
          return OO.map((OO => {
            if (OO.type !== fO.c.FullSnapshot && OO.type !== fO.c.IncrementalSnapshot) return OO;
            const DO = FD(OO.data, !1, MO);
            return DO === OO.data ? OO : {
              ...OO,
              data: DO
            }
          }))
        }(function(OO, DO) {
          const MO = {
            hosts: DO,
            styleTextIds: fD(OO)
          };
          return OO.map((OO => OO.type === fO.c.Meta ? OO : {
            ...OO,
            data: YD("data", OO.data, MO)
          }))
        }(DO, HO), MO);
        return new VD(OO, kO, TO, SO, IO, uO)
      }
      constructor(OO, DO, MO, TO, SO, HO) {
        var IO, uO, kO, aO;
        this.domClock = MO, this.canvasSelectors = TO, this.videoLayer = SO, this.replayer = void 0, this.pausedAnimations = new zD, this.firstDomMs = void 0, this.lastDomMs = void 0, this.lastCanvasRectMs = -1 / 0, this.lastDomCheckMs = -1 / 0, this.firstDomMs = null !== (IO = null === (uO = DO[0]) || void 0 === uO ? void 0 : uO.timestamp) && void 0 !== IO ? IO : 0, this.lastDomMs = null !== (kO = null === (aO = DO.at(-1)) || void 0 === aO ? void 0 : aO.timestamp) && void 0 !== kO ? kO : 0, this.replayer = new fO.h(DO, {
          root: OO,
          speed: 1,
          skipInactive: !1,
          mouseTail: !1,
          showWarning: !1,
          triggerFocus: !1,
          pauseAnimation: !0,
          plugins: [this.pausedAnimations.plugin],
          insertStyleRules: oD
        }), this.replayer.on("resize", (OO => {
          const {
            width: DO,
            height: MO
          } = OO;
          HO({
            width: DO,
            height: MO
          })
        })), this.replayer.on("fullsnapshot-rebuilded", (() => {
          this.invalidateCanvasRect(), this.pausedAnimations.settle(this.replayer)
        }))
      }
      sync(OO, DO) {
        const MO = this.domOffsetAt(OO);
        DO ? this.replayer.play(MO) : this.replayer.pause(MO), this.lastDomCheckMs = performance.now()
      }
      update(OO, DO, MO) {
        MO - this.lastCanvasRectMs >= 250 && (this.lastCanvasRectMs = MO, this.placeVideoOverCanvas()), DO && MO - this.lastDomCheckMs >= 500 && (this.lastDomCheckMs = MO, this.checkDrift(OO))
      }
      setSpeed(OO) {
        this.replayer.setConfig({
          speed: OO
        })
      }
      invalidateCanvasRect() {
        this.lastCanvasRectMs = -1 / 0
      }
      destroy() {
        this.replayer.destroy()
      }
      domOffsetAt(OO) {
        return Math.max(0, Math.min(this.lastDomMs + 1, this.domClock.toDom(OO)) - this.firstDomMs)
      }
      checkDrift(OO) {
        const DO = this.domOffsetAt(OO);
        DO >= this.lastDomMs - this.firstDomMs || Math.abs(this.replayer.getCurrentTime() - DO) > 400 && this.replayer.play(DO)
      }
      placeVideoOverCanvas() {
        const OO = this.replayer.iframe.contentDocument,
          DO = null === OO ? null : function(OO, DO) {
            for (const MO of DO) {
              const DO = OO.querySelector(MO);
              if (null !== DO) return DO
            }
            return null
          }(OO, this.canvasSelectors),
          MO = this.videoLayer.element;
        null !== DO ? (MO.previousSibling !== DO && DO.after(MO), MO.style.display = "", MO.style.left = `${DO.offsetLeft}px`, MO.style.top = `${DO.offsetTop}px`, MO.style.width = `${DO.offsetWidth}px`, MO.style.height = `${DO.offsetHeight}px`) : MO.style.display = "none"
      }
    }
    const bD = {
      width: 1280,
      height: 720
    };
    class GD {
      constructor(OO, DO) {
        this.root = OO, this.onViewportChanged = DO, this.element = void 0, this.viewport = null, this.resizeObserver = void 0, this.element = document.createElement("div"), this.element.className = "brv-stage", OO.appendChild(this.element), this.resizeObserver = new ResizeObserver((() => {
          this.fit()
        })), this.resizeObserver.observe(OO)
      }
      setViewport(OO) {
        var DO;
        null === OO || OO.width <= 0 || OO.height <= 0 || OO.width === (null === (DO = this.viewport) || void 0 === DO ? void 0 : DO.width) && OO.height === this.viewport.height || (this.viewport = OO, this.element.style.width = `${OO.width}px`, this.element.style.height = `${OO.height}px`, this.onViewportChanged(), this.fit())
      }
      destroy() {
        this.resizeObserver.disconnect(), this.element.remove()
      }
      fit() {
        var OO;
        const DO = null !== (OO = this.viewport) && void 0 !== OO ? OO : bD,
          MO = this.root.getBoundingClientRect(),
          TO = Math.min(MO.width / DO.width, MO.height / DO.height),
          SO = (MO.width - DO.width * TO) / 2,
          HO = (MO.height - DO.height * TO) / 2;
        this.element.style.transform = `translate(${SO}px, ${HO}px) scale(${TO})`
      }
    }
    class nD {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MD;
        this.urls = void 0, this.urls = new SD(OO, "video URLs", DO, MO)
      }
      reset(OO) {
        this.urls.reset(OO.flatMap((OO => {
          var DO;
          return null !== (DO = function(OO) {
            return "url" in OO ? null === OO.url ? null : {
              sequence: OO.sequence,
              url: OO.url
            } : void 0 === OO.partUrls ? null : {
              sequence: OO.sequence,
              partUrls: OO.partUrls
            }
          }(OO)) && void 0 !== DO ? DO : []
        })))
      }
      get(OO) {
        return this.urls.get(OO)
      }
      update(OO, DO, MO) {
        this.urls.request(function(OO, DO, MO, TO) {
          return OO.filter((OO => OO.endMs > DO && OO.startMs < DO + MO && TO(OO.sequence))).map((OO => OO.sequence))
        }(OO, DO, 12e4 * Math.max(1, MO), (OO => this.urls.needs(OO))))
      }
      destroy() {
        this.urls.destroy()
      }
    }
    async function OM(OO, DO, MO) {
      const TO = [];
      let SO = OO.length,
        HO = 0;
      return await Promise.all(Array.from({
        length: Math.min(3, OO.length)
      }, (() => (async () => {
        for (; HO < SO;) {
          const uO = HO++;
          try {
            TO[uO] = await DO(OO[uO], MO)
          } catch (IO) {
            if (MO.aborted) throw IO;
            console.warn(`Replay video part ${uO} failed to load; playing the parts before it.`, IO), SO = Math.min(SO, uO)
          }
        }
      })()))), TO.slice(0, SO)
    }

    function DM(OO) {
      const DO = [];
      let MO = 0;
      for (const QO of OO) DO.push(MO), MO += QO.byteLength;
      let TO = 0;
      const SO = MO => {
          for (; DO[TO] > MO;) TO--;
          for (; TO + 1 < DO.length && DO[TO + 1] <= MO;) TO++;
          return OO[TO][MO - DO[TO]]
        },
        HO = OO => SO(OO) * 2 ** 24 + 65536 * SO(OO + 1) + 256 * SO(OO + 2) + SO(OO + 3);
      let IO = 0,
        uO = !1,
        kO = !1,
        aO = 0;
      for (; IO + 8 <= MO;) {
        const OO = String.fromCharCode(SO(IO + 4), SO(IO + 5), SO(IO + 6), SO(IO + 7));
        let DO = HO(IO);
        if (1 === DO) {
          if (IO + 16 > MO) break;
          DO = HO(IO + 8) * 2 ** 32 + HO(IO + 12)
        } else 0 === DO && (DO = MO - IO);
        if (DO < 8 || IO + DO > MO) break;
        IO += DO, "moov" === OO ? uO = !0 : "moof" === OO ? kO = !0 : "mdat" === OO && kO ? (kO = !1, aO = IO) : !kO && aO > 0 && (aO = IO)
      }
      return uO && aO > 0 ? aO : null
    }
    async function MM(OO, DO) {
      const MO = await fetch(OO, {
        signal: DO
      });
      if (!MO.ok) throw new Error(`HTTP ${MO.status}`);
      return MO.arrayBuffer()
    }
    class TM {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : MM,
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        this.fetchPart = OO, this.capacity = DO, this.blobs = new Map
      }
      get(OO, DO) {
        const MO = SM(OO, DO),
          TO = this.blobs.get(MO);
        return void 0 === TO ? null : (this.remember(MO, TO), TO)
      }
      async load(OO, DO, MO) {
        const TO = await OM(DO, this.fetchPart, MO),
          SO = function(OO) {
            const DO = OO.map((OO => new Uint8Array(OO))),
              MO = DM(DO);
            return null === MO ? null : new Blob(function(OO, DO) {
              const MO = [];
              let TO = DO;
              for (const SO of OO) {
                if (TO <= 0) break;
                MO.push(SO.byteLength <= TO ? SO : SO.subarray(0, TO)), TO -= SO.byteLength
              }
              return MO
            }(DO, MO), {
              type: "video/mp4"
            })
          }(TO);
        return null !== SO && TO.length === DO.length && this.remember(SM(OO, DO.length), SO), SO
      }
      remember(OO, DO) {
        this.blobs.delete(OO), this.blobs.set(OO, DO), this.blobs.size > this.capacity && this.blobs.delete(this.blobs.keys().next().value)
      }
    }

    function SM(OO, DO) {
      return `${OO}/${DO}`
    }

    function HM(OO) {
      const DO = function(OO) {
        return OO.map(((DO, MO) => {
          const TO = OO[MO + 1];
          return void 0 === TO ? DO.endMs : Math.min(DO.endMs, TO.startMs)
        }))
      }(OO);
      return OO.map(((OO, MO) => ({
        ...OO,
        endMs: DO[MO]
      }))).filter((OO => OO.endMs > OO.startMs))
    }

    function IM(OO, DO) {
      let MO = 0,
        TO = OO.length - 1;
      for (; MO <= TO;) {
        const SO = MO + TO >> 1,
          HO = OO[SO];
        if (DO < HO.startMs) TO = SO - 1;
        else {
          if (!(DO >= HO.endMs)) return HO;
          MO = SO + 1
        }
      }
      return null
    }

    function uM(OO, DO) {
      return (DO - OO.startMs) / 1e3
    }

    function kM(OO) {
      return Math.max(.4, .1 * OO)
    }

    function aM(OO) {
      return Math.max(.0625, Math.min(16, OO))
    }
    class QM {
      constructor(OO, DO, MO, TO, SO, HO, IO) {
        this.still = DO, this.clock = MO, this.frameDurationS = TO, this.wallNowMs = SO, this.onLoadFailed = IO, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
          frames: 0,
          sumAbsDriftMs: 0,
          maxAbsDriftMs: 0,
          withinOneFrame: 0,
          seeks: 0
        }, this.failed = new Set, this.segments = void 0, this.segmentUrls = void 0, this.blobs = new TM, this.stillImage = void 0, this.stillShown = !1, this.failedStillUrl = null, this.segments = HM(OO), this.segmentUrls = new nD(HO), this.segmentUrls.reset(this.segments), this.element = document.createElement("div"), this.element.className = "brv-video-layer", this.stillImage = document.createElement("img"), this.stillImage.className = "brv-still", this.stillImage.alt = "", this.stillImage.addEventListener("error", (() => {
          console.warn("Replay still failed to load."), this.failedStillUrl = this.stillImage.getAttribute("src"), this.stillImage.removeAttribute("src"), this.onLoadFailed()
        })), this.element.appendChild(this.stillImage)
      }
      get visible() {
        return null !== this.shown || this.stillShown
      }
      getVideoSizeAt(OO) {
        var DO, MO;
        const TO = null !== (DO = null !== (MO = IM(this.segments, OO)) && void 0 !== MO ? MO : this.segments.find((DO => DO.startMs > OO))) && void 0 !== DO ? DO : this.segments.at(-1);
        return void 0 === TO ? null : {
          width: TO.width,
          height: TO.height
        }
      }
      failedAt(OO) {
        const DO = IM(this.segments, OO);
        return null !== DO && this.failed.has(DO.sequence)
      }
      replaceSegments(OO, DO) {
        for (const MO of this.slots.values()) this.release(MO);
        this.slots.clear(), this.failed.clear(), this.segments = HM(OO), this.segmentUrls.reset(this.segments), this.still = DO
      }
      update(OO) {
        var DO, MO;
        this.segmentUrls.update(this.segments, OO, this.clock.speed);
        const TO = IM(this.segments, OO),
          SO = function(OO, DO) {
            const MO = OO.find((OO => OO.startMs > DO));
            return void 0 === MO ? null : MO.startMs - DO <= ("parts" in MO ? 15e3 : 8e3) ? MO : null
          }(this.segments, OO);
        this.evictExcept([TO, SO, null !== (DO = null === (MO = this.shown) || void 0 === MO ? void 0 : MO.segment) && void 0 !== DO ? DO : null]), null !== SO && this.getSlot(SO), this.showStill(null === TO ? function(OO, DO, MO) {
          if (null === DO) return null;
          const TO = OO.at(-1);
          return void 0 === TO ? MO >= DO.atMs - 1e4 ? DO : null : MO >= TO.endMs && Math.abs(DO.atMs - TO.endMs) <= 1e4 ? DO : null
        }(this.segments, this.still, OO) : null);
        const HO = null === TO ? null : this.getSlot(TO);
        if (null !== HO) {
          this.sync(HO, uM(HO.segment, OO)), HO.video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA && !HO.video.seeking && this.show(HO);
          for (const OO of this.slots.values()) OO === HO || OO.video.paused || OO.video.pause()
        } else {
          null === TO && this.show(null);
          for (const OO of this.slots.values()) OO.video.pause()
        }
      }
      getSyncStats() {
        const {
          frames: OO,
          sumAbsDriftMs: DO,
          maxAbsDriftMs: MO,
          withinOneFrame: TO,
          seeks: SO
        } = this.stats;
        return {
          frames: OO,
          meanAbsDriftMs: 0 === OO ? 0 : DO / OO,
          maxAbsDriftMs: MO,
          withinOneFrame: 0 === OO ? 1 : TO / OO,
          seeks: SO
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
        for (const OO of this.slots.values()) this.release(OO);
        this.slots.clear(), this.segmentUrls.destroy(), this.element.remove()
      }
      sync(OO, DO) {
        const {
          video: MO
        } = OO;
        if (MO.seeking) return;
        const {
          playing: TO,
          speed: SO
        } = this.clock, HO = TO && SO < 16, IO = function(OO) {
          let {
            targetS: DO,
            currentS: MO,
            playing: TO,
            speed: SO,
            frameDurationS: HO
          } = OO;
          const IO = MO - DO;
          if (!TO) return Math.abs(IO) > HO / 2 ? {
            kind: "seek",
            mediaTimeS: DO
          } : {
            kind: "none"
          };
          if (Math.abs(IO) > kM(SO)) return {
            kind: "seek",
            mediaTimeS: DO
          };
          if (Math.abs(IO) < HO / 4) return {
            kind: "rate",
            playbackRate: aM(SO)
          };
          const uO = SO - IO / .5;
          return {
            kind: "rate",
            playbackRate: aM(Math.max(.5 * SO, Math.min(1.5 * SO, uO)))
          }
        }({
          targetS: DO,
          currentS: MO.currentTime,
          playing: HO,
          speed: SO,
          frameDurationS: this.frameDurationS
        });
        if ("seek" === IO.kind) {
          const DO = this.seekLatencyS * SO,
            uO = TO ? HO ? Math.min(DO, kM(SO) / 2) : DO : 0;
          OO.seekStartedWallMs = this.wallNowMs(), this.stats.seeks++, HO && (this.lastSeekWallMs = this.wallNowMs(), this.lastPresented = null), MO.currentTime = Math.max(0, IO.mediaTimeS + uO)
        } else "rate" === IO.kind && Math.abs(MO.playbackRate - IO.playbackRate) > .001 && (MO.playbackRate = IO.playbackRate);
        HO && MO.paused && MO.currentTime < MO.duration ? (MO.playbackRate = aM(SO), MO.play().catch((OO => {
          console.warn("Replay video refused to play.", OO)
        }))) : HO || MO.paused || MO.pause()
      }
      getSlot(OO) {
        const DO = this.slots.get(OO.sequence);
        if (void 0 !== DO) return DO;
        const MO = "parts" in OO ? this.blobs.get(OO.sequence, OO.parts) : null,
          TO = null === MO ? this.segmentUrls.get(OO.sequence) : null;
        if ("pending" === TO) return null;
        if ("failed" === TO) return this.failed.has(OO.sequence) || (console.error(`Replay video segment ${OO.sequence} has no URLs to load.`), this.markFailed(OO)), null;
        const SO = document.createElement("video");
        SO.className = "brv-video", SO.muted = !0, SO.playsInline = !0, SO.preload = "auto", SO.disablePictureInPicture = !0;
        const HO = {
          segment: OO,
          video: SO,
          seekStartedWallMs: null,
          objectUrl: null,
          abort: new AbortController
        };
        return null !== MO ? this.playBlob(HO, MO) : null !== TO && ("url" in TO ? SO.src = TO.url : this.loadParts(HO, TO.partUrls)), SO.addEventListener("seeked", (() => {
          if (null !== HO.seekStartedWallMs) {
            const OO = (this.wallNowMs() - HO.seekStartedWallMs) / 1e3;
            this.seekLatencyS = .7 * this.seekLatencyS + .3 * Math.min(1, OO), HO.seekStartedWallMs = null
          }
        })), SO.addEventListener("loadeddata", (() => {
          this.slots.get(OO.sequence) === HO && this.failed.delete(OO.sequence)
        })), SO.addEventListener("error", (() => {
          this.slots.get(OO.sequence) === HO && (console.error(`Replay video segment ${OO.sequence} failed to load.`, SO.error), this.markFailed(OO))
        })), this.watchFrames(HO), this.element.appendChild(SO), this.slots.set(OO.sequence, HO), HO
      }
      loadParts(OO, DO) {
        this.blobs.load(OO.segment.sequence, DO, OO.abort.signal).then((DO => {
          if (this.slots.get(OO.segment.sequence) === OO) return null === DO ? (console.error(`Replay video segment ${OO.segment.sequence} has no playable parts.`), void this.markFailed(OO.segment)) : void this.playBlob(OO, DO)
        }), (DO => {
          this.slots.get(OO.segment.sequence) === OO && (console.error(`Replay video segment ${OO.segment.sequence} failed to load.`, DO), this.markFailed(OO.segment))
        }))
      }
      playBlob(OO, DO) {
        OO.objectUrl = URL.createObjectURL(DO), OO.video.src = OO.objectUrl
      }
      markFailed(OO) {
        this.failed.add(OO.sequence), this.onLoadFailed()
      }
      showStill(OO) {
        const DO = null !== OO && OO.url !== this.failedStillUrl ? OO : null;
        null !== DO && this.stillImage.getAttribute("src") !== DO.url && (this.stillImage.src = DO.url);
        const MO = null !== DO && this.stillImage.complete && this.stillImage.naturalWidth > 0;
        MO !== this.stillShown && (this.stillImage.classList.toggle("brv-still-shown", MO), this.stillShown = MO)
      }
      show(OO) {
        var DO;
        this.shown !== OO && (null === (DO = this.shown) || void 0 === DO || DO.video.classList.remove("brv-video-shown"), null === OO || void 0 === OO || OO.video.classList.add("brv-video-shown"), this.shown = OO)
      }
      evictExcept(OO) {
        for (const [DO, MO] of this.slots) OO.includes(MO.segment) || (this.release(MO), this.slots.delete(DO))
      }
      release(OO) {
        this.shown === OO && (this.shown = null), OO.abort.abort(), OO.video.pause(), OO.video.removeAttribute("src"), OO.video.load(), OO.video.remove(), null !== OO.objectUrl && URL.revokeObjectURL(OO.objectUrl)
      }
      watchFrames(OO) {
        const {
          video: DO
        } = OO;
        if ("function" !== typeof DO.requestVideoFrameCallback) return;
        const MO = (TO, SO) => {
          if (!this.slots.has(OO.segment.sequence)) return;
          const HO = DO.ownerDocument.defaultView,
            IO = null === HO ? 0 : HO.performance.timeOrigin - performance.timeOrigin,
            uO = uM(OO.segment, this.clock.timeAtWall(SO.expectedDisplayTime + IO)),
            kO = this.lastPresented,
            aO = this.wallNowMs() - this.lastSeekWallMs > 1e3;
          if (null !== kO && kO.slot === OO && aO && this.clock.playing && SO.mediaTime > kO.mediaTimeS) {
            const OO = Math.abs(function(OO, DO, MO) {
              return MO < OO ? 1e3 * (MO - OO) : 1e3 * Math.max(0, MO - DO)
            }(kO.mediaTimeS, SO.mediaTime, kO.clockMediaTimeS));
            this.stats.frames++, this.stats.sumAbsDriftMs += OO, this.stats.maxAbsDriftMs = Math.max(this.stats.maxAbsDriftMs, OO), OO <= 1e3 * this.frameDurationS && this.stats.withinOneFrame++
          }
          this.lastPresented = {
            slot: OO,
            mediaTimeS: SO.mediaTime,
            clockMediaTimeS: uO
          }, DO.requestVideoFrameCallback(MO)
        };
        DO.requestVideoFrameCallback(MO)
      }
    }
    const LM = 1 / 30,
      gM = ["#noa-canvas", "#noa-container"];
    class zM {
      constructor(OO, DO) {
        var MO, TO, SO, HO, IO, uO, kO, aO;
        let QO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.timeline = void 0, this.chapters = void 0, this.lowFps = void 0, this.stage = void 0, this.clock = void 0, this.annotations = void 0, this.videoLayer = void 0, this.domLayer = void 0, this.listeners = new Set, this.skipInactive = !0, this.ended = !1, this.frame = 0, this.lastState = null, this.urlRefresher = void 0, this.fL = () => {
          this.frame = requestAnimationFrame(this.fL);
          const OO = performance.now();
          this.applySkips();
          const DO = this.clock.timeMs();
          this.annotations.update(DO, this.clock.speed), this.videoLayer.update(DO), null === this.domLayer ? this.stage.setViewport(this.videoLayer.getVideoSizeAt(DO)) : this.domLayer.update(DO, this.clock.playing, OO);
          const MO = this.getState();
          (null === this.lastState || function(OO, DO) {
            return Object.keys(OO).some((MO => "positionMs" === MO ? Math.floor(OO.positionMs / 1e3) !== Math.floor(DO.positionMs / 1e3) : OO[MO] !== DO[MO]))
          }(MO, this.lastState)) && this.emitState(MO)
        };
        const LO = () => performance.now();
        this.lowFps = null !== (MO = QO.lowFps) && void 0 !== MO ? MO : 25;
        const gO = new cO(DO.domEvents);
        this.timeline = new lO(DO.windows.length > 0 ? DO.windows : [qO(DO, gO)]), this.chapters = [...DO.chapters].sort(((OO, DO) => OO.startMs - DO.startMs)), this.annotations = new LD(DO, gO, this.timeline, {
          inactivityThresholdMs: null !== (TO = QO.inactivityThresholdMs) && void 0 !== TO ? TO : 1e4,
          loadTelemetryChunk: null !== (SO = QO.loadTelemetryChunk) && void 0 !== SO ? SO : null,
          telemetryUrls: null !== (HO = QO.telemetryUrls) && void 0 !== HO ? HO : null,
          onTelemetryFailed: () => {
            this.urlRefresher.request()
          }
        }), this.urlRefresher = new TD(null !== (IO = QO.refreshUrls) && void 0 !== IO ? IO : null, (OO => {
          this.videoLayer.replaceSegments(dO(OO.videoSegments), OO.still), this.videoLayer.noteClockJump(), this.annotations.replaceTelemetryUrls(OO.telemetryChunks)
        })), this.clock = new hO(this.timeline.startMs, LO), this.stage = new GD(OO, (() => {
          var OO;
          null === (OO = this.domLayer) || void 0 === OO || OO.invalidateCanvasRect()
        })), this.videoLayer = new QM(dO(DO.videoSegments), DO.still, this.clock, LM, LO, null !== (uO = QO.segmentUrls) && void 0 !== uO ? uO : null, (() => {
          this.urlRefresher.request()
        })), this.domLayer = VD.create(this.stage.element, DO.domEvents, DO.recordedPointer, gO, null !== (kO = QO.canvasSelectors) && void 0 !== kO ? kO : gM, null !== (aO = QO.resourceHosts) && void 0 !== aO ? aO : [], this.videoLayer, (OO => {
          this.stage.setViewport(OO)
        })), null === this.domLayer && (this.stage.element.classList.add("brv-stage-video-only"), this.stage.element.appendChild(this.videoLayer.element)), this.syncDom(), this.fL()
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
      subscribe(OO) {
        return this.listeners.add(OO), OO(this.getState()), () => {
          this.listeners.delete(OO)
        }
      }
      getState() {
        const OO = this.clock.timeMs();
        return {
          positionMs: this.timeline.toPosition(OO),
          durationMs: this.timeline.durationMs,
          playing: this.clock.playing,
          speed: this.clock.speed,
          skipInactive: this.skipInactive,
          ended: this.ended,
          notice: this.getNotice(OO),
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
      seekToPosition(OO) {
        this.seekToTime(this.timeline.toTime(OO))
      }
      seekBy(OO) {
        this.seekToPosition(this.timeline.toPosition(this.clock.timeMs()) + OO)
      }
      stepFrame(OO) {
        this.clock.pause(), this.seekBy(OO * LM * 1e3)
      }
      setSpeed(OO) {
        var DO;
        this.clock.setSpeed(OO), null === (DO = this.domLayer) || void 0 === DO || DO.setSpeed(OO), this.emit()
      }
      setSkipInactive(OO) {
        this.skipInactive = OO, this.emit()
      }
      goToChapter(OO) {
        const DO = this.clock.timeMs(),
          MO = 1 === OO ? this.chapters.find((OO => OO.startMs > DO + 500)) : this.chapters.findLast((OO => OO.startMs < DO - 2e3));
        void 0 !== MO && this.seekToTime(MO.startMs)
      }
      destroy() {
        var OO;
        cancelAnimationFrame(this.frame), this.urlRefresher.destroy(), this.annotations.destroy(), null === (OO = this.domLayer) || void 0 === OO || OO.destroy(), this.videoLayer.destroy(), this.stage.destroy(), this.listeners.clear()
      }
      getNotice(OO) {
        return this.annotations.isHiddenAt(OO) ? "tabHidden" : this.videoLayer.failedAt(OO) && !this.urlRefresher.refreshing ? "videoFailed" : null !== this.domLayer || this.videoLayer.visible ? this.annotations.isVideoGapAt(OO) ? "videoGap" : null : "nothingToShow"
      }
      applySkips() {
        var OO;
        if (!this.clock.playing) return;
        const DO = this.clock.timeMs(),
          MO = this.timeline.nextPlayableTime(DO);
        if (null === MO) return this.clock.pause(), this.clock.seek(this.timeline.endMs), this.ended = !0, this.syncDom(), void this.emit();
        const TO = this.skipInactive ? this.annotations.inactiveRanges.find((OO => MO >= OO.startMs && MO < OO.endMs - 500)) : void 0,
          SO = null !== (OO = null === TO || void 0 === TO ? void 0 : TO.endMs) && void 0 !== OO ? OO : MO;
        SO !== DO && this.seekToTime(SO)
      }
      seekToTime(OO) {
        this.ended = !1, this.clock.seek(Math.max(this.timeline.startMs, Math.min(this.timeline.endMs, OO))), this.videoLayer.noteClockJump(), this.syncDom(), this.emit()
      }
      syncDom() {
        var OO;
        null === (OO = this.domLayer) || void 0 === OO || OO.sync(this.clock.timeMs(), this.clock.playing)
      }
      emit() {
        this.emitState(this.getState())
      }
      emitState(OO) {
        this.lastState = OO;
        for (const DO of this.listeners) DO(OO)
      }
    }
    const EM = 2500,
      PM = 5;

    function xM(OO) {
      let {
        label: DO,
        held: MO,
        wide: TO = !1
      } = OO;
      return (0, xO.jsx)("span", {
        className: `brv-key${MO?" brv-key-held":""}${TO?" brv-key-wide":""}`,
        children: DO
      })
    }
    const XM = [{
      action: "primary",
      className: "brv-mouse-left"
    }, {
      action: "middle",
      className: "brv-mouse-middle"
    }, {
      action: "secondary",
      className: "brv-mouse-right"
    }];

    function pM(OO) {
      const [DO, MO] = (0, TO.useState)({
        bits: 0,
        presses: []
      });
      return (0, TO.useEffect)((() => {
        let DO = 0,
          TO = "";
        const SO = () => {
          DO = requestAnimationFrame(SO);
          const HO = OO.timeline.toTime(OO.getPositionMs()),
            {
              actions: IO,
              keys: uO
            } = OO.input,
            gO = function(OO, DO) {
              const MO = aO(OO, DO);
              return MO < 0 ? 0 : OO[MO].bits
            }(IO, HO),
            zO = function(OO, DO, MO, TO) {
              const SO = Math.floor(DO / MO) * MO,
                HO = new Map;
              for (let IO = aO(OO, SO + MO); IO >= 0 && OO[IO].atMs >= SO; IO--) {
                const DO = OO[IO];
                if (!DO.down || !DO.inPlay || DO.atMs === SO + MO) continue;
                const TO = {
                    code: DO.code,
                    unbound: kO(DO)
                  },
                  uO = QO(TO),
                  aO = HO.get(uO);
                void 0 === aO ? HO.set(uO, {
                  key: TO,
                  presses: 1
                }) : aO.presses++
              }
              return [...HO].sort(((OO, DO) => LO([OO[0], OO[1].presses], [DO[0], DO[1].presses]))).slice(0, TO).map((OO => {
                let [, {
                  key: DO
                }] = OO;
                return DO
              }))
            }(uO, HO, EM, PM),
            EO = `${gO};${zO.map((OO=>QO(OO))).join(",")}`;
          EO !== TO && (TO = EO, MO({
            bits: gO,
            presses: zO
          }))
        };
        return SO(), () => {
          cancelAnimationFrame(DO)
        }
      }), [OO]), DO
    }

    function wM(OO) {
      let {
        controller: DO,
        labels: MO
      } = OO;
      const {
        bits: TO,
        presses: SO
      } = pM(DO), HO = OO => function(OO, DO) {
        return 0 !== (OO & 1 << IO.indexOf(DO))
      }(TO, OO);
      return (0, xO.jsxs)("div", {
        className: "brv-input",
        "aria-hidden": !0,
        children: [(0, xO.jsx)("div", {
          className: "brv-input-slot",
          children: SO.map((OO => {
            const DO = zO(OO.code);
            return (0, xO.jsx)("span", {
              className: OO.unbound ? "brv-input-press brv-input-press-unbound" : "brv-input-press",
              children: OO.unbound ? MO.unboundKey(DO) : DO
            }, QO(OO))
          }))
        }), (0, xO.jsxs)("div", {
          className: "brv-input-devices",
          children: [(0, xO.jsxs)("div", {
            className: "brv-keys",
            children: [(0, xO.jsx)("div", {
              className: "brv-keys-row",
              children: (0, xO.jsx)(xM, {
                label: "W",
                held: HO("forward")
              })
            }), (0, xO.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, xO.jsx)(xM, {
                label: "A",
                held: HO("left")
              }), (0, xO.jsx)(xM, {
                label: "S",
                held: HO("backward")
              }), (0, xO.jsx)(xM, {
                label: "D",
                held: HO("right")
              })]
            }), (0, xO.jsxs)("div", {
              className: "brv-keys-row",
              children: [(0, xO.jsx)(xM, {
                label: "Shift",
                held: HO("sprint")
              }), (0, xO.jsx)(xM, {
                label: "Ctrl",
                held: HO("crouch")
              }), (0, xO.jsx)(xM, {
                label: "Space",
                held: HO("jump"),
                wide: !0
              })]
            })]
          }), (0, xO.jsx)("div", {
            className: "brv-mouse",
            children: XM.map((OO => {
              let {
                action: DO,
                className: MO
              } = OO;
              return (0, xO.jsx)("span", {
                className: `${MO}${HO(DO)?" brv-key-held":""}`
              }, DO)
            }))
          })]
        })]
      })
    }
    const CM = {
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
      fps: OO => `${OO} FPS`,
      keys: "Keys",
      unboundKey: OO => `${OO} does nothing here`,
      unboundKeys: OO => `${OO} did nothing`
    };

    function ZM(OO) {
      let {
        path: DO
      } = OO;
      return (0, xO.jsx)("svg", {
        viewBox: "0 0 24 24",
        "aria-hidden": !0,
        children: (0, xO.jsx)("path", {
          d: DO
        })
      })
    }
    const KM = {
      play: "M7 4v16l13-8z",
      pause: "M6 4h4v16H6zm8 0h4v16h-4z",
      fullscreen: "M4 4h6v2H6v4H4zm10 0h6v6h-2V6h-4zM4 14h2v4h4v2H4zm14 0h2v6h-6v-2h4z"
    };

    function UM(OO) {
      let {
        label: DO,
        onClick: MO,
        children: TO
      } = OO;
      return (0, xO.jsx)("button", {
        type: "button",
        className: "brv-button",
        title: DO,
        "aria-label": DO,
        onClick: MO,
        children: TO
      })
    }

    function sM(OO) {
      if (!document.fullscreenEnabled) return;
      (document.fullscreenElement === OO ? document.exitFullscreen() : OO.requestFullscreen()).catch((OO => {
        console.warn("Couldn't toggle fullscreen.", OO)
      }))
    }

    function AM(OO) {
      let {
        data: DO,
        className: MO,
        autoPlay: SO = !1,
        options: HO,
        labels: IO = CM,
        onController: uO
      } = OO;
      const kO = (0, TO.useRef)(null),
        aO = (0, TO.useRef)(null),
        QO = (0, TO.useRef)(HO);
      QO.current = HO;
      const LO = (0, TO.useRef)(SO);
      LO.current = SO;
      const gO = (0, TO.useRef)(uO);
      gO.current = uO;
      const [zO, EO] = (0, TO.useState)(null), [PO, XO] = (0, TO.useState)(null), [wO, CO] = (0, TO.useState)(!0), ZO = () => {
        CO((OO => !OO))
      };
      (0, TO.useEffect)((() => {
        var OO;
        ! function(OO) {
          if (null !== OO.getElementById(tD)) return;
          const DO = OO.createElement("style");
          DO.id = tD, DO.textContent = vD, OO.head.appendChild(DO)
        }(document);
        const MO = new zM(kO.current, DO, QO.current),
          TO = MO.subscribe(XO);
        return EO(MO), null === (OO = gO.current) || void 0 === OO || OO.call(gO, MO), LO.current && MO.play(), aO.current.focus({
          preventScroll: !0
        }), () => {
          var OO;
          TO(), MO.destroy(), null === (OO = gO.current) || void 0 === OO || OO.call(gO, null)
        }
      }), [DO]);
      const UO = null !== zO && zO.input.inputRecorded,
        sO = null === zO || null === PO ? void 0 : zO.chapters.findLast((OO => zO.timeline.toPosition(OO.startMs) <= PO.positionMs));
      return (0, xO.jsxs)("div", {
        ref: aO,
        className: void 0 === MO ? "brv-player" : `brv-player ${MO}`,
        tabIndex: 0,
        onKeyDown: OO => {
          if (OO.target instanceof HTMLSelectElement) return;
          if (" " === OO.key && OO.target !== OO.currentTarget && OO.target instanceof HTMLButtonElement) return;
          const DO = function(OO) {
            let {
              key: DO,
              shiftKey: MO,
              ctrlKey: TO,
              metaKey: SO,
              altKey: HO
            } = OO;
            if (TO || SO || HO) return null;
            const IO = Number(DO) - 1;
            if (/^[1-9]$/.test(DO) && IO < WO.length) return {
              type: "setSpeed",
              speed: WO[IO]
            };
            switch (DO.toLowerCase()) {
              case " ":
              case "k":
                return {
                  type: "togglePlay"
                };
              case "arrowleft":
                return {
                  type: "seekBy", deltaMs: MO ? -1e3 : -5e3
                };
              case "arrowright":
                return {
                  type: "seekBy", deltaMs: MO ? 1e3 : 5e3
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
                  type: "chapter", direction: MO ? -1 : 1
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
          }(OO);
          null !== DO && null !== zO && null !== PO && (OO.preventDefault(), function(OO, DO, MO, TO) {
            switch (DO.type) {
              case "togglePlay":
                OO.togglePlay();
                break;
              case "seekBy":
                OO.seekBy(DO.deltaMs);
                break;
              case "stepFrame":
                OO.stepFrame(DO.direction);
                break;
              case "setSpeed":
                OO.setSpeed(DO.speed);
                break;
              case "chapter":
                OO.goToChapter(DO.direction);
                break;
              case "toggleSkipInactive":
                OO.setSkipInactive(!MO.skipInactive);
                break;
              case "toggleFullscreen":
                sM(TO.root);
                break;
              case "toggleKeys":
                TO.toggleKeys()
            }
          }(zO, DO, PO, {
            root: OO.currentTarget,
            toggleKeys: ZO
          }))
        },
        children: [(0, xO.jsxs)("div", {
          ref: kO,
          className: "brv-viewport",
          onClick: () => {
            null === zO || void 0 === zO || zO.togglePlay()
          },
          children: [null !== PO && null !== PO.notice && (0, xO.jsx)("div", {
            className: "brv-overlay",
            children: IO[PO.notice]
          }), null !== zO && wO && UO && (0, xO.jsx)(wM, {
            controller: zO,
            labels: IO
          })]
        }), null !== zO && null !== PO && (0, xO.jsxs)(xO.Fragment, {
          children: [(0, xO.jsx)(KO, {
            controller: zO,
            frames: zO.frames,
            input: zO.input,
            markers: zO.markers,
            inactiveRanges: zO.inactiveRanges,
            videoGaps: zO.videoGaps,
            labels: IO
          }), zO.chapters.length > 1 && (0, xO.jsx)("div", {
            className: "brv-chapters",
            children: zO.chapters.map((OO => (0, xO.jsxs)("button", {
              type: "button",
              className: OO === sO ? "brv-chapter brv-chapter-current" : "brv-chapter",
              onClick: () => {
                zO.seekToPosition(zO.timeline.toPosition(OO.startMs))
              },
              children: [OO.label, " \xb7 ", pO(OO.endMs - OO.startMs)]
            }, OO.startMs)))
          }), (0, xO.jsxs)("div", {
            className: "brv-controls",
            children: [(0, xO.jsx)(UM, {
              label: PO.playing ? IO.pause : IO.play,
              onClick: () => {
                zO.togglePlay()
              },
              children: (0, xO.jsx)(ZM, {
                path: PO.playing ? KM.pause : KM.play
              })
            }), (0, xO.jsxs)("span", {
              className: "brv-time",
              children: [pO(PO.positionMs), " / ", pO(PO.durationMs)]
            }), (0, xO.jsx)("select", {
              className: "brv-speed",
              value: PO.speed,
              title: `${IO.speed} (1-${WO.length})`,
              "aria-label": IO.speed,
              onChange: OO => {
                zO.setSpeed(Number(OO.target.value))
              },
              children: WO.map((OO => (0, xO.jsxs)("option", {
                value: OO,
                children: [OO, "x"]
              }, OO)))
            }), (0, xO.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": PO.skipInactive,
              title: `${IO.skipInactive} (S)`,
              onClick: () => {
                zO.setSkipInactive(!PO.skipInactive)
              },
              children: [(0, xO.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), IO.skipInactive]
            }), UO && (0, xO.jsxs)("button", {
              type: "button",
              role: "switch",
              className: "brv-switch",
              "aria-checked": wO,
              title: `${IO.keys} (I)`,
              onClick: ZO,
              children: [(0, xO.jsx)("span", {
                className: "brv-switch-track",
                "aria-hidden": !0
              }), IO.keys]
            }), document.fullscreenEnabled && (0, xO.jsx)(UM, {
              label: IO.fullscreen,
              onClick: () => {
                sM(aO.current)
              },
              children: (0, xO.jsx)(ZM, {
                path: KM.fullscreen
              })
            })]
          })]
        })]
      })
    }
    var RM = MO(7966);
    const jM = ["bloxd.io", window.location.hostname];

    function eM(OO) {
      let {
        gameAnalyticsId: DO,
        recordingId: MO,
        userContext: SO,
        autoPlay: HO
      } = OO;
      const {
        t: IO
      } = (0, sO.E)(), [uO, kO] = (0, TO.useState)({
        status: "loading"
      }), [aO, QO] = (0, TO.useState)(0), LO = (0, TO.useMemo)((() => function(OO) {
        return {
          play: OO("studio:replayPlay"),
          pause: OO("studio:replayPause"),
          speed: OO("studio:replaySpeed"),
          skipInactive: OO("studio:replaySkipIdle"),
          fullscreen: OO("studio:replayFullscreen"),
          tabHidden: OO("studio:replayTabHidden"),
          videoFailed: OO("studio:replayVideoFailed"),
          nothingToShow: OO("studio:replayNothingToShow"),
          videoGap: OO("studio:replayVideoGap"),
          error: OO("general:error"),
          graphicsCrash: OO("studio:replayMarkerGraphicsCrash"),
          death: OO("studio:replayMarkerDeath"),
          fps: DO => OO("studio:replayFps", {
            fps: DO
          }),
          keys: OO("studio:replayKeys"),
          unboundKey: DO => OO("studio:replayUnboundKey", {
            key: DO
          }),
          unboundKeys: DO => OO("studio:replayUnboundKeys", {
            keys: DO
          })
        }
      }(IO)), [IO]), gO = (0, TO.useMemo)((() => ({
        resourceHosts: jM,
        loadTelemetryChunk: yO.y,
        refreshUrls: async () => (0, yO.r)(await RM.b.getReplay(SO, DO, MO)),
        segmentUrls: {
          load: async OO => (await RM.b.getReplaySegmentUrls(SO, DO, MO, OO, [])).videoSegments,
          maxSequences: YO.b
        },
        telemetryUrls: {
          load: async OO => (await RM.b.getReplaySegmentUrls(SO, DO, MO, [], OO)).telemetrySegments,
          maxSequences: YO.g
        }
      })), [DO, MO]);
      return (0, TO.useEffect)((() => {
        let OO = !1;
        return kO({
          status: "loading"
        }), (0, yO.B)({
          getReplay: () => RM.b.getReplay(SO, DO, MO),
          loadDomEvents: yO.x,
          onPreparing: () => {
            kO({
              status: "preparing"
            })
          },
          wait: OO => new Promise((DO => {
            setTimeout(DO, OO)
          })),
          isCancelled: () => OO
        }).then((DO => {
          if (!OO && null !== DO) {
            const OO = (0, yO.u)(DO.replay, DO.domEvents, (OO => IO("studio:replayVisit", {
              number: OO
            })));
            kO({
              status: "loaded",
              value: OO
            })
          }
        })).catch((DO => {
          console.error("Failed to load studio replay", DO), OO || kO({
            status: "error",
            message: (0, yO.k)(DO, IO("studio:replayLoadFailed"))
          })
        })), () => {
          OO = !0
        }
      }), [DO, MO, aO]), "loading" === uO.status ? (0, xO.jsx)("div", {
        className: "StudioReplaysMessage",
        children: (0, xO.jsx)(RO.c, {})
      }) : "preparing" === uO.status ? (0, xO.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [(0, xO.jsx)(RO.c, {}), IO("studio:replayPreparing")]
      }) : "error" === uO.status ? (0, xO.jsxs)("div", {
        className: "StudioReplaysMessage",
        children: [uO.message, (0, xO.jsx)(jO.X, {
          onClick: () => {
            QO((OO => OO + 1))
          },
          children: IO("general:tryAgain")
        })]
      }) : (0, xO.jsx)(AM, {
        className: "StudioReplayPlayer",
        data: uO.value,
        labels: LO,
        options: gO,
        autoPlay: HO || aO > 0
      })
    }

    function yM(OO) {
      let {
        onPlay: DO
      } = OO;
      const {
        t: MO
      } = (0, sO.E)();
      return (0, xO.jsx)("button", {
        type: "button",
        className: "StudioReplayPlaceholder",
        "aria-label": MO("general:play"),
        onClick: DO,
        children: (0, xO.jsx)("span", {
          className: "StudioReplayPlaceholderPlay",
          children: (0, xO.jsx)(eO.b, {
            name: "play"
          })
        })
      })
    }
    var iM = MO(1564);
    const YM = yO.O.replay,
      WM = yO.O.filters,
      fM = yO.O.endedAt,
      NM = {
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
      lM = {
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

    function dM(OO) {
      let {
        item: DO,
        selected: MO,
        onSelect: TO
      } = OO;
      const {
        t: SO
      } = (0, sO.E)(), IO = (0, yO.n)(DO);
      return (0, xO.jsxs)("button", {
        type: "button",
        className: HO()("StudioReplayListItem", {
          StudioReplayListItemSelected: MO
        }),
        onClick: TO,
        children: [(0, xO.jsxs)("div", {
          className: "StudioReplayListItemTop",
          children: [(0, xO.jsx)("span", {
            children: (0, yO.i)(DO.startedAtMs)
          }), (0, xO.jsx)("span", {
            className: "StudioReplayListItemDuration",
            children: pO(DO.inGameDurationMs)
          })]
        }), IO.length > 0 && (0, xO.jsx)("div", {
          className: "StudioReplayListItemTags",
          children: IO.map((OO => (0, xO.jsx)("span", {
            className: HO()("StudioReplayTag", `StudioReplayTag-${OO}`),
            children: SO(lM[OO])
          }, OO)))
        })]
      })
    }

    function qM(OO) {
      let {
        gameAnalyticsId: DO,
        userContext: MO,
        availability: TO
      } = OO;
      const {
        t: SO
      } = (0, sO.E)();
      return "on" === TO ? (0, xO.jsx)(hM, {
        gameAnalyticsId: DO,
        userContext: MO
      }) : "failed" === TO ? (0, xO.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, xO.jsx)(eO.b, {
          name: "face-dizzy"
        }), SO("studio:replaysStartFailed"), (0, xO.jsx)(jO.X, {
          onClick: () => {
            UO.c.startNow()
          },
          children: SO("general:tryAgain")
        })]
      }) : (0, xO.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, xO.jsx)(RO.c, {})
      })
    }

    function hM(OO) {
      var DO, MO;
      let {
        gameAnalyticsId: SO,
        userContext: IO
      } = OO;
      const {
        t: uO
      } = (0, sO.E)(), kO = function(OO, DO) {
        const {
          t: MO
        } = (0, sO.E)(), [SO, HO] = (0, TO.useState)({
          status: "loading"
        });
        return (0, TO.useEffect)((() => {
          let TO = !1;
          return HO({
            status: "loading"
          }), RM.b.listReplays(DO, OO).then((OO => {
            TO || HO({
              status: "loaded",
              value: OO
            })
          })).catch((OO => {
            console.error("Failed to list studio replays", OO), TO || HO({
              status: "error",
              message: (0, yO.k)(OO, MO("studio:replaysLoadFailed"))
            })
          })), () => {
            TO = !0
          }
        }), [OO]), SO
      }(SO, IO), [aO, QO] = (0, AO.j)(), LO = (0, yO.K)(aO.get(WM)), gO = (0, yO.I)(aO.get(fM)), zO = aO.get(YM), EO = "loaded" === kO.status ? (0, yO.b)(kO.value.recordings, LO, gO) : [], PO = "loaded" === kO.status ? (0, yO.P)(kO.value.recordings, EO, zO) : [], XO = null !== (DO = null !== zO && void 0 !== zO ? zO : null === (MO = PO[0]) || void 0 === MO ? void 0 : MO.recordingId) && void 0 !== DO ? DO : null, [pO, wO] = (0, TO.useState)(zO), [CO, ZO] = (0, TO.useState)(!1), KO = (0, TO.useRef)(null), UO = (0, TO.useRef)(null !== zO), YO = (0, TO.useRef)(null);

      function WO(OO) {
        OO === pO && OO === XO || (YO.current = null, UO.current = !0, ZO(!0), wO(OO), QO((DO => {
          (0, AO.g)(DO, YM, OO)
        }), {
          push: !0
        }))
      }

      function fO(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        XO !== pO && (YO.current = XO), QO((MO => {
          (0, AO.g)(MO, YM, XO), (0, AO.g)(MO, WM, (0, yO.e)(OO)), DO && (0, AO.g)(MO, fM, null)
        }))
      }
      if ((0, TO.useEffect)((() => {
          null !== zO && zO !== YO.current && wO(zO)
        }), [zO]), (0, TO.useEffect)((() => {
          UO.current && null !== KO.current && (UO.current = !1, KO.current.scrollIntoView({
            block: "nearest",
            behavior: "smooth"
          }))
        }), [pO, kO.status]), "loading" === kO.status) return (0, xO.jsx)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: (0, xO.jsx)(RO.c, {})
      });
      if ("error" === kO.status) return (0, xO.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, xO.jsx)(eO.b, {
          name: "face-dizzy"
        }), kO.message]
      });
      const {
        recordings: NO,
        dailyQuota: lO
      } = kO.value;
      if (0 === NO.length) return (0, xO.jsxs)("div", {
        className: "StudioReplaysTab StudioReplaysMessage",
        children: [(0, xO.jsx)(eO.b, {
          name: "video"
        }), uO(0 === lO ? "studio:replaysOff" : "studio:replaysEmpty")]
      });
      const dO = yO.N.filter((OO => NO.some((DO => (0, yO.E)(DO, OO))))),
        qO = XO !== pO;
      return (0, xO.jsxs)("div", {
        className: "StudioReplaysTab",
        children: [(0, xO.jsxs)("div", {
          className: "StudioReplaysToolbar",
          children: [null !== gO && (0, xO.jsxs)(jO.X, {
            active: !0,
            onClick: () => {
              fO(LO, !0)
            },
            children: [uO("studio:replaysFilterEndedAt", {
              minutes: (0, iO.v)(gO.minute, gO.orLonger ? gO.minute : 1 / 0)
            }), (0, xO.jsx)(eO.b, {
              name: "xmark"
            })]
          }), dO.map((OO => (0, xO.jsx)(jO.X, {
            active: LO.includes(OO),
            onClick: () => {
              ! function(OO) {
                fO(LO.includes(OO) ? LO.filter((DO => DO !== OO)) : [...LO, OO])
              }(OO)
            },
            children: uO(NM[OO])
          }, OO))), lO > 0 && (0, xO.jsx)("span", {
            className: "StudioReplaysQuota",
            children: uO("studio:replaysQuota", {
              count: lO
            })
          })]
        }), (0, xO.jsxs)("div", {
          className: "StudioReplaysBody",
          children: [(0, xO.jsxs)("div", {
            className: "StudioReplaysList",
            children: [0 === EO.length && (0, xO.jsxs)("div", {
              className: "StudioReplaysListEmpty",
              children: [uO("studio:replaysNoMatch"), (0, xO.jsx)(jO.X, {
                onClick: () => {
                  fO([], !0)
                },
                children: uO("studio:replaysClearFilters")
              })]
            }), PO.map((OO => (0, xO.jsx)(dM, {
              item: OO,
              selected: OO.recordingId === XO,
              onSelect: () => {
                WO(OO.recordingId)
              }
            }, OO.recordingId)))]
          }), null !== XO && (0, xO.jsxs)(iM.b, {
            level: 2,
            surface: "page",
            ref: KO,
            className: HO()("StudioReplayViewer", {
              StudioReplayViewerWaiting: qO
            }),
            children: [!qO && (0, xO.jsx)(eM, {
              gameAnalyticsId: SO,
              recordingId: XO,
              userContext: IO,
              autoPlay: CO
            }, XO), qO && (0, xO.jsx)(yM, {
              onPlay: () => {
                WO(XO)
              }
            })]
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);