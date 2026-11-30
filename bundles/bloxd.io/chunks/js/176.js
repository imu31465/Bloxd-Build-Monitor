export const id = 176;
export const ids = [176];
export const modules = {
  10296: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => MC,
      g: () => qC
    });
    var oC = lC(81),
      aC = lC(29),
      PC = lC(3691),
      AC = lC(4888),
      KC = lC(10301);
    const LC = 6,
      vC = 4,
      bC = ["HudMove-inventory", "HudLocked-inventory"];

    function cC(CC) {
      let {
        left: DC,
        right: lC,
        height: oC,
        rowTop: aC,
        besideBottom: PC,
        obstacles: AC
      } = CC;
      const KC = AC.filter((CC => CC.left < lC + LC && CC.right > DC - LC));
      let bC = PC;
      for (let LC = 0; LC <= KC.length; LC++) {
        const CC = KC.filter((CC => CC.top < bC + vC && CC.bottom > bC - oC - vC));
        if (0 === CC.length) break;
        bC = Math.min(...CC.map((CC => CC.top))) - vC
      }
      return bC === PC ? null : Math.ceil(aC - bC)
    }

    function hC(CC) {
      let {
        start: DC,
        end: lC,
        width: oC,
        zoneRight: aC
      } = CC;
      const PC = Math.max(0, Math.floor(lC - DC - oC));
      return null === aC ? 0 : Math.min(PC, Math.max(0, Math.ceil(aC + LC - DC)))
    }

    function kC(CC) {
      var DC;
      const lC = CC.querySelector(".JoystickZone"),
        oC = null === lC || void 0 === lC ? void 0 : lC.getBoundingClientRect();
      if (!lC || !oC || 0 === oC.width) return null;
      const aC = null === (DC = lC.parentElement) || void 0 === DC ? void 0 : DC.getBoundingClientRect();
      return aC && aC.width > 0 ? Math.min(oC.right, aC.left + aC.width * QC) : oC.right
    }
    const QC = .35;

    function rC(CC) {
      return Array.from(CC.children).filter((CC => !CC.classList.contains("HotBarRow")))
    }

    function yC(CC) {
      return function(CC) {
        const DC = [],
          lC = (CC, oC) => {
            const aC = CC.getBoundingClientRect();
            if (aC.width > 0 && aC.height > 0) DC.push(CC);
            else if (oC < 2)
              for (const DC of Array.from(CC.children)) lC(DC, oC + 1)
          };
        for (const oC of CC) lC(oC, 0);
        return DC
      }(rC(CC).flatMap((CC => CC.classList.contains("AuraBarWrapper") ? [] : CC.classList.contains("BottomScreenStatBarList") ? Array.from(CC.children) : [CC]))).filter((CC => !CC.matches(iC)))
    }
    const iC = "[data-over-keys]",
      XC = 8;

    function RC(CC, DC, lC) {
      const oC = (CC.top + CC.bottom) / 2;
      let aC = CC.bottom;
      for (let AC = 0; AC <= DC.length; AC++) {
        const lC = aC - (CC.bottom - CC.top),
          PC = DC.filter((DC => DC.left < CC.right && DC.right > CC.left && DC.top < aC + XC && DC.bottom > lC));
        if (0 === PC.length) break;
        const AC = Math.min(...PC.map((CC => CC.top)));
        if (AC < oC) return 0;
        aC = AC - XC
      }
      const PC = Math.ceil(CC.bottom - aC);
      return CC.top - PC < lC ? 0 : PC
    }

    function EC(CC, DC) {
      var lC;
      const oC = null === (lC = CC.querySelector(":scope > .AuraBarWrapper")) || void 0 === lC ? void 0 : lC.getBoundingClientRect();
      return (oC && oC.height > 0 ? oC.top : DC) - vC
    }
    const xC = ".BottomScreenMessage, [data-passing-over-row]";

    function nC(CC, DC, lC, oC, aC) {
      const PC = CC => CC.map((CC => CC.getBoundingClientRect())),
        AC = cC({
          ...lC,
          obstacles: PC(lC.obstacles.filter((CC => !CC.matches(xC))))
        }),
        KC = DC.ownerDocument.defaultView,
        LC = `${null===KC||void 0===KC?void 0:KC.innerWidth}x${null===KC||void 0===KC?void 0:KC.innerHeight}:${oC}:${Math.round(lC.rowTop)}`,
        vC = CC.get(DC),
        bC = (null === vC || void 0 === vC ? void 0 : vC.at) === LC ? (hC = vC.rise, kC = AC, null === hC ? kC : null === kC ? hC : Math.max(hC, kC)) : AC;
      var hC, kC;
      const QC = cC({
        ...lC,
        besideBottom: null === bC ? lC.besideBottom : lC.rowTop - bC,
        obstacles: PC(lC.obstacles)
      });
      return aC && CC.set(DC, {
        at: LC,
        rise: bC
      }), null !== QC && void 0 !== QC ? QC : bC
    }

    function wC(CC, DC, lC, oC) {
      var aC;
      return (null === DC || void 0 === DC ? void 0 : DC.shift) !== lC.shift && CC.style.setProperty(oC.shift, `${lC.shift}px`), (null === DC || void 0 === DC ? void 0 : DC.rise) !== lC.rise && function(CC, DC, lC, oC) {
        CC.classList.toggle(DC, null !== oC), null === oC ? CC.style.removeProperty(lC) : CC.style.setProperty(lC, `${oC}px`)
      }(CC, oC.riseClass, oC.rise, lC.rise), (null !== (aC = null === DC || void 0 === DC ? void 0 : DC.shift) && void 0 !== aC ? aC : 0) !== lC.shift
    }
    const uC = new WeakMap,
      jC = new WeakMap,
      SC = new WeakMap,
      BC = new WeakMap,
      sC = "(orientation: portrait) and (max-width: 600px)";

    function ZC(CC, DC) {
      const lC = CC.getBoundingClientRect();
      if (0 === lC.width) return null;
      const oC = [lC, ...Array.from(CC.children).filter((CC => !(CC => DC.contains(CC.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(CC))).map((CC => CC.getBoundingClientRect())).filter((CC => CC.width > 0))];
      return {
        left: Math.min(...oC.map((CC => CC.left))),
        top: Math.min(...oC.map((CC => CC.top))),
        right: Math.max(...oC.map((CC => CC.right))),
        bottom: Math.max(...oC.map((CC => CC.bottom)))
      }
    }

    function UC(CC) {
      var DC, lC, oC;
      const aC = CC.documentElement.classList;
      if (!aC.contains("TouchHotbar") || !aC.contains("TouchHotbarKeysAbove") || bC.some((CC => aC.contains(CC))) || !1 !== (null === (DC = CC.defaultView) || void 0 === DC || null === (lC = DC.matchMedia) || void 0 === lC ? void 0 : lC.call(DC, sC).matches)) return !1;
      const PC = CC.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        AC = null === PC || void 0 === PC ? void 0 : PC.closest(".BottomMiddleElements"),
        KC = null === PC || void 0 === PC ? void 0 : PC.parentElement,
        LC = null === KC || void 0 === KC ? void 0 : KC.querySelector(".HotBarGameItemsContainer");
      if (!PC || !AC || !KC || !LC || AC.classList.contains("TouchInventoryOpen") || PC.querySelector("[data-pressing]")) return !1;
      const vC = ZC(PC, aC),
        cC = SC.get(AC),
        QC = {
          shift: 0,
          rise: null
        };
      let rC = 0;
      if (vC) {
        var iC;
        const DC = LC.getBoundingClientRect(),
          lC = vC.right - vC.left,
          oC = vC.bottom - vC.top;
        QC.shift = hC({
          start: DC.left,
          end: DC.right,
          width: lC,
          zoneRight: kC(CC)
        });
        const PC = KC.getBoundingClientRect().top,
          bC = EC(AC, PC),
          XC = yC(AC).filter((CC => !CC.classList.contains("BottomScreenMessage"))),
          RC = (null !== (iC = null === cC || void 0 === cC ? void 0 : cC.shift) && void 0 !== iC ? iC : 0) === QC.shift,
          xC = (CC, aC) => {
            const KC = DC.left + aC;
            return nC(CC, AC, {
              left: KC,
              right: KC + lC,
              height: oC,
              rowTop: PC,
              besideBottom: bC,
              obstacles: XC
            }, `${Math.round(DC.left)}+${aC}:${Math.round(lC)}x${Math.round(oC)}`, RC)
          };
        if (QC.rise = xC(uC, QC.shift), 0 !== QC.shift && (aC.contains("HudMove-shop") || aC.contains("HudMove-bag"))) {
          const CC = CC => null === CC ? bC : PC - CC;
          rC = Math.round(CC(xC(jC, 0)) - CC(QC.rise))
        }
      }
      return SC.set(AC, QC), (null !== (oC = BC.get(AC)) && void 0 !== oC ? oC : 0) !== rC && (0 === rC ? AC.style.removeProperty("--touch-keys-above-moved-drop") : AC.style.setProperty("--touch-keys-above-moved-drop", `${rC}px`), BC.set(AC, rC)), wC(AC, cC, QC, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const TC = new WeakMap,
      dC = new WeakMap;

    function MC(CC) {
      IC(CC) && IC(CC),
        function(CC) {
          UC(CC) && UC(CC)
        }(CC),
        function(CC) {
          const DC = CC.querySelector(".BottomMiddleElements"),
            lC = DC ? Array.from(DC.querySelectorAll(iC)) : [];
          if (0 === lC.length || CC.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const oC = Array.from(CC.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(KC.e).filter((CC => null !== CC));
          for (const aC of lC) {
            const CC = aC.getBoundingClientRect(),
              DC = parseFloat(aC.style.getPropertyValue("--over-keys-lift")) || 0,
              lC = CC.width > 0 ? RC({
                left: CC.left,
                top: CC.top + DC,
                right: CC.right,
                bottom: CC.bottom + DC
              }, oC, 0) : 0;
            lC !== DC && (0 === lC ? aC.style.removeProperty("--over-keys-lift") : aC.style.setProperty("--over-keys-lift", `${lC}px`))
          }
        }(CC)
    }

    function IC(CC) {
      var DC, lC, oC;
      const aC = CC.documentElement.classList;
      if (!aC.contains("TouchHotbar") || aC.contains("TouchHotbarKeysAbove") || bC.some((CC => aC.contains(CC))) || null === (DC = CC.defaultView) || void 0 === DC || null === (lC = DC.matchMedia) || void 0 === lC || !lC.call(DC, eC).matches) return !1;
      const PC = CC.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        AC = null === PC || void 0 === PC ? void 0 : PC.parentElement,
        KC = null === PC || void 0 === PC ? void 0 : PC.closest(".BottomMiddleElements"),
        LC = null === KC || void 0 === KC ? void 0 : KC.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!PC || !AC || !KC || !LC || KC.classList.contains("TouchInventoryOpen")) return !1;
      const vC = PC.getBoundingClientRect();
      if (0 === vC.width) return !1;
      const cC = LC.getBoundingClientRect(),
        QC = AC.getBoundingClientRect().top,
        rC = hC({
          start: cC.left,
          end: cC.right,
          width: vC.width,
          zoneRight: kC(CC)
        }),
        iC = TC.get(KC),
        XC = cC.left + rC,
        RC = {
          shift: rC,
          rise: nC(dC, KC, {
            left: XC,
            right: XC + vC.width,
            height: vC.height,
            rowTop: QC,
            besideBottom: EC(KC, QC),
            obstacles: yC(KC)
          }, `${rC}:${Math.round(vC.width)}`, (null !== (oC = null === iC || void 0 === iC ? void 0 : iC.shift) && void 0 !== oC ? oC : 0) === rC)
        };
      return TC.set(KC, RC), wC(KC, iC, RC, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }
    const eC = "(orientation: landscape) and (max-height: 500px)";

    function qC(CC, DC, lC) {
      (0, oC.useLayoutEffect)((() => {
        var DC;
        const oC = null === (DC = CC.current) || void 0 === DC ? void 0 : DC.closest(".BottomMiddleElements");
        if (!oC || lC) return;
        const KC = new ResizeObserver((() => {
            cC(!1)
          })),
          LC = () => {
            KC.disconnect();
            const CC = document.querySelector(".JoystickZone");
            for (const DC of [CC, oC, oC.querySelector(".HotBarGameItemsContainer"), ...yC(oC), ...oC.querySelectorAll(iC)]) DC && KC.observe(DC)
          };
        let vC = null,
          bC = !1;
        const cC = CC => {
            bC ||= CC, vC ??= requestAnimationFrame((() => {
              vC = null, bC && (bC = !1, LC()), MC(document)
            }))
          },
          hC = new MutationObserver((() => {
            cC(!0)
          }));
        hC.observe(oC, {
          childList: !0
        });
        for (const CC of rC(oC)) hC.observe(CC, {
          childList: !0,
          subtree: !0
        });
        MC(document), LC();
        const kC = () => {
            cC(!0)
          },
          QC = [(0, aC.j)(PC.f, kC), (0, aC.j)(AC.b, kC)],
          XC = new MutationObserver((() => {
            cC(!1)
          }));
        return CC.current && XC.observe(CC.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          XC.disconnect(), null !== vC && cancelAnimationFrame(vC), KC.disconnect(), hC.disconnect();
          for (const CC of QC) CC()
        }
      }), [CC, DC, lC])
    }
  },
  10301: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => cC,
      h: () => yC
    });
    var oC = lC(81),
      aC = lC(29),
      PC = lC(10281),
      AC = lC(3691),
      KC = lC(10294),
      LC = lC(10290),
      vC = lC(4888);

    function bC(CC) {
      const DC = CC.getBoundingClientRect();
      return DC.width > 0 && DC.height > 0 ? (0, PC.i)(DC) : null
    }

    function cC(CC) {
      const DC = CC.ownerDocument.documentElement.classList,
        lC = CC.classList.contains("ShopKey") ? "HudHide-shop" : CC.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== lC && (DC.contains(lC) || DC.contains("HudHide-inventory")) ? null : bC(CC)
    }

    function hC(CC) {
      const DC = bC(CC),
        lC = CC.firstElementChild;
      if (null === DC) return null;
      const {
        x: oC,
        y: aC
      } = (0, PC.c)(DC), AC = lC.offsetWidth / 2, KC = lC.offsetHeight / 2;
      return {
        left: oC - AC,
        top: aC - KC,
        right: oC + AC,
        bottom: aC + KC
      }
    }

    function kC(CC, DC) {
      const lC = CC.ownerDocument.createElement("div");
      lC.className = `TouchSlotProbe TouchSlot${DC}`, CC.append(lC);
      const oC = bC(lC);
      return lC.remove(), oC
    }
    const QC = `.TouchInventoryKey, .TouchSprintKey, ${AC.e}`;

    function rC(CC, DC) {
      const lC = DC.map((DC => ({
        slot: DC,
        face: kC(CC, DC)
      })));
      if (lC.every((CC => {
          let {
            face: DC
          } = CC;
          return null === DC
        }))) return null;
      return function(CC, DC) {
        const lC = [...DC],
          oC = [],
          aC = [];
        for (const {
            face: KC,
            slot: vC
          }
          of CC) null !== KC && (lC.some((CC => (0, PC.l)(KC, CC, LC.b))) ? aC.push(vC) : (oC.push(vC), lC.push(KC)));
        const AC = [...oC, ...aC];
        return CC.map((CC => {
          let {
            slot: DC,
            face: lC
          } = CC;
          return null === lC ? DC : AC.shift()
        }))
      }(lC, [...[...CC.querySelectorAll(":scope > .TouchKeyHit")].filter((CC => CC.classList.contains("BoostKey") || !DC.some((DC => CC.classList.contains(`TouchSlot${DC}`))))).map(hC), ...[...CC.ownerDocument.querySelectorAll(QC)].map(cC)].filter((CC => null !== CC)))
    }

    function yC(CC, DC) {
      const [lC, PC] = (0, oC.useState)((() => (0, KC.k)(CC)));
      return (0, oC.useLayoutEffect)((() => {
        var lC;
        const oC = DC.current;
        if (!oC) return;
        const LC = (0, KC.k)(CC),
          bC = () => {
            const CC = rC(oC, LC);
            PC((DC => {
              const lC = null !== CC && void 0 !== CC ? CC : DC.length === LC.length ? DC : LC;
              return lC.join() === DC.join() ? DC : lC
            }))
          };
        bC(), window.addEventListener("resize", bC);
        const cC = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(bC);
        null === cC || void 0 === cC || cC.observe(null !== (lC = oC.closest(".BottomRightElements")) && void 0 !== lC ? lC : oC);
        const hC = [(0, aC.j)(AC.f, bC), (0, aC.j)(vC.b, bC), (0, aC.j)(AC.o, bC)];
        return () => {
          window.removeEventListener("resize", bC), null === cC || void 0 === cC || cC.disconnect();
          for (const CC of hC) CC()
        }
      }), [CC, DC]), lC.length === (0, KC.k)(CC).length ? lC : (0, KC.k)(CC)
    }
  },
  10281: (CC, DC, lC) => {
    lC.d(DC, {
      D: () => hC,
      G: () => vC,
      K: () => QC,
      O: () => PC,
      c: () => aC,
      f: () => KC,
      i: () => oC,
      k: () => rC,
      l: () => kC,
      p: () => bC,
      t: () => AC,
      w: () => yC,
      x: () => cC,
      z: () => LC
    });
    const oC = CC => ({
      left: CC.left,
      top: CC.top,
      right: CC.right,
      bottom: CC.bottom
    });

    function aC(CC) {
      return {
        x: (CC.left + CC.right) / 2,
        y: (CC.top + CC.bottom) / 2
      }
    }

    function PC(CC) {
      return 0 === CC.length ? null : CC.reduce(((CC, DC) => ({
        left: Math.min(CC.left, DC.left),
        top: Math.min(CC.top, DC.top),
        right: Math.max(CC.right, DC.right),
        bottom: Math.max(CC.bottom, DC.bottom)
      })))
    }

    function AC(CC, DC) {
      const lC = Math.max(0, (DC - (CC.right - CC.left)) / 2),
        oC = Math.max(0, (DC - (CC.bottom - CC.top)) / 2);
      return {
        left: CC.left - lC,
        top: CC.top - oC,
        right: CC.right + lC,
        bottom: CC.bottom + oC
      }
    }

    function KC(CC, DC) {
      return DC.x >= CC.left && DC.x <= CC.right && DC.y >= CC.top && DC.y <= CC.bottom
    }

    function LC(CC, DC, lC) {
      let oC = null,
        PC = 1 / 0;
      for (const {
          id: aC,
          box: AC
        }
        of DC) {
        const DC = (AC.right - AC.left) * (AC.bottom - AC.top);
        KC(AC, CC) && DC < PC && (PC = DC, oC = aC)
      }
      if (null !== oC) return oC;
      let LC = 1 / 0;
      for (const {
          id: vC,
          box: bC
        }
        of DC) {
        if (!KC(AC(bC, lC), CC)) continue;
        const DC = aC(bC),
          PC = Math.hypot(CC.x - DC.x, CC.y - DC.y);
        PC < LC && (LC = PC, oC = vC)
      }
      return oC
    }

    function vC(CC, DC, lC) {
      return {
        left: lC.left,
        top: lC.top,
        right: CC - lC.right,
        bottom: DC - lC.bottom
      }
    }

    function bC(CC, DC, lC, oC) {
      const aC = (CC, DC, lC) => Math.max(Math.min(DC, 0), Math.min(Math.max(lC, 0), CC));
      return {
        x: aC(DC, oC.left - CC.left, oC.right - CC.right),
        y: aC(lC, oC.top - CC.top, oC.bottom - CC.bottom)
      }
    }

    function cC(CC, DC, lC, oC, aC) {
      const PC = CC.dx * oC + DC,
        AC = CC.dy * aC + lC,
        KC = CC => Math.max(-1, Math.min(1, CC));
      return {
        dx: KC(PC / oC),
        dy: KC(AC / aC)
      }
    }

    function hC(CC, DC, lC, oC) {
      return DC <= 0 || lC <= 0 ? 1 : Math.max(.05, Math.min(1, CC / DC, oC / lC))
    }

    function kC(CC, DC, lC) {
      return Math.min(CC.right, DC.right) - Math.max(CC.left, DC.left) > lC && Math.min(CC.bottom, DC.bottom) - Math.max(CC.top, DC.top) > lC
    }

    function QC(CC, DC) {
      const lC = (CC, DC, lC, oC) => DC - CC > oC - lC ? lC - CC > DC - oC ? oC - DC : lC - CC : CC < lC ? lC - CC : DC > oC ? oC - DC : 0;
      return {
        x: lC(CC.left, CC.right, DC.left, DC.right),
        y: lC(CC.top, CC.bottom, DC.top, DC.bottom)
      }
    }

    function rC(CC, DC, lC) {
      return kC(CC, {
        left: 0,
        top: 0,
        right: DC,
        bottom: lC
      }, 0)
    }

    function yC(CC, DC) {
      let {
        avoid: lC = null,
        bounds: oC = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, aC = 0, PC = 1 / 0;
      return CC.forEach(((CC, AC) => {
        const KC = DC.filter((DC => kC(CC, DC, 0))).length,
          LC = null !== oC && (CC.left < oC.left || CC.top < oC.top || CC.right > oC.right || CC.bottom > oC.bottom),
          vC = KC + (lC && kC(CC, lC, 0) ? 1e3 : 0) + (LC ? 1e6 : 0);
        vC < PC && (aC = AC, PC = vC)
      })), aC
    }
  },
  10274: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => vC,
      E: () => kC,
      F: () => hC,
      G: () => cC,
      e: () => KC,
      f: () => EC,
      j: () => RC,
      m: () => XC,
      o: () => LC,
      r: () => QC,
      t: () => bC,
      u: () => nC,
      x: () => xC
    });
    var oC = lC(10281),
      aC = lC(3613);
    const PC = {
        sprint: "joystick",
        quickChat: "chat",
        jump: "cluster",
        crouch: "cluster",
        attack: "cluster",
        use: "cluster",
        extra: "cluster",
        game: "cluster",
        zoom: "cluster",
        drop: "cluster",
        arrows: "hotbar",
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(aC.K.map((CC => [CC, "menu"])))
      },
      AC = CC => aC.B.filter((DC => PC[DC] === CC)),
      KC = new Set(AC("cluster")),
      LC = new Set(AC("inventory")),
      vC = CC => "inventory" === CC || LC.has(CC),
      bC = CC => {
        const DC = PC[CC];
        return void 0 === DC ? [] : [DC, ...bC(DC)]
      },
      cC = CC => [CC, ...bC(CC)],
      hC = (CC, DC, lC) => "shop" === CC && DC ? lC("inventory") ? ["inventory"] : lC("bag") ? [CC, "bag"] : [CC] : [CC],
      kC = (CC, DC, lC, aC) => {
        const PC = CC => {
          const PC = DC[CC],
            {
              x: AC,
              y: KC
            } = PC && aC(CC) ? (0, oC.K)(PC, lC) : {
              x: 0,
              y: 0
            };
          return PC && {
            left: PC.left + AC,
            top: PC.top + KC,
            right: PC.right + AC,
            bottom: PC.bottom + KC
          }
        };
        return CC.flatMap((CC => {
          const AC = DC[CC];
          if ("inventory" !== CC || !AC || AC.right - AC.left <= lC.right - lC.left && AC.bottom - AC.top <= lC.bottom - lC.top) return [CC];
          const [KC, LC] = [PC("shop"), PC("bag")];
          return KC && LC && !(0, oC.l)(KC, LC, 0) ? ["shop", "bag"].filter(aC) : [CC]
        }))
      },
      QC = new Map([
        ["cluster", KC],
        ["inventory", LC]
      ]),
      rC = ["cluster"],
      yC = [...rC, ...aC.B.filter((CC => !rC.includes(CC) && !PC[CC]))],
      iC = CC => [CC, ...AC(CC).flatMap(iC)],
      XC = yC.flatMap(iC).map((CC => ({
        id: CC,
        label: `hudLayout:${CC}`,
        ...aC.z[CC],
        parent: PC[CC]
      }))),
      RC = Object.fromEntries(XC.map((CC => [CC.id, CC]))),
      EC = "data-hud-el";

    function xC(CC, DC, lC, oC) {
      const aC = lC(function(CC, DC) {
          return "attack" !== CC || DC ? RC[CC].label : "hudLayout:attackContext"
        }(CC, DC)),
        PC = oC[CC];
      return PC ? lC("hudLayout:slotWithKey", {
        slot: aC,
        key: PC
      }) : aC
    }

    function nC(CC, DC, lC, oC) {
      return CC.map((CC => xC(CC, DC, lC, oC))).join(", ")
    }
  },
  10294: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      g: () => PC,
      h: () => aC,
      k: () => AC,
      l: () => hC,
      n: () => vC,
      r: () => cC,
      s: () => bC,
      t: () => LC
    });
    var oC = lC(3613);
    const aC = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      PC = {
        J: "jump",
        C: "crouch",
        A: "attack",
        P: "attack",
        U: "use",
        X: "extra",
        G: "game",
        Z: "zoom",
        D: "drop"
      };

    function AC(CC) {
      return CC ? ["X"] : ["P", "X"]
    }
    const KC = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: oC.K,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function LC(CC, DC, lC) {
      const oC = CC.querySelector(".InGameUi .TouchComponentsButtons");
      if (!oC) return KC;
      const PC = {},
        AC = {};
      for (const KC of aC) {
        const CC = oC.querySelector(`.TouchSlot${KC} > .TouchKey`);
        if (CC) {
          var LC, vC;
          PC[KC] = CC.cloneNode(!0);
          const DC = (null !== (LC = null === (vC = CC.querySelector(".TouchKeyLabel")) || void 0 === vC ? void 0 : vC.textContent) && void 0 !== LC ? LC : "").split(/\s+/).filter((CC => !/[\d\xd7]/.test(CC))).join(" ");
          DC && (AC[KC] = DC)
        }
      }
      const bC = DC => {
          const lC = CC.querySelector(`.InGameUi ${DC}`);
          return null !== lC && !lC.classList.contains("Hidden")
        },
        cC = [...CC.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((CC => CC.cloneNode(!0)));
      return {
        faces: Object.keys(PC).length > 0 ? PC : null,
        names: AC,
        shop: bC(".TouchInventoryKey.ShopKey"),
        bag: bC(".TouchInventoryKey.BagKey"),
        sprint: bC(".TouchSprintHit"),
        items: cC.length > 0 ? cC : null,
        rowIcons: DC,
        pinnedIcons: lC
      }
    }

    function vC(CC, DC) {
      const {
        faces: lC
      } = CC;
      return null === lC || aC.some((CC => PC[CC] === DC && void 0 !== lC[CC]))
    }

    function bC(CC, DC) {
      const lC = {};
      for (const oC of [...AC(DC), "G"]) {
        const DC = CC.names[oC];
        DC && (lC[PC[oC]] = DC)
      }
      return lC
    }

    function cC(CC, DC) {
      const {
        faces: lC
      } = CC;
      if (null === lC) return [];
      const oC = new Set(Object.keys(lC).map((CC => PC[CC])));
      return AC(DC).filter((CC => !oC.has(PC[CC])))
    }

    function hC(CC, DC) {
      CC.replaceChildren(...[...DC.childNodes].map((CC => CC.cloneNode(!0))))
    }
  },
  10290: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => KC,
      e: () => bC
    });
    var oC = lC(10281),
      aC = lC(10274),
      PC = lC(3613),
      AC = lC(3671);
    const KC = 2,
      LC = new Set(["effects"]),
      vC = (CC, DC, lC) => {
        const oC = (0, aC.t)(DC).includes(CC) ? CC : (0, aC.t)(CC).includes(DC) ? DC : null;
        if (null === oC || "joystick" === oC || "chat" === oC) return !1;
        const KC = oC === CC ? DC : CC;
        if ("menu" === oC) return (0, AC.y)(KC, lC.hudElements[KC]);
        if ("hotbar" !== oC || !(0, aC.A)(KC)) return !0;
        if ((0, PC.Q)(lC.hudElements[KC]) || (0, PC.Q)(lC.hudElements.inventory)) return !1;
        return !(lC.hudLocked.includes(KC) || lC.hudLocked.includes("inventory")) || (0, PC.P)(lC.hudElements.hotbar)
      };

    function bC(CC, DC, lC, bC) {
      const cC = CC => (0, aC.G)(CC).some((CC => (0, PC.x)(lC.hudElements, CC) || (0, AC.v)(CC, lC, bC)));
      if (cC(CC) || LC.has(CC)) return [];
      const hC = CC => {
          var DC, oC;
          return "bag" === CC && 1 !== (null !== (DC = null === (oC = lC.hudElements.shop) || void 0 === oC ? void 0 : oC[2]) && void 0 !== DC ? DC : 1) || (0, aC.G)(CC).some((CC => void 0 !== lC.hudElements[CC]))
        },
        kC = aC.r.get(CC),
        QC = DC.filter((DC => {
          let {
            id: lC
          } = DC;
          return kC ? kC.has(lC) && !cC(lC) : lC === CC
        })),
        rC = new Set;
      for (const aC of DC) aC.id === CC || null !== kC && void 0 !== kC && kC.has(aC.id) || rC.has(aC.id) || cC(aC.id) || LC.has(aC.id) || QC.some((CC => {
        let {
          id: DC,
          box: PC
        } = CC;
        return !vC(DC, aC.id, lC) && (hC(DC) || hC(aC.id)) && (0, oC.l)(PC, aC.box, KC)
      })) && rC.add(aC.id);
      return [...rC]
    }
  },
  10070: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      g: () => oC
    });
    const oC = "controllerOpenKeyboard",
      aC = "controllerKeyboardVisible"
  },
  10176: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => iC,
      e: () => xC,
      f: () => EC,
      j: () => RC,
      k: () => nC,
      n: () => wC
    });
    var oC = lC(382),
      aC = lC(81),
      PC = lC(1692),
      AC = lC(1312),
      KC = lC(29),
      LC = lC(46),
      vC = lC(10168);
    const bC = "quickChatPhrases",
      cC = "quickChatCustomPhrasesChanged",
      hC = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      kC = CC => {
        if ("string" !== typeof CC) return null;
        const DC = CC.trim().slice(0, oC.kd).trim();
        return "" === DC || DC.startsWith("/") ? null : DC
      },
      QC = CC => {
        const DC = {};
        if (!Array.isArray(CC)) return DC;
        for (const lC of CC) {
          if (!Array.isArray(lC)) continue;
          const CC = vC.e.find((CC => hC[CC] === lC[0])),
            oC = kC(lC[1]);
          void 0 !== CC && null !== oC && (DC[CC] = oC)
        }
        return DC
      };
    let rC = QC(LC.i.getItem(bC));
    const yC = () => {
      rC = QC(LC.i.getItem(bC))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (CC => {
      CC.key !== LC.i.userKeyToStorageKey(bC) && null !== CC.key || (yC(), KC.h.zb(cC, rC))
    }));
    const iC = () => rC,
      XC = CC => {
        rC = CC;
        const DC = (CC => vC.e.flatMap((DC => {
          const lC = CC[DC];
          return void 0 === lC ? [] : [
            [hC[DC], lC]
          ]
        })))(CC);
        0 === DC.length ? LC.i.removeItem(bC) : LC.i.setItem(bC, DC), KC.h.zb(cC, CC)
      },
      RC = (CC, DC, lC) => {
        const oC = kC(DC),
          aC = {
            ...rC
          };
        null === oC || oC === lC ? delete aC[CC] : aC[CC] = oC, aC[CC] !== rC[CC] && XC(aC)
      },
      EC = CC => {
        if (void 0 !== rC[CC]) {
          const DC = {
            ...rC
          };
          delete DC[CC], XC(DC)
        }
      },
      xC = () => {
        Object.keys(rC).length > 0 && XC({})
      },
      nC = () => (0, PC.k)(cC, rC),
      wC = () => {
        const {
          t: CC
        } = (0, AC.E)(), DC = nC();
        return (0, aC.useMemo)((() => vC.e.map((lC => {
          var oC;
          return null !== (oC = DC[lC]) && void 0 !== oC ? oC : CC(lC)
        }))), [CC, DC])
      }
  },
  10168: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      e: () => oC,
      f: () => aC
    });
    const oC = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const aC = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(CC) {
          return !(CC - this.lastSendMs < 2e3) && (this.lastSendMs = CC, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      PC = (CC, DC, lC) => {
        if (!CC.startsWith("/")) return [];
        const oC = [];
        for (let aC = DC.length - 1; aC >= 0 && oC.length < lC; aC--) {
          const lC = DC[aC].trim();
          lC.startsWith(CC) && lC !== CC && !oC.includes(lC) && oC.push(lC)
        }
        return oC
      }
  },
  10265: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC,
      f: () => LC
    });
    var oC = lC(22),
      aC = lC(1541),
      PC = lC(125);
    const AC = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      }
    };

    function KC() {
      return (0, PC.isMobile)() && "function" === typeof navigator.vibrate
    }
    const LC = new class {
      constructor(CC) {
        this.deps = CC, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(CC, DC) {
        var lC;
        if (!this.deps.enabled()) return;
        const oC = AC[CC],
          aC = null !== DC && void 0 !== DC ? DC : oC.pattern;
        if (null === aC) return void console.warn("No vibration pattern for", CC);
        const PC = this.deps.now();
        PC - this.lastAnyAt < 40 && oC.priority < this.playingPriority || PC - (null !== (lC = this.lastAt.get(CC)) && void 0 !== lC ? lC : -1 / 0) < oC.minGapMs || PC < this.playingUntil && oC.priority < this.playingPriority || (this.lastAt.set(CC, PC), this.lastAnyAt = PC, this.playingUntil = PC + aC.reduce(((CC, DC) => CC + DC), 0), this.playingPriority = oC.priority, this.deps.vibrate(aC))
      }
    }({
      vibrate: CC => {
        navigator.vibrate([...CC])
      },
      now: () => performance.now(),
      enabled: () => KC() && oC.e.get("isTouchScreen") && oC.e.get("clientEscMenuOptions").vibration && !(0, aC.f)()
    })
  },
  10262: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      i: () => AC,
      m: () => KC,
      n: () => LC
    });
    var oC = lC(29);
    const aC = "touchSprintChanged";
    let PC = !0;

    function AC() {
      return PC
    }

    function KC(CC) {
      CC !== PC && (PC = CC, oC.h.zb(aC, CC))
    }

    function LC(CC, DC) {
      return null !== CC && null !== DC && CC > DC
    }
  },
  10159: (CC, DC, lC) => {
    function oC(CC, DC) {
      return !CC.hidden && (DC || !CC.isRewardedAd)
    }

    function aC(CC) {
      return "object" === typeof CC ? CC.option : CC
    }

    function PC(CC, DC) {
      var lC;
      if ("dropdown" === (null === (lC = CC.userInput) || void 0 === lC ? void 0 : lC.type) && "object" === typeof CC.userInput.dropdownOptions[0]) {
        for (const lC of CC.userInput.dropdownOptions)
          if (aC(lC) === DC) return "object" === typeof lC ? lC.cost : CC.cost;
        console.error("Didn't find matching option for dropdown item. Item:", CC, "input:", DC)
      }
      return CC.cost
    }

    function AC(CC, DC, lC) {
      var oC;
      const aC = null !== (oC = lC.excludedPlayers) && void 0 !== oC ? oC : [DC];
      return CC.filter((CC => !aC.includes(CC)))
    }
    lC.d(DC, {
      d: () => PC,
      h: () => aC,
      l: () => AC,
      n: () => oC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);