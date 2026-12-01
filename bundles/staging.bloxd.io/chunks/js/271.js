export const id = 271;
export const ids = [271];
export const modules = {
  39099: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => jr,
      c: () => xr
    });
    var pr = tr(3341),
      sr = tr(1669),
      Kr = tr(72),
      Cr = tr(7733),
      br = tr(3195),
      kr = tr(1429),
      Sr = tr(2237),
      Rr = tr(2207),
      Nr = tr(1678),
      yr = tr(1317),
      qr = tr(39103),
      Br = tr(1218),
      ar = tr.n(Br),
      er = tr(1504),
      Zr = tr(1554),
      vr = tr(1415),
      wr = tr(1423);
    const xr = "SleepingOverlay";

    function jr() {
      const {
        t: rr
      } = (0, yr.z)(), [Lr, tr] = (0, Kr.useState)(!1), [Br, jr] = (0, Kr.useState)(null), [cr, lr] = (0, Kr.useState)(1), [fr, ur] = (0, Kr.useState)(!1), [Hr, Er] = (0, Kr.useState)(!1), Yr = (0, Kr.useRef)(0), Fr = (0, Kr.useRef)(!1), ir = (0, Kr.useRef)(!1), nr = (0, Kr.useRef)(), Dr = (0, Kr.useRef)(null);

      function Tr() {
        const rr = null !== Br && void 0 !== Br ? Br : "Rested Speed";
        Sr.gameBridge.send("wakeUp", Hr ? rr : null), Dr.current = null, tr(!1), jr(null), lr(1), ur(!1), Er(!1)
      }

      function Jr() {
        return !fr && (Tr(), !0)
      }
      return (0, sr.d)("PlayerPhysicsTypeUpdate", (rr => {
        rr !== Dr.current && (Dr.current = rr, rr === Cr.k.SLEEPING ? (ir.current || (Yr.current = Sr.gameBridge.lookup("cameraZoom", null), ir.current = !0), Fr.current = !0, Sr.gameBridge.send("setCameraZoom", 3), tr(!0), lr(function() {
          for (const rr of Sr.gameBridge.lookup("blocksStandingOn", null)) {
            if (qr.c.leafBeds.includes(rr)) return console.log(`Found leaf bed: ${rr}`), 1;
            if (qr.c.woolBeds.includes(rr)) return console.log(`Found woold bed: ${rr}`), 2;
            if (qr.c.strongBeds.includes(rr)) return console.log(`Found strong bed ${rr}`), 3
          }
          return 1
        }())) : (ir.current = !1, tr(!1), jr(null), lr(1)))
      })), (0, Kr.useEffect)((() => () => {
        (0, kr.r)(xr)
      }), []), (0, Kr.useEffect)((() => {
        Lr ? (0, kr.u)(xr) : ((0, kr.r)(xr), Fr.current && (Sr.gameBridge.send("setCameraZoom", Yr.current), Fr.current = !1))
      }), [Lr]), (0, vr.u)("overlay", nr, Jr, Lr), (0, wr.jsx)(pr.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Lr,
        timeout: 300,
        nodeRef: nr,
        unmountOnExit: !0,
        children: (0, wr.jsx)("div", {
          ref: nr,
          onClick: rr => {
            Jr() && rr.stopPropagation()
          },
          children: (0, wr.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, wr.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: br.j.map((Lr => (0, wr.jsxs)(gr, {
                restedEffect: Lr,
                jC: Br,
                setChosenRestedEffect: jr,
                children: [(0, wr.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, wr.jsx)(Rr.c, {
                    text: [{
                      icon: Lr
                    }]
                  }), br.f[Lr].shortName]
                }), (0, wr.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: rr(br.f[Lr].description, {
                    time: br.f[Lr].effectLevelDurations[cr] / 6e4
                  })
                })]
              }, Lr)))
            }), (0, wr.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, wr.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, wr.jsxs)(Nr.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: rr => {
                  Hr ? Tr() : (ur(!0), (0, er.X)((() => {
                    ur(!1), Er(!0)
                  }), !0)), rr.stopPropagation()
                },
                loading: fr,
                children: [!Hr && (0, wr.jsxs)(wr.Fragment, {
                  children: [(0, wr.jsx)(Zr.d, {
                    name: "film"
                  }), " ", rr("classicGame:watchAdToGetRestedPerk")]
                }), Hr && rr("classicGame:wakeUp")]
              }), (0, wr.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, wr.jsx)("div", {
                  className: ar()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === cr
                  }),
                  children: (0, wr.jsx)(Rr.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, wr.jsx)("div", {
                  className: ar()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === cr
                  }),
                  children: (0, wr.jsx)(Rr.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, wr.jsx)("div", {
                  className: ar()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === cr
                  }),
                  children: (0, wr.jsx)(Rr.c, {
                    text: [{
                      icon: "Red Strongbed"
                    }]
                  })
                })]
              })]
            })]
          })
        })
      })
    }
    const gr = (0, Kr.memo)((function(rr) {
      let {
        children: Lr,
        restedEffect: tr,
        jC: pr,
        setChosenRestedEffect: sr
      } = rr;
      return tr === pr ? (0, wr.jsx)(Nr.j, {
        onClick: rr => {
          rr.stopPropagation()
        },
        children: Lr
      }) : (0, wr.jsx)(Nr.e, {
        onClick: rr => {
          sr(tr), rr.stopPropagation()
        },
        children: Lr
      })
    }))
  },
  43344: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => zr
    });
    var pr = tr(26),
      sr = tr(33),
      Kr = tr(5270),
      Cr = tr(375),
      br = tr(1864),
      kr = tr(9610),
      Sr = tr(5298),
      Rr = tr(10129),
      Nr = tr(9641),
      yr = tr(9617),
      qr = tr(9647),
      Br = tr(1622),
      ar = tr(1923),
      er = tr(9649),
      Zr = tr(10095),
      vr = tr(10234),
      wr = tr(10137),
      xr = tr(10237),
      jr = tr(2237),
      gr = tr(9600),
      cr = tr(10163),
      lr = tr(10159),
      fr = tr(10131);
    class ur {
      constructor() {
        this.lostAtMs = null
      }
      update(rr, Lr) {
        return rr ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Lr, Lr - this.lostAtMs >= 250)
      }
      reset() {
        this.lostAtMs = null
      }
    }
    class Hr {
      constructor(rr, Lr) {
        this.press = rr, this.release = Lr, this.downAtMs = null, this.token = null, this.latched = !1
      }
      update(rr, Lr, tr, pr) {
        if (rr && null === this.downAtMs) return this.downAtMs = tr, this.latched = pr, void(this.token = this.press(pr));
        null !== this.downAtMs && (this.latched ? rr && this.end() : !Lr && tr - this.downAtMs >= 40 && this.end())
      }
      isLatched() {
        return null !== this.downAtMs && this.latched
      }
      unlatch() {
        this.latched = !1
      }
      cancel() {
        null !== this.downAtMs && this.end()
      }
      end() {
        const rr = this.token;
        this.downAtMs = null, this.token = null, this.latched = !1, this.release(rr)
      }
    }
    const Er = {
        kind: "specialAction",
        action: "SpecialAction2"
      },
      Yr = rr => {
        let Lr = null;
        const tr = new fr.e,
          pr = () => {
            Lr && (((rr, Lr, tr) => {
              switch (tr.kind) {
                case "reload":
                  return void Lr.specialActionUp("SpecialAction1");
                case "specialAction":
                  return void Lr.specialActionUp(tr.action);
                case "customButton":
                  return void jr.gameBridge.send("pressCustomButton", {
                    id: tr.id,
                    down: !1
                  });
                case "touchButton":
                  rr.pressTouchButton(!1)
              }
            })(rr, Lr.bodies, Lr.action), Lr = null)
          },
          Kr = (tr, sr, Kr, Cr) => {
            pr(), Lr = {
              action: sr,
              bodies: tr,
              heldBy: Kr,
              atMs: Cr
            }, ((rr, Lr, tr) => {
              switch (tr.kind) {
                case "reload":
                  return Lr.reloadGun(), void Lr.specialActionDown("SpecialAction1");
                case "specialAction":
                  return void Lr.specialActionDown(tr.action);
                case "customButton":
                  return void jr.gameBridge.send("pressCustomButton", {
                    id: tr.id,
                    down: !0
                  });
                case "touchButton":
                  rr.pressTouchButton(!0)
              }
            })(rr, tr, sr)
          };
        return {
          update: (Cr, br, Sr, Rr) => {
            var yr;
            const qr = (0, cr.n)(rr.contextActionInputs()),
              Br = null !== (yr = qr[0]) && void 0 !== yr ? yr : Er;
            (0, lr.b)((0, cr.h)(Br) ? Br : null);
            const ar = (0, cr.e)(qr);
            (0, lr.d)(ar);
            const er = (0, kr.h)("actionButton");
            if (ar) {
              const rr = tr.update(br.wasPressed(er), br.isHeld(er), Sr, Rr);
              "tap" === rr ? Kr(Cr, Br, [er], Sr) : "hold" === rr && (Nr.b.consumeButton(er), sr.l.qN(xr.l, qr))
            } else tr.release(), br.wasPressed(er) && Kr(Cr, Br, [er], Sr);
            Lr && Sr - Lr.atMs >= 40 && !Lr.heldBy.some((rr => (0, gr.P)(br.frame.values, rr))) && pr()
          },
          pressPicked: (rr, Lr) => {
            Kr(rr, Lr, [(0, kr.h)("menuConfirm"), (0, kr.h)("actionButton")], performance.now())
          },
          release: () => {
            tr.release(), pr(), (0, lr.b)(null), (0, lr.d)(!1)
          }
        }
      };
    var Fr = tr(9598);
    var ir = tr(43340),
      nr = tr(10171),
      Dr = tr(3672),
      Tr = tr(9636),
      Jr = tr(10266);
    var Wr = tr(43333),
      Pr = tr(10268),
      or = tr(43349),
      Or = tr(10249),
      Ar = tr(10178),
      dr = tr(10182),
      Ir = tr(10187);
    class Xr {
      constructor(rr) {
        this.bodies = rr, this.gesture = new fr.e, this.zoomBodies = null
      }
      update(rr, Lr, tr, pr, sr) {
        if (!sr) return this.release(), rr.wasPressed(Lr);
        if (null !== this.zoomBodies) return rr.isHeld(Lr) || this.endZoom(), !1;
        const Kr = this.gesture.update(rr.wasPressed(Lr), rr.isHeld(Lr), tr, pr);
        return "hold" === Kr && rr.isHeld(Lr) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Kr
      }
      release() {
        this.gesture.release(), this.endZoom()
      }
      endZoom() {
        var rr;
        null === (rr = this.zoomBodies) || void 0 === rr || rr.zoom(!1), this.zoomBodies = null
      }
    }
    var Mr = tr(10099),
      hr = tr(10150);
    const mr = () => Mr.d[(0, yr.e)().tapHoldTime].wheelMs,
      Gr = () => ((0, Rr.d)(), (0, hr.c)("controllerMenuKey")),
      Qr = (rr, Lr, tr) => new Hr((tr => {
        const pr = rr.bodies();
        return {
          bodies: pr,
          press: Lr(pr, tr)
        }
      }), (rr => {
        let {
          bodies: Lr,
          press: pr
        } = rr;
        tr(Lr, pr)
      })),
      Vr = {
        running: !1,
        latchedAtMs: -1 / 0
      },
      zr = rr => {
        const Lr = {
          x: 0,
          y: 0,
          magnitude: 0,
          headingOffset: 0,
          jumpHeld: !1,
          jumpPressed: !1,
          running: !1,
          sprintHeld: !1
        };
        let tr = Vr;
        const Rr = new or.d,
          jr = sr.l.subscribe("appManagerUpdated|activeInputDevice", (Lr => {
            rr.deviceChanged(Lr)
          }));
        let cr = null,
          lr = 0;
        const Hr = () => {
          cr = null, (0, Ar.e)(null)
        };
        let Er = !1;
        const hr = new ur,
          zr = rr.look,
          Ur = new fr.e,
          rL = new fr.e,
          LL = Yr(rr),
          tL = sr.l.subscribe(xr.o, (Lr => {
            LL.pressPicked(rr.bodies(), Lr)
          })),
          pL = Qr(rr, ((rr, Lr) => rr.primaryFireDown(!Lr)), ((rr, Lr) => {
            rr.primaryFireUp(Lr)
          })),
          sL = Qr(rr, (rr => rr.altFireDown()), ((rr, Lr) => {
            rr.altFireUp(Lr)
          }));
        let KL = !1,
          CL = -1 / 0,
          bL = !1,
          kL = !1;
        const SL = (0, Zr.d)(gr.db),
          RL = (0, Zr.d)(gr.db),
          NL = new fr.e;
        let yL = !1;
        const qL = new Xr((() => rr.bodies())),
          BL = () => {
            SL.reset(), RL.reset(), NL.release(), qL.release(), (0, Ir.d)(!1), zr.release(), pL.cancel(), (0, dr.e)(!1), sL.cancel(), LL.release(), Ur.release(), rL.release(), Hr()
          },
          aL = function() {
            let pr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            BL(), bL = !1, pr || (KL = !1, tr = Vr, Object.assign(Lr, {
              x: 0,
              y: 0,
              magnitude: 0,
              headingOffset: 0,
              jumpHeld: !1,
              jumpPressed: !1,
              running: !1,
              sprintHeld: !1
            }), rr.stopMoving())
          };
        let eL = !1;
        const ZL = function(pr, Kr, Cr) {
            let br = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            if (!(0, Br.g)()) return void(eL || (eL = !0, KL = !1, rr.stopMoving()));
            eL = !1;
            const Sr = (0, yr.e)(),
              Nr = (0, Wr.d)(Kr, Sr.moveDeadzone),
              qr = (0, kr.h)("sprint");
            tr = (0, Wr.n)(tr, {
              sprintPressed: pr.wasPressed(qr),
              magnitude: Nr.magnitude,
              autoSprint: Sr.autoSprint,
              nowMs: Cr
            }), Lr.running = tr.running, Lr.sprintHeld = pr.isHeld(qr), Lr.x = Nr.x, Lr.y = Nr.y, Lr.magnitude = Nr.speed, Lr.headingOffset = Nr.headingOffset, Nr.magnitude > 0 && (!KL || Cr - CL >= 1e3) && (CL = Cr, sr.l.qN("stickMoved")), KL = Nr.magnitude > 0;
            const ar = (0, kr.h)("jump");
            if (Lr.jumpHeld = pr.isHeld(ar), Lr.jumpPressed = pr.wasPressed(ar), Lr.jumpPressed && rr.bodies().jumpDown(), br) return void rr.move(Lr, null);
            const er = (0, kr.h)("sneak"),
              Zr = Rr.filter({
                sneakHeld: pr.isHeld(er),
                sneakPressed: pr.wasPressed(er),
                sneakTogglePressed: qL.update(pr, (0, kr.h)("sneakToggle"), Cr, mr(), rr.zoomAllowed())
              }, Cr);
            rr.move(Lr, {
              ...Zr,
              mode: Sr.sneakMode
            })
          },
          vL = (rr, Lr) => {
            const tr = (0, kr.h)("chat");
            if ("off" === (0, yr.e)().quickChat) return void(rr.wasPressed(tr) && (Nr.b.consumeButton(tr), sr.l.qN(nr.b)));
            const pr = Ur.update(rr.wasPressed(tr), rr.isHeld(tr), Lr, mr());
            "tap" === pr || "hold" === pr && null === (0, ar.e)() ? sr.l.qN(nr.b) : "hold" === pr && (Nr.b.consumeButton(tr), sr.l.qN(wr.n))
          },
          wL = (Lr, tr) => {
            ((rr, Lr) => {
              const tr = (0, vr.d)(),
                pr = (0, kr.h)("emoteWheel");
              if ("wheel" === (0, yr.e)().emoteButton) return rr.wasPressed(pr) && (Nr.b.consumeButton(pr), sr.l.qN("requestEmoteWheelPadOpen", !0)), (0, vr.d)() !== tr;
              const Kr = rL.update(rr.wasPressed(pr), rr.isHeld(pr), Lr, mr());
              return "tap" === Kr ? sr.l.qN("requestEmoteRepeatLast") : "hold" === Kr && (Nr.b.consumeButton(pr), sr.l.qN("requestEmoteWheelPadOpen", !1)), (0, vr.d)() !== tr
            })(Lr, tr) || vL(Lr, tr), Lr.wasPressed((0, kr.h)("inventory")) && (Nr.b.consumeButton((0, kr.h)("inventory")), (0, br.Q)(Gr(), "inventory", rr.hasFullInventory())), Lr.wasPressed((0, kr.h)("pause")) && (Nr.b.consumeButton((0, kr.h)("pause")), (0, Sr.c)() === Cr.o.SOCIAL ? (0, br.P)(Gr(), Cr.o.SOCIAL) : (0, br.j)(Gr())), Lr.wasPressed((0, kr.h)("leaderboard")) && !(0, Kr.d)() && (Nr.b.consumeButton((0, kr.h)("leaderboard")), ((rr, Lr) => {
              if ("shop" === (0, Tr.b)()) return sr.l.qN(Jr.h), void(0, br.P)(rr, Cr.o.SHOP, !0);
              (0, br.U)(rr, Lr, (0, Dr.t)())
            })(Gr(), rr.hasLobbyTab()))
          },
          xL = (Lr, tr) => {
            const pr = rr.bodies();
            ((Lr, tr) => {
              const pr = (0, kr.h)("attack"),
                sr = Lr.wasPressed(pr);
              sr && !pL.isLatched() && (Er = rr.targetsBlock()), pL.update(sr, Lr.isHeld(pr), tr, "toggle" === (0, yr.e)().attackMode), pL.isLatched() && Er ? hr.update(rr.targetsBlock(), tr) && pL.unlatch() : hr.reset(), (0, dr.e)(pL.isLatched())
            })(Lr, tr), sL.update(Lr.wasPressed((0, kr.h)("use")), Lr.isHeld((0, kr.h)("use")), tr, !1), SL.update(Lr.isHeld((0, kr.h)("hotbarPrevious")), tr) && rr.scrollHotbar(-1), RL.update(Lr.isHeld((0, kr.h)("hotbarNext")), tr) && rr.scrollHotbar(1), ((Lr, tr, pr) => {
              const sr = (0, kr.h)("perspective"),
                Kr = (0, kr.h)("pickBlock"),
                Cr = rr.pickBlockAllowed();
              (0, Ir.d)(Cr && !yL && rr.targetsBlock());
              const br = () => {
                tr.pickBlock() && (yL = !0, (0, Ir.d)(!1))
              };
              if (!Cr || Kr !== sr) return NL.release(), Lr.wasPressed(sr) && tr.swapCameraZoom(), void(Cr && Lr.wasPressed(Kr) && br());
              const Sr = NL.update(Lr.wasPressed(Kr), Lr.isHeld(Kr), pr, mr());
              "tap" === Sr ? br() : "hold" === Sr && tr.swapCameraZoom()
            })(Lr, pr, tr), ((Lr, tr, pr) => {
              const sr = (0, kr.h)("drop");
              if (Lr.wasPressed(sr)) {
                tr.dropItem(!1);
                const rr = (0, yr.e)();
                "off" !== rr.buttonRepeat && (cr = pr, lr = Mr.d[rr.tapHoldTime].dropStackMs, (0, Ar.e)(lr))
              }
              null !== cr && (!Lr.isHeld(sr) || rr.selectedSlotEmpty() ? Hr() : pr - cr >= lr && (Hr(), tr.dropItem(!0)))
            })(Lr, pr, tr), LL.update(pr, Lr, tr, mr()), wL(Lr, tr)
          },
          jL = Nr.b.register({
            name: "gameplay",
            isActive: () => {
              const Lr = KL && "keyboardMouse" === pr.d.get("activeInputDevice") && !(0, qr.F)(),
                tr = (0, qr.h)() ? [ir.b] : [];
              return ((0, qr.h)() || Lr) && (0, er.e)(tr) && rr.hasPlayer()
            },
            onFrame: rr => {
              const Lr = performance.now(),
                tr = (0, yr.e)(),
                pr = (0, Wr.o)(rr, (0, Wr.j)(tr, (0, kr.h)("pause"), (0, Pr.d)().isSupported())),
                sr = (0, Wr.h)(pr, tr.swapSticks);
              return (0, qr.h)() ? (bL = !1, (0, er.e)() ? (kL = !1, zr.update(sr.look, tr, pr.isHeld((0, kr.h)("use"))), ZL(pr, sr.move, Lr), void xL(pr, Lr)) : (kL || (kL = !0, Rr.lostToPadScreen(), aL()), void vL(pr, Lr))) : (bL || (BL(), bL = !0), void ZL(pr, sr.move, Lr))
            },
            onDeactivate: rr => {
              (0, qr.h)() && Rr.lostToPadScreen(), aL(rr)
            },
            onPeekFrame: Lr => {
              (0, qr.h)() && (0, er.e)(ir.e) && rr.hasPlayer() ? ZL(Lr, (0, Wr.h)(Lr, (0, yr.e)().swapSticks).move, performance.now(), !0) : aL()
            }
          }),
          gL = (0, ir.c)(rr),
          cL = (() => {
            const rr = sr.l.subscribe(Fr.d, (rr => {
              !rr && (0, qr.h)() && "inGame" === pr.d.get("gameState") && sr.l.qN("showBottomMessage", {
                message: [{
                  translationKey: "controller:disconnected"
                }],
                timeoutLength: 3e3,
                type: "Warning"
              })
            }));
            return () => {
              sr.l.unsubscribe(rr)
            }
          })();
        return () => {
          aL(), rr.uninstall(), (0, Or.d)(!1), (0, Ir.d)(!1), sr.l.unsubscribe(jr), sr.l.unsubscribe(tL), jL(), gL(), cL(), zr.uninstall()
        }
      }
  },
  43340: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Br,
      c: () => er,
      e: () => qr
    });
    var pr = tr(1429),
      sr = tr(5270),
      Kr = tr(10216),
      Cr = tr(39099),
      br = tr(1972),
      kr = tr(1308),
      Sr = tr(9649),
      Rr = tr(10137),
      Nr = tr(10237);
    const yr = {
        emoteWheel: Kr.d,
        quickChatWheel: Rr.c,
        actionWheel: Nr.p
      },
      qr = Object.keys(yr),
      Br = "dead",
      ar = rr => (0, pr.p)().includes(rr),
      er = rr => {
        const Lr = [(0, Sr.l)(Br, (() => rr.hasPlayer() && rr.isPlayerDead())), (0, Sr.l)("sleeping", (() => ar(Cr.c))), (0, Sr.l)("turnstile", (() => ar(kr.i))), (0, Sr.l)("videoAd", br.g), (0, Sr.l)("replay", (() => (0, sr.d)() || rr.isReplayMode())), (0, Sr.l)("freeCamera", (() => rr.isFreeCameraOn())), ...Object.entries(yr).map((rr => {
          let [Lr, tr] = rr;
          return (0, Sr.l)(Lr, tr)
        }))];
        return () => {
          for (const rr of Lr) rr()
        }
      }
  },
  43333: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr,
      d: () => kr,
      h: () => br,
      j: () => Rr,
      k: () => Cr,
      l: () => Kr,
      n: () => Sr,
      o: () => Nr
    });
    var pr = tr(9600);
    class sr {
      constructor() {
        this.fullTiltSinceMs = null
      }
      update(rr, Lr, tr) {
        const sr = (0, pr.m)(rr, Lr.lookDeadzone);
        if (Math.hypot(sr.x, sr.y) < .9 || Math.abs(sr.x) < Math.abs(sr.y)) return this.fullTiltSinceMs = null, 1;
        null === this.fullTiltSinceMs && (this.fullTiltSinceMs = tr);
        const Kr = (Cr = Lr.lookSensitivityX, Math.min(1, 100 / Cr));
        var Cr;
        return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (tr - this.fullTiltSinceMs - 250 * Kr) / (200 * Kr)))
      }
      reset() {
        this.fullTiltSinceMs = null
      }
    }
    const Kr = (rr, Lr, tr, sr, Kr) => {
        let Cr = 1;
        return "boost" === tr.lookCurve ? Cr = rr.update(Lr, tr, Kr) : rr.reset(),
          function(rr, Lr) {
            let {
              yawBoost: tr = 1,
              aiming: sr = !1
            } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
            const Kr = (0, pr.j)((0, pr.m)(rr, Lr.lookDeadzone), Lr.lookCurve),
              Cr = 220 * Math.PI / 180,
              br = sr ? Lr.aimLookSensitivity / 100 : 1,
              kr = Lr.lookSensitivityX / 100 * br,
              Sr = Lr.lookSensitivityY / 100 * br;
            return {
              yawRadPerSec: Kr.x * Cr * kr * tr * (Lr.invertLookX ? -1 : 1),
              pitchRadPerSec: Kr.y * Cr * .7 * Sr * (Lr.invertLookY ? -1 : 1)
            }
          }(Lr, tr, {
            yawBoost: Cr,
            aiming: sr
          })
      },
      Cr = (rr, Lr) => {
        const tr = Math.max(0, Math.min(250, Lr)) / 1e3;
        return {
          oW: rr.yawRadPerSec * tr,
          OW: rr.pitchRadPerSec * tr
        }
      },
      br = (rr, Lr) => Lr ? {
        move: rr.rightStick,
        look: rr.leftStick
      } : {
        move: rr.leftStick,
        look: rr.rightStick
      },
      kr = (rr, Lr) => {
        const tr = (0, pr.m)(rr, Lr),
          sr = Math.min(1, Math.hypot(tr.x, tr.y));
        return {
          magnitude: sr,
          speed: Math.min(1, sr / .8),
          headingOffset: 0 === sr ? 0 : Math.atan2(tr.x, -tr.y),
          x: tr.x,
          y: tr.y
        }
      },
      Sr = (rr, Lr) => {
        let {
          sprintPressed: tr,
          magnitude: pr,
          autoSprint: sr,
          nowMs: Kr
        } = Lr;
        const Cr = tr ? Kr : rr.latchedAtMs,
          br = (rr => {
            let {
              running: Lr,
              magnitude: tr,
              sprintPressed: pr,
              autoSprint: sr
            } = rr;
            return !(tr < .5) && (!!pr || !!(sr && tr >= .9) || Lr)
          })({
            running: rr.running,
            magnitude: pr,
            sprintPressed: Kr - Cr <= 1e3,
            autoSprint: sr
          });
        return {
          running: br,
          latchedAtMs: br ? -1 / 0 : Cr
        }
      },
      Rr = (rr, Lr, tr) => tr && rr.gyroAiming && "button" === rr.gyroActivation && rr.gyroButton !== Lr ? rr.gyroButton : null,
      Nr = (rr, Lr) => Lr ? {
        ...rr,
        isHeld: tr => tr !== Lr && rr.isHeld(tr),
        wasPressed: tr => tr !== Lr && rr.wasPressed(tr),
        wasReleased: tr => tr !== Lr && rr.wasReleased(tr),
        value: tr => tr === Lr ? 0 : rr.value(tr)
      } : rr
  },
  43349: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      e: () => pr
    });
    const pr = rr => {
      let {
        mode: Lr,
        sneakHeld: tr,
        sneakPressed: pr,
        sneakTogglePressed: sr,
        descending: Kr,
        canCrouch: Cr,
        toggled: br
      } = rr;
      return Cr ? Kr ? {
        crouchHeld: tr,
        toggled: !1
      } : "hold" === Lr ? {
        crouchHeld: tr,
        toggled: sr ? !br : br
      } : {
        crouchHeld: !1,
        toggled: pr || sr ? !br : br
      } : {
        crouchHeld: !1,
        toggled: !1
      }
    };
    class sr {
      constructor() {
        this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
      }
      lostToPadScreen() {
        this.regainPending = !0
      }
      filter(rr, Lr) {
        this.regainPending && (this.regainPending = !1, this.regainedAtMs = Lr, this.graceEndsMs = Lr + 500);
        const tr = Lr < this.graceEndsMs;
        return tr && (rr.sneakPressed || rr.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, Lr + 300))), rr.sneakHeld ? tr && rr.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
          sneakHeld: rr.sneakHeld && !this.ignoringHeld,
          sneakPressed: rr.sneakPressed && !this.ignoringHeld,
          sneakTogglePressed: rr.sneakTogglePressed && !tr
        }
      }
    }
  },
  43318: (rr, Lr, tr) => {
    tr(10268)
  },
  43326: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => wr
    });
    var pr = tr(33),
      sr = tr(10216),
      Kr = tr(10228),
      Cr = tr(9610),
      br = tr(9641),
      kr = tr(9617),
      Sr = tr(43333),
      Rr = tr(43340),
      Nr = tr(9649),
      yr = tr(9600),
      qr = tr(10137),
      Br = tr(10237);
    const ar = [{
        isOpen: sr.g,
        openButton: () => (0, Cr.h)("emoteWheel"),
        aim: rr => {
          pr.l.qN("emoteWheelPadAim", rr)
        },
        commit: rr => {
          pr.l.qN("requestEmoteWheelPadCommit", rr)
        },
        close: () => {
          pr.l.qN("requestEmoteWheelClose")
        }
      }, {
        isOpen: qr.c,
        openButton: () => (0, Cr.h)("chat"),
        aim: rr => {
          pr.l.qN(qr.g, rr)
        },
        commit: rr => {
          pr.l.qN(qr.k, rr)
        },
        close: () => {
          pr.l.qN(qr.h)
        },
        keptOpenBy: [Rr.b]
      }, {
        isOpen: Br.p,
        openButton: () => (0, Cr.h)("actionButton"),
        aim: rr => {
          pr.l.qN(Br.e, rr)
        },
        commit: rr => {
          pr.l.qN(Br.i, rr)
        },
        close: () => {
          pr.l.qN(Br.f)
        }
      }],
      er = () => {
        var rr;
        return null !== (rr = ar.find((rr => rr.isOpen()))) && void 0 !== rr ? rr : null
      },
      Zr = rr => (0, Cr.H)(rr.openButton()),
      vr = (rr, Lr) => !(0, yr.P)(rr.frame.values, Lr),
      wr = () => {
        let rr = null,
          Lr = !1,
          tr = !1;
        return br.b.register({
          name: "wheel",
          isActive: () => null !== er(),
          peek: () => {
            const rr = er();
            return rr && Zr(rr) ? null : {
              over: "gameplay",
              stick: (0, kr.e)().swapSticks ? "right" : "left"
            }
          },
          onFrame: pr => {
            var sr;
            const yr = er();
            if (!yr) return;
            if (null !== (0, Nr.b)([...Rr.e, ...null !== (sr = yr.keptOpenBy) && void 0 !== sr ? sr : []])) return void yr.close();
            const qr = yr.openButton(),
              Br = (0, Sr.h)(pr.frame, (0, kr.e)().swapSticks),
              ar = Zr(yr) ? Br.move : Br.look;
            rr !== yr ? (rr = yr, Lr = !vr(pr, qr) || Math.hypot(ar.x, ar.y) >= Kr.B, tr = !1) : tr && (tr = !1, vr(pr, qr) && (Lr = !1)), yr.aim(ar);
            const wr = (0, Cr.h)("menuConfirm"),
              xr = (0, Cr.h)("menuBack");
            return pr.wasPressed(xr) ? (br.b.consumeButton(xr), void yr.close()) : pr.wasPressed(wr) || pr.wasPressed(qr) ? (br.b.consumeButton(wr), br.b.consumeButton(qr), void yr.commit(!1)) : void(Lr && vr(pr, qr) && (Lr = !1, yr.commit(!0)))
          },
          onDeactivate: () => {
            tr = null !== rr && er() === rr, tr || (rr = null, Lr = !1)
          }
        })
      }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);