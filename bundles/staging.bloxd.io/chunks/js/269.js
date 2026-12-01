export const id = 269;
export const ids = [269];
export const modules = {
  41452: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      h: () => Kr
    });
    var pr = tr(3034);
    let sr = null;

    function Kr(rr) {
      return null !== sr && rr === sr
    }

    function Cr() {
      this.Q_ = !1, this.stopPropagation = !1, this.U_ = !1, this.disabled = !1
    }
    class br {
      constructor(rr, Lr) {
        this.version = "0.7.0";
        var tr = Object.assign({}, new Cr, Lr || {});
        this.element = rr || document, this.Q_ = !!tr.Q_, this.stopPropagation = !!tr.stopPropagation, this.U_ = !!tr.U_, this.disabled = !!tr.disabled, this.filterEvents = (rr, Lr) => !0, this.ignoreEvent = rr => !1, this.down = new pr.EventEmitter, this.up = new pr.EventEmitter, this.state = {}, this.K9 = {
          dx: 0,
          dy: 0,
          Jpr: 0,
          Wpr: 0,
          Ppr: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? Sr(this) : document.addEventListener("DOMContentLoaded", (rr => {
          Sr(this)
        }), {
          once: !0
        })
      }
      bind(rr) {
        for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
        tr.forEach((Lr => {
          var tr = this._keyBindmap[Lr] || [];
          tr.includes(rr) || (tr.push(rr), this._keyBindmap[Lr] = tr)
        })), this.state[rr] = !!this.state[rr], this.pressCount[rr] = this.pressCount[rr] || 0, this.releaseCount[rr] = this.releaseCount[rr] || 0
      }
      unbind(rr) {
        for (var Lr in this._keyBindmap) {
          var tr = this._keyBindmap[Lr],
            pr = tr.indexOf(rr);
          pr > -1 && tr.splice(pr, 1)
        }
      }
      getBindings() {
        var rr = {};
        for (var Lr in this._keyBindmap) {
          this._keyBindmap[Lr].forEach((tr => {
            rr[tr] = rr[tr] || [], rr[tr].push(Lr)
          }))
        }
        return rr
      }
      ON() {
        kr(this.K9), kr(this.pressCount), kr(this.releaseCount)
      }
    }

    function kr(rr) {
      for (var Lr in rr) rr[Lr] = 0
    }

    function Sr(rr) {
      window.addEventListener("keydown", er.bind(null, rr, !0), !1), window.addEventListener("keyup", er.bind(null, rr, !1), !1);
      var Lr = {
        passive: !0
      };
      rr.element.addEventListener("touchstart", qr.bind(void 0, rr), {
        passive: !1
      }), rr.element.addEventListener("touchend", ar.bind(void 0, rr), Lr), rr.element.addEventListener("mousedown", Zr.bind(null, rr, !0), Lr), window.document.addEventListener("mouseup", Zr.bind(null, rr, !1), Lr), rr.element.addEventListener("touchmove", vr.bind(null, rr), Lr), rr.element.addEventListener("mousemove", vr.bind(null, rr), Lr), window.PointerEvent, rr.element.addEventListener("wheel", wr.bind(null, rr), Lr), rr.element.addEventListener("contextmenu", xr.bind(null, rr), !1), window.addEventListener("blur", cr.bind(null, rr), !1)
    }
    var Rr = 0,
      Nr = 0,
      yr = null;

    function qr(rr, Lr) {
      Lr.preventDefault(), Br(Lr)
    }

    function Br(rr) {
      let Lr = !1;
      for (let tr = 0; tr < rr.touches.length; ++tr)
        if (rr.touches[tr].identifier === yr) {
          Lr = !0;
          break
        } if (!Lr) {
        const Lr = rr.changedTouches[0];
        Rr = Lr.clientX, Nr = Lr.clientY, yr = Lr.identifier
      }
    }

    function ar(rr, Lr) {
      for (var tr = Lr.changedTouches, pr = 0; pr < tr.length; ++pr) tr[pr].identifier === yr && (yr = null)
    }

    function er(rr, Lr, tr) {
      if (!rr.ignoreEvent(tr)) try {
        lr(rr, tr), Lr && tr.isTrusted && !tr.repeat && rr._keyStates[tr.code] && fr(rr, tr.code)
      } finally {
        ur(tr.code, Lr, rr, tr)
      }
    }

    function Zr(rr, Lr, tr) {
      if (!rr.ignoreEvent(tr)) try {
        lr(rr, tr)
      } finally {
        ! function(rr, Lr, tr) {
          if ("pointerId" in tr)
            if (Lr) {
              if (null !== rr._touches.currID) return;
              rr._touches.currID = tr.pointerId
            } else {
              if (rr._touches.currID !== tr.pointerId) return;
              rr._touches.currID = null
            } var pr = "button" in tr ? tr.button + 1 : 1;
          ur("Mouse" + pr, Lr, rr, tr)
        }(rr, Lr, tr)
      }
    }

    function vr(rr, Lr) {
      var tr = Lr.movementX || Lr.mozMovementX || 0,
        pr = Lr.movementY || Lr.mozMovementY || 0;
      if (Lr.touches && 0 === (tr | pr)) {
        var sr = function(rr) {
          Br(rr);
          for (let Lr = 0; Lr < rr.changedTouches.length; ++Lr)
            if (rr.changedTouches[Lr].identifier == yr) {
              const tr = rr.changedTouches[Lr],
                pr = [tr.clientX - Rr, tr.clientY - Nr];
              return Rr = tr.clientX, Nr = tr.clientY, pr
            } return console.error(`Did not find touch id ${yr}`), [0, 0]
        }(Lr);
        tr = sr[0], pr = sr[1]
      }
      rr.K9.dx += tr, rr.K9.dy += pr
    }

    function wr(rr, Lr) {
      lr(rr, Lr);
      var tr = 1;
      switch (Lr.deltaMode) {
        case 0:
          tr = 1;
          break;
        case 1:
          tr = 12;
          break;
        case 2:
          tr = rr.element.clientHeight || window.innerHeight
      }
      rr.K9.Jpr += (Lr.deltaX || 0) * tr, rr.K9.Wpr += (Lr.deltaY || 0) * tr, rr.K9.Ppr += (Lr.deltaZ || 0) * tr
    }

    function xr(rr, Lr) {
      if (!rr.U_) return Lr.preventDefault(), !1
    }
    var jr = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function gr(rr, Lr) {
      return !!rr[jr[Lr]] || ("AltRight" === Lr || "ControlLeft" === Lr) && "function" === typeof rr.getModifierState && !0 === rr.getModifierState("AltGraph")
    }

    function cr(rr, Lr) {
      for (var tr in rr._modifiersHeldThroughBlur = {}, jr) rr._keyStates[tr] && (rr._modifiersHeldThroughBlur[tr] = !0);
      Lr && Lr.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (rr) {
          return !0
        }
      }() && (clearTimeout(rr._blurRelease), rr._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Lr in rr._modifiersHeldThroughBlur = {}, rr._keyStates) rr._keyStates[Lr] && !/^Mouse\d/.test(Lr) && fr(rr, Lr)
      }), 0))
    }

    function lr(rr, Lr) {
      var tr = rr._modifiersHeldThroughBlur;
      if (tr && Lr.isTrusted && document.hasFocus())
        for (var pr in tr) delete tr[pr], rr._keyStates[pr] && pr !== Lr.code && (gr(Lr, pr) || fr(rr, pr))
    }

    function fr(rr, Lr) {
      const tr = {
          code: Lr,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        pr = sr;
      sr = tr;
      try {
        ur(Lr, !1, rr, tr)
      } finally {
        sr = pr
      }
    }

    function ur(rr, Lr, tr, pr) {
      var sr = tr._keyBindmap[rr];
      sr && (Hr(tr._keyStates[rr], Lr) && (tr._keyStates[rr] = Lr, sr.forEach((rr => {
        (!tr.filterEvents || tr.filterEvents(pr, rr)) && function(rr, Lr, tr, pr) {
          var sr = Lr ? tr.pressCount : tr.releaseCount;
          sr[rr] = (sr[rr] || 0) + 1;
          var Kr = tr._bindPressCount[rr] || 0;
          (Kr += Lr ? 1 : -1) < 0 && (Kr = 0);
          tr._bindPressCount[rr] = Kr;
          var Cr = tr.state[rr];
          if (Hr(Cr, Kr)) {
            tr.state[rr] = Kr > 0;
            var br = Lr ? tr.down : tr.up;
            tr.disabled || br.emit(rr, pr)
          }
        }(rr, Lr, tr, pr)
      }))), "button" in pr || (tr.Q_ && !pr.defaultPrevented && pr.preventDefault(), tr.stopPropagation && pr.stopPropagation()))
    }

    function Hr(rr, Lr) {
      return rr ? !Lr : Lr
    }
  },
  38884: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => ar,
      d: () => er
    });
    var pr = tr(72),
      sr = tr(1669),
      Kr = tr(2282),
      Cr = tr(38878),
      br = tr(674),
      kr = tr(1218),
      Sr = tr.n(kr),
      Rr = tr(1423);
    const Nr = [yr()];

    function yr() {
      return {
        source: null,
        direction: null,
        mV: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function qr(rr) {
      return Nr.find((Lr => null !== Lr.source && Lr.source === rr))
    }

    function Br(rr) {
      clearTimeout(rr.timeout), rr.source = null, rr.direction = null, rr.writtenAngle = null, rr.mV && (rr.mV.style.rotate = "")
    }
    const ar = (0, pr.memo)((function() {
      const [, rr] = (0, pr.useReducer)((rr => rr + 1), 0);
      return (0, sr.d)("damagedByOtherPlayer", (Lr => {
        let {
          CL: tr,
          direction: pr
        } = Lr;
        const sr = tr || "nonDirectional",
          Kr = function(rr) {
            var Lr;
            const tr = null !== (Lr = qr(rr)) && void 0 !== Lr ? Lr : Nr.find((rr => null === rr.source));
            if (tr) return tr;
            const pr = {
              source: null,
              direction: null,
              mV: null,
              timeout: void 0,
              writtenAngle: null
            };
            return Nr.push(pr), pr
          }(sr);
        clearTimeout(Kr.timeout), Kr.source = sr, Kr.direction = pr, Kr.timeout = setTimeout((() => {
          Br(Kr), rr()
        }), 800), rr()
      })), (0, Kr.c)("kill", (Lr => {
        let {
          killer: tr,
          victim: pr
        } = Lr;
        const sr = tr.local && qr(pr.id);
        sr && (Br(sr), rr())
      })), (0, pr.useEffect)((() => {
        const rr = (0, Cr.f)("turnDamageIndicators", er);
        return () => {
          rr(), Nr.forEach(Br)
        }
      }), []), (0, Rr.jsx)("div", {
        className: "DirectionalDamage",
        children: Nr.map(((rr, Lr) => (0, Rr.jsx)("div", {
          ref: Lr => {
            rr.mV = Lr
          },
          className: Sr()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, br.R)(rr.direction),
            DamageIndicatorIdle: null === rr.source
          })
        }, Lr)))
      })
    }));

    function er(rr) {
      for (const Lr of Nr) {
        if (null === Lr.source || (0, br.R)(Lr.direction)) continue;
        const tr = Lr.direction - rr;
        tr !== Lr.writtenAngle && (Lr.writtenAngle = tr, Lr.mV.style.rotate = `${tr}rad`)
      }
    }
  },
  38889: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Hr,
      g: () => fr
    });
    var pr = tr(72),
      sr = tr(26),
      Kr = tr(38878),
      Cr = tr(38897),
      br = tr(38629),
      kr = tr(38735),
      Sr = tr(2237),
      Rr = tr(2282),
      Nr = tr(1423);
    const yr = 20 * Math.PI / 180,
      qr = new Map,
      Br = 25 * Math.PI / 180,
      ar = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        mV: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let er = null,
      Zr = null,
      vr = [];
    const wr = 2;

    function xr(rr) {
      const Lr = "combat" === rr.kind || "explosion" === rr.kind,
        tr = null !== Zr && null !== rr.writtenAngle && function(rr, Lr, tr, pr) {
          const sr = Lr.width / 3.8,
            Kr = (pr ? .7 : .35) * sr + 1,
            Cr = (pr ? .175 : .1) * sr + 1,
            br = Lr.width / 2 - Cr,
            kr = Math.sin(rr),
            Sr = Math.cos(rr),
            Rr = Lr.left + Lr.width / 2 + kr * br,
            Nr = Lr.top + Lr.height / 2 - Sr * br,
            yr = Math.abs(Sr) * Kr + Math.abs(kr) * Cr,
            qr = Math.abs(kr) * Kr + Math.abs(Sr) * Cr;
          return tr.some((rr => Rr + yr > rr.left - wr && Rr - yr < rr.right + wr && Nr + qr > rr.top - wr && Nr - qr < rr.bottom + wr))
        }(rr.writtenAngle, Zr, vr, Lr);
      tr !== rr.away && rr.mV && (rr.away = tr, rr.mV.classList.toggle("SoundCueAway", tr))
    }
    let jr = 0;

    function gr(rr) {
      var Lr;
      clearTimeout(rr.timeout), null === (Lr = rr.fade) || void 0 === Lr || Lr.cancel(), rr.fade = null, rr.kind = null, rr.writtenAngle = null, rr.away = !1, rr.mV && (rr.mV.className = "SoundCue SoundCueIdle", rr.mV.style.rotate = "")
    }

    function cr(rr, Lr) {
      var tr, pr, sr;
      const Kr = performance.now();
      if (Math.abs((0, Cr.I)(jr, Lr)) < yr || Kr - (null !== (tr = qr.get(rr)) && void 0 !== tr ? tr : -1 / 0) < 250) return;
      qr.set(rr, Kr), null === (pr = er) || void 0 === pr || pr();
      const br = function(rr, Lr) {
          const tr = ar.find((tr => tr.kind === rr && Math.abs((0, Cr.I)(tr.direction, Lr)) < Br));
          if (tr) return tr;
          return ar.find((rr => null === rr.kind)) || ar.reduce(((rr, Lr) => Lr.shownAt < rr.shownAt ? Lr : rr))
        }(rr, Lr),
        kr = br.mV;
      kr && (clearTimeout(br.timeout), null === (sr = br.fade) || void 0 === sr || sr.cancel(), br.kind = rr, br.direction = Lr, br.shownAt = Kr, kr.className = `SoundCue SoundCue-${rr}`, br.away = !1, lr(br, jr), xr(br), br.fade = kr.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), br.timeout = setTimeout((() => {
        gr(br)
      }), 1200))
    }

    function lr(rr, Lr) {
      const tr = rr.direction - Lr;
      tr !== rr.writtenAngle && rr.mV && (rr.writtenAngle = tr, rr.mV.style.rotate = `${tr}rad`, xr(rr))
    }

    function fr(rr) {
      jr = rr;
      for (const Lr of ar) null !== Lr.kind && lr(Lr, rr)
    }
    const ur = (0, pr.memo)((function() {
        const rr = (0, pr.useRef)(null);
        return (0, pr.useEffect)((() => {
          const Lr = rr.current,
            tr = () => {
              const {
                anywhere: rr,
                boxes: tr
              } = (0, kr.d)();
              Lr.classList.toggle("SoundDirectionsHidden", rr), Zr = Lr.getBoundingClientRect(), vr = tr;
              for (const Lr of ar) xr(Lr)
            };
          let pr = 0;
          const sr = () => {
            cancelAnimationFrame(pr), pr = requestAnimationFrame((() => {
              pr = requestAnimationFrame(tr)
            }))
          };
          tr(), er = tr, window.addEventListener("resize", sr);
          const Kr = (0, kr.j)(tr),
            Cr = new ResizeObserver(tr);
          return Cr.observe(Lr), () => {
            Cr.disconnect(), Kr(), window.removeEventListener("resize", sr), cancelAnimationFrame(pr), er = null, Zr = null, vr = []
          }
        }), []), (0, pr.useEffect)((() => {
          const rr = (0, Kr.f)("turnSoundCues", fr),
            Lr = (0, br.c)(cr);
          return () => {
            Lr(), rr(), ar.forEach(gr), qr.clear()
          }
        }), []), (0, Nr.jsx)("div", {
          ref: rr,
          className: "SoundDirections",
          children: ar.map(((rr, Lr) => (0, Nr.jsx)("div", {
            ref: Lr => {
              rr.mV = Lr
            },
            className: "SoundCue SoundCueIdle"
          }, Lr)))
        })
      })),
      Hr = (0, pr.memo)((function() {
        const {
          clientEscMenuOptions: rr
        } = (0, sr.q)(["clientEscMenuOptions"]);
        return rr.showSoundDirections ? (0, Nr.jsxs)(Nr.Fragment, {
          children: [(0, Nr.jsx)(ur, {}), (0, Nr.jsx)(Er, {})]
        }) : null
      })),
      Er = (0, pr.memo)((function() {
        const [rr, Lr] = (0, pr.useState)((() => {
          var rr;
          return null === (rr = Sr.gameBridge.latest("localPlayerAlive")) || void 0 === rr || rr
        }));
        return (0, Rr.c)("localPlayerAliveSet", Lr), (0, kr.f)(!rr), null
      }))
  },
  38735: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => kr,
      f: () => br,
      j: () => Sr
    });
    var pr = tr(72);
    const sr = new Set,
      Kr = new Set;

    function Cr() {
      for (const rr of Kr) rr()
    }

    function br(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, pr.useEffect)((() => rr ? function() {
        const rr = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return sr.add(rr), Cr(), () => {
          sr.delete(rr) && Cr()
        }
      }(Lr) : void 0), [rr, Lr]), (0, pr.useEffect)((() => {
        rr && Cr()
      }), [rr, tr])
    }

    function kr() {
      const rr = [];
      for (const {
          element: tr
        }
        of sr) {
        var Lr;
        if (null === tr) return {
          anywhere: !0,
          boxes: []
        };
        const pr = null === (Lr = tr.current) || void 0 === Lr ? void 0 : Lr.getBoundingClientRect();
        pr && pr.width > 0 && rr.push(pr)
      }
      return {
        anywhere: !1,
        boxes: rr
      }
    }

    function Sr(rr) {
      return Kr.add(rr), () => {
        Kr.delete(rr)
      }
    }
  },
  38707: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr,
      d: () => Kr
    });
    let pr = !1;

    function sr() {
      return pr
    }

    function Kr(rr) {
      return pr !== rr && (pr = rr, !0)
    }
  },
  43434: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      startPadGameplay: () => jr
    });
    tr(43318);
    var pr = tr(43326),
      sr = tr(2704),
      Kr = tr(26),
      Cr = tr(41409),
      br = tr(2587),
      kr = tr(41438),
      Sr = tr(33),
      Rr = tr(2600),
      Nr = tr(40685),
      yr = tr(10268),
      qr = tr(43333);
    const Br = {
      yawRadPerSec: 0,
      pitchRadPerSec: 0
    };
    var ar = tr(43349),
      er = tr(10249),
      Zr = tr(41445);
    const vr = rr => rr.padSneakToggled || !!Kr.d.get("clientEscMenuOptions").crouchIsToggle && rr.crouchToggled,
      wr = () => {
        const rr = (() => {
          const rr = (0, yr.d)();
          let Lr = Br;
          const tr = new qr.c;
          let pr = !1,
            sr = 0;
          const Kr = () => {
            const tr = performance.now(),
              Kr = 0 === sr ? 0 : tr - sr;
            if (sr = tr, !pr) return rr.discardPending(), null;
            const Cr = (0, qr.k)(Lr, Kr),
              br = rr.drainLookDelta(),
              kr = (0, Nr.i)();
            return {
              oW: (Cr.oW + br.oW) * kr,
              OW: (Cr.OW + br.OW) * kr
            }
          };
          return {
            update: (rr, sr, Cr, br) => {
              rr.camera.Crr !== Kr && (rr.camera.Crr = Kr), pr = !0, Lr = (0, qr.l)(tr, sr, Cr, br, performance.now())
            },
            release: () => {
              pr = !1, Lr = Br, tr.reset()
            },
            uninstall: rr => {
              rr.camera.Crr === Kr && (rr.camera.Crr = null)
            }
          }
        })();
        return {
          update: (Lr, tr, pr) => {
            rr.update((0, Rr.g)(), Lr, tr, pr)
          },
          release: rr.release,
          uninstall: () => {
            const Lr = (0, Rr.g)();
            Lr && rr.uninstall(Lr)
          }
        }
      };
    var xr = tr(43344);
    tr(39914), tr(10159);
    tr(10171).b;
    const jr = () => {
      const rr = (0, xr.d)((() => {
          const rr = {
            x: 0,
            y: 0,
            magnitude: 0,
            headingOffset: 0,
            jumpHeld: !1,
            jumpPressedSinceTick: !1,
            crouchHeld: !1,
            running: !1,
            sprintHeld: !1
          };
          return {
            bodies: () => (0, Cr.c)(),
            look: wr(),
            move: (Lr, tr) => {
              const pr = (0, Rr.g)(),
                sr = pr.vY.Fsr();
              if (rr.x = Lr.x, rr.y = Lr.y, rr.magnitude = Lr.magnitude, rr.headingOffset = Lr.headingOffset, rr.jumpHeld = Lr.jumpHeld, Lr.jumpPressed && (rr.jumpPressedSinceTick = !0), rr.running = Lr.running, rr.sprintHeld = Lr.sprintHeld, tr) {
                const Lr = (0, ar.e)({
                  ...tr,
                  descending: pr.vY.Fpr(pr.EX).shouldIgnoreCrouchingSpeedReduction(),
                  canCrouch: !!pr.nH.canCrouch,
                  toggled: vr(sr)
                });
                rr.crouchHeld = Lr.crouchHeld, sr.padSneakToggled = Lr.toggled, sr.crouchToggled = !1, (0, er.d)(Lr.toggled)
              }
              sr.gamepad = rr
            },
            stopMoving: () => {
              var Lr;
              Object.assign(rr, {
                x: 0,
                y: 0,
                magnitude: 0,
                headingOffset: 0,
                jumpHeld: !1,
                jumpPressedSinceTick: !1,
                crouchHeld: !1,
                running: !1,
                sprintHeld: !1
              });
              const tr = null === (Lr = (0, Rr.g)()) || void 0 === Lr ? void 0 : Lr.vY.Fsr();
              (null === tr || void 0 === tr ? void 0 : tr.gamepad) === rr && (tr.gamepad = null)
            },
            uninstall: () => {},
            deviceChanged: rr => {
              const Lr = (0, Rr.g)(),
                tr = null === Lr || void 0 === Lr ? void 0 : Lr.vY.Fsr();
              "touch" === rr ? ((0, er.d)(!1), null !== tr && void 0 !== tr && tr.padSneakToggled && (tr.padSneakToggled = !1, tr.isTouchscreen && !tr.gamepad && Lr.vY.Lsr(Lr.EX).setCrouching(!!Lr.nH.canCrouch && tr.touchCrouch))) : "gamepad" === rr && tr && (0, er.d)(vr(tr))
            },
            hasPlayer: () => {
              var rr;
              return !(null === (rr = (0, Rr.g)()) || void 0 === rr || !rr.EX)
            },
            isPlayerDead: () => {
              var rr;
              const Lr = (0, Rr.g)();
              return !1 === (null === (rr = Lr.vY.jsr(Lr.EX)) || void 0 === rr ? void 0 : rr.isAlive)
            },
            isReplayMode: () => {
              var rr, Lr;
              return !(null === (rr = (0, Rr.d)()) || void 0 === rr || null === (Lr = rr.client) || void 0 === Lr || !Lr.isReplayMode())
            },
            isFreeCameraOn: () => {
              var rr, Lr, tr;
              return !(null === (rr = (0, Rr.d)()) || void 0 === rr || null === (Lr = rr.client) || void 0 === Lr || null === (tr = Lr.freeCameraController) || void 0 === tr || !tr.isEnabled())
            },
            targetsBlock: () => !!(0, Rr.g)().ztr,
            selectedSlotEmpty: () => {
              var rr;
              const Lr = (0, Rr.g)();
              return !(null !== (rr = Lr.vY.psr(Lr.EX)) && void 0 !== rr && rr.getItemAtSelectedSlot())
            },
            pickBlockAllowed: () => {
              const rr = (0, Rr.g)().nH;
              return !!rr.creative && !!rr.canPickBlocks
            },
            zoomAllowed: () => !!(0, Rr.g)().nH.canUseZoomKey,
            scrollHotbar: rr => {
              Sr.l.qN("ScrollInventorySlot", rr)
            },
            hasFullInventory: () => (0, kr.e)((0, Rr.g)()),
            hasLobbyTab: () => (0, Zr.d)((0, Rr.g)().nH),
            contextActionInputs: () => {
              var rr, Lr, tr, pr;
              const sr = (0, Rr.g)();
              return {
                holdingGun: !(null === (rr = sr.vY.gsr(sr.EX)) || void 0 === rr || null === (Lr = rr.kY) || void 0 === Lr || !Lr.isGun()),
                customButtons: null !== (tr = sr.nH.customButtons) && void 0 !== tr ? tr : null,
                touchscreenActionButton: null !== (pr = sr.nH.touchscreenActionButton) && void 0 !== pr ? pr : null
              }
            },
            pressTouchButton: rr => {
              (0, br.sendColyMessage)(sr._j, rr)
            }
          }
        })()),
        Lr = (0, pr.d)(),
        tr = null,
        Kr = null;
      return () => {
        rr(), Lr(), null === tr || void 0 === tr || tr(), null === Kr || void 0 === Kr || Kr()
      }
    }
  },
  38897: (rr, Lr, tr) => {
    tr.d(Lr, {
      B: () => er,
      E: () => Sr,
      I: () => br,
      M: () => Rr,
      e: () => pr,
      i: () => qr,
      l: () => yr,
      p: () => Cr,
      r: () => ar,
      v: () => Nr,
      x: () => kr
    });
    const pr = Math.PI / 2 - .001,
      sr = 2 * Math.PI,
      Kr = 1e-9;

    function Cr(rr, Lr) {
      Lr.heading = rr.heading, Lr.pitch = rr.pitch
    }

    function br(rr, Lr) {
      const tr = Lr - rr;
      return tr - sr * Math.floor((tr + Math.PI) / sr)
    }

    function kr(rr, Lr, tr) {
      return rr + br(rr, Lr) * tr
    }

    function Sr(rr) {
      if (!Number.isFinite(rr)) return rr;
      const Lr = rr - sr * Math.floor(rr / sr);
      return Lr < sr ? Lr : 0
    }

    function Rr(rr, Lr) {
      return rr + br(rr, Lr)
    }

    function Nr(rr) {
      return rr < .5 ? 4 * rr * rr * rr : 1 - (-2 * rr + 2) ** 3 / 2
    }

    function yr(rr) {
      return Math.max(-pr, Math.min(pr, rr))
    }

    function qr(rr, Lr, tr) {
      const pr = Math.cos(Lr);
      return tr[0] = pr * Math.sin(rr), tr[1] = -Math.sin(Lr), tr[2] = pr * Math.cos(rr), tr
    }

    function Br(rr, Lr, tr, pr) {
      const sr = Math.sqrt(rr * rr + tr * tr);
      return sr < Kr && Math.abs(Lr) < Kr || (sr >= Kr && (pr.heading = Math.atan2(rr, tr)), pr.pitch = yr(Math.atan2(-Lr, sr) + 0)), pr
    }

    function ar(rr, Lr) {
      return Br(rr[0], rr[1], rr[2], Lr)
    }

    function er(rr, Lr, tr) {
      return Br(Lr[0] - rr[0], Lr[1] - rr[1], Lr[2] - rr[2], tr)
    }
  },
  38701: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => kr
    });
    var pr = tr(375),
      sr = tr(26),
      Kr = tr(38707),
      Cr = tr(1864),
      br = tr(2309);

    function kr(rr, Lr) {
      var tr, kr, Sr;
      if (!sr.d.get("isKeydownEnabled") || rr.repeat) return;
      const Rr = rr.code;
      "Escape" === rr.key ? (0, Cr.j)(rr) : null !== (tr = br.u.OpenSettings) && void 0 !== tr && tr.includes(Rr) ? (0, Cr.P)(rr, pr.o.SETTINGS) : null !== (kr = br.u.OpenCharacterCustomization) && void 0 !== kr && kr.includes(Rr) ? (0, Kr.c)() || (0, Cr.P)(rr, pr.o.CUSTOMISATION, Lr()) : null !== (Sr = br.u.ShowDebugOverlay) && void 0 !== Sr && Sr.includes(Rr) && sr.d.set({
        showDebugOverlay: !sr.d.get("showDebugOverlay")
      })
    }
  },
  38997: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Br,
      f: () => qr,
      j: () => Nr,
      l: () => yr
    });
    const pr = "Plugin|SeasonPass|RewardsCredited",
      sr = 40;
    const Kr = "Plugin|RankBenefits|Popup",
      Cr = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
      br = 32;

    function kr(rr) {
      if ("object" !== typeof rr || null === rr) return null;
      const {
        benefit: Lr,
        titleKey: tr,
        textKey: pr,
        params: sr,
        lapsed: Kr,
        textKeyNoPurchase: kr,
        details: Sr,
        noteKey: Rr,
        onlyWhereSold: Nr
      } = rr;
      if (yr = Lr, !Cr.includes(yr) || "string" !== typeof tr || "string" !== typeof pr || "boolean" !== typeof Kr) return null;
      var yr;
      const qr = {};
      if ("object" === typeof sr && null !== sr)
        for (const [Cr, br] of Object.entries(sr)) "string" !== typeof br && "number" !== typeof br || (qr[Cr] = br);
      const Br = Array.isArray(Sr) ? Sr.filter((rr => "string" === typeof rr)).slice(0, br) : [];
      return {
        benefit: Lr,
        titleKey: tr,
        textKey: pr,
        params: qr,
        lapsed: Kr,
        ..."string" === typeof kr ? {
          textKeyNoPurchase: kr
        } : {},
        ...Br.length > 0 ? {
          details: Br
        } : {},
        ..."string" === typeof Rr ? {
          noteKey: Rr
        } : {},
        ...!0 === Nr ? {
          onlyWhereSold: Nr
        } : {}
      }
    }
    var Sr = tr(33);
    let Rr = null;

    function Nr(rr) {
      Rr = rr
    }

    function yr() {
      const rr = Rr;
      return Rr = null, rr
    }

    function qr(rr) {
      return "refetchCode" === rr || "devDownloadJson" === rr || rr.startsWith("Plugin")
    }

    function Br(rr, Lr) {
      if ("refetchCode" !== rr)
        if ("Plugin|MobAiPlugin|ShowPetUi" !== rr)
          if (rr !== pr)
            if (rr !== Kr) Promise.all([tr.e(126), tr.e(127), tr.e(123), tr.e(124), tr.e(264)]).then((() => tr(54792))).then((tr => {
              let {
                runClientGameMessage: pr
              } = tr;
              pr(rr, Lr)
            })).catch((Lr => {
              console.error(`Game message ${rr} failed`, Lr)
            }));
            else {
              const pr = kr(Lr);
              if (null === pr) return;
              Promise.all([tr.e(147), tr.e(237)]).then((() => tr(54790))).then((rr => {
                let {
                  openRankBenefitPopup: Lr
                } = rr;
                Lr(pr)
              })).catch((Lr => {
                console.error(`Game message ${rr} failed`, Lr)
              }))
            }
      else {
        const pr = function(rr) {
          if (!Array.isArray(rr)) return null;
          const Lr = rr.filter((rr => "string" === typeof(null === rr || void 0 === rr ? void 0 : rr.name) && "number" === typeof(null === rr || void 0 === rr ? void 0 : rr.amount))).slice(0, sr).map((rr => {
            let {
              name: Lr,
              amount: tr
            } = rr;
            return {
              name: Lr,
              amount: tr
            }
          }));
          return Lr.length > 0 ? Lr : null
        }(Lr);
        if (null === pr) return;
        tr.e(636).then((() => tr(54786))).then((rr => {
          let {
            openSeasonPassRewardsCreditedPopup: Lr
          } = rr;
          Lr(pr)
        })).catch((Lr => {
          console.error(`Game message ${rr} failed`, Lr)
        }))
      } else Sr.l.qN("showPetUi", Lr);
      else Sr.l.qN("refetchCode")
    }
  },
  41338: (rr, Lr, tr) => {
    function pr(rr, Lr, tr, pr, sr) {
      var Kr = {};
      return Object.keys(pr).forEach((function(rr) {
        Kr[rr] = pr[rr]
      })), Kr.enumerable = !!Kr.enumerable, Kr.configurable = !!Kr.configurable, ("value" in Kr || Kr.initializer) && (Kr.writable = !0), Kr = tr.slice().reverse().reduce((function(tr, pr) {
        return pr(rr, Lr, tr) || tr
      }), Kr), sr && void 0 !== Kr.initializer && (Kr.value = Kr.initializer ? Kr.initializer.call(sr) : void 0, Kr.initializer = void 0), void 0 === Kr.initializer && (Object.defineProperty(rr, Lr, Kr), Kr = null), Kr
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  41336: (rr, Lr, tr) => {
    function pr(rr, Lr, tr, pr) {
      tr && Object.defineProperty(rr, Lr, {
        enumerable: tr.enumerable,
        configurable: tr.configurable,
        writable: tr.writable,
        value: tr.initializer ? tr.initializer.call(pr) : void 0
      })
    }
    tr.d(Lr, {
      c: () => pr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);