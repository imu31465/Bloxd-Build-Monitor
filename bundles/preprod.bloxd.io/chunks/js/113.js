export const id = 113;
export const ids = [113];
export const modules = {
  12833: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO,
      f: () => kO,
      i: () => zO,
      m: () => QO
    });
    var TO = MO(12792),
      SO = MO(4370);
    const HO = [{
        id: "shop",
        key: ".TouchInventoryKey.ShopKey",
        x: "--touch-shop-onscreen-x",
        y: "--touch-shop-onscreen-y",
        on: "--touch-shop-onscreen-on"
      }, {
        id: "bag",
        key: ".TouchInventoryKey.BagKey",
        x: "--touch-bag-onscreen-x",
        y: "--touch-bag-onscreen-y",
        on: null
      }],
      IO = ".HotBarContainer.Touch .TouchInventoryKeys";

    function uO(OO) {
      return HO.find((DO => OO.matches(DO.key)))
    }

    function kO(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = uO(OO)) || void 0 === MO ? void 0 : MO.id) && void 0 !== DO ? DO : null
    }

    function aO(OO) {
      const DO = OO.getBoundingClientRect(),
        MO = function(OO) {
          var DO;
          const MO = uO(OO),
            TO = null === (DO = OO.parentElement) || void 0 === DO ? void 0 : DO.style;
          return MO && TO ? {
            x: parseFloat(TO.getPropertyValue(MO.x)) || 0,
            y: parseFloat(TO.getPropertyValue(MO.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(OO);
      return {
        left: DO.left - MO.x,
        top: DO.top - MO.y,
        right: DO.right - MO.x,
        bottom: DO.bottom - MO.y,
        width: DO.width,
        height: DO.height,
        move: MO
      }
    }

    function QO(OO, DO) {
      return OO.classList.contains((0, SO.M)(DO))
    }

    function LO(OO, DO) {
      return ["hotbar", "inventory", DO].some((DO => OO.classList.contains((0, SO.M)(DO)) || "" !== OO.style.getPropertyValue((0, SO.T)(DO))))
    }

    function gO(OO) {
      return Math.abs(OO) < 1 ? 0 : Math.round(OO)
    }

    function zO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(OO) {
        var DO;
        const MO = OO.defaultView;
        if (!MO || !OO.body) return null;
        let TO = EO.get(OO);
        null !== (DO = TO) && void 0 !== DO && DO.isConnected || (TO = OO.createElement("div"), TO.setAttribute("aria-hidden", "true"), TO.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", OO.body.appendChild(TO), EO.set(OO, TO));
        const SO = TO.getBoundingClientRect();
        if (SO.width <= 0 || SO.height <= 0) return null;
        return {
          top: SO.top,
          right: MO.innerWidth - SO.right,
          bottom: MO.innerHeight - SO.bottom,
          left: SO.left
        }
      }(OO);
      const MO = OO.querySelector(IO),
        SO = OO.defaultView;
      if (!MO || !SO || null === DO || MO.classList.contains("InventoryOpen") || MO.closest(".TouchInventoryOpen") || MO.querySelector("[data-pressing]")) return;
      const uO = (0, TO.I)(SO.innerWidth, SO.innerHeight, DO),
        kO = HO.map((DO => {
          var TO;
          const SO = MO.querySelector(DO.key),
            HO = SO ? aO(SO) : null;
          return {
            vars: DO,
            was: null !== (TO = null === HO || void 0 === HO ? void 0 : HO.move) && void 0 !== TO ? TO : {
              x: 0,
              y: 0
            },
            box: HO && HO.width > 0 && HO.height > 0 ? HO : null,
            placed: LO(OO.documentElement, DO.id),
            ownMove: QO(OO.documentElement, DO.id)
          }
        })),
        [zO, PO] = kO,
        xO = zO.box && PO.box && !zO.ownMove && !PO.ownMove && (zO.placed || PO.placed) && zO.box.left < PO.box.right && PO.box.left < zO.box.right ? (0, TO.O)([zO.box, PO.box]) : null;
      for (const {
          vars: HO,
          was: IO,
          box: aO,
          placed: QO
        }
        of kO) {
        let OO = {
          x: 0,
          y: 0
        };
        if (QO && !aO) continue;
        const DO = null !== xO && void 0 !== xO ? xO : QO ? aO : null;
        if (DO) {
          const MO = (0, TO.L)(DO, uO);
          OO = {
            x: gO(MO.x),
            y: gO(MO.y)
          }
        }
        OO.x === IO.x && OO.y === IO.y || (0 === OO.x && 0 === OO.y ? (MO.style.removeProperty(HO.x), MO.style.removeProperty(HO.y), HO.on && MO.style.removeProperty(HO.on)) : (MO.style.setProperty(HO.x, `${OO.x}px`), MO.style.setProperty(HO.y, `${OO.y}px`), HO.on && MO.style.setProperty(HO.on, "1")))
      }
    }
    const EO = new WeakMap
  },
  12820: (OO, DO, MO) => {
    MO.d(DO, {
      C: () => PO,
      F: () => zO,
      J: () => aO,
      L: () => EO,
      N: () => UO,
      O: () => sO,
      P: () => QO,
      c: () => SO,
      g: () => HO,
      i: () => xO,
      l: () => uO,
      o: () => IO,
      p: () => CO,
      r: () => LO,
      u: () => KO,
      v: () => kO,
      y: () => wO
    });
    var TO = MO(12826);
    const SO = 6,
      HO = 4,
      IO = ["HudMove-inventory", "HudLocked-inventory"],
      uO = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function kO(OO) {
      return OO.contains("TouchHotbar") && !OO.contains("TouchHotbarKeysAbove") && !IO.some((DO => OO.contains(DO)))
    }

    function aO(OO) {
      let {
        left: DO,
        right: MO,
        height: TO,
        rowTop: IO,
        besideBottom: uO,
        obstacles: kO
      } = OO;
      const aO = kO.filter((OO => OO.left < MO + SO && OO.right > DO - SO));
      let QO = uO;
      for (let SO = 0; SO <= aO.length; SO++) {
        const OO = aO.filter((OO => OO.top < QO + HO && OO.bottom > QO - TO - HO));
        if (0 === OO.length) break;
        QO = Math.min(...OO.map((OO => OO.top))) - HO
      }
      return QO === uO ? null : Math.ceil(IO - QO)
    }

    function QO(OO) {
      let {
        start: DO,
        end: MO,
        width: TO,
        zoneRight: HO
      } = OO;
      const IO = Math.max(0, Math.floor(MO - DO - TO));
      return null === HO ? 0 : Math.min(IO, Math.max(0, Math.ceil(HO + SO - DO)))
    }

    function LO(OO) {
      var DO;
      const MO = OO.querySelector(".JoystickZone"),
        TO = null === MO || void 0 === MO ? void 0 : MO.getBoundingClientRect();
      if (!MO || !TO || 0 === TO.width) return null;
      const SO = null === (DO = MO.parentElement) || void 0 === DO ? void 0 : DO.getBoundingClientRect();
      return SO && SO.width > 0 ? Math.min(TO.right, SO.left + SO.width * gO) : TO.right
    }
    const gO = .35;

    function zO(OO) {
      return Array.from(OO.children).filter((OO => !OO.classList.contains("HotBarRow")))
    }

    function EO(OO, DO, MO, TO) {
      let SO = OO;
      for (let HO = 0; HO < DO.length; HO++) {
        const OO = MO(SO),
          HO = DO.filter((DO => DO.left < OO.right && DO.right > OO.left && DO.top < OO.bottom && DO.bottom > OO.top));
        if (0 === HO.length) break;
        SO = TO(Math.min(...HO.map((OO => OO.top))))
      }
      return SO
    }

    function PO(OO) {
      return function(OO) {
        const DO = [],
          MO = (OO, TO) => {
            const SO = OO.getBoundingClientRect();
            if (SO.width > 0 && SO.height > 0) DO.push(OO);
            else if (TO < 2)
              for (const DO of Array.from(OO.children)) MO(DO, TO + 1)
          };
        for (const TO of OO) MO(TO, 0);
        return DO
      }(zO(OO).flatMap((OO => OO.classList.contains("AuraBarWrapper") ? [] : OO.classList.contains("BottomScreenStatBarList") ? Array.from(OO.children) : [OO]))).filter((OO => !OO.matches(xO)))
    }
    const xO = "[data-over-keys]",
      XO = 8;

    function pO(OO, DO, MO) {
      const TO = (OO.top + OO.bottom) / 2;
      let SO = OO.bottom;
      for (let IO = 0; IO <= DO.length; IO++) {
        const MO = SO - (OO.bottom - OO.top),
          HO = DO.filter((DO => DO.left < OO.right && DO.right > OO.left && DO.top < SO + XO && DO.bottom > MO));
        if (0 === HO.length) break;
        const IO = HO.reduce(((OO, DO) => DO.top < OO.top ? DO : OO));
        if (IO.top < TO && IO.bottom < OO.bottom) return 0;
        SO = IO.top - XO
      }
      const HO = Math.ceil(OO.bottom - SO);
      return OO.top - HO < MO ? 0 : HO
    }

    function wO(OO) {
      const DO = OO.querySelector(".BottomMiddleElements"),
        MO = DO ? Array.from(DO.querySelectorAll(xO)) : [];
      if (0 === MO.length || OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const SO = Array.from(OO.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(TO.g).filter((OO => null !== OO));
      for (const TO of MO) {
        const OO = TO.getBoundingClientRect(),
          DO = parseFloat(TO.style.getPropertyValue("--over-keys-lift")) || 0,
          MO = OO.width > 0 ? pO({
            left: OO.left,
            top: OO.top + DO,
            right: OO.right,
            bottom: OO.bottom + DO
          }, SO, 0) : 0;
        MO !== DO && (0 === MO ? TO.style.removeProperty("--over-keys-lift") : TO.style.setProperty("--over-keys-lift", `${MO}px`))
      }
    }

    function CO(OO, DO) {
      var MO;
      const TO = null === (MO = OO.querySelector(":scope > .AuraBarWrapper")) || void 0 === MO ? void 0 : MO.getBoundingClientRect();
      return (TO && TO.height > 0 ? TO.top : DO) - HO
    }
    const ZO = ".BottomScreenMessage, [data-passing-over-row]";

    function KO(OO, DO, MO, TO, SO) {
      const HO = OO => OO.map((OO => OO.getBoundingClientRect())),
        IO = aO({
          ...MO,
          obstacles: HO(MO.obstacles.filter((OO => !OO.matches(ZO))))
        }),
        uO = DO.ownerDocument.defaultView,
        kO = `${null===uO||void 0===uO?void 0:uO.innerWidth}x${null===uO||void 0===uO?void 0:uO.innerHeight}:${TO}:${Math.round(MO.rowTop)}`,
        QO = OO.get(DO),
        LO = (null === QO || void 0 === QO ? void 0 : QO.at) === kO ? (gO = QO.rise, zO = IO, null === gO ? zO : null === zO ? gO : Math.max(gO, zO)) : IO;
      var gO, zO;
      const EO = aO({
        ...MO,
        besideBottom: null === LO ? MO.besideBottom : MO.rowTop - LO,
        obstacles: HO(MO.obstacles)
      });
      return SO && OO.set(DO, {
        at: kO,
        rise: LO
      }), null !== EO && void 0 !== EO ? EO : LO
    }

    function UO(OO, DO, MO, TO) {
      var SO;
      return (null === DO || void 0 === DO ? void 0 : DO.shift) !== MO.shift && OO.style.setProperty(TO.shift, `${MO.shift}px`), (null === DO || void 0 === DO ? void 0 : DO.rise) !== MO.rise && sO(OO, TO.riseClass, TO.rise, MO.rise), (null !== (SO = null === DO || void 0 === DO ? void 0 : DO.shift) && void 0 !== SO ? SO : 0) !== MO.shift
    }

    function sO(OO, DO, MO, TO) {
      OO.classList.toggle(DO, null !== TO), null === TO ? OO.style.removeProperty(MO) : OO.style.setProperty(MO, `${TO}px`)
    }
  },
  12814: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => LO
    });
    var TO = MO(12820),
      SO = MO(4370),
      HO = MO(1407),
      IO = MO(12833);
    const uO = new WeakMap,
      kO = new WeakMap,
      aO = new WeakMap,
      QO = 1.9;

    function LO(OO) {
      gO(OO) && gO(OO)
    }

    function gO(OO) {
      var DO, MO, LO;
      const gO = OO.documentElement,
        zO = gO.classList;
      if (!zO.contains("TouchHotbar") || !zO.contains("TouchHotbarKeysAbove") || TO.o.some((OO => zO.contains(OO))) || !1 !== (null === (DO = OO.defaultView) || void 0 === DO || null === (MO = DO.matchMedia) || void 0 === MO ? void 0 : MO.call(DO, HO.g).matches)) return !1;
      const EO = OO.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        PO = null === EO || void 0 === EO ? void 0 : EO.closest(".BottomMiddleElements"),
        xO = null === EO || void 0 === EO ? void 0 : EO.parentElement,
        XO = null === xO || void 0 === xO ? void 0 : xO.querySelector(".HotBarGameItemsContainer");
      if (!EO || !PO || !xO || !XO || PO.classList.contains("TouchInventoryOpen") || EO.querySelector("[data-pressing]")) return !1;
      const pO = function(OO, DO) {
          const MO = OO.getBoundingClientRect();
          if (0 === MO.width) return null;
          const TO = [MO, ...Array.from(OO.children).filter((OO => {
            const MO = (0, IO.f)(OO);
            return null !== MO && !(0, IO.m)(DO, MO)
          })).map((OO => (0, IO.d)(OO))).filter((OO => OO.width > 0))];
          return {
            left: Math.min(...TO.map((OO => OO.left))),
            top: Math.min(...TO.map((OO => OO.top))),
            right: Math.max(...TO.map((OO => OO.right))),
            bottom: Math.max(...TO.map((OO => OO.bottom)))
          }
        }(EO, gO),
        wO = kO.get(PO),
        CO = {
          shift: 0,
          rise: null
        };
      let ZO = 0;
      if (pO) {
        var KO;
        const DO = XO.getBoundingClientRect(),
          MO = pO.right - pO.left,
          HO = pO.bottom - pO.top;
        CO.shift = (0, TO.P)({
          start: DO.left,
          end: DO.right,
          width: MO,
          zoneRight: (0, TO.r)(OO)
        });
        const kO = xO.getBoundingClientRect().top,
          aO = (0, TO.p)(PO, kO),
          LO = (0, TO.C)(PO).filter((OO => !OO.classList.contains("BottomScreenMessage"))),
          zO = DO.left + CO.shift;
        if (CO.rise = (0, TO.u)(uO, PO, {
            left: zO,
            right: zO + MO,
            height: HO,
            rowTop: kO,
            besideBottom: aO,
            obstacles: LO
          }, `${Math.round(DO.left)}+${CO.shift}:${Math.round(MO)}x${Math.round(HO)}`, (null !== (KO = null === wO || void 0 === wO ? void 0 : wO.shift) && void 0 !== KO ? KO : 0) === CO.shift), (0, IO.m)(gO, "shop") || (0, IO.m)(gO, "bag")) {
          const DO = QO * (0, SO.bb)(OO),
            MO = null !== CO.rise ? kO - CO.rise : kO - TO.g - (EO.classList.contains("NoAuraBar") ? 0 : DO);
          ZO = Math.round(kO - TO.g - DO - MO)
        }
      }
      return kO.set(PO, CO), (null !== (LO = aO.get(PO)) && void 0 !== LO ? LO : 0) !== ZO && (0 === ZO ? PO.style.removeProperty("--touch-keys-above-moved-drop") : PO.style.setProperty("--touch-keys-above-moved-drop", `${ZO}px`), aO.set(PO, ZO)), (0, TO.N)(PO, wO, CO, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  12839: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => KO
    });
    var TO = MO(12792),
      SO = MO(12826),
      HO = MO(1407),
      IO = MO(12820),
      uO = MO(12833);
    const kO = 6;
    var aO = MO(12814);
    const QO = 8,
      LO = 10,
      gO = 6.5;

    function zO(OO) {
      var DO, MO, TO, HO;
      const uO = OO.querySelector(".BottomMiddleElements"),
        kO = null === uO || void 0 === uO || null === (DO = uO.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === DO ? void 0 : DO.getBoundingClientRect();
      if (!uO || !kO || 0 === kO.width || uO.classList.contains("TouchInventoryOpen")) return;
      const aO = null === (MO = uO.querySelector(":scope > .AuraBarWrapper")) || void 0 === MO ? void 0 : MO.getBoundingClientRect(),
        zO = parseFloat(null !== (TO = null === (HO = OO.defaultView) || void 0 === HO ? void 0 : HO.getComputedStyle(OO.documentElement).fontSize) && void 0 !== TO ? TO : "") || 16,
        EO = [...(0, IO.C)(uO), ...Array.from(uO.querySelectorAll(IO.i)), ...Array.from(uO.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((OO => OO.classList.contains("TouchInventoryKey") ? (0, SO.g)(OO) : OO.getBoundingClientRect())).filter((OO => null !== OO && OO.right > OO.left && OO.bottom > OO.top)),
        PO = aO && aO.height > 0 ? null : function(OO) {
          let {
            slotsLeft: DO,
            slotsRight: MO,
            slotsTop: TO,
            reach: SO,
            minRoom: HO,
            boxes: IO
          } = OO, uO = MO + QO;
          for (const aO of IO) aO.left < MO && aO.right > DO && aO.top < TO && aO.bottom > TO - SO && (uO = Math.min(uO, aO.left));
          const kO = Math.floor(uO - QO - DO);
          return kO >= HO ? kO : null
        }({
          slotsLeft: kO.left,
          slotsRight: kO.right,
          slotsTop: kO.top,
          reach: gO * zO,
          minRoom: LO * zO,
          boxes: EO
        }),
        xO = null === PO ? "" : `${PO}px`;
      uO.style.getPropertyValue("--selected-name-room") !== xO && (0, IO.O)(uO, "NameOverSlots", "--selected-name-room", PO)
    }
    var EO = MO(12848);

    function PO(OO) {
      var DO, MO, TO, SO;
      let HO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DO => (0, IO.J)({
        ...OO,
        ...DO
      });
      if (OO.shopMoved) return {
        overSlots: !0,
        shift: (0, IO.P)({
          start: OO.slotsLeft,
          end: OO.slotsRight,
          width: OO.width,
          zoneRight: OO.zoneRight
        }),
        rise: null
      };
      const uO = null !== (DO = OO.endLift) && void 0 !== DO ? DO : 0,
        kO = Math.min(null !== (MO = OO.roomWidth) && void 0 !== MO ? MO : OO.width, OO.width),
        aO = Math.min(null !== (TO = OO.roomHeight) && void 0 !== TO ? TO : OO.height, OO.height),
        QO = uO > 0 || kO !== OO.width || aO !== OO.height,
        LO = {
          left: OO.endRight - kO,
          right: OO.endRight,
          height: aO,
          besideBottom: OO.endBottom,
          judge: QO
        },
        gO = function(OO, DO, MO, TO) {
          const SO = IO.c;
          return pO(OO, DO, MO, TO, OO.touchKeys, SO, (OO => ({
            left: DO.left - SO,
            top: OO - DO.height - SO,
            right: DO.right + SO,
            bottom: OO + SO
          })))
        }(OO, LO, HO(LO), HO);
      if (!QO) return {
        overSlots: !1,
        shift: 0,
        rise: xO(OO, XO(OO, LO, gO, HO))
      };
      const zO = OO.endBottom - uO,
        EO = null === gO ? zO : Math.min(zO, OO.rowTop - gO),
        PO = {
          left: OO.endRight - OO.width,
          right: OO.endRight,
          height: OO.height,
          besideBottom: EO
        },
        wO = EO === zO ? HO(PO) : null !== (SO = HO(PO)) && void 0 !== SO ? SO : Math.ceil(OO.rowTop - EO);
      return {
        overSlots: !1,
        shift: 0,
        rise: xO(OO, XO(OO, PO, wO, HO))
      }
    }

    function xO(OO, DO) {
      return null === DO ? null : Math.min(DO, Math.max(0, Math.floor(OO.rowTop - OO.height)))
    }

    function XO(OO, DO, MO, TO) {
      var SO;
      const HO = DO.right - Math.max(OO.width, wO);
      return pO(OO, DO, MO, TO, null !== (SO = OO.keyFaces) && void 0 !== SO ? SO : [], IO.g, (MO => ({
        left: HO,
        top: MO - Math.max(OO.height, wO),
        right: DO.right,
        bottom: MO
      })))
    }

    function pO(OO, DO, MO, TO, SO, HO, uO) {
      return (0, IO.L)(MO, SO, (MO => uO(null === MO ? DO.besideBottom : OO.rowTop - MO)), (MO => {
        var SO;
        const IO = MO - HO;
        return null !== (SO = TO({
          ...DO,
          besideBottom: IO,
          judge: !0
        })) && void 0 !== SO ? SO : Math.ceil(OO.rowTop - IO)
      }))
    }
    const wO = 36,
      CO = new WeakMap,
      ZO = new WeakMap;

    function KO(OO) {
      let {
        inGame: DO = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      UO(OO) && UO(OO), (0, aO.e)(OO), (0, EO.j)(OO), DO && (0, uO.i)(OO), (0, IO.y)(OO), zO(OO)
    }

    function UO(OO) {
      var DO, MO;
      const SO = OO.documentElement.classList,
        aO = (0, uO.m)(OO.documentElement, "shop"),
        QO = OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        LO = null === QO || void 0 === QO ? void 0 : QO.parentElement,
        gO = null === QO || void 0 === QO ? void 0 : QO.closest(".BottomMiddleElements"),
        zO = null === gO || void 0 === gO ? void 0 : gO.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!QO || !LO || !gO || !zO || gO.classList.contains("TouchInventoryOpen")) return !1;
      const EO = CO.get(gO);
      if (function(OO, DO) {
          var MO;
          return !(!OO.contains("TouchHotbar") || !OO.contains("TouchHotbarBagOnly")) && (IO.o.some((DO => OO.contains(DO))) || OO.contains("HudMove-shop") && !0 === (null === DO || void 0 === DO || null === (MO = DO.matchMedia) || void 0 === MO ? void 0 : MO.call(DO, HO.g).matches))
        }(SO, OO.defaultView)) return sO(gO, EO, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, IO.v)(SO) || aO && (null === (DO = OO.defaultView) || void 0 === DO || null === (MO = DO.matchMedia) || void 0 === MO || !MO.call(DO, HO.d).matches)) return !1;
      const xO = QO.getBoundingClientRect(),
        XO = function(OO) {
          const DO = OO.querySelector(".BagKey"),
            MO = DO.offsetHeight;
          if (0 === MO) return null;
          const TO = OO.getBoundingClientRect(),
            SO = Math.max(0, DO.getBoundingClientRect().height - MO);
          return {
            right: TO.right,
            bottom: TO.bottom - MO - kO,
            lift: SO
          }
        }(LO);
      if (0 === xO.width || null === XO) return !1;
      const pO = zO.getBoundingClientRect(),
        wO = LO.getBoundingClientRect().top,
        KO = (0, IO.C)(gO),
        UO = PO({
          slotsLeft: pO.left,
          slotsRight: pO.right,
          width: xO.width,
          height: xO.height,
          roomWidth: QO.offsetWidth || xO.width,
          roomHeight: QO.offsetHeight || xO.height,
          zoneRight: (0, IO.r)(OO),
          rowTop: wO,
          obstacles: [],
          endRight: XO.right,
          endBottom: XO.bottom,
          endLift: XO.lift,
          touchKeys: (0, TO.q)(OO.querySelectorAll(RO)),
          keyFaces: AO(OO),
          shopMoved: aO
        }, (OO => {
          var DO, MO;
          return (0, IO.u)(ZO, gO, {
            ...OO,
            rowTop: wO,
            obstacles: KO
          }, `end ${Math.round(XO.bottom-OO.besideBottom)}:${Math.round(OO.right-OO.left)}x${Math.round(OO.height)}`, !(null !== (DO = OO.judge) && void 0 !== DO && DO) && !(null !== (MO = null === EO || void 0 === EO ? void 0 : EO.overSlots) && void 0 !== MO && MO))
        }));
      return sO(gO, EO, UO)
    }

    function sO(OO, DO, MO) {
      var TO;
      CO.set(OO, MO), (null === DO || void 0 === DO ? void 0 : DO.overSlots) !== MO.overSlots && OO.classList.toggle("ShopOverSlots", MO.overSlots);
      return (0, IO.N)(OO, DO, MO, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (TO = null === DO || void 0 === DO ? void 0 : DO.overSlots) && void 0 !== TO && TO) !== MO.overSlots
    }

    function AO(OO) {
      return Array.from(OO.querySelectorAll(RO)).flatMap((OO => {
        const DO = OO.firstElementChild ? (0, SO.c)(OO) : null;
        return DO && DO.right > DO.left && DO.bottom > DO.top ? [DO] : []
      }))
    }
    const RO = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  12848: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => pO,
      d: () => wO,
      e: () => PO,
      h: () => xO,
      j: () => ZO,
      l: () => CO
    });
    var TO = MO(12792),
      SO = MO(12820),
      HO = MO(12833),
      IO = MO(1407),
      uO = MO(6882),
      kO = MO(7592);
    const aO = 36;

    function QO(OO) {
      return {
        box: OO,
        gap: kO.c.minGap
      }
    }
    const LO = new WeakMap,
      gO = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function zO(OO, DO) {
      var MO;
      const TO = `${DO.x},${DO.y}`;
      if ((null !== (MO = LO.get(OO)) && void 0 !== MO ? MO : "0,0") !== TO) {
        LO.set(OO, TO);
        for (const [MO, SO] of [
            [gO[0], 0 === DO.x ? "" : `${DO.x}px`],
            [gO[1], 0 === DO.y ? "" : `${DO.y}px`],
            [gO[2], "0,0" === TO ? "" : "1"]
          ]) "" === SO ? OO.style.removeProperty(MO) : OO.style.setProperty(MO, SO)
      }
    }
    const EO = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      PO = ".LeftCentre",
      xO = `${PO} .CustomIcon`,
      XO = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      pO = ".InGameHeaderAndChat",
      wO = `${pO} > .Chat`;

    function CO(OO) {
      const {
        classList: DO,
        style: MO
      } = OO, TO = DO.contains("Resting") || DO.contains("AutorunHome");
      return [DO.contains("Resting"), TO, MO.display, MO.width, TO ? MO.transform : "" !== MO.transform].join("|")
    }

    function ZO(OO) {
      var DO;
      const MO = OO.documentElement.classList,
        kO = OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        LO = null === kO || void 0 === kO ? void 0 : kO.closest(".BottomMiddleElements"),
        gO = null !== LO && void 0 !== LO ? LO : OO.querySelector(".BottomMiddleElements"),
        PO = OO.defaultView,
        pO = (0, HO.m)(OO.documentElement, "shop"),
        wO = (0, SO.v)(MO) && !pO;
      if (!kO || !LO || !PO || !MO.contains("TouchHotbar") || pO || !wO && (!MO.contains("TouchHotbarKeysAbove") || !0 !== (null === (DO = PO.matchMedia) || void 0 === DO ? void 0 : DO.call(PO, IO.g).matches)) || "hidden" === getComputedStyle(kO).visibility) return void(gO && zO(gO, {
        x: 0,
        y: 0
      }));
      if (kO.closest(".InventoryOpen") || OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const CO = function(OO, DO) {
        const MO = OO.querySelector(".JoystickZone .Joystick"),
          SO = null === MO || void 0 === MO ? void 0 : MO.closest(".JoystickZone");
        if (!MO || !SO) return null;
        const HO = MO.classList.contains("Resting"),
          IO = HO && OO.documentElement.classList.contains(uO.e),
          kO = function(OO) {
            let {
              resting: DO,
              shown: MO,
              placed: TO
            } = OO;
            return DO ? MO ? "drawn" : "none" : MO ? TO ? "hold" : "drawn" : "placeholder"
          }({
            resting: HO || MO.classList.contains("AutorunHome"),
            shown: !IO && "none" !== DO.getComputedStyle(MO).display,
            placed: "" !== MO.style.transform
          });
        if ("hold" === kO || "none" === kO) return "hold" === kO ? "hold" : null;
        const aO = SO.getBoundingClientRect();
        if (0 === aO.width || 0 === aO.height) return null;
        const QO = "drawn" === kO && (HO || MO.classList.contains("AutorunHome")) ? function(OO, DO) {
          const MO = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(OO.style.transform),
            TO = parseFloat(OO.style.width);
          if (!MO || !(TO > 0)) return null;
          const SO = DO.left + Number(MO[1]),
            HO = DO.top + Number(MO[2]);
          return {
            left: SO,
            top: HO,
            right: SO + TO,
            bottom: HO + TO
          }
        }(MO, aO) : null;
        if (QO) return QO;
        if ("drawn" === kO) {
          var LO;
          const OO = (null !== (LO = MO.querySelector(".JoystickBase")) && void 0 !== LO ? LO : MO).getBoundingClientRect();
          return OO.width > 0 ? (0, TO.g)(OO) : null
        }
        const gO = parseFloat(MO.style.width);
        if (!(gO > 0)) return null;
        const zO = aO.left + .15 * DO.innerWidth,
          EO = aO.top + .5 * DO.innerHeight;
        return {
          left: zO,
          top: EO,
          right: zO + gO,
          bottom: EO + gO
        }
      }(OO, PO);
      if ("hold" === CO) return;
      zO(LO, {
        x: 0,
        y: 0
      });
      const ZO = (0, HO.d)(kO);
      if (0 === ZO.width) return;
      const KO = {
          left: Math.min(ZO.left, ZO.right - aO),
          top: Math.min(ZO.top, ZO.bottom - aO),
          right: ZO.right,
          bottom: ZO.bottom
        },
        UO = OO.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        sO = UO && "hidden" !== getComputedStyle(UO).visibility ? (0, HO.d)(UO) : null,
        AO = sO && sO.width > 0 && sO.height > 0 ? [{
          left: sO.left,
          top: Math.min(sO.top, sO.bottom - aO),
          right: Math.max(sO.right, sO.left + aO),
          bottom: sO.bottom
        }] : [],
        RO = wO ? (0, SO.C)(LO) : [],
        jO = (0, TO.q)([...OO.querySelectorAll(EO), ...RO]),
        eO = {
          left: 0,
          top: 0,
          right: PO.innerWidth,
          bottom: PO.innerHeight
        };
      if (wO) return void zO(LO, function(OO, DO, MO, HO) {
        if (!DO || !(0, TO.l)(OO, (0, TO.B)(DO, SO.c), 0)) return {
          x: 0,
          y: 0
        };
        const IO = (0, SO.L)(Math.floor(DO.top - SO.c - OO.bottom), HO, (DO => ({
          left: OO.left,
          top: OO.top + DO,
          right: OO.right,
          bottom: OO.bottom + DO
        })), (DO => Math.floor(DO - SO.c - OO.bottom)));
        return OO.top + IO >= MO.top ? {
          x: 0,
          y: IO
        } : {
          x: 0,
          y: 0
        }
      }(KO, CO, eO, AO.concat(jO)));
      var yO;
      zO(LO, function(OO, DO, MO, SO, HO) {
        var IO, uO, kO;
        const aO = DO.map((OO => {
            let {
              box: DO,
              gap: MO
            } = OO;
            return (0, TO.B)(DO, MO)
          })),
          QO = DO => ({
            left: OO.left + DO.x,
            top: OO.top + DO.y,
            right: OO.right + DO.x,
            bottom: OO.bottom + DO.y
          }),
          LO = (OO, DO) => !OO.some((OO => (0, TO.l)(QO(DO), OO, 0)));
        if (LO(aO, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const gO = aO.flatMap((DO => [{
            x: 0,
            y: DO.top - OO.bottom
          }, {
            x: 0,
            y: DO.bottom - OO.top
          }, {
            x: DO.left - OO.right,
            y: 0
          }, {
            x: DO.right - OO.left,
            y: 0
          }])).sort(((OO, DO) => Math.abs(OO.x) + Math.abs(OO.y) - (Math.abs(DO.x) + Math.abs(DO.y)))),
          zO = OO => {
            const DO = QO(OO);
            return DO.left >= MO.left && DO.top >= MO.top && DO.right <= MO.right && DO.bottom <= MO.bottom
          },
          EO = null !== (IO = null !== (uO = null !== (kO = gO.find((OO => LO(aO, OO) && zO(OO) && LO(SO, OO) && LO(HO, OO)))) && void 0 !== kO ? kO : gO.find((OO => LO(aO, OO) && zO(OO) && LO(SO, OO)))) && void 0 !== uO ? uO : gO.find(zO)) && void 0 !== IO ? IO : gO[0];
        return {
          x: Math.round(EO.x),
          y: Math.round(EO.y)
        }
      }(KO, (CO ? [(yO = CO, {
        box: yO,
        gap: SO.c
      })] : []).concat((0, TO.q)(OO.querySelectorAll(xO)).map(QO)), eO, AO, jO.concat((0, TO.q)(OO.querySelectorAll(XO)))))
    }
  },
  12852: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO,
      g: () => QO
    });
    var TO = MO(63),
      SO = MO(1109),
      HO = MO(1407),
      IO = MO(1926),
      uO = MO(4370);

    function kO(OO, DO) {
      return parseFloat(getComputedStyle(OO.documentElement).getPropertyValue(DO))
    }

    function aO(OO) {
      var DO, MO;
      if (kO(OO, "--touch-hotbar-ends-spare") >= 0) return "ends";
      const TO = OO.defaultView;
      return (!0 === (null === TO || void 0 === TO || null === (DO = TO.matchMedia) || void 0 === DO ? void 0 : DO.call(TO, HO.d).matches) || !0 === (null === TO || void 0 === TO || null === (MO = TO.matchMedia) || void 0 === MO ? void 0 : MO.call(TO, HO.g).matches)) && !OO.documentElement.classList.contains(uO.m) && kO(OO, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }

    function QO() {
      const OO = (0, SO.r)(((OO, DO) => `${OO}:${(0,HO.k)(OO,DO)?"portrait":"landscape"}`)),
        [DO, MO] = (0, TO.useState)((() => aO(document)));
      return (0, TO.useLayoutEffect)((() => {
        MO(aO(document))
      }), [OO]), (0, IO.f)(uO.f, (() => {
        MO(aO(document))
      })), DO
    }
  },
  12826: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      g: () => LO,
      i: () => PO
    });
    var TO = MO(63),
      SO = MO(18),
      HO = MO(12792),
      IO = MO(4370),
      uO = MO(12808),
      kO = MO(12800),
      aO = MO(6329);

    function QO(OO) {
      const DO = OO.getBoundingClientRect();
      return DO.width > 0 && DO.height > 0 ? (0, HO.g)(DO) : null
    }

    function LO(OO) {
      if (OO.classList.contains("TouchInventoryKey") && OO.classList.contains("Hidden")) return null;
      const DO = OO.ownerDocument.documentElement.classList,
        MO = OO.classList.contains("ShopKey") ? "HudHide-shop" : OO.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== MO && (DO.contains(MO) || DO.contains("HudHide-inventory")) ? null : QO(OO)
    }

    function gO(OO) {
      const DO = QO(OO),
        MO = OO.firstElementChild;
      if (null === DO) return null;
      const {
        x: TO,
        y: SO
      } = (0, HO.c)(DO), IO = MO.offsetWidth / 2, uO = MO.offsetHeight / 2;
      return {
        left: TO - IO,
        top: SO - uO,
        right: TO + IO,
        bottom: SO + uO
      }
    }
    const zO = `.TouchInventoryKey, .TouchSprintKey, ${IO.c}`;

    function EO(OO, DO) {
      const MO = DO.map((DO => {
        const MO = OO.ownerDocument.createElement("div");
        return MO.className = `TouchSlotProbe TouchSlot${DO}`, {
          slot: DO,
          probe: MO
        }
      }));
      OO.append(...MO.map((OO => {
        let {
          probe: DO
        } = OO;
        return DO
      })));
      try {
        const TO = MO.map((OO => {
          let {
            slot: DO,
            probe: MO
          } = OO;
          return {
            slot: DO,
            face: QO(MO)
          }
        }));
        if (TO.every((OO => {
            let {
              face: DO
            } = OO;
            return null === DO
          }))) return null;
        const SO = [...OO.querySelectorAll(":scope > .TouchKeyHit")].filter((OO => OO.classList.contains("BoostKey") || !DO.some((DO => OO.classList.contains(`TouchSlot${DO}`))))).map(gO),
          IO = [...OO.ownerDocument.querySelectorAll(zO)].map(LO);
        return function(OO, DO) {
          const MO = [...DO],
            TO = [],
            SO = [];
          for (const {
              face: uO,
              slot: aO
            }
            of OO) null !== uO && (MO.some((OO => (0, HO.l)(uO, OO, kO.d))) ? SO.push(aO) : (TO.push(aO), MO.push(uO)));
          const IO = [...TO, ...SO];
          return OO.map((OO => {
            let {
              slot: DO,
              face: MO
            } = OO;
            return null === MO ? DO : IO.shift()
          }))
        }(TO, [...SO, ...IO].filter((OO => null !== OO)))
      } finally {
        for (const {
            probe: OO
          }
          of MO) OO.remove()
      }
    }

    function PO(OO, DO) {
      const [MO, HO] = (0, TO.useState)((() => (0, uO.j)(OO)));
      return (0, TO.useLayoutEffect)((() => {
        var MO;
        const TO = DO.current;
        if (!TO) return;
        const kO = (0, uO.j)(OO),
          QO = () => {
            const OO = EO(TO, kO);
            HO((DO => {
              const MO = null !== OO && void 0 !== OO ? OO : DO.length === kO.length ? DO : kO;
              return MO.join() === DO.join() ? DO : MO
            }))
          };
        QO(), window.addEventListener("resize", QO);
        const LO = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(QO);
        null === LO || void 0 === LO || LO.observe(null !== (MO = TO.closest(".BottomRightElements")) && void 0 !== MO ? MO : TO);
        const gO = [(0, SO.o)(IO.f, QO), (0, SO.o)(aO.e, QO), (0, SO.o)(IO.x, QO)];
        return () => {
          window.removeEventListener("resize", QO), null === LO || void 0 === LO || LO.disconnect();
          for (const OO of gO) OO()
        }
      }), [OO, DO]), MO.length === (0, uO.j)(OO).length ? MO : (0, uO.j)(OO)
    }
  },
  12792: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => uO,
      D: () => QO,
      E: () => EO,
      I: () => LO,
      L: () => xO,
      O: () => HO,
      c: () => SO,
      e: () => aO,
      g: () => TO,
      k: () => XO,
      l: () => PO,
      n: () => gO,
      p: () => IO,
      q: () => kO,
      u: () => pO,
      y: () => zO
    });
    const TO = OO => ({
      left: OO.left,
      top: OO.top,
      right: OO.right,
      bottom: OO.bottom
    });

    function SO(OO) {
      return {
        x: (OO.left + OO.right) / 2,
        y: (OO.top + OO.bottom) / 2
      }
    }

    function HO(OO) {
      return 0 === OO.length ? null : OO.reduce(((OO, DO) => ({
        left: Math.min(OO.left, DO.left),
        top: Math.min(OO.top, DO.top),
        right: Math.max(OO.right, DO.right),
        bottom: Math.max(OO.bottom, DO.bottom)
      })))
    }

    function IO(OO, DO) {
      const MO = Math.max(0, (DO - (OO.right - OO.left)) / 2),
        TO = Math.max(0, (DO - (OO.bottom - OO.top)) / 2);
      return {
        left: OO.left - MO,
        top: OO.top - TO,
        right: OO.right + MO,
        bottom: OO.bottom + TO
      }
    }

    function uO(OO, DO) {
      return {
        left: OO.left - DO,
        top: OO.top - DO,
        right: OO.right + DO,
        bottom: OO.bottom + DO
      }
    }

    function kO(OO) {
      return Array.from(OO).flatMap((OO => {
        const DO = OO.getBoundingClientRect();
        return DO.width > 0 && DO.height > 0 ? [TO(DO)] : []
      }))
    }

    function aO(OO, DO) {
      return DO.x >= OO.left && DO.x <= OO.right && DO.y >= OO.top && DO.y <= OO.bottom
    }

    function QO(OO, DO, MO) {
      let TO = null,
        HO = 1 / 0;
      for (const {
          id: SO,
          box: IO
        }
        of DO) {
        const DO = (IO.right - IO.left) * (IO.bottom - IO.top);
        aO(IO, OO) && DO < HO && (HO = DO, TO = SO)
      }
      if (null !== TO) return TO;
      let uO = 1 / 0;
      for (const {
          id: kO,
          box: QO
        }
        of DO) {
        if (!aO(IO(QO, MO), OO)) continue;
        const DO = SO(QO),
          HO = Math.hypot(OO.x - DO.x, OO.y - DO.y);
        HO < uO && (uO = HO, TO = kO)
      }
      return TO
    }

    function LO(OO, DO, MO) {
      return {
        left: MO.left,
        top: MO.top,
        right: OO - MO.right,
        bottom: DO - MO.bottom
      }
    }

    function gO(OO, DO, MO, TO) {
      const SO = (OO, DO, MO) => Math.max(Math.min(DO, 0), Math.min(Math.max(MO, 0), OO));
      return {
        x: SO(DO, TO.left - OO.left, TO.right - OO.right),
        y: SO(MO, TO.top - OO.top, TO.bottom - OO.bottom)
      }
    }

    function zO(OO, DO, MO, TO, SO) {
      const HO = OO.dx * TO + DO,
        IO = OO.dy * SO + MO,
        uO = OO => Math.max(-1, Math.min(1, OO));
      return {
        dx: uO(HO / TO),
        dy: uO(IO / SO)
      }
    }

    function EO(OO, DO, MO, TO) {
      return DO <= 0 || MO <= 0 ? 1 : Math.max(.05, Math.min(1, OO / DO, TO / MO))
    }

    function PO(OO, DO, MO) {
      return Math.min(OO.right, DO.right) - Math.max(OO.left, DO.left) > MO && Math.min(OO.bottom, DO.bottom) - Math.max(OO.top, DO.top) > MO
    }

    function xO(OO, DO) {
      const MO = (OO, DO, MO, TO) => DO - OO > TO - MO ? MO - OO > DO - TO ? TO - DO : MO - OO : OO < MO ? MO - OO : DO > TO ? TO - DO : 0;
      return {
        x: MO(OO.left, OO.right, DO.left, DO.right),
        y: MO(OO.top, OO.bottom, DO.top, DO.bottom)
      }
    }

    function XO(OO, DO, MO) {
      return PO(OO, {
        left: 0,
        top: 0,
        right: DO,
        bottom: MO
      }, 0)
    }

    function pO(OO, DO) {
      let {
        avoid: MO = null,
        bounds: TO = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, SO = 0, HO = 1 / 0;
      return OO.forEach(((OO, IO) => {
        const uO = DO.filter((DO => PO(OO, DO, 0))).length,
          kO = null !== TO && (OO.left < TO.left || OO.top < TO.top || OO.right > TO.right || OO.bottom > TO.bottom),
          aO = uO + (MO && PO(OO, MO, 0) ? 1e3 : 0) + (kO ? 1e6 : 0);
        aO < HO && (SO = IO, HO = aO)
      })), SO
    }
  },
  12784: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => KO,
      D: () => ZO,
      G: () => aO,
      H: () => zO,
      I: () => gO,
      J: () => LO,
      c: () => uO,
      e: () => CO,
      g: () => wO,
      k: () => pO,
      o: () => kO,
      s: () => EO,
      w: () => QO
    });
    var TO = MO(12792),
      SO = MO(4278);
    const HO = {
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
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(SO.A.map((OO => [OO, "menu"])))
      },
      IO = OO => SO.s.filter((DO => HO[DO] === OO)),
      uO = new Set(IO("cluster")),
      kO = new Set(IO("inventory")),
      aO = OO => "inventory" === OO || kO.has(OO),
      QO = OO => {
        const DO = HO[OO];
        return void 0 === DO ? [] : [DO, ...QO(DO)]
      },
      LO = OO => [OO, ...QO(OO)],
      gO = (OO, DO, MO) => "bag" === OO && DO ? MO("inventory") ? ["inventory"] : MO("shop") ? [OO, "shop"] : [OO] : [OO],
      zO = (OO, DO, MO, SO) => {
        const HO = OO => {
          const HO = DO[OO],
            {
              x: IO,
              y: uO
            } = HO && SO(OO) ? (0, TO.L)(HO, MO) : {
              x: 0,
              y: 0
            };
          return HO && {
            left: HO.left + IO,
            top: HO.top + uO,
            right: HO.right + IO,
            bottom: HO.bottom + uO
          }
        };
        return OO.flatMap((OO => {
          const IO = DO[OO];
          if ("inventory" !== OO || !IO || IO.right - IO.left <= MO.right - MO.left && IO.bottom - IO.top <= MO.bottom - MO.top) return [OO];
          const [uO, kO] = [HO("shop"), HO("bag")];
          return uO && kO && !(0, TO.l)(uO, kO, 0) ? ["shop", "bag"].filter(SO) : [OO]
        }))
      },
      EO = new Map([
        ["cluster", uO],
        ["inventory", kO]
      ]),
      PO = ["cluster"],
      xO = [...PO, ...SO.s.filter((OO => !PO.includes(OO) && !HO[OO]))],
      XO = OO => [OO, ...IO(OO).flatMap(XO)],
      pO = xO.flatMap(XO).map((OO => ({
        id: OO,
        label: `hudLayout:${OO}`,
        ...SO.q[OO],
        parent: HO[OO]
      }))),
      wO = Object.fromEntries(pO.map((OO => [OO.id, OO]))),
      CO = "data-hud-el";

    function ZO(OO, DO, MO, TO) {
      const SO = MO(function(OO, DO) {
          return "attack" !== OO || DO ? wO[OO].label : "hudLayout:attackContext"
        }(OO, DO)),
        HO = TO[OO];
      return HO ? MO("hudLayout:slotWithKey", {
        slot: SO,
        key: HO
      }) : SO
    }

    function KO(OO, DO, MO, TO) {
      return OO.map((OO => ZO(OO, DO, MO, TO))).join(", ")
    }
  },
  12808: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      e: () => SO,
      f: () => TO,
      j: () => HO,
      k: () => LO,
      m: () => kO,
      o: () => QO,
      p: () => aO,
      s: () => uO
    });
    const TO = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      SO = {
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

    function HO(OO) {
      return OO ? ["X"] : ["P", "X"]
    }
    const IO = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function uO(OO) {
      const DO = OO.querySelector(".InGameUi .TouchComponentsButtons");
      if (!DO) return IO;
      const MO = {},
        SO = {};
      for (const IO of TO) {
        const OO = DO.querySelector(`.TouchSlot${IO} > .TouchKey`);
        if (OO) {
          var HO, uO;
          MO[IO] = OO.cloneNode(!0);
          const DO = (null !== (HO = null === (uO = OO.querySelector(".TouchKeyLabel")) || void 0 === uO ? void 0 : uO.textContent) && void 0 !== HO ? HO : "").split(/\s+/).filter((OO => !/[\d\xd7]/.test(OO))).join(" ");
          DO && (SO[IO] = DO)
        }
      }
      const kO = DO => {
          const MO = OO.querySelector(`.InGameUi ${DO}`);
          return null !== MO && !MO.classList.contains("Hidden")
        },
        aO = [...OO.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((OO => OO.cloneNode(!0)));
      return {
        faces: Object.keys(MO).length > 0 ? MO : null,
        names: SO,
        shop: kO(".TouchInventoryKey.ShopKey"),
        bag: kO(".TouchInventoryKey.BagKey"),
        sprint: kO(".TouchSprintHit"),
        items: aO.length > 0 ? aO : null
      }
    }

    function kO(OO, DO) {
      const {
        faces: MO
      } = OO;
      return null === MO || TO.some((OO => SO[OO] === DO && void 0 !== MO[OO]))
    }

    function aO(OO, DO) {
      const MO = {};
      for (const TO of [...HO(DO), "G"]) {
        const DO = OO.names[TO];
        DO && (MO[SO[TO]] = DO)
      }
      return MO
    }

    function QO(OO, DO) {
      const {
        faces: MO
      } = OO;
      if (null === MO) return [];
      const TO = new Set(Object.keys(MO).map((OO => SO[OO])));
      return HO(DO).filter((OO => !TO.has(SO[OO])))
    }

    function LO(OO, DO) {
      OO.replaceChildren(...[...DO.childNodes].map((OO => OO.cloneNode(!0))))
    }
  },
  12800: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      f: () => QO
    });
    var TO = MO(12792),
      SO = MO(12784),
      HO = MO(4278),
      IO = MO(4358);
    const uO = 2,
      kO = new Set(["effects"]),
      aO = (OO, DO, MO) => {
        const TO = (0, SO.w)(DO).includes(OO) ? OO : (0, SO.w)(OO).includes(DO) ? DO : null;
        if (null === TO || "joystick" === TO || "chat" === TO) return !1;
        const uO = TO === OO ? DO : OO;
        if ("menu" === TO) return (0, IO.n)(uO, MO.hudElements[uO]);
        if ("hotbar" !== TO || !(0, SO.G)(uO)) return !0;
        if ((0, HO.E)(MO.hudElements[uO]) || (0, HO.E)(MO.hudElements.inventory)) return !1;
        return !(MO.hudLocked.includes(uO) || MO.hudLocked.includes("inventory")) || (0, HO.C)(MO.hudElements.hotbar)
      };

    function QO(OO, DO, MO) {
      const IO = OO => (0, SO.J)(OO).some((OO => (0, HO.p)(MO.hudElements, OO)));
      if (IO(OO) || kO.has(OO)) return [];
      const QO = OO => {
          var DO, TO;
          return "shop" === OO && 1 !== (null !== (DO = null === (TO = MO.hudElements.bag) || void 0 === TO ? void 0 : TO[2]) && void 0 !== DO ? DO : 1) || (0, SO.J)(OO).some((OO => void 0 !== MO.hudElements[OO]))
        },
        LO = SO.s.get(OO),
        gO = DO.filter((DO => {
          let {
            id: MO
          } = DO;
          return LO ? LO.has(MO) && !IO(MO) : MO === OO
        })),
        zO = new Set;
      for (const SO of DO) SO.id === OO || null !== LO && void 0 !== LO && LO.has(SO.id) || zO.has(SO.id) || IO(SO.id) || kO.has(SO.id) || gO.some((OO => {
        let {
          id: DO,
          box: HO
        } = OO;
        return !aO(DO, SO.id, MO) && (QO(DO) || QO(SO.id)) && (0, TO.l)(HO, SO.box, uO)
      })) && zO.add(SO.id);
      return [...zO]
    }
  },
  10151: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      f: () => LO
    });
    var TO = MO(63);
    const SO = "data-tab-swipe-ignore",
      HO = {
        [SO]: ""
      },
      IO = 60,
      uO = 2.5,
      kO = 700,
      aO = 24,
      QO = `input, textarea, select, [contenteditable], [${SO}]`;

    function LO(OO, DO, MO) {
      const SO = (0, TO.useRef)(MO);
      SO.current = MO, (0, TO.useEffect)((() => {
        const MO = OO.current;
        if (!DO || null === MO) return;
        let TO = null;
        const HO = OO => {
            TO = null;
            const DO = OO.touches[0];
            1 !== OO.touches.length || !(OO.target instanceof Element) || DO.clientX < aO || DO.clientX > window.innerWidth - aO || null !== OO.target.closest(QO) || (TO = {
              x: DO.clientX,
              y: DO.clientY,
              time: OO.timeStamp,
              target: OO.target
            })
          },
          LO = OO => {
            const DO = TO;
            if (TO = null, null === DO || OO.touches.length > 0 || OO.timeStamp - DO.time > kO) return;
            const HO = OO.changedTouches[0],
              aO = HO.clientX - DO.x,
              QO = HO.clientY - DO.y;
            Math.abs(aO) >= IO && Math.abs(aO) >= uO * Math.abs(QO) && ! function(OO, DO) {
              for (let MO = OO; null !== MO && MO !== DO; MO = MO.parentElement)
                if (MO.scrollWidth > MO.clientWidth + 1) {
                  const OO = getComputedStyle(MO).overflowX;
                  if ("auto" === OO || "scroll" === OO) return !0
                } return !1
            }(DO.target, MO) && SO.current(aO < 0 ? 1 : -1)
          },
          gO = () => {
            TO = null
          };
        return MO.addEventListener("touchstart", HO, {
          passive: !0
        }), MO.addEventListener("touchend", LO, {
          passive: !0
        }), MO.addEventListener("touchcancel", gO, {
          passive: !0
        }), () => {
          MO.removeEventListener("touchstart", HO), MO.removeEventListener("touchend", LO), MO.removeEventListener("touchcancel", gO)
        }
      }), [OO, DO])
    }
  },
  12477: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO,
      h: () => TO
    });
    const TO = "controllerOpenKeyboard",
      SO = "controllerKeyboardVisible"
  },
  12627: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => XO,
      e: () => ZO,
      g: () => CO,
      j: () => wO,
      k: () => KO,
      n: () => UO
    });
    var TO = MO(390),
      SO = MO(63),
      HO = MO(1926),
      IO = MO(1489),
      uO = MO(18),
      kO = MO(27),
      aO = MO(12624);
    const QO = "quickChatPhrases",
      LO = "quickChatCustomPhrasesChanged",
      gO = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      zO = OO => {
        if ("string" !== typeof OO) return null;
        const DO = OO.trim().slice(0, TO.ad).trim();
        return "" === DO || DO.startsWith("/") ? null : DO
      },
      EO = OO => {
        const DO = {};
        if (!Array.isArray(OO)) return DO;
        for (const MO of OO) {
          if (!Array.isArray(MO)) continue;
          const OO = aO.f.find((OO => gO[OO] === MO[0])),
            TO = zO(MO[1]);
          void 0 !== OO && null !== TO && (DO[OO] = TO)
        }
        return DO
      };
    let PO = EO(kO.g.getItem(QO));
    const xO = () => {
      PO = EO(kO.g.getItem(QO))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (OO => {
      OO.key !== kO.g.userKeyToStorageKey(QO) && null !== OO.key || (xO(), uO.k.kL(LO, PO))
    }));
    const XO = () => PO,
      pO = OO => {
        PO = OO;
        const DO = (OO => aO.f.flatMap((DO => {
          const MO = OO[DO];
          return void 0 === MO ? [] : [
            [gO[DO], MO]
          ]
        })))(OO);
        0 === DO.length ? kO.g.removeItem(QO) : kO.g.setItem(QO, DO), uO.k.kL(LO, OO)
      },
      wO = (OO, DO, MO) => {
        const TO = zO(DO),
          SO = {
            ...PO
          };
        null === TO || TO === MO ? delete SO[OO] : SO[OO] = TO, SO[OO] !== PO[OO] && pO(SO)
      },
      CO = OO => {
        if (void 0 !== PO[OO]) {
          const DO = {
            ...PO
          };
          delete DO[OO], pO(DO)
        }
      },
      ZO = () => {
        Object.keys(PO).length > 0 && pO({})
      },
      KO = () => (0, HO.g)(LO, PO),
      UO = () => {
        const {
          t: OO
        } = (0, IO.E)(), DO = KO();
        return (0, SO.useMemo)((() => aO.f.map((MO => {
          var TO;
          return null !== (TO = DO[MO]) && void 0 !== TO ? TO : OO(MO)
        }))), [OO, DO])
      }
  },
  12624: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      f: () => TO,
      i: () => SO
    });
    const TO = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const SO = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(OO) {
          return !(OO - this.lastSendMs < 2e3) && (this.lastSendMs = OO, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      HO = (OO, DO, MO) => {
        if (!OO.startsWith("/")) return [];
        const TO = [];
        for (let SO = DO.length - 1; SO >= 0 && TO.length < MO; SO--) {
          const MO = DO[SO].trim();
          MO.startsWith(OO) && MO !== OO && !TO.includes(MO) && TO.push(MO)
        }
        return TO
      }
  },
  12777: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => uO,
      f: () => kO
    });
    var TO = MO(13),
      SO = MO(1779),
      HO = MO(96);
    const IO = {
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

    function uO() {
      return (0, HO.isMobile)() && "function" === typeof navigator.vibrate
    }
    const kO = new class {
      constructor(OO) {
        this.deps = OO, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(OO, DO) {
        var MO;
        if (!this.deps.enabled()) return;
        const TO = IO[OO],
          SO = null !== DO && void 0 !== DO ? DO : TO.pattern;
        if (null === SO) return void console.warn("No vibration pattern for", OO);
        const HO = this.deps.now();
        HO - this.lastAnyAt < 40 && TO.priority < this.playingPriority || HO - (null !== (MO = this.lastAt.get(OO)) && void 0 !== MO ? MO : -1 / 0) < TO.minGapMs || HO < this.playingUntil && TO.priority < this.playingPriority || (this.lastAt.set(OO, HO), this.lastAnyAt = HO, this.playingUntil = HO + SO.reduce(((OO, DO) => OO + DO), 0), this.playingPriority = TO.priority, this.deps.vibrate(SO))
      }
    }({
      vibrate: OO => {
        navigator.vibrate([...OO])
      },
      now: () => performance.now(),
      enabled: () => uO() && TO.e.get("isTouchScreen") && TO.e.get("clientEscMenuOptions").vibration && !(0, SO.c)()
    })
  },
  12694: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => SO
    });
    let TO = null;

    function SO() {
      TO = performance.now()
    }

    function HO() {
      return TO
    }
  },
  7592: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO
    });
    const TO = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  },
  12615: (OO, DO, MO) => {
    function TO(OO, DO) {
      return !OO.hidden && (DO || !OO.isRewardedAd)
    }

    function SO(OO) {
      return "object" === typeof OO ? OO.option : OO
    }

    function HO(OO, DO) {
      var MO;
      if ("dropdown" === (null === (MO = OO.userInput) || void 0 === MO ? void 0 : MO.type) && "object" === typeof OO.userInput.dropdownOptions[0]) {
        for (const MO of OO.userInput.dropdownOptions)
          if (SO(MO) === DO) return "object" === typeof MO ? MO.cost : OO.cost;
        console.error("Didn't find matching option for dropdown item. Item:", OO, "input:", DO)
      }
      return OO.cost
    }

    function IO(OO, DO, MO) {
      var TO;
      const SO = null !== (TO = MO.excludedPlayers) && void 0 !== TO ? TO : [DO];
      return OO.filter((OO => !SO.includes(OO)))
    }
    MO.d(DO, {
      e: () => HO,
      g: () => SO,
      j: () => IO,
      m: () => TO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);