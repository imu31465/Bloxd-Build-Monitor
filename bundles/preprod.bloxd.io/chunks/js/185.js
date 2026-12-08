export const id = 185;
export const ids = [185];
export const modules = {
  11277: (PP, JP, RP) => {
    RP.d(JP, {
      C: () => yP,
      F: () => jP,
      I: () => lP,
      J: () => vP,
      M: () => DP,
      P: () => TP,
      T: () => wP,
      c: () => fP,
      f: () => sP,
      h: () => zP,
      k: () => SP,
      o: () => HP,
      r: () => IP,
      u: () => nP,
      x: () => GP,
      z: () => LP
    });
    var AP = RP(11271);
    const fP = 6,
      sP = 4,
      SP = ["HudMove-inventory", "HudLocked-inventory"];

    function GP(PP) {
      return PP.contains("TouchHotbar") && !PP.contains("TouchHotbarKeysAbove") && !SP.some((JP => PP.contains(JP)))
    }

    function lP(PP) {
      let {
        left: JP,
        right: RP,
        height: AP,
        rowTop: SP,
        besideBottom: GP,
        obstacles: lP
      } = PP;
      const wP = lP.filter((PP => PP.left < RP + fP && PP.right > JP - fP));
      let IP = GP;
      for (let fP = 0; fP <= wP.length; fP++) {
        const PP = wP.filter((PP => PP.top < IP + sP && PP.bottom > IP - AP - sP));
        if (0 === PP.length) break;
        IP = Math.min(...PP.map((PP => PP.top))) - sP
      }
      return IP === GP ? null : Math.ceil(SP - IP)
    }

    function wP(PP) {
      let {
        start: JP,
        end: RP,
        width: AP,
        zoneRight: sP
      } = PP;
      const SP = Math.max(0, Math.floor(RP - JP - AP));
      return null === sP ? 0 : Math.min(SP, Math.max(0, Math.ceil(sP + fP - JP)))
    }

    function IP(PP) {
      var JP;
      const RP = PP.querySelector(".JoystickZone"),
        AP = null === RP || void 0 === RP ? void 0 : RP.getBoundingClientRect();
      if (!RP || !AP || 0 === AP.width) return null;
      const fP = null === (JP = RP.parentElement) || void 0 === JP ? void 0 : JP.getBoundingClientRect();
      return fP && fP.width > 0 ? Math.min(AP.right, fP.left + fP.width * gP) : AP.right
    }
    const gP = .35;

    function jP(PP) {
      return Array.from(PP.children).filter((PP => !PP.classList.contains("HotBarRow")))
    }

    function vP(PP, JP, RP, AP) {
      let fP = PP;
      for (let sP = 0; sP < JP.length; sP++) {
        const PP = RP(fP),
          sP = JP.filter((JP => JP.left < PP.right && JP.right > PP.left && JP.top < PP.bottom && JP.bottom > PP.top));
        if (0 === sP.length) break;
        fP = AP(Math.min(...sP.map((PP => PP.top))))
      }
      return fP
    }

    function yP(PP) {
      return function(PP) {
        const JP = [],
          RP = (PP, AP) => {
            const fP = PP.getBoundingClientRect();
            if (fP.width > 0 && fP.height > 0) JP.push(PP);
            else if (AP < 2)
              for (const JP of Array.from(PP.children)) RP(JP, AP + 1)
          };
        for (const AP of PP) RP(AP, 0);
        return JP
      }(jP(PP).flatMap((PP => PP.classList.contains("AuraBarWrapper") ? [] : PP.classList.contains("BottomScreenStatBarList") ? Array.from(PP.children) : [PP]))).filter((PP => !PP.matches(zP)))
    }
    const zP = "[data-over-keys]",
      pP = 8;

    function xP(PP, JP, RP) {
      const AP = (PP.top + PP.bottom) / 2;
      let fP = PP.bottom;
      for (let SP = 0; SP <= JP.length; SP++) {
        const RP = fP - (PP.bottom - PP.top),
          sP = JP.filter((JP => JP.left < PP.right && JP.right > PP.left && JP.top < fP + pP && JP.bottom > RP));
        if (0 === sP.length) break;
        const SP = sP.reduce(((PP, JP) => JP.top < PP.top ? JP : PP));
        if (SP.top < AP && SP.bottom < PP.bottom) return 0;
        fP = SP.top - pP
      }
      const sP = Math.ceil(PP.bottom - fP);
      return PP.top - sP < RP ? 0 : sP
    }

    function LP(PP) {
      const JP = PP.querySelector(".BottomMiddleElements"),
        RP = JP ? Array.from(JP.querySelectorAll(zP)) : [];
      if (0 === RP.length || PP.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const fP = Array.from(PP.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(AP.g).filter((PP => null !== PP));
      for (const AP of RP) {
        const PP = AP.getBoundingClientRect(),
          JP = parseFloat(AP.style.getPropertyValue("--over-keys-lift")) || 0,
          RP = PP.width > 0 ? xP({
            left: PP.left,
            top: PP.top + JP,
            right: PP.right,
            bottom: PP.bottom + JP
          }, fP, 0) : 0;
        RP !== JP && (0 === RP ? AP.style.removeProperty("--over-keys-lift") : AP.style.setProperty("--over-keys-lift", `${RP}px`))
      }
    }

    function HP(PP, JP) {
      var RP;
      const AP = null === (RP = PP.querySelector(":scope > .AuraBarWrapper")) || void 0 === RP ? void 0 : RP.getBoundingClientRect();
      return (AP && AP.height > 0 ? AP.top : JP) - sP
    }
    const ZP = ".BottomScreenMessage, [data-passing-over-row]";

    function nP(PP, JP, RP, AP, fP) {
      const sP = PP => PP.map((PP => PP.getBoundingClientRect())),
        SP = lP({
          ...RP,
          obstacles: sP(RP.obstacles.filter((PP => !PP.matches(ZP))))
        }),
        GP = JP.ownerDocument.defaultView,
        wP = `${null===GP||void 0===GP?void 0:GP.innerWidth}x${null===GP||void 0===GP?void 0:GP.innerHeight}:${AP}:${Math.round(RP.rowTop)}`,
        IP = PP.get(JP),
        gP = (null === IP || void 0 === IP ? void 0 : IP.at) === wP ? (jP = IP.rise, vP = SP, null === jP ? vP : null === vP ? jP : Math.max(jP, vP)) : SP;
      var jP, vP;
      const yP = lP({
        ...RP,
        besideBottom: null === gP ? RP.besideBottom : RP.rowTop - gP,
        obstacles: sP(RP.obstacles)
      });
      return fP && PP.set(JP, {
        at: wP,
        rise: gP
      }), null !== yP && void 0 !== yP ? yP : gP
    }

    function DP(PP, JP, RP, AP) {
      var fP;
      return (null === JP || void 0 === JP ? void 0 : JP.shift) !== RP.shift && PP.style.setProperty(AP.shift, `${RP.shift}px`), (null === JP || void 0 === JP ? void 0 : JP.rise) !== RP.rise && TP(PP, AP.riseClass, AP.rise, RP.rise), (null !== (fP = null === JP || void 0 === JP ? void 0 : JP.shift) && void 0 !== fP ? fP : 0) !== RP.shift
    }

    function TP(PP, JP, RP, AP) {
      PP.classList.toggle(JP, null !== AP), null === AP ? PP.style.removeProperty(RP) : PP.style.setProperty(RP, `${AP}px`)
    }
  },
  11280: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP,
      c: () => IP
    });
    var AP = RP(11277);
    const fP = new WeakMap,
      sP = new WeakMap,
      SP = new WeakMap,
      GP = new WeakMap,
      lP = "(orientation: portrait) and (max-width: 600px)";

    function wP(PP, JP) {
      const RP = PP.getBoundingClientRect();
      if (0 === RP.width) return null;
      const AP = [RP, ...Array.from(PP.children).filter((PP => !(PP => JP.contains(PP.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(PP))).map((PP => PP.getBoundingClientRect())).filter((PP => PP.width > 0))];
      return {
        left: Math.min(...AP.map((PP => PP.left))),
        top: Math.min(...AP.map((PP => PP.top))),
        right: Math.max(...AP.map((PP => PP.right))),
        bottom: Math.max(...AP.map((PP => PP.bottom)))
      }
    }

    function IP(PP) {
      gP(PP) && gP(PP)
    }

    function gP(PP) {
      var JP, RP, IP;
      const gP = PP.documentElement.classList;
      if (!gP.contains("TouchHotbar") || !gP.contains("TouchHotbarKeysAbove") || AP.k.some((PP => gP.contains(PP))) || !1 !== (null === (JP = PP.defaultView) || void 0 === JP || null === (RP = JP.matchMedia) || void 0 === RP ? void 0 : RP.call(JP, lP).matches)) return !1;
      const jP = PP.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        vP = null === jP || void 0 === jP ? void 0 : jP.closest(".BottomMiddleElements"),
        yP = null === jP || void 0 === jP ? void 0 : jP.parentElement,
        zP = null === yP || void 0 === yP ? void 0 : yP.querySelector(".HotBarGameItemsContainer");
      if (!jP || !vP || !yP || !zP || vP.classList.contains("TouchInventoryOpen") || jP.querySelector("[data-pressing]")) return !1;
      const pP = wP(jP, gP),
        xP = SP.get(vP),
        LP = {
          shift: 0,
          rise: null
        };
      let HP = 0;
      if (pP) {
        var ZP;
        const JP = zP.getBoundingClientRect(),
          RP = pP.right - pP.left,
          SP = pP.bottom - pP.top;
        LP.shift = (0, AP.T)({
          start: JP.left,
          end: JP.right,
          width: RP,
          zoneRight: (0, AP.r)(PP)
        });
        const GP = yP.getBoundingClientRect().top,
          lP = (0, AP.o)(vP, GP),
          wP = (0, AP.C)(vP).filter((PP => !PP.classList.contains("BottomScreenMessage"))),
          IP = (null !== (ZP = null === xP || void 0 === xP ? void 0 : xP.shift) && void 0 !== ZP ? ZP : 0) === LP.shift,
          jP = (PP, fP) => {
            const sP = JP.left + fP;
            return (0, AP.u)(PP, vP, {
              left: sP,
              right: sP + RP,
              height: SP,
              rowTop: GP,
              besideBottom: lP,
              obstacles: wP
            }, `${Math.round(JP.left)}+${fP}:${Math.round(RP)}x${Math.round(SP)}`, IP)
          };
        if (LP.rise = jP(fP, LP.shift), 0 !== LP.shift && (gP.contains("HudMove-shop") || gP.contains("HudMove-bag"))) {
          const PP = PP => null === PP ? lP : GP - PP;
          HP = Math.round(PP(jP(sP, 0)) - PP(LP.rise))
        }
      }
      return SP.set(vP, LP), (null !== (IP = GP.get(vP)) && void 0 !== IP ? IP : 0) !== HP && (0 === HP ? vP.style.removeProperty("--touch-keys-above-moved-drop") : vP.style.setProperty("--touch-keys-above-moved-drop", `${HP}px`), GP.set(vP, HP)), (0, AP.M)(vP, xP, LP, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11269: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => aP,
      f: () => OP
    });
    var AP = RP(71),
      fP = RP(23),
      sP = RP(11251),
      SP = RP(4003),
      GP = RP(11271),
      lP = RP(5573),
      wP = RP(1348),
      IP = RP(11277),
      gP = RP(11280);
    const jP = 8,
      vP = 10,
      yP = 6.5;

    function zP(PP) {
      var JP, RP, AP, fP;
      const sP = PP.querySelector(".BottomMiddleElements"),
        SP = null === sP || void 0 === sP || null === (JP = sP.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === JP ? void 0 : JP.getBoundingClientRect();
      if (!sP || !SP || 0 === SP.width || sP.classList.contains("TouchInventoryOpen")) return;
      const lP = null === (RP = sP.querySelector(":scope > .AuraBarWrapper")) || void 0 === RP ? void 0 : RP.getBoundingClientRect(),
        wP = parseFloat(null !== (AP = null === (fP = PP.defaultView) || void 0 === fP ? void 0 : fP.getComputedStyle(PP.documentElement).fontSize) && void 0 !== AP ? AP : "") || 16,
        gP = [...(0, IP.C)(sP), ...Array.from(sP.querySelectorAll(IP.h)), ...Array.from(sP.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((PP => PP.classList.contains("TouchInventoryKey") ? (0, GP.g)(PP) : PP.getBoundingClientRect())).filter((PP => null !== PP && PP.right > PP.left && PP.bottom > PP.top)),
        zP = lP && lP.height > 0 ? null : function(PP) {
          let {
            slotsLeft: JP,
            slotsRight: RP,
            slotsTop: AP,
            reach: fP,
            minRoom: sP,
            boxes: SP
          } = PP, GP = RP + jP;
          for (const wP of SP) wP.left < RP && wP.right > JP && wP.top < AP && wP.bottom > AP - fP && (GP = Math.min(GP, wP.left));
          const lP = Math.floor(GP - jP - JP);
          return lP >= sP ? lP : null
        }({
          slotsLeft: SP.left,
          slotsRight: SP.right,
          slotsTop: SP.top,
          reach: yP * wP,
          minRoom: vP * wP,
          boxes: gP
        }),
        pP = null === zP ? "" : `${zP}px`;
      sP.style.getPropertyValue("--selected-name-room") !== pP && (0, IP.P)(sP, "NameOverSlots", "--selected-name-room", zP)
    }
    var pP = RP(11284);

    function xP(PP) {
      var JP, RP, AP, fP;
      let sP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JP => (0, IP.I)({
        ...PP,
        ...JP
      });
      if (PP.shopMoved) {
        const JP = (0, IP.T)({
            start: PP.slotsLeft,
            end: PP.slotsRight,
            width: PP.width,
            zoneRight: PP.zoneRight
          }),
          RP = PP.slotsLeft + JP;
        return {
          overSlots: !0,
          shift: JP,
          rise: sP({
            overSlots: !0,
            left: RP,
            right: RP + PP.width,
            height: PP.height,
            besideBottom: PP.besideBottom
          })
        }
      }
      const SP = null !== (JP = PP.endLift) && void 0 !== JP ? JP : 0,
        GP = Math.min(null !== (RP = PP.roomWidth) && void 0 !== RP ? RP : PP.width, PP.width),
        lP = Math.min(null !== (AP = PP.roomHeight) && void 0 !== AP ? AP : PP.height, PP.height),
        wP = SP > 0 || GP !== PP.width || lP !== PP.height,
        gP = {
          overSlots: !1,
          left: PP.endRight - GP,
          right: PP.endRight,
          height: lP,
          besideBottom: PP.endBottom,
          judge: wP
        },
        jP = function(PP, JP, RP, AP) {
          const fP = IP.c;
          return ZP(PP, JP, RP, AP, PP.touchKeys, fP, (PP => ({
            left: JP.left - fP,
            top: PP - JP.height - fP,
            right: JP.right + fP,
            bottom: PP + fP
          })))
        }(PP, gP, sP(gP), sP);
      if (!wP) return {
        overSlots: !1,
        shift: 0,
        rise: LP(PP, HP(PP, gP, jP, sP))
      };
      const vP = PP.endBottom - SP,
        yP = null === jP ? vP : Math.min(vP, PP.rowTop - jP),
        zP = {
          overSlots: !1,
          left: PP.endRight - PP.width,
          right: PP.endRight,
          height: PP.height,
          besideBottom: yP
        },
        pP = yP === vP ? sP(zP) : null !== (fP = sP(zP)) && void 0 !== fP ? fP : Math.ceil(PP.rowTop - yP);
      return {
        overSlots: !1,
        shift: 0,
        rise: LP(PP, HP(PP, zP, pP, sP))
      }
    }

    function LP(PP, JP) {
      return null === JP ? null : Math.min(JP, Math.max(0, Math.floor(PP.rowTop - PP.height)))
    }

    function HP(PP, JP, RP, AP) {
      var fP;
      const sP = JP.right - Math.max(PP.width, nP);
      return ZP(PP, JP, RP, AP, null !== (fP = PP.keyFaces) && void 0 !== fP ? fP : [], IP.f, (RP => ({
        left: sP,
        top: RP - Math.max(PP.height, nP),
        right: JP.right,
        bottom: RP
      })))
    }

    function ZP(PP, JP, RP, AP, fP, sP, SP) {
      return (0, IP.J)(RP, fP, (RP => SP(null === RP ? JP.besideBottom : PP.rowTop - RP)), (RP => {
        var fP;
        const SP = RP - sP;
        return null !== (fP = AP({
          ...JP,
          besideBottom: SP,
          judge: !0
        })) && void 0 !== fP ? fP : Math.ceil(PP.rowTop - SP)
      }))
    }
    const nP = 36,
      DP = 6,
      TP = new WeakMap,
      hP = new WeakMap;

    function aP(PP) {
      YP(PP) && YP(PP), (0, gP.c)(PP), (0, pP.e)(PP), (0, IP.z)(PP), zP(PP)
    }

    function YP(PP) {
      var JP, RP, AP;
      const fP = PP.documentElement.classList;
      if (!(0, IP.x)(fP) || fP.contains("HudMove-shop") && (null === (JP = PP.defaultView) || void 0 === JP || null === (RP = JP.matchMedia) || void 0 === RP || !RP.call(JP, wP.e).matches)) return !1;
      const sP = PP.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        SP = null === sP || void 0 === sP ? void 0 : sP.parentElement,
        GP = null === sP || void 0 === sP ? void 0 : sP.closest(".BottomMiddleElements"),
        lP = null === GP || void 0 === GP ? void 0 : GP.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!sP || !SP || !GP || !lP || GP.classList.contains("TouchInventoryOpen")) return !1;
      const gP = sP.getBoundingClientRect(),
        jP = function(PP, JP) {
          var RP;
          const AP = JP.querySelector(".BagKey");
          if (PP.documentElement.classList.contains("TouchHotbarHasBag") && AP) {
            const PP = JP.getBoundingClientRect(),
              RP = AP.offsetHeight,
              fP = Math.max(0, AP.getBoundingClientRect().height - RP);
            return RP > 0 ? {
              right: PP.right,
              bottom: PP.bottom - RP - DP,
              lift: fP
            } : null
          }
          const fP = PP.querySelector(".HotBarContainer.Touch .HotBarArrow.Next"),
            sP = null === fP || void 0 === fP || null === (RP = fP.querySelector(":scope > .UiItemIcon")) || void 0 === RP ? void 0 : RP.getBoundingClientRect();
          return fP && sP && sP.height > 0 ? {
            right: fP.getBoundingClientRect().right,
            bottom: sP.top - DP,
            lift: 0
          } : null
        }(PP, SP);
      if (0 === gP.width || null === jP) return !1;
      const vP = lP.getBoundingClientRect(),
        yP = SP.getBoundingClientRect().top,
        zP = TP.get(GP),
        pP = (0, IP.C)(GP),
        LP = xP({
          slotsLeft: vP.left,
          slotsRight: vP.right,
          width: gP.width,
          height: gP.height,
          roomWidth: sP.offsetWidth || gP.width,
          roomHeight: sP.offsetHeight || gP.height,
          zoneRight: (0, IP.r)(PP),
          rowTop: yP,
          besideBottom: (0, IP.o)(GP, yP),
          obstacles: [],
          endRight: jP.right,
          endBottom: jP.bottom,
          endLift: jP.lift,
          touchKeys: mP(PP),
          keyFaces: iP(PP),
          shopMoved: fP.contains("HudMove-shop")
        }, (PP => {
          var JP;
          const {
            overSlots: RP,
            judge: AP = !1
          } = PP, fP = Math.round(PP.left - vP.left);
          return (0, IP.u)(hP, GP, {
            ...PP,
            rowTop: yP,
            obstacles: pP
          }, `${RP?`slots ${fP}`:`end ${Math.round(jP.bottom-PP.besideBottom)}`}:${Math.round(PP.right-PP.left)}x${Math.round(PP.height)}`, !AP && (null !== (JP = null === zP || void 0 === zP ? void 0 : zP.overSlots) && void 0 !== JP && JP) === RP && (!RP || (null === zP || void 0 === zP ? void 0 : zP.shift) === fP))
        }));
      TP.set(GP, LP), (null === zP || void 0 === zP ? void 0 : zP.overSlots) !== LP.overSlots && GP.classList.toggle("ShopOverSlots", LP.overSlots);
      return (0, IP.M)(GP, zP, LP, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (AP = null === zP || void 0 === zP ? void 0 : zP.overSlots) && void 0 !== AP && AP) !== LP.overSlots
    }

    function iP(PP) {
      return Array.from(PP.querySelectorAll(WP)).flatMap((PP => {
        const JP = PP.firstElementChild ? (0, GP.c)(PP) : null;
        return JP && JP.right > JP.left && JP.bottom > JP.top ? [JP] : []
      }))
    }
    const WP = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function mP(PP) {
      return Array.from(PP.querySelectorAll(WP)).flatMap((PP => {
        const JP = PP.getBoundingClientRect();
        return JP.width > 0 && JP.height > 0 ? [(0, sP.j)(JP)] : []
      }))
    }

    function OP(PP, JP, RP) {
      (0, AP.useLayoutEffect)((() => {
        var JP;
        const AP = null === (JP = PP.current) || void 0 === JP ? void 0 : JP.closest(".BottomMiddleElements");
        if (!AP || RP) return;
        const sP = new ResizeObserver((() => {
          yP(!1)
        }));
        let GP = "";
        const wP = new MutationObserver((PP => {
            const JP = (0, pP.h)(PP[0].target);
            JP !== GP && (GP = JP, yP(!1))
          })),
          gP = () => {
            sP.disconnect(), wP.disconnect();
            const PP = document.querySelector(".JoystickZone"),
              JP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".Joystick");
            JP && (GP = (0, pP.h)(JP), wP.observe(JP, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const RP of [PP, document.querySelector(".BottomRightElements"), AP, AP.querySelector(".HotBarGameItemsContainer"), ...(0, IP.C)(AP), ...AP.querySelectorAll(IP.h)]) RP && sP.observe(RP)
          };
        let jP = null,
          vP = !1;
        const yP = PP => {
            vP ||= PP, jP ??= requestAnimationFrame((() => {
              jP = null, vP && (vP = !1, gP()), aP(document)
            }))
          },
          zP = new MutationObserver((() => {
            yP(!0)
          }));
        zP.observe(AP, {
          childList: !0
        });
        for (const PP of (0, IP.F)(AP)) zP.observe(PP, {
          childList: !0,
          subtree: !0
        });
        aP(document), gP();
        const xP = () => {
            yP(!0)
          },
          LP = [(0, fP.o)(SP.f, xP), (0, fP.o)(lP.e, xP)],
          HP = new MutationObserver((() => {
            yP(!1)
          }));
        return PP.current && HP.observe(PP.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          HP.disconnect(), null !== jP && cancelAnimationFrame(jP), sP.disconnect(), wP.disconnect(), zP.disconnect();
          for (const PP of LP) PP()
        }
      }), [PP, JP, RP])
    }
  },
  11284: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => zP,
      h: () => yP
    });
    var AP = RP(11251),
      fP = RP(11277),
      sP = RP(11280),
      SP = RP(6029);
    const GP = 36;

    function lP(PP, JP, RP, sP) {
      var SP, GP;
      let lP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fP.c;
      if (!JP) return {
        x: 0,
        y: 0
      };
      const wP = {
        left: JP.left - lP,
        top: JP.top - lP,
        right: JP.right + lP,
        bottom: JP.bottom + lP
      };
      if (!(0, AP.o)(PP, wP, 0)) return {
        x: 0,
        y: 0
      };
      const IP = [{
          x: 0,
          y: wP.top - PP.bottom
        }, {
          x: 0,
          y: wP.bottom - PP.top
        }, {
          x: wP.left - PP.right,
          y: 0
        }, {
          x: wP.right - PP.left,
          y: 0
        }].sort(((PP, JP) => Math.abs(PP.x) + Math.abs(PP.y) - (Math.abs(JP.x) + Math.abs(JP.y)))),
        gP = JP => ({
          left: PP.left + JP.x,
          top: PP.top + JP.y,
          right: PP.right + JP.x,
          bottom: PP.bottom + JP.y
        }),
        jP = PP => {
          const JP = gP(PP);
          return JP.left >= RP.left && JP.top >= RP.top && JP.right <= RP.right && JP.bottom <= RP.bottom
        },
        vP = null !== (SP = null !== (GP = IP.find((PP => jP(PP) && (PP => !sP.some((JP => (0, AP.o)(gP(PP), JP, 0))))(PP)))) && void 0 !== GP ? GP : IP.find(jP)) && void 0 !== SP ? SP : IP[0];
      return {
        x: Math.round(vP.x),
        y: Math.round(vP.y)
      }
    }

    function wP(PP, JP, RP, sP) {
      let SP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fP.c;
      if (!JP || !(0, AP.o)(PP, {
          left: JP.left - SP,
          top: JP.top - SP,
          right: JP.right + SP,
          bottom: JP.bottom + SP
        }, 0)) return {
        x: 0,
        y: 0
      };
      const GP = (0, fP.J)(Math.floor(JP.top - SP - PP.bottom), sP, (JP => ({
        left: PP.left,
        top: PP.top + JP,
        right: PP.right,
        bottom: PP.bottom + JP
      })), (JP => Math.floor(JP - SP - PP.bottom)));
      return PP.top + GP >= RP.top ? {
        x: 0,
        y: GP
      } : {
        x: 0,
        y: 0
      }
    }
    const IP = new WeakMap,
      gP = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function jP(PP, JP) {
      var RP;
      const AP = `${JP.x},${JP.y}`;
      if ((null !== (RP = IP.get(PP)) && void 0 !== RP ? RP : "0,0") !== AP) {
        IP.set(PP, AP);
        for (const [RP, fP] of [
            [gP[0], 0 === JP.x ? "" : `${JP.x}px`],
            [gP[1], 0 === JP.y ? "" : `${JP.y}px`],
            [gP[2], "0,0" === AP ? "" : "1"]
          ]) "" === fP ? PP.style.removeProperty(RP) : PP.style.setProperty(RP, fP)
      }
    }
    const vP = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".HotBarContainer.Touch .HotBarArrow", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function yP(PP) {
      const {
        classList: JP,
        style: RP
      } = PP, AP = JP.contains("Resting") || JP.contains("AutorunHome");
      return [JP.contains("Resting"), AP, RP.display, RP.width, AP ? RP.transform : "" !== RP.transform].join("|")
    }

    function zP(PP) {
      var JP;
      const RP = PP.documentElement.classList,
        AP = PP.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        IP = null === AP || void 0 === AP ? void 0 : AP.closest(".BottomMiddleElements"),
        gP = null !== IP && void 0 !== IP ? IP : PP.querySelector(".BottomMiddleElements"),
        yP = PP.defaultView,
        zP = (0, fP.x)(RP) && !RP.contains("HudMove-shop");
      if (!AP || !IP || !yP || !RP.contains("TouchHotbar") || !zP && (!RP.contains("TouchHotbarKeysAbove") || !0 !== (null === (JP = yP.matchMedia) || void 0 === JP ? void 0 : JP.call(yP, sP.b).matches)) || "hidden" === getComputedStyle(AP).visibility) return void(gP && jP(gP, {
        x: 0,
        y: 0
      }));
      if (AP.closest(".InventoryOpen") || PP.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const pP = function(PP, JP) {
        const RP = PP.querySelector(".JoystickZone .Joystick"),
          AP = null === RP || void 0 === RP ? void 0 : RP.closest(".JoystickZone");
        if (!RP || !AP) return null;
        const fP = RP.classList.contains("Resting"),
          sP = fP && PP.documentElement.classList.contains(SP.d),
          GP = function(PP) {
            let {
              resting: JP,
              shown: RP,
              placed: AP
            } = PP;
            return JP ? RP ? "drawn" : "none" : RP ? AP ? "hold" : "drawn" : "placeholder"
          }({
            resting: fP || RP.classList.contains("AutorunHome"),
            shown: !sP && "none" !== JP.getComputedStyle(RP).display,
            placed: "" !== RP.style.transform
          });
        if ("hold" === GP || "none" === GP) return "hold" === GP ? "hold" : null;
        const lP = AP.getBoundingClientRect();
        if (0 === lP.width || 0 === lP.height) return null;
        const wP = "drawn" === GP && (fP || RP.classList.contains("AutorunHome")) ? function(PP, JP) {
          const RP = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(PP.style.transform),
            AP = parseFloat(PP.style.width);
          if (!RP || !(AP > 0)) return null;
          const fP = JP.left + Number(RP[1]),
            sP = JP.top + Number(RP[2]);
          return {
            left: fP,
            top: sP,
            right: fP + AP,
            bottom: sP + AP
          }
        }(RP, lP) : null;
        if (wP) return wP;
        if ("drawn" === GP) {
          var IP;
          const PP = (null !== (IP = RP.querySelector(".JoystickBase")) && void 0 !== IP ? IP : RP).getBoundingClientRect();
          return PP.width > 0 ? {
            left: PP.left,
            top: PP.top,
            right: PP.right,
            bottom: PP.bottom
          } : null
        }
        const gP = parseFloat(RP.style.width);
        if (!(gP > 0)) return null;
        const jP = lP.left + .15 * JP.innerWidth,
          vP = lP.top + .5 * JP.innerHeight;
        return {
          left: jP,
          top: vP,
          right: jP + gP,
          bottom: vP + gP
        }
      }(PP, yP);
      if ("hold" === pP) return;
      jP(IP, {
        x: 0,
        y: 0
      });
      const xP = AP.getBoundingClientRect();
      if (0 === xP.width) return;
      const LP = {
          left: Math.min(xP.left, xP.right - GP),
          top: Math.min(xP.top, xP.bottom - GP),
          right: xP.right,
          bottom: xP.bottom
        },
        HP = PP.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        ZP = HP && "hidden" !== getComputedStyle(HP).visibility ? HP.getBoundingClientRect() : null,
        nP = ZP && ZP.width > 0 && ZP.height > 0 ? [{
          left: ZP.left,
          top: Math.min(ZP.top, ZP.bottom - GP),
          right: Math.max(ZP.right, ZP.left + GP),
          bottom: ZP.bottom
        }] : [],
        DP = zP ? (0, fP.C)(IP) : [],
        TP = nP.concat(Array.from(PP.querySelectorAll(vP)).concat(DP).flatMap((PP => {
          const JP = PP.getBoundingClientRect();
          return JP.width > 0 && JP.height > 0 ? [{
            left: JP.left,
            top: JP.top,
            right: JP.right,
            bottom: JP.bottom
          }] : []
        })));
      jP(IP, (zP ? wP : lP)(LP, pP, {
        left: 0,
        top: 0,
        right: yP.innerWidth,
        bottom: yP.innerHeight
      }, TP))
    }
  },
  11271: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => jP,
      g: () => gP,
      j: () => zP
    });
    var AP = RP(71),
      fP = RP(23),
      sP = RP(11251),
      SP = RP(4003),
      GP = RP(11262),
      lP = RP(11257),
      wP = RP(5573);

    function IP(PP) {
      const JP = PP.getBoundingClientRect();
      return JP.width > 0 && JP.height > 0 ? (0, sP.j)(JP) : null
    }

    function gP(PP) {
      if (PP.classList.contains("TouchInventoryKey") && PP.classList.contains("Hidden")) return null;
      const JP = PP.ownerDocument.documentElement.classList,
        RP = PP.classList.contains("ShopKey") ? "HudHide-shop" : PP.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== RP && (JP.contains(RP) || JP.contains("HudHide-inventory")) ? null : IP(PP)
    }

    function jP(PP) {
      const JP = IP(PP),
        RP = PP.firstElementChild;
      if (null === JP) return null;
      const {
        x: AP,
        y: fP
      } = (0, sP.e)(JP), SP = RP.offsetWidth / 2, GP = RP.offsetHeight / 2;
      return {
        left: AP - SP,
        top: fP - GP,
        right: AP + SP,
        bottom: fP + GP
      }
    }
    const vP = `.TouchInventoryKey, .TouchSprintKey, ${SP.d}`;

    function yP(PP, JP) {
      const RP = JP.map((JP => {
        const RP = PP.ownerDocument.createElement("div");
        return RP.className = `TouchSlotProbe TouchSlot${JP}`, {
          slot: JP,
          probe: RP
        }
      }));
      PP.append(...RP.map((PP => {
        let {
          probe: JP
        } = PP;
        return JP
      })));
      try {
        const AP = RP.map((PP => {
          let {
            slot: JP,
            probe: RP
          } = PP;
          return {
            slot: JP,
            face: IP(RP)
          }
        }));
        if (AP.every((PP => {
            let {
              face: JP
            } = PP;
            return null === JP
          }))) return null;
        const fP = [...PP.querySelectorAll(":scope > .TouchKeyHit")].filter((PP => PP.classList.contains("BoostKey") || !JP.some((JP => PP.classList.contains(`TouchSlot${JP}`))))).map(jP),
          SP = [...PP.ownerDocument.querySelectorAll(vP)].map(gP);
        return function(PP, JP) {
          const RP = [...JP],
            AP = [],
            fP = [];
          for (const {
              face: GP,
              slot: wP
            }
            of PP) null !== GP && (RP.some((PP => (0, sP.o)(GP, PP, lP.e))) ? fP.push(wP) : (AP.push(wP), RP.push(GP)));
          const SP = [...AP, ...fP];
          return PP.map((PP => {
            let {
              slot: JP,
              face: RP
            } = PP;
            return null === RP ? JP : SP.shift()
          }))
        }(AP, [...fP, ...SP].filter((PP => null !== PP)))
      } finally {
        for (const {
            probe: PP
          }
          of RP) PP.remove()
      }
    }

    function zP(PP, JP) {
      const [RP, sP] = (0, AP.useState)((() => (0, GP.l)(PP)));
      return (0, AP.useLayoutEffect)((() => {
        var RP;
        const AP = JP.current;
        if (!AP) return;
        const lP = (0, GP.l)(PP),
          IP = () => {
            const PP = yP(AP, lP);
            sP((JP => {
              const RP = null !== PP && void 0 !== PP ? PP : JP.length === lP.length ? JP : lP;
              return RP.join() === JP.join() ? JP : RP
            }))
          };
        IP(), window.addEventListener("resize", IP);
        const gP = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(IP);
        null === gP || void 0 === gP || gP.observe(null !== (RP = AP.closest(".BottomRightElements")) && void 0 !== RP ? RP : AP);
        const jP = [(0, fP.o)(SP.f, IP), (0, fP.o)(wP.e, IP), (0, fP.o)(SP.v, IP)];
        return () => {
          window.removeEventListener("resize", IP), null === gP || void 0 === gP || gP.disconnect();
          for (const PP of jP) PP()
        }
      }), [PP, JP]), RP.length === (0, GP.l)(PP).length ? RP : (0, GP.l)(PP)
    }
  },
  11251: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => jP,
      C: () => wP,
      G: () => yP,
      K: () => sP,
      e: () => fP,
      g: () => GP,
      j: () => AP,
      l: () => zP,
      o: () => vP,
      p: () => IP,
      t: () => SP,
      w: () => pP,
      x: () => gP,
      z: () => lP
    });
    const AP = PP => ({
      left: PP.left,
      top: PP.top,
      right: PP.right,
      bottom: PP.bottom
    });

    function fP(PP) {
      return {
        x: (PP.left + PP.right) / 2,
        y: (PP.top + PP.bottom) / 2
      }
    }

    function sP(PP) {
      return 0 === PP.length ? null : PP.reduce(((PP, JP) => ({
        left: Math.min(PP.left, JP.left),
        top: Math.min(PP.top, JP.top),
        right: Math.max(PP.right, JP.right),
        bottom: Math.max(PP.bottom, JP.bottom)
      })))
    }

    function SP(PP, JP) {
      const RP = Math.max(0, (JP - (PP.right - PP.left)) / 2),
        AP = Math.max(0, (JP - (PP.bottom - PP.top)) / 2);
      return {
        left: PP.left - RP,
        top: PP.top - AP,
        right: PP.right + RP,
        bottom: PP.bottom + AP
      }
    }

    function GP(PP, JP) {
      return JP.x >= PP.left && JP.x <= PP.right && JP.y >= PP.top && JP.y <= PP.bottom
    }

    function lP(PP, JP, RP) {
      let AP = null,
        sP = 1 / 0;
      for (const {
          id: fP,
          box: SP
        }
        of JP) {
        const JP = (SP.right - SP.left) * (SP.bottom - SP.top);
        GP(SP, PP) && JP < sP && (sP = JP, AP = fP)
      }
      if (null !== AP) return AP;
      let lP = 1 / 0;
      for (const {
          id: wP,
          box: IP
        }
        of JP) {
        if (!GP(SP(IP, RP), PP)) continue;
        const JP = fP(IP),
          sP = Math.hypot(PP.x - JP.x, PP.y - JP.y);
        sP < lP && (lP = sP, AP = wP)
      }
      return AP
    }

    function wP(PP, JP, RP) {
      return {
        left: RP.left,
        top: RP.top,
        right: PP - RP.right,
        bottom: JP - RP.bottom
      }
    }

    function IP(PP, JP, RP, AP) {
      const fP = (PP, JP, RP) => Math.max(Math.min(JP, 0), Math.min(Math.max(RP, 0), PP));
      return {
        x: fP(JP, AP.left - PP.left, AP.right - PP.right),
        y: fP(RP, AP.top - PP.top, AP.bottom - PP.bottom)
      }
    }

    function gP(PP, JP, RP, AP, fP) {
      const sP = PP.dx * AP + JP,
        SP = PP.dy * fP + RP,
        GP = PP => Math.max(-1, Math.min(1, PP));
      return {
        dx: GP(sP / AP),
        dy: GP(SP / fP)
      }
    }

    function jP(PP, JP, RP, AP) {
      return JP <= 0 || RP <= 0 ? 1 : Math.max(.05, Math.min(1, PP / JP, AP / RP))
    }

    function vP(PP, JP, RP) {
      return Math.min(PP.right, JP.right) - Math.max(PP.left, JP.left) > RP && Math.min(PP.bottom, JP.bottom) - Math.max(PP.top, JP.top) > RP
    }

    function yP(PP, JP) {
      const RP = (PP, JP, RP, AP) => JP - PP > AP - RP ? RP - PP > JP - AP ? AP - JP : RP - PP : PP < RP ? RP - PP : JP > AP ? AP - JP : 0;
      return {
        x: RP(PP.left, PP.right, JP.left, JP.right),
        y: RP(PP.top, PP.bottom, JP.top, JP.bottom)
      }
    }

    function zP(PP, JP, RP) {
      return vP(PP, {
        left: 0,
        top: 0,
        right: JP,
        bottom: RP
      }, 0)
    }

    function pP(PP, JP) {
      let {
        avoid: RP = null,
        bounds: AP = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, fP = 0, sP = 1 / 0;
      return PP.forEach(((PP, SP) => {
        const GP = JP.filter((JP => vP(PP, JP, 0))).length,
          lP = null !== AP && (PP.left < AP.left || PP.top < AP.top || PP.right > AP.right || PP.bottom > AP.bottom),
          wP = GP + (RP && vP(PP, RP, 0) ? 1e3 : 0) + (lP ? 1e6 : 0);
        wP < sP && (fP = SP, sP = wP)
      })), fP
    }
  },
  11247: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => gP,
      c: () => GP,
      d: () => ZP,
      g: () => HP,
      i: () => LP,
      j: () => lP,
      k: () => yP,
      m: () => IP,
      o: () => DP,
      r: () => nP,
      s: () => wP,
      w: () => vP,
      z: () => jP
    });
    var AP = RP(11251),
      fP = RP(3927);
    const sP = {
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
        ...Object.fromEntries(fP.J.map((PP => [PP, "menu"])))
      },
      SP = PP => fP.y.filter((JP => sP[JP] === PP)),
      GP = new Set(SP("cluster")),
      lP = new Set(SP("inventory")),
      wP = PP => "inventory" === PP || lP.has(PP),
      IP = PP => {
        const JP = sP[PP];
        return void 0 === JP ? [] : [JP, ...IP(JP)]
      },
      gP = PP => [PP, ...IP(PP)],
      jP = (PP, JP, RP) => "bag" === PP && JP ? RP("inventory") ? ["inventory"] : RP("shop") ? [PP, "shop"] : [PP] : [PP],
      vP = (PP, JP, RP, fP) => {
        const sP = PP => {
          const sP = JP[PP],
            {
              x: SP,
              y: GP
            } = sP && fP(PP) ? (0, AP.G)(sP, RP) : {
              x: 0,
              y: 0
            };
          return sP && {
            left: sP.left + SP,
            top: sP.top + GP,
            right: sP.right + SP,
            bottom: sP.bottom + GP
          }
        };
        return PP.flatMap((PP => {
          const SP = JP[PP];
          if ("inventory" !== PP || !SP || SP.right - SP.left <= RP.right - RP.left && SP.bottom - SP.top <= RP.bottom - RP.top) return [PP];
          const [GP, lP] = [sP("shop"), sP("bag")];
          return GP && lP && !(0, AP.o)(GP, lP, 0) ? ["shop", "bag"].filter(fP) : [PP]
        }))
      },
      yP = new Map([
        ["cluster", GP],
        ["inventory", lP]
      ]),
      zP = ["cluster"],
      pP = [...zP, ...fP.y.filter((PP => !zP.includes(PP) && !sP[PP]))],
      xP = PP => [PP, ...SP(PP).flatMap(xP)],
      LP = pP.flatMap(xP).map((PP => ({
        id: PP,
        label: `hudLayout:${PP}`,
        ...fP.v[PP],
        parent: sP[PP]
      }))),
      HP = Object.fromEntries(LP.map((PP => [PP.id, PP]))),
      ZP = "data-hud-el";

    function nP(PP, JP, RP, AP) {
      const fP = RP(function(PP, JP) {
          return "attack" !== PP || JP ? HP[PP].label : "hudLayout:attackContext"
        }(PP, JP)),
        sP = AP[PP];
      return sP ? RP("hudLayout:slotWithKey", {
        slot: fP,
        key: sP
      }) : fP
    }

    function DP(PP, JP, RP, AP) {
      return PP.map((PP => nP(PP, JP, RP, AP))).join(", ")
    }
  },
  11262: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => lP,
      e: () => GP,
      i: () => sP,
      k: () => fP,
      l: () => SP,
      p: () => jP,
      t: () => wP,
      v: () => gP,
      w: () => IP
    });
    var AP = RP(3927);
    const fP = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      sP = {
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

    function SP(PP) {
      return PP ? ["X"] : ["P", "X"]
    }
    const GP = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: AP.J,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function lP(PP, JP, RP) {
      const AP = PP.querySelector(".InGameUi .TouchComponentsButtons");
      if (!AP) return GP;
      const sP = {},
        SP = {};
      for (const GP of fP) {
        const PP = AP.querySelector(`.TouchSlot${GP} > .TouchKey`);
        if (PP) {
          var lP, wP;
          sP[GP] = PP.cloneNode(!0);
          const JP = (null !== (lP = null === (wP = PP.querySelector(".TouchKeyLabel")) || void 0 === wP ? void 0 : wP.textContent) && void 0 !== lP ? lP : "").split(/\s+/).filter((PP => !/[\d\xd7]/.test(PP))).join(" ");
          JP && (SP[GP] = JP)
        }
      }
      const IP = JP => {
          const RP = PP.querySelector(`.InGameUi ${JP}`);
          return null !== RP && !RP.classList.contains("Hidden")
        },
        gP = [...PP.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((PP => PP.cloneNode(!0)));
      return {
        faces: Object.keys(sP).length > 0 ? sP : null,
        names: SP,
        shop: IP(".TouchInventoryKey.ShopKey"),
        bag: IP(".TouchInventoryKey.BagKey"),
        sprint: IP(".TouchSprintHit"),
        items: gP.length > 0 ? gP : null,
        rowIcons: JP,
        pinnedIcons: RP
      }
    }

    function wP(PP, JP) {
      const {
        faces: RP
      } = PP;
      return null === RP || fP.some((PP => sP[PP] === JP && void 0 !== RP[PP]))
    }

    function IP(PP, JP) {
      const RP = {};
      for (const AP of [...SP(JP), "G"]) {
        const JP = PP.names[AP];
        JP && (RP[sP[AP]] = JP)
      }
      return RP
    }

    function gP(PP, JP) {
      const {
        faces: RP
      } = PP;
      if (null === RP) return [];
      const AP = new Set(Object.keys(RP).map((PP => sP[PP])));
      return SP(JP).filter((PP => !AP.has(sP[PP])))
    }

    function jP(PP, JP) {
      PP.replaceChildren(...[...JP.childNodes].map((PP => PP.cloneNode(!0))))
    }
  },
  11257: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      h: () => IP
    });
    var AP = RP(11251),
      fP = RP(11247),
      sP = RP(3927),
      SP = RP(3994);
    const GP = 2,
      lP = new Set(["effects"]),
      wP = (PP, JP, RP) => {
        const AP = (0, fP.m)(JP).includes(PP) ? PP : (0, fP.m)(PP).includes(JP) ? JP : null;
        if (null === AP || "joystick" === AP || "chat" === AP) return !1;
        const GP = AP === PP ? JP : PP;
        if ("menu" === AP) return (0, SP.w)(GP, RP.hudElements[GP]);
        if ("hotbar" !== AP || !(0, fP.s)(GP)) return !0;
        if ((0, sP.P)(RP.hudElements[GP]) || (0, sP.P)(RP.hudElements.inventory)) return !1;
        return !(RP.hudLocked.includes(GP) || RP.hudLocked.includes("inventory")) || (0, sP.O)(RP.hudElements.hotbar)
      };

    function IP(PP, JP, RP, IP) {
      const gP = PP => (0, fP.A)(PP).some((PP => (0, sP.u)(RP.hudElements, PP) || (0, SP.u)(PP, RP, IP)));
      if (gP(PP) || lP.has(PP)) return [];
      const jP = PP => {
          var JP, AP;
          return "shop" === PP && 1 !== (null !== (JP = null === (AP = RP.hudElements.bag) || void 0 === AP ? void 0 : AP[2]) && void 0 !== JP ? JP : 1) || (0, fP.A)(PP).some((PP => void 0 !== RP.hudElements[PP]))
        },
        vP = fP.k.get(PP),
        yP = JP.filter((JP => {
          let {
            id: RP
          } = JP;
          return vP ? vP.has(RP) && !gP(RP) : RP === PP
        })),
        zP = new Set;
      for (const fP of JP) fP.id === PP || null !== vP && void 0 !== vP && vP.has(fP.id) || zP.has(fP.id) || gP(fP.id) || lP.has(fP.id) || yP.some((PP => {
        let {
          id: JP,
          box: sP
        } = PP;
        return !wP(JP, fP.id, RP) && (jP(JP) || jP(fP.id)) && (0, AP.o)(sP, fP.box, GP)
      })) && zP.add(fP.id);
      return [...zP]
    }
  },
  11013: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      f: () => AP
    });
    const AP = "controllerOpenKeyboard",
      fP = "controllerKeyboardVisible"
  },
  11127: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => xP,
      i: () => nP,
      j: () => ZP,
      l: () => HP,
      m: () => DP,
      o: () => TP
    });
    var AP = RP(457),
      fP = RP(71),
      sP = RP(1781),
      SP = RP(1442),
      GP = RP(23),
      lP = RP(36),
      wP = RP(11125);
    const IP = "quickChatPhrases",
      gP = "quickChatCustomPhrasesChanged",
      jP = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      vP = PP => {
        if ("string" !== typeof PP) return null;
        const JP = PP.trim().slice(0, AP.Fd).trim();
        return "" === JP || JP.startsWith("/") ? null : JP
      },
      yP = PP => {
        const JP = {};
        if (!Array.isArray(PP)) return JP;
        for (const RP of PP) {
          if (!Array.isArray(RP)) continue;
          const PP = wP.d.find((PP => jP[PP] === RP[0])),
            AP = vP(RP[1]);
          void 0 !== PP && null !== AP && (JP[PP] = AP)
        }
        return JP
      };
    let zP = yP(lP.h.getItem(IP));
    const pP = () => {
      zP = yP(lP.h.getItem(IP))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (PP => {
      PP.key !== lP.h.userKeyToStorageKey(IP) && null !== PP.key || (pP(), GP.m.lg(gP, zP))
    }));
    const xP = () => zP,
      LP = PP => {
        zP = PP;
        const JP = (PP => wP.d.flatMap((JP => {
          const RP = PP[JP];
          return void 0 === RP ? [] : [
            [jP[JP], RP]
          ]
        })))(PP);
        0 === JP.length ? lP.h.removeItem(IP) : lP.h.setItem(IP, JP), GP.m.lg(gP, PP)
      },
      HP = (PP, JP, RP) => {
        const AP = vP(JP),
          fP = {
            ...zP
          };
        null === AP || AP === RP ? delete fP[PP] : fP[PP] = AP, fP[PP] !== zP[PP] && LP(fP)
      },
      ZP = PP => {
        if (void 0 !== zP[PP]) {
          const JP = {
            ...zP
          };
          delete JP[PP], LP(JP)
        }
      },
      nP = () => {
        Object.keys(zP).length > 0 && LP({})
      },
      DP = () => (0, sP.l)(gP, zP),
      TP = () => {
        const {
          t: PP
        } = (0, SP.A)(), JP = DP();
        return (0, fP.useMemo)((() => wP.d.map((RP => {
          var AP;
          return null !== (AP = JP[RP]) && void 0 !== AP ? AP : PP(RP)
        }))), [PP, JP])
      }
  },
  11125: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      d: () => AP,
      f: () => fP
    });
    const AP = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const fP = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(PP) {
          return !(PP - this.lastSendMs < 2e3) && (this.lastSendMs = PP, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      sP = (PP, JP, RP) => {
        if (!PP.startsWith("/")) return [];
        const AP = [];
        for (let fP = JP.length - 1; fP >= 0 && AP.length < RP; fP--) {
          const RP = JP[fP].trim();
          RP.startsWith(PP) && RP !== PP && !AP.includes(RP) && AP.push(RP)
        }
        return AP
      }
  },
  11235: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      h: () => lP
    });
    var AP = RP(16),
      fP = RP(1637),
      sP = RP(115);
    const SP = {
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
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function GP() {
      return (0, sP.isMobile)() && "function" === typeof navigator.vibrate
    }
    const lP = new class {
      constructor(PP) {
        this.deps = PP, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(PP, JP) {
        var RP;
        if (!this.deps.enabled()) return;
        const AP = SP[PP],
          fP = null !== JP && void 0 !== JP ? JP : AP.pattern;
        if (null === fP) return void console.warn("No vibration pattern for", PP);
        const sP = this.deps.now();
        sP - this.lastAnyAt < 40 && AP.priority < this.playingPriority || sP - (null !== (RP = this.lastAt.get(PP)) && void 0 !== RP ? RP : -1 / 0) < AP.minGapMs || sP < this.playingUntil && AP.priority < this.playingPriority || (this.lastAt.set(PP, sP), this.lastAnyAt = sP, this.playingUntil = sP + fP.reduce(((PP, JP) => PP + JP), 0), this.playingPriority = AP.priority, this.deps.vibrate(fP))
      }
    }({
      vibrate: PP => {
        navigator.vibrate([...PP])
      },
      now: () => performance.now(),
      enabled: () => GP() && AP.e.get("isTouchScreen") && AP.e.get("clientEscMenuOptions").vibration && !(0, fP.d)()
    })
  },
  11227: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      f: () => SP,
      g: () => GP,
      k: () => lP
    });
    var AP = RP(23);
    const fP = "touchSprintChanged";
    let sP = !0;

    function SP() {
      return sP
    }

    function GP(PP) {
      PP !== sP && (sP = PP, AP.m.lg(fP, PP))
    }

    function lP(PP, JP) {
      return null !== PP && null !== JP && PP > JP
    }
  },
  11119: (PP, JP, RP) => {
    function AP(PP, JP) {
      return !PP.hidden && (JP || !PP.isRewardedAd)
    }

    function fP(PP) {
      return "object" === typeof PP ? PP.option : PP
    }

    function sP(PP, JP) {
      var RP;
      if ("dropdown" === (null === (RP = PP.userInput) || void 0 === RP ? void 0 : RP.type) && "object" === typeof PP.userInput.dropdownOptions[0]) {
        for (const RP of PP.userInput.dropdownOptions)
          if (fP(RP) === JP) return "object" === typeof RP ? RP.cost : PP.cost;
        console.error("Didn't find matching option for dropdown item. Item:", PP, "input:", JP)
      }
      return PP.cost
    }

    function SP(PP, JP, RP) {
      var AP;
      const fP = null !== (AP = RP.excludedPlayers) && void 0 !== AP ? AP : [JP];
      return PP.filter((PP => !fP.includes(PP)))
    }
    RP.d(JP, {
      b: () => sP,
      f: () => fP,
      g: () => SP,
      i: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);