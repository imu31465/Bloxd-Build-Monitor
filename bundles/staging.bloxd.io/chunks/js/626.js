export const id = 626;
export const ids = [626];
export const modules = {
  54576: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      CharacterPreview: () => Br
    });
    var pr = tr(72),
      sr = tr(4122),
      Kr = tr(1378),
      Cr = tr(3846),
      br = tr(36010),
      kr = tr(5192),
      Sr = tr(4648),
      Rr = tr(1423);
    let Nr = null;
    const yr = [],
      qr = .6 * Math.PI,
      Br = (0, pr.memo)((0, pr.forwardRef)((function(rr, Lr) {
        let {
          onReady: tr,
          onDrawn: Br,
          onSetupFailed: ar,
          owner: er = "other",
          framing: Zr = "player",
          forcedCosmetics: vr,
          zR: wr,
          emotePlaySeq: xr,
          turntableFromYaw: jr = null,
          nametag: gr
        } = rr;
        const cr = (0, pr.useRef)(null),
          {
            width: lr,
            height: fr
          } = (0, sr.c)(cr),
          ur = (0, pr.useRef)({
            width: lr,
            height: fr
          });
        ur.current = {
          width: lr,
          height: fr
        };
        const Hr = (0, pr.useRef)(null),
          Er = (0, pr.useRef)({}),
          Yr = (0, pr.useRef)({}),
          [Fr, ir] = (0, pr.useState)(!1),
          nr = (0, pr.useRef)(tr);
        nr.current = tr;
        const Dr = (0, pr.useRef)(Br);
        Dr.current = Br;
        const Tr = (0, pr.useRef)(ar);
        Tr.current = ar;
        const Jr = (0, pr.useRef)(null),
          Wr = (0, pr.useRef)(!1),
          Pr = (0, pr.useRef)(gr);
        Pr.current = gr;
        const or = (0, pr.useRef)(!0),
          Or = (0, pr.useRef)(!1),
          Ar = (0, pr.useCallback)((() => {
            const rr = Hr.current;
            if (!rr || !Dr.current || Wr.current || !Or.current) return;
            const Lr = {};
            Jr.current = Lr, queueMicrotask((() => {
              if (Jr.current !== Lr) return;
              const tr = Promise.all(Kr.t.map((Lr => rr.untilDrawn(Lr)))).then((() => !0), (rr => (console.error("Failed to draw the character preview", rr), !1))),
                pr = new Promise((rr => {
                  setTimeout((() => {
                    rr(!1)
                  }), 1e4)
                }));
              Promise.race([tr, pr]).then((tr => {
                const pr = Dr.current;
                Hr.current === rr && Jr.current === Lr && !Wr.current && pr && (Wr.current = !0, pr(tr))
              }))
            }))
          }), []);
        return (0, pr.useImperativeHandle)(Lr, (() => {
          const rr = (rr, Lr) => {
            var tr;
            (Er.current[rr] = Lr, null !== vr && void 0 !== vr && vr[rr]) || (null === (tr = Hr.current) || void 0 === tr || tr.setCosmetic(rr, Lr), Ar())
          };
          return {
            updateCosmetic: rr,
            setAllCosmetics(Lr) {
              for (const pr of Kr.t) {
                var tr;
                rr(pr, null !== (tr = Lr[pr]) && void 0 !== tr ? tr : (0, Cr.b)(pr))
              }
            },
            isReady() {
              var rr, Lr;
              return null !== (rr = null === (Lr = Hr.current) || void 0 === Lr ? void 0 : Lr.isReady()) && void 0 !== rr && rr
            },
            resetCamera() {
              var rr;
              null === (rr = Hr.current) || void 0 === rr || rr.resetCamera()
            },
            setOrbit(rr) {
              var Lr;
              null === (Lr = Hr.current) || void 0 === Lr || Lr.setOrbit(rr)
            },
            turnCamera(rr) {
              var Lr;
              const tr = br.e[Zr];
              null === (Lr = Hr.current) || void 0 === Lr || Lr.setOrbit({
                ...tr,
                yaw: tr.yaw + rr
              })
            },
            async ensureReadyForCapture(rr) {
              var Lr;
              await (null === (Lr = Hr.current) || void 0 === Lr ? void 0 : Lr.untilDrawn(rr))
            },
            getDevTools() {
              var rr;
              return null !== (rr = Hr.current) && void 0 !== rr && rr.isReady() ? Hr.current.dev : null
            },
            setNametagShown(rr) {
              var Lr, tr;
              or.current = rr, null === (Lr = Hr.current) || void 0 === Lr || Lr.setNametag(rr && null !== (tr = Pr.current) && void 0 !== tr ? tr : null)
            }
          }
        }), [vr, Zr, Ar]), (0, pr.useEffect)((() => {
          const rr = kr.d.register(er);
          let Lr = !0;
          const tr = rr => {
            const tr = Hr.current,
              pr = br.i.openCharacter(cr.current, Zr);
            if (Hr.current = pr, Nr = pr, tr) {
              tr.close();
              const {
                width: rr,
                height: Lr
              } = ur.current;
              rr > 0 && Lr > 0 && pr.resize(rr, Lr)
            }
            Yr.current = {}, ir(!1), pr.ready.then((() => {
              if (Lr && Hr.current === pr)
                if (ir(!0), rr) {
                  pr.resetCamera();
                  for (const rr of Kr.t) {
                    var tr;
                    pr.setCosmetic(rr, null !== (tr = Er.current[rr]) && void 0 !== tr ? tr : (0, Cr.b)(rr))
                  }
                } else nr.current()
            })).catch((rr => {
              var tr;
              (console.error("Failed to set up the character preview", rr), Lr && Hr.current === pr) && (null === (tr = Tr.current) || void 0 === tr || tr.call(Tr))
            }))
          };
          tr(!1);
          const pr = {
            reopen: () => {
              tr(!0)
            }
          };
          return yr.push(pr), () => {
            Lr = !1, rr();
            const tr = Hr.current;
            Nr === tr && (tr.resetCamera(), Nr = null), tr.close(), Hr.current = null;
            const sr = yr.indexOf(pr);
            if (yr.splice(sr, 1), sr === yr.length && sr > 0) {
              const rr = yr[sr - 1];
              queueMicrotask((() => {
                yr.at(-1) === rr && null === Nr && br.i.sharesCharacter() && rr.reopen()
              }))
            }
          }
        }), []), (0, pr.useEffect)((() => {
          lr <= 0 || fr <= 0 || Hr.current.resize(lr, fr)
        }), [lr, fr]), (0, pr.useEffect)((() => {
          if (!Fr) return;
          const rr = Yr.current;
          for (const Lr of Kr.t) {
            const tr = null === vr || void 0 === vr ? void 0 : vr[Lr],
              pr = rr[Lr];
            tr && tr !== pr ? Hr.current.setCosmetic(Lr, tr) : !tr && pr && Er.current[Lr] && Hr.current.setCosmetic(Lr, Er.current[Lr])
          }
          Yr.current = {
            ...vr
          }, Or.current = !0, Ar()
        }), [vr, Fr, Ar]), (0, pr.useEffect)((() => {
          Fr && Hr.current.playEmote(null !== wr && void 0 !== wr ? wr : null)
        }), [wr, xr, Fr]), (0, pr.useEffect)((() => {
          Fr && or.current && Hr.current.setNametag(null !== gr && void 0 !== gr ? gr : null)
        }), [gr, Fr]), (0, pr.useEffect)((() => {
          if (!Fr || null === jr) return;
          const rr = Hr.current,
            {
              pitch: Lr,
              radius: tr
            } = br.e[Zr];
          if ((0, Sr.e)()) return rr.setOrbit({
            yaw: jr + qr,
            pitch: Lr,
            radius: tr
          }), () => {
            Nr === rr && rr.resetCamera()
          };
          const pr = performance.now();
          let sr = 0;
          const Kr = Cr => {
            Hr.current === rr && (rr.setOrbit({
              yaw: jr + (Cr - pr) / 6e3 * 2 * Math.PI,
              pitch: Lr,
              radius: tr
            }), sr = requestAnimationFrame(Kr))
          };
          return sr = requestAnimationFrame(Kr), () => {
            cancelAnimationFrame(sr), Nr === rr && rr.resetCamera()
          }
        }), [Fr, jr]), (0, Rr.jsx)("div", {
          className: "CharCustomisationPreview",
          ref: cr
        })
      })))
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);