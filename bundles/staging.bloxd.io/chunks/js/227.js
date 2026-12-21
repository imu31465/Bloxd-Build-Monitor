export const id = 227;
export const ids = [227];
export const modules = {
  39044: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => bk
    });
    jk(39053);
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(39040);

    function Tk(kk, Rk) {
      return Math.max(1, Math.round(kk * Rk))
    }

    function ck(kk, Rk) {
      const jk = Rk * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
        rk = function(kk, Rk) {
          if (kk.lines) return Tk(kk.lineThickness, Rk) % 2;
          if (kk.dot) return Tk(kk.dotSize, Rk) % 2;
          return yk(kk, Rk) % 2
        }(kk, Rk),
        Yk = Uk(kk.lineThickness * jk, rk),
        Qk = Tk(kk.lineLength, jk),
        wk = Math.round(kk.gap * jk),
        ck = kk.outline > 0 ? Tk(kk.outline, jk) : 0,
        Ck = [];
      if (kk.lines && (Ck.push({
          x: Yk + wk,
          y: 0,
          w: Qk,
          h: Yk,
          arm: "right"
        }), Ck.push({
          x: -wk - Qk,
          y: 0,
          w: Qk,
          h: Yk,
          arm: "left"
        }), Ck.push({
          x: 0,
          y: Yk + wk,
          w: Yk,
          h: Qk,
          arm: "down"
        }), kk.tStyle || Ck.push({
          x: 0,
          y: -wk - Qk,
          w: Yk,
          h: Qk,
          arm: "up"
        }), 0 === wk && Ck.push({
          x: 0,
          y: 0,
          w: Yk,
          h: Yk
        })), kk.dot) {
        const Rk = Uk(kk.dotSize * jk, rk),
          Qk = kk.lines && 0 === wk && kk.dotSize > kk.lineThickness ? Math.max(Rk, Yk + 2) : Rk,
          Tk = (Yk - Qk) / 2;
        Ck.push({
          x: Tk,
          y: Tk,
          w: Qk,
          h: Qk
        })
      }
      const Ek = Ck.map((kk => ({
        ...kk,
        x: kk.x - ck,
        y: kk.y - ck,
        w: kk.w + 2 * ck,
        h: kk.h + 2 * ck
      })));
      let Gk = null,
        Lk = null;
      if (kk.circle) {
        const Rk = Tk(kk.circleThickness, jk),
          Qk = function(kk, Rk) {
            return kk + (kk % 2 === Rk ? 0 : 1)
          }(yk(kk, jk), rk),
          wk = (Yk - Qk) / 2;
        Gk = Ak(wk, Qk, Rk), ck > 0 && (Lk = Ak(wk - ck, Qk + 2 * ck, Rk + 2 * ck))
      }
      return {
        cell: Yk,
        fills: Ck,
        outlines: ck > 0 ? Ek : [],
        ring: Gk,
        ringOutline: Lk
      }
    }

    function yk(kk, Rk) {
      return Math.round(kk.circleRadius * Rk * 2 + Tk(kk.circleThickness, Rk))
    }

    function Uk(kk, Rk) {
      return Math.max(2 - Rk, 2 * Math.round((kk - Rk) / 2) + Rk)
    }

    function Ak(kk, Rk, jk) {
      const rk = 2 * jk >= Rk - 1;
      return {
        x: kk,
        y: kk,
        size: Rk,
        border: Math.min(jk, Math.floor(Rk / 2)),
        filled: rk
      }
    }
    var Ck = jk(1413);
    const Ek = 1.4,
      Gk = .999,
      Lk = .001;

    function Dk(kk) {
      return String(kk ? Gk : Lk)
    }

    function bk(kk) {
      return "classic" === kk.settings.style ? (0, Ck.jsx)(dk, {
        ...kk
      }) : (0, Ck.jsx)(pk, {
        ...kk
      })
    }
    const Bk = .125;

    function Ik(kk, Rk) {
      const jk = {};
      if (kk.color !== wk.f.color && (jk.color = (0, wk.k)(kk.color)), kk.opacity !== wk.f.opacity && (jk.opacity = kk.opacity / 100), kk.outline !== wk.f.outline || kk.outlineColor !== wk.f.outlineColor) {
        const Rk = kk.outline,
          rk = (0, wk.k)(kk.outlineColor);
        jk.textShadow = Rk > 0 ? `-${Rk}px 0 ${rk}, 0 ${Rk}px ${rk}, ${Rk}px 0 ${rk}, 0 -${Rk}px ${rk}` : "none"
      }
      if (kk.size !== wk.f.size) {
        const rk = kk.size / 100;
        jk.fontSize = Rk ? `calc(max(1.3rem, 18px) * ${rk})` : `calc(1.3rem * ${rk})`, jk.marginTop = `-${Bk}em`, jk.transformOrigin = `50% calc(50% + ${Bk}em)`
      }
      return jk
    }

    function dk(kk) {
      let {
        settings: Rk,
        touch: jk,
        inPreview: rk,
        inEditor: wk,
        pressed: Tk = !1,
        pressRef: ck
      } = kk;
      const yk = (0, Qk.useRef)(null),
        Uk = (0, Qk.useRef)(null),
        Ak = void 0 !== ck && Rk.growOnClick;
      (0, Qk.useLayoutEffect)((() => {
        if (ck && Ak) return ck.current = kk => {
          yk.current && Uk.current && (yk.current.style.opacity = Dk(!kk), Uk.current.style.opacity = Dk(kk))
        }, () => {
          ck.current = null
        }
      }), [ck, Ak]);
      const Gk = kk => (0, Ck.jsx)("div", {
        className: Yk()("Crosshair", {
          Touch: jk,
          CrosshairInPreview: rk,
          CrosshairInEditor: wk || rk
        }),
        style: {
          transform: kk ? `scale(${Ek})` : "scale(1)",
          ...Ik(Rk, jk)
        },
        children: "+"
      });
      return Ak ? (0, Ck.jsxs)(Ck.Fragment, {
        children: [(0, Ck.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: yk,
          style: {
            opacity: Dk(!Tk)
          },
          children: Gk(!1)
        }), (0, Ck.jsx)("div", {
          className: "CrosshairPressSwap",
          ref: Uk,
          style: {
            opacity: Dk(Tk)
          },
          children: Gk(!0)
        })]
      }) : Gk(Tk && Rk.growOnClick)
    }

    function lk(kk, Rk) {
      return kk / Rk + "px"
    }

    function Sk(kk, Rk, jk, rk) {
      return {
        ...Kk(kk, Rk, jk),
        width: lk(kk.w, jk),
        height: lk(kk.h, jk),
        background: rk
      }
    }

    function qk(kk, Rk, jk) {
      return {
        left: lk(kk.x, Rk),
        top: lk(kk.y, Rk),
        width: lk(kk.size, Rk),
        height: lk(kk.size, Rk),
        borderWidth: lk(kk.border, Rk),
        borderColor: jk,
        background: kk.filled ? jk : void 0
      }
    }
    const nk = {
      left: [-1, 0],
      right: [1, 0],
      up: [0, -1],
      down: [0, 1]
    };

    function Kk(kk, Rk, jk) {
      const [rk, Yk] = kk.arm ? nk[kk.arm] : [0, 0], Qk = Math.round(Rk * jk);
      return {
        left: lk(kk.x + rk * Qk, jk),
        top: lk(kk.y + Yk * Qk, jk)
      }
    }

    function ak(kk) {
      return kk.arm ? {
        "data-arm": kk.arm,
        "data-x": kk.x,
        "data-y": kk.y
      } : {}
    }

    function pk(kk) {
      let {
        settings: Rk,
        inPreview: jk,
        inEditor: rk,
        pressed: Tk = !1,
        spread: yk,
        spreadRef: Uk
      } = kk;
      const Ak = (0, Qk.useRef)(null),
        {
          box: Gk,
          dpr: Lk
        } = function(kk) {
          const [Rk, jk] = (0, Qk.useState)({
            box: {
              left: 0,
              top: 0,
              width: 0,
              height: 0
            },
            dpr: 1
          });
          return (0, Qk.useLayoutEffect)((() => {
            const Rk = kk.current;
            if (!Rk) return;
            const rk = () => {
              const kk = Rk.getBoundingClientRect(),
                rk = window.devicePixelRatio || 1;
              jk((Rk => Rk.dpr === rk && Rk.box.left === kk.left && Rk.box.top === kk.top && Rk.box.width === kk.width && Rk.box.height === kk.height ? Rk : {
                box: {
                  left: kk.left,
                  top: kk.top,
                  width: kk.width,
                  height: kk.height
                },
                dpr: rk
              }))
            };
            rk();
            const Yk = new ResizeObserver(rk);
            return Yk.observe(Rk), window.addEventListener("resize", rk), window.addEventListener("scroll", rk, !0), () => {
              Yk.disconnect(), window.removeEventListener("resize", rk), window.removeEventListener("scroll", rk, !0)
            }
          }), [kk]), Rk
        }(Ak),
        Dk = (0, Qk.useRef)(Lk);
      Dk.current = Lk;
      const bk = ck(Rk, Lk, Tk && Rk.growOnClick ? Ek : 1),
        Bk = function(kk, Rk, jk) {
          const rk = Math.round((kk.left + kk.width / 2) * jk - Rk / 2),
            Yk = Math.round((kk.top + kk.height / 2) * jk - Rk / 2);
          return {
            x: rk / jk - kk.left,
            y: Yk / jk - kk.top
          }
        }(Gk, bk.cell, Lk),
        Ik = (0, wk.k)(Rk.color),
        dk = (0, wk.k)(Rk.outlineColor),
        lk = (0, Qk.useRef)(0);
      (0, Qk.useLayoutEffect)((() => {
        if (Uk) return Uk.current = kk => {
          var Rk;
          lk.current = kk, null === (Rk = Ak.current) || void 0 === Rk || Rk.querySelectorAll("[data-arm]").forEach((Rk => {
            Object.assign(Rk.style, Kk(function(kk) {
              return {
                x: Number(kk.dataset.x),
                y: Number(kk.dataset.y),
                arm: kk.dataset.arm
              }
            }(Rk), kk, Dk.current))
          }))
        }, () => {
          Uk.current = null
        }
      }), [Uk]);
      const nk = null !== yk && void 0 !== yk ? yk : lk.current;
      return (0, Ck.jsx)("div", {
        ref: Ak,
        className: Yk()("CrosshairShapes", {
          CrosshairInPreview: jk,
          CrosshairInEditor: rk || jk,
          CrosshairSpreads: void 0 !== Uk
        }),
        children: (0, Ck.jsx)("div", {
          className: "CrosshairShapesOrigin",
          style: {
            left: Bk.x,
            top: Bk.y,
            opacity: Rk.opacity / 100
          },
          children: (0, Ck.jsxs)("div", {
            className: "CrosshairShapesPress",
            children: [bk.ringOutline && (0, Ck.jsx)("div", {
              className: "CrosshairRing",
              style: qk(bk.ringOutline, Lk, dk)
            }), bk.outlines.map(((kk, Rk) => (0, Ck.jsx)("div", {
              className: "CrosshairPart",
              ...ak(kk),
              style: Sk(kk, nk, Lk, dk)
            }, `o${Rk}`))), bk.ring && (0, Ck.jsx)("div", {
              className: "CrosshairRing",
              style: qk(bk.ring, Lk, Ik)
            }), bk.fills.map(((kk, Rk) => (0, Ck.jsx)("div", {
              className: "CrosshairPart",
              ...ak(kk),
              style: Sk(kk, nk, Lk, Ik)
            }, `f${Rk}`)))]
          })
        })
      })
    }
  },
  39059: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      f: () => Dk,
      i: () => Lk
    });
    var rk = jk(39040);
    const Yk = "XH1-",
      Qk = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
      wk = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
      Tk = ["color", "outlineColor"],
      ck = 1 + 3 * Tk.length + wk.length + 1,
      yk = Math.ceil(8 * ck / Math.log2(62)),
      Uk = Yk.length + yk;

    function Ak(kk) {
      let Rk = 90;
      for (const jk of kk) Rk = 31 * Rk + jk & 255;
      return Rk
    }
    const Ck = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      Ek = BigInt(Ck.length);

    function Gk(kk, Rk) {
      let jk = 0n;
      for (const Yk of kk) {
        const kk = Ck.indexOf(Yk);
        if (kk < 0) return null;
        jk = jk * Ek + BigInt(kk)
      }
      if (jk >> BigInt(8 * Rk) !== 0n) return null;
      const rk = [];
      for (let Yk = 0; Yk < Rk; Yk++) rk.unshift(Number(0xffn & jk)), jk >>= 8n;
      return rk
    }

    function Lk(kk) {
      let Rk = "shapes" === kk.style ? 1 : 0;
      Qk.forEach(((jk, rk) => {
        kk[jk] && (Rk |= 1 << rk + 1)
      }));
      const jk = [Rk];
      for (const Yk of Tk) {
        const Rk = (0, rk.h)(Yk, kk[Yk]);
        jk.push(Rk >> 16 & 255, Rk >> 8 & 255, 255 & Rk)
      }
      for (const Yk of wk) {
        const {
          min: Rk,
          step: Qk
        } = rk.b[Yk];
        jk.push(Math.round(((0, rk.h)(Yk, kk[Yk]) - Rk) / Qk))
      }
      return jk.push(Ak(jk)), Yk + function(kk, Rk) {
        let jk = 0n;
        for (const Yk of kk) jk = jk << 8n | BigInt(Yk);
        let rk = "";
        for (let Yk = 0; Yk < Rk; Yk++) rk = Ck[Number(jk % Ek)] + rk, jk /= Ek;
        return rk
      }(jk, yk)
    }

    function Dk(kk) {
      for (const Rk of kk.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${yk}})`, "gi"))) {
        const kk = bk(Gk(Rk[1], ck));
        if (kk) return kk
      }
      return null
    }

    function bk(kk) {
      if (!kk || kk.length !== ck || Ak(kk.slice(0, -1)) !== kk[kk.length - 1]) return null;
      const Rk = kk[0],
        jk = {
          ...rk.f,
          style: 1 & Rk ? "shapes" : "classic"
        };
      Qk.forEach(((kk, rk) => {
        jk[kk] = 0 !== (Rk & 1 << rk + 1)
      }));
      let Yk = 1;
      for (const rk of Tk) jk[rk] = kk[Yk] << 16 | kk[Yk + 1] << 8 | kk[Yk + 2], Yk += 3;
      for (const Qk of wk) {
        const {
          min: Rk,
          step: wk
        } = rk.b[Qk];
        jk[Qk] = (0, rk.h)(Qk, Rk + kk[Yk] * wk), Yk++
      }
      return jk
    }
  },
  39040: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk,
      f: () => Yk,
      h: () => Qk,
      k: () => yk,
      m: () => ck,
      o: () => Uk,
      s: () => Tk,
      v: () => wk
    });
    const rk = {
        opacity: {
          min: 5,
          max: 100,
          step: 1
        },
        outline: {
          min: 0,
          max: 4,
          step: .1
        },
        size: {
          min: 25,
          max: 400,
          step: 5
        },
        lineLength: {
          min: .5,
          max: 40,
          step: .5
        },
        lineThickness: {
          min: .5,
          max: 10,
          step: .5
        },
        gap: {
          min: 0,
          max: 40,
          step: .5
        },
        dotSize: {
          min: .5,
          max: 12,
          step: .5
        },
        circleRadius: {
          min: 1,
          max: 60,
          step: .5
        },
        circleThickness: {
          min: .5,
          max: 6,
          step: .5
        },
        color: {
          min: 0,
          max: 16777215,
          step: 1
        },
        outlineColor: {
          min: 0,
          max: 16777215,
          step: 1
        }
      },
      Yk = Object.freeze({
        style: "classic",
        color: 16777215,
        opacity: 100,
        outline: 1.2,
        outlineColor: 0,
        growOnClick: !0,
        size: 100,
        lines: !0,
        lineLength: 6,
        lineThickness: 2,
        gap: 3,
        tStyle: !1,
        dot: !1,
        dotSize: 2,
        circle: !1,
        circleRadius: 10,
        circleThickness: 1,
        forGuns: !1
      });

    function Qk(kk, Rk) {
      var jk;
      const {
        min: Qk,
        max: wk,
        step: Tk
      } = rk[kk];
      if (!Number.isFinite(Rk)) return Yk[kk];
      const ck = (null !== (jk = String(Tk).split(".")[1]) && void 0 !== jk ? jk : "").length,
        yk = Number((Math.round(Rk / Tk) * Tk).toFixed(ck));
      return Math.min(wk, Math.max(Qk, yk))
    }

    function wk(kk, Rk, jk) {
      const rk = "number" === typeof jk ? Qk(Rk, jk) : jk;
      return {
        ...kk,
        [Rk]: rk
      }
    }

    function Tk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
      return Object.keys(Yk).every((rk => jk.includes(rk) || kk[rk] === Rk[rk]))
    }

    function ck(kk) {
      return Tk(kk, Yk)
    }

    function yk(kk) {
      return `#${kk.toString(16).padStart(6,"0")}`
    }

    function Uk(kk) {
      const Rk = /^#?([0-9a-f]{6})$/i.exec(kk.trim());
      return Rk ? parseInt(Rk[1], 16) : null
    }
  },
  39064: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Uk,
      d: () => Ak,
      h: () => Ck,
      k: () => Ek
    });
    var rk = jk(76),
      Yk = jk(39),
      Qk = jk(39059),
      wk = jk(39040);
    const Tk = "crosshairCode";
    let ck = null;
    const yk = new Set;

    function Uk() {
      if (null === ck) {
        var kk;
        const Rk = Yk.k.getItem(Tk);
        ck = null !== (kk = "string" === typeof Rk ? (0, Qk.f)(Rk) : null) && void 0 !== kk ? kk : wk.f
      }
      return ck
    }

    function Ak(kk) {
      ck = kk, (0, wk.m)(kk) ? Yk.k.removeItem(Tk) : Yk.k.setItem(Tk, (0, Qk.i)(kk));
      for (const Rk of yk) Rk()
    }

    function Ck(kk) {
      return yk.add(kk), () => {
        yk.delete(kk)
      }
    }

    function Ek() {
      const [kk, Rk] = (0, rk.useState)(Uk);
      return (0, rk.useEffect)((() => {
        const kk = () => {
          Rk(Uk())
        };
        return kk(), Ck(kk)
      }), []), kk
    }
  },
  39153: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      e: () => ck,
      i: () => Tk
    });
    var rk = jk(163);
    const Yk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let Qk = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      wk = Yk;
    new Map, new Map, new Map;

    function Tk(kk) {
      var Rk;
      return null !== (Rk = (0, rk.b)(Qk, kk)) && void 0 !== Rk ? Rk : null
    }

    function ck(kk) {
      var Rk;
      return null !== (Rk = (0, rk.b)(wk, kk)) && void 0 !== Rk ? Rk : null
    }

    function yk(kk, Rk) {
      const jk = kk[Rk];
      return void 0 === jk || null === ("pet" === Rk ? Tk(jk) : ck(jk)) ? null : jk
    }
  },
  39035: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      g: () => Yk
    });
    var rk = jk(21);

    function Yk(kk, Rk) {
      return kk && !Rk
    }

    function Qk() {
      return Yk(rk.c.get("isTouchScreen"), rk.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  12784: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk,
      e: () => wk,
      g: () => Tk,
      h: () => ck
    });
    var rk = jk(29);
    const Yk = "touchSprintChanged";
    let Qk = !0;

    function wk() {
      return Qk
    }

    function Tk(kk) {
      kk !== Qk && (Qk = kk, rk.l.EA(Yk, kk))
    }

    function ck(kk, Rk) {
      return null !== kk && null !== Rk && kk > Rk
    }
  },
  39156: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk
    });
    var rk = jk(163);
    const Yk = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":50,"frames":16,"glow":true,"rows":16}}');

    function Qk(kk) {
      return (0, rk.b)(Yk, kk)
    }
  },
  39053: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);