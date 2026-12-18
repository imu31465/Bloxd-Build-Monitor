export const id = 113;
export const ids = [113];
export const modules = {
  12931: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => se,
      h: () => le,
      i: () => Le,
      j: () => Qe
    });
    var Me = Ne(12905),
      qe = Ne(4402);
    const ye = [{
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
      Ye = ".HotBarContainer.Touch .TouchInventoryKeys";

    function te(ee) {
      return ye.find((Pe => ee.matches(Pe.key)))
    }

    function le(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = te(ee)) || void 0 === Ne ? void 0 : Ne.id) && void 0 !== Pe ? Pe : null
    }

    function se(ee) {
      const Pe = ee.getBoundingClientRect(),
        Ne = function(ee) {
          var Pe;
          const Ne = te(ee),
            Me = null === (Pe = ee.parentElement) || void 0 === Pe ? void 0 : Pe.style;
          return Ne && Me ? {
            x: parseFloat(Me.getPropertyValue(Ne.x)) || 0,
            y: parseFloat(Me.getPropertyValue(Ne.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(ee);
      return {
        left: Pe.left - Ne.x,
        top: Pe.top - Ne.y,
        right: Pe.right - Ne.x,
        bottom: Pe.bottom - Ne.y,
        width: Pe.width,
        height: Pe.height,
        move: Ne
      }
    }

    function Qe(ee, Pe) {
      return ee.classList.contains((0, qe.N)(Pe))
    }

    function xe(ee, Pe) {
      return ["hotbar", "inventory", Pe].some((Pe => ee.classList.contains((0, qe.N)(Pe)) || "" !== ee.style.getPropertyValue((0, qe.S)(Pe))))
    }

    function Re(ee) {
      return Math.abs(ee) < 1 ? 0 : Math.round(ee)
    }

    function Le(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ee) {
        var Pe;
        const Ne = ee.defaultView;
        if (!Ne || !ee.body) return null;
        let Me = me.get(ee);
        null !== (Pe = Me) && void 0 !== Pe && Pe.isConnected || (Me = ee.createElement("div"), Me.setAttribute("aria-hidden", "true"), Me.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", ee.body.appendChild(Me), me.set(ee, Me));
        const qe = Me.getBoundingClientRect();
        if (qe.width <= 0 || qe.height <= 0) return null;
        return {
          top: qe.top,
          right: Ne.innerWidth - qe.right,
          bottom: Ne.innerHeight - qe.bottom,
          left: qe.left
        }
      }(ee);
      const Ne = ee.querySelector(Ye),
        qe = ee.defaultView;
      if (!Ne || !qe || null === Pe || Ne.classList.contains("InventoryOpen") || Ne.closest(".TouchInventoryOpen") || Ne.querySelector("[data-pressing]")) return;
      const te = (0, Me.I)(qe.innerWidth, qe.innerHeight, Pe),
        le = ye.map((Pe => {
          var Me;
          const qe = Ne.querySelector(Pe.key),
            ye = qe ? se(qe) : null;
          return {
            vars: Pe,
            was: null !== (Me = null === ye || void 0 === ye ? void 0 : ye.move) && void 0 !== Me ? Me : {
              x: 0,
              y: 0
            },
            box: ye && ye.width > 0 && ye.height > 0 ? ye : null,
            placed: xe(ee.documentElement, Pe.id),
            ownMove: Qe(ee.documentElement, Pe.id)
          }
        })),
        [Le, he] = le,
        ue = Le.box && he.box && !Le.ownMove && !he.ownMove && (Le.placed || he.placed) && Le.box.left < he.box.right && he.box.left < Le.box.right ? (0, Me.N)([Le.box, he.box]) : null;
      for (const {
          vars: ye,
          was: Ye,
          box: se,
          placed: Qe
        }
        of le) {
        let ee = {
          x: 0,
          y: 0
        };
        if (Qe && !se) continue;
        const Pe = null !== ue && void 0 !== ue ? ue : Qe ? se : null;
        if (Pe) {
          const Ne = (0, Me.K)(Pe, te);
          ee = {
            x: Re(Ne.x),
            y: Re(Ne.y)
          }
        }
        ee.x === Ye.x && ee.y === Ye.y || (0 === ee.x && 0 === ee.y ? (Ne.style.removeProperty(ye.x), Ne.style.removeProperty(ye.y), ye.on && Ne.style.removeProperty(ye.on)) : (Ne.style.setProperty(ye.x, `${ee.x}px`), Ne.style.setProperty(ye.y, `${ee.y}px`), ye.on && Ne.style.setProperty(ye.on, "1")))
      }
    }
    const me = new WeakMap
  },
  12921: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      B: () => he,
      E: () => Le,
      G: () => se,
      J: () => me,
      M: () => Ze,
      N: () => je,
      P: () => Qe,
      d: () => qe,
      e: () => ye,
      i: () => ue,
      k: () => te,
      m: () => Ye,
      n: () => Ve,
      r: () => xe,
      u: () => Se,
      y: () => le,
      z: () => de
    });
    var Me = Ne(12929);
    const qe = 6,
      ye = 4,
      Ye = ["HudMove-inventory", "HudLocked-inventory"],
      te = ["HudMove-inventory", "HudMove-shop", "HudMove-bag"];

    function le(ee) {
      return ee.contains("TouchHotbar") && !ee.contains("TouchHotbarKeysAbove") && !Ye.some((Pe => ee.contains(Pe)))
    }

    function se(ee) {
      let {
        left: Pe,
        right: Ne,
        height: Me,
        rowTop: Ye,
        besideBottom: te,
        obstacles: le
      } = ee;
      const se = le.filter((ee => ee.left < Ne + qe && ee.right > Pe - qe));
      let Qe = te;
      for (let qe = 0; qe <= se.length; qe++) {
        const ee = se.filter((ee => ee.top < Qe + ye && ee.bottom > Qe - Me - ye));
        if (0 === ee.length) break;
        Qe = Math.min(...ee.map((ee => ee.top))) - ye
      }
      return Qe === te ? null : Math.ceil(Ye - Qe)
    }

    function Qe(ee) {
      let {
        start: Pe,
        end: Ne,
        width: Me,
        zoneRight: ye
      } = ee;
      const Ye = Math.max(0, Math.floor(Ne - Pe - Me));
      return null === ye ? 0 : Math.min(Ye, Math.max(0, Math.ceil(ye + qe - Pe)))
    }

    function xe(ee) {
      var Pe;
      const Ne = ee.querySelector(".JoystickZone"),
        Me = null === Ne || void 0 === Ne ? void 0 : Ne.getBoundingClientRect();
      if (!Ne || !Me || 0 === Me.width) return null;
      const qe = null === (Pe = Ne.parentElement) || void 0 === Pe ? void 0 : Pe.getBoundingClientRect();
      return qe && qe.width > 0 ? Math.min(Me.right, qe.left + qe.width * Re) : Me.right
    }
    const Re = .35;

    function Le(ee) {
      return Array.from(ee.children).filter((ee => !ee.classList.contains("HotBarRow")))
    }

    function me(ee, Pe, Ne, Me) {
      let qe = ee;
      for (let ye = 0; ye < Pe.length; ye++) {
        const ee = Ne(qe),
          ye = Pe.filter((Pe => Pe.left < ee.right && Pe.right > ee.left && Pe.top < ee.bottom && Pe.bottom > ee.top));
        if (0 === ye.length) break;
        qe = Me(Math.min(...ye.map((ee => ee.top))))
      }
      return qe
    }

    function he(ee) {
      return function(ee) {
        const Pe = [],
          Ne = (ee, Me) => {
            const qe = ee.getBoundingClientRect();
            if (qe.width > 0 && qe.height > 0) Pe.push(ee);
            else if (Me < 2)
              for (const Pe of Array.from(ee.children)) Ne(Pe, Me + 1)
          };
        for (const Me of ee) Ne(Me, 0);
        return Pe
      }(Le(ee).flatMap((ee => ee.classList.contains("AuraBarWrapper") ? [] : ee.classList.contains("BottomScreenStatBarList") ? Array.from(ee.children) : [ee]))).filter((ee => !ee.matches(ue)))
    }
    const ue = "[data-over-keys]",
      He = 8;

    function Xe(ee, Pe, Ne) {
      const Me = (ee.top + ee.bottom) / 2;
      let qe = ee.bottom;
      for (let Ye = 0; Ye <= Pe.length; Ye++) {
        const Ne = qe - (ee.bottom - ee.top),
          ye = Pe.filter((Pe => Pe.left < ee.right && Pe.right > ee.left && Pe.top < qe + He && Pe.bottom > Ne));
        if (0 === ye.length) break;
        const Ye = ye.reduce(((ee, Pe) => Pe.top < ee.top ? Pe : ee));
        if (Ye.top < Me && Ye.bottom < ee.bottom) return 0;
        qe = Ye.top - He
      }
      const ye = Math.ceil(ee.bottom - qe);
      return ee.top - ye < Ne ? 0 : ye
    }

    function de(ee) {
      const Pe = ee.querySelector(".BottomMiddleElements"),
        Ne = Pe ? Array.from(Pe.querySelectorAll(ue)) : [];
      if (0 === Ne.length || ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const qe = Array.from(ee.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Me.h).filter((ee => null !== ee));
      for (const Me of Ne) {
        const ee = Me.getBoundingClientRect(),
          Pe = parseFloat(Me.style.getPropertyValue("--over-keys-lift")) || 0,
          Ne = ee.width > 0 ? Xe({
            left: ee.left,
            top: ee.top + Pe,
            right: ee.right,
            bottom: ee.bottom + Pe
          }, qe, 0) : 0;
        Ne !== Pe && (0 === Ne ? Me.style.removeProperty("--over-keys-lift") : Me.style.setProperty("--over-keys-lift", `${Ne}px`))
      }
    }

    function Ve(ee, Pe) {
      var Ne;
      const Me = null === (Ne = ee.querySelector(":scope > .AuraBarWrapper")) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect();
      return (Me && Me.height > 0 ? Me.top : Pe) - ye
    }
    const Fe = ".BottomScreenMessage, [data-passing-over-row]";

    function Se(ee, Pe, Ne, Me, qe) {
      const ye = ee => ee.map((ee => ee.getBoundingClientRect())),
        Ye = se({
          ...Ne,
          obstacles: ye(Ne.obstacles.filter((ee => !ee.matches(Fe))))
        }),
        te = Pe.ownerDocument.defaultView,
        le = `${null===te||void 0===te?void 0:te.innerWidth}x${null===te||void 0===te?void 0:te.innerHeight}:${Me}:${Math.round(Ne.rowTop)}`,
        Qe = ee.get(Pe),
        xe = (null === Qe || void 0 === Qe ? void 0 : Qe.at) === le ? (Re = Qe.rise, Le = Ye, null === Re ? Le : null === Le ? Re : Math.max(Re, Le)) : Ye;
      var Re, Le;
      const me = se({
        ...Ne,
        besideBottom: null === xe ? Ne.besideBottom : Ne.rowTop - xe,
        obstacles: ye(Ne.obstacles)
      });
      return qe && ee.set(Pe, {
        at: le,
        rise: xe
      }), null !== me && void 0 !== me ? me : xe
    }

    function Ze(ee, Pe, Ne, Me) {
      var qe;
      return (null === Pe || void 0 === Pe ? void 0 : Pe.shift) !== Ne.shift && ee.style.setProperty(Me.shift, `${Ne.shift}px`), (null === Pe || void 0 === Pe ? void 0 : Pe.rise) !== Ne.rise && je(ee, Me.riseClass, Me.rise, Ne.rise), (null !== (qe = null === Pe || void 0 === Pe ? void 0 : Pe.shift) && void 0 !== qe ? qe : 0) !== Ne.shift
    }

    function je(ee, Pe, Ne, Me) {
      ee.classList.toggle(Pe, null !== Me), null === Me ? ee.style.removeProperty(Ne) : ee.style.setProperty(Ne, `${Me}px`)
    }
  },
  12918: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => xe
    });
    var Me = Ne(12921),
      qe = Ne(4402),
      ye = Ne(1449),
      Ye = Ne(12931);
    const te = new WeakMap,
      le = new WeakMap,
      se = new WeakMap,
      Qe = 1.9;

    function xe(ee) {
      Re(ee) && Re(ee)
    }

    function Re(ee) {
      var Pe, Ne, xe;
      const Re = ee.documentElement,
        Le = Re.classList;
      if (!Le.contains("TouchHotbar") || !Le.contains("TouchHotbarKeysAbove") || Me.m.some((ee => Le.contains(ee))) || !1 !== (null === (Pe = ee.defaultView) || void 0 === Pe || null === (Ne = Pe.matchMedia) || void 0 === Ne ? void 0 : Ne.call(Pe, ye.d).matches)) return !1;
      const me = ee.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        he = null === me || void 0 === me ? void 0 : me.closest(".BottomMiddleElements"),
        ue = null === me || void 0 === me ? void 0 : me.parentElement,
        He = null === ue || void 0 === ue ? void 0 : ue.querySelector(".HotBarGameItemsContainer");
      if (!me || !he || !ue || !He || he.classList.contains("TouchInventoryOpen") || me.querySelector("[data-pressing]")) return !1;
      const Xe = function(ee, Pe) {
          const Ne = ee.getBoundingClientRect();
          if (0 === Ne.width) return null;
          const Me = [Ne, ...Array.from(ee.children).filter((ee => {
            const Ne = (0, Ye.h)(ee);
            return null !== Ne && !(0, Ye.j)(Pe, Ne)
          })).map((ee => (0, Ye.d)(ee))).filter((ee => ee.width > 0))];
          return {
            left: Math.min(...Me.map((ee => ee.left))),
            top: Math.min(...Me.map((ee => ee.top))),
            right: Math.max(...Me.map((ee => ee.right))),
            bottom: Math.max(...Me.map((ee => ee.bottom)))
          }
        }(me, Re),
        de = le.get(he),
        Ve = {
          shift: 0,
          rise: null
        };
      let Fe = 0;
      if (Xe) {
        var Se;
        const Pe = He.getBoundingClientRect(),
          Ne = Xe.right - Xe.left,
          ye = Xe.bottom - Xe.top;
        Ve.shift = (0, Me.P)({
          start: Pe.left,
          end: Pe.right,
          width: Ne,
          zoneRight: (0, Me.r)(ee)
        });
        const le = ue.getBoundingClientRect().top,
          se = (0, Me.n)(he, le),
          xe = (0, Me.B)(he).filter((ee => !ee.classList.contains("BottomScreenMessage"))),
          Le = Pe.left + Ve.shift;
        if (Ve.rise = (0, Me.u)(te, he, {
            left: Le,
            right: Le + Ne,
            height: ye,
            rowTop: le,
            besideBottom: se,
            obstacles: xe
          }, `${Math.round(Pe.left)}+${Ve.shift}:${Math.round(Ne)}x${Math.round(ye)}`, (null !== (Se = null === de || void 0 === de ? void 0 : de.shift) && void 0 !== Se ? Se : 0) === Ve.shift), (0, Ye.j)(Re, "shop") || (0, Ye.j)(Re, "bag")) {
          const Pe = Qe * (0, qe.Z)(ee),
            Ne = null !== Ve.rise ? le - Ve.rise : le - Me.e - (me.classList.contains("NoAuraBar") ? 0 : Pe);
          Fe = Math.round(le - Me.e - Pe - Ne)
        }
      }
      return le.set(he, Ve), (null !== (xe = se.get(he)) && void 0 !== xe ? xe : 0) !== Fe && (0 === Fe ? he.style.removeProperty("--touch-keys-above-moved-drop") : he.style.setProperty("--touch-keys-above-moved-drop", `${Fe}px`), se.set(he, Fe)), (0, Me.M)(he, de, Ve, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  12939: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Se
    });
    var Me = Ne(12905),
      qe = Ne(12929),
      ye = Ne(1449),
      Ye = Ne(12921),
      te = Ne(12931);
    const le = 6;
    var se = Ne(12918);
    const Qe = 8,
      xe = 10,
      Re = 6.5;

    function Le(ee) {
      var Pe, Ne, Me, ye;
      const te = ee.querySelector(".BottomMiddleElements"),
        le = null === te || void 0 === te || null === (Pe = te.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === Pe ? void 0 : Pe.getBoundingClientRect();
      if (!te || !le || 0 === le.width || te.classList.contains("TouchInventoryOpen")) return;
      const se = null === (Ne = te.querySelector(":scope > .AuraBarWrapper")) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect(),
        Le = parseFloat(null !== (Me = null === (ye = ee.defaultView) || void 0 === ye ? void 0 : ye.getComputedStyle(ee.documentElement).fontSize) && void 0 !== Me ? Me : "") || 16,
        me = [...(0, Ye.B)(te), ...Array.from(te.querySelectorAll(Ye.i)), ...Array.from(te.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((ee => ee.classList.contains("TouchInventoryKey") ? (0, qe.h)(ee) : ee.getBoundingClientRect())).filter((ee => null !== ee && ee.right > ee.left && ee.bottom > ee.top)),
        he = se && se.height > 0 ? null : function(ee) {
          let {
            slotsLeft: Pe,
            slotsRight: Ne,
            slotsTop: Me,
            reach: qe,
            minRoom: ye,
            boxes: Ye
          } = ee, te = Ne + Qe;
          for (const se of Ye) se.left < Ne && se.right > Pe && se.top < Me && se.bottom > Me - qe && (te = Math.min(te, se.left));
          const le = Math.floor(te - Qe - Pe);
          return le >= ye ? le : null
        }({
          slotsLeft: le.left,
          slotsRight: le.right,
          slotsTop: le.top,
          reach: Re * Le,
          minRoom: xe * Le,
          boxes: me
        }),
        ue = null === he ? "" : `${he}px`;
      te.style.getPropertyValue("--selected-name-room") !== ue && (0, Ye.N)(te, "NameOverSlots", "--selected-name-room", he)
    }
    var me = Ne(12946);

    function he(ee) {
      var Pe, Ne, Me, qe;
      let ye = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pe => (0, Ye.G)({
        ...ee,
        ...Pe
      });
      if (ee.shopMoved) return {
        overSlots: !0,
        shift: (0, Ye.P)({
          start: ee.slotsLeft,
          end: ee.slotsRight,
          width: ee.width,
          zoneRight: ee.zoneRight
        }),
        rise: null
      };
      const te = null !== (Pe = ee.endLift) && void 0 !== Pe ? Pe : 0,
        le = Math.min(null !== (Ne = ee.roomWidth) && void 0 !== Ne ? Ne : ee.width, ee.width),
        se = Math.min(null !== (Me = ee.roomHeight) && void 0 !== Me ? Me : ee.height, ee.height),
        Qe = te > 0 || le !== ee.width || se !== ee.height,
        xe = {
          left: ee.endRight - le,
          right: ee.endRight,
          height: se,
          besideBottom: ee.endBottom,
          judge: Qe
        },
        Re = function(ee, Pe, Ne, Me) {
          const qe = Ye.d;
          return Xe(ee, Pe, Ne, Me, ee.touchKeys, qe, (ee => ({
            left: Pe.left - qe,
            top: ee - Pe.height - qe,
            right: Pe.right + qe,
            bottom: ee + qe
          })))
        }(ee, xe, ye(xe), ye);
      if (!Qe) return {
        overSlots: !1,
        shift: 0,
        rise: ue(ee, He(ee, xe, Re, ye))
      };
      const Le = ee.endBottom - te,
        me = null === Re ? Le : Math.min(Le, ee.rowTop - Re),
        he = {
          left: ee.endRight - ee.width,
          right: ee.endRight,
          height: ee.height,
          besideBottom: me
        },
        de = me === Le ? ye(he) : null !== (qe = ye(he)) && void 0 !== qe ? qe : Math.ceil(ee.rowTop - me);
      return {
        overSlots: !1,
        shift: 0,
        rise: ue(ee, He(ee, he, de, ye))
      }
    }

    function ue(ee, Pe) {
      return null === Pe ? null : Math.min(Pe, Math.max(0, Math.floor(ee.rowTop - ee.height)))
    }

    function He(ee, Pe, Ne, Me) {
      var qe;
      const ye = Pe.right - Math.max(ee.width, de);
      return Xe(ee, Pe, Ne, Me, null !== (qe = ee.keyFaces) && void 0 !== qe ? qe : [], Ye.e, (Ne => ({
        left: ye,
        top: Ne - Math.max(ee.height, de),
        right: Pe.right,
        bottom: Ne
      })))
    }

    function Xe(ee, Pe, Ne, Me, qe, ye, te) {
      return (0, Ye.J)(Ne, qe, (Ne => te(null === Ne ? Pe.besideBottom : ee.rowTop - Ne)), (Ne => {
        var qe;
        const Ye = Ne - ye;
        return null !== (qe = Me({
          ...Pe,
          besideBottom: Ye,
          judge: !0
        })) && void 0 !== qe ? qe : Math.ceil(ee.rowTop - Ye)
      }))
    }
    const de = 36,
      Ve = new WeakMap,
      Fe = new WeakMap;

    function Se(ee) {
      let {
        inGame: Pe = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Ze(ee) && Ze(ee), (0, se.e)(ee), (0, me.m)(ee), Pe && (0, te.i)(ee), (0, Ye.z)(ee), Le(ee)
    }

    function Ze(ee) {
      var Pe, Ne;
      const qe = ee.documentElement.classList,
        se = (0, te.j)(ee.documentElement, "shop"),
        Qe = ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        xe = null === Qe || void 0 === Qe ? void 0 : Qe.parentElement,
        Re = null === Qe || void 0 === Qe ? void 0 : Qe.closest(".BottomMiddleElements"),
        Le = null === Re || void 0 === Re ? void 0 : Re.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Qe || !xe || !Re || !Le || Re.classList.contains("TouchInventoryOpen")) return !1;
      const me = Ve.get(Re);
      if (function(ee, Pe) {
          var Ne;
          return !(!ee.contains("TouchHotbar") || !ee.contains("TouchHotbarBagOnly")) && (Ye.m.some((Pe => ee.contains(Pe))) || ee.contains("HudMove-shop") && !0 === (null === Pe || void 0 === Pe || null === (Ne = Pe.matchMedia) || void 0 === Ne ? void 0 : Ne.call(Pe, ye.d).matches))
        }(qe, ee.defaultView)) return je(Re, me, {
        shift: 0,
        rise: null,
        overSlots: !1
      });
      if (!(0, Ye.y)(qe) || se && (null === (Pe = ee.defaultView) || void 0 === Pe || null === (Ne = Pe.matchMedia) || void 0 === Ne || !Ne.call(Pe, ye.c).matches)) return !1;
      const ue = Qe.getBoundingClientRect(),
        He = function(ee) {
          const Pe = ee.querySelector(".BagKey"),
            Ne = Pe.offsetHeight;
          if (0 === Ne) return null;
          const Me = ee.getBoundingClientRect(),
            qe = Math.max(0, Pe.getBoundingClientRect().height - Ne);
          return {
            right: Me.right,
            bottom: Me.bottom - Ne - le,
            lift: qe
          }
        }(xe);
      if (0 === ue.width || null === He) return !1;
      const Xe = Le.getBoundingClientRect(),
        de = xe.getBoundingClientRect().top,
        Se = (0, Ye.B)(Re),
        Ze = he({
          slotsLeft: Xe.left,
          slotsRight: Xe.right,
          width: ue.width,
          height: ue.height,
          roomWidth: Qe.offsetWidth || ue.width,
          roomHeight: Qe.offsetHeight || ue.height,
          zoneRight: (0, Ye.r)(ee),
          rowTop: de,
          obstacles: [],
          endRight: He.right,
          endBottom: He.bottom,
          endLift: He.lift,
          touchKeys: (0, Me.w)(ee.querySelectorAll(ze)),
          keyFaces: Ke(ee),
          shopMoved: se
        }, (ee => {
          var Pe, Ne;
          return (0, Ye.u)(Fe, Re, {
            ...ee,
            rowTop: de,
            obstacles: Se
          }, `end ${Math.round(He.bottom-ee.besideBottom)}:${Math.round(ee.right-ee.left)}x${Math.round(ee.height)}`, !(null !== (Pe = ee.judge) && void 0 !== Pe && Pe) && !(null !== (Ne = null === me || void 0 === me ? void 0 : me.overSlots) && void 0 !== Ne && Ne))
        }));
      return je(Re, me, Ze)
    }

    function je(ee, Pe, Ne) {
      var Me;
      Ve.set(ee, Ne), (null === Pe || void 0 === Pe ? void 0 : Pe.overSlots) !== Ne.overSlots && ee.classList.toggle("ShopOverSlots", Ne.overSlots);
      return (0, Ye.M)(ee, Pe, Ne, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.overSlots) && void 0 !== Me && Me) !== Ne.overSlots
    }

    function Ke(ee) {
      return Array.from(ee.querySelectorAll(ze)).flatMap((ee => {
        const Pe = ee.firstElementChild ? (0, qe.e)(ee) : null;
        return Pe && Pe.right > Pe.left && Pe.bottom > Pe.top ? [Pe] : []
      }))
    }
    const ze = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)"
  },
  12946: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Xe,
      g: () => de,
      i: () => he,
      l: () => ue,
      m: () => Fe,
      p: () => Ve
    });
    var Me = Ne(12905),
      qe = Ne(12921),
      ye = Ne(12931),
      Ye = Ne(1449),
      te = Ne(6924),
      le = Ne(7697);
    const se = 36;

    function Qe(ee) {
      return {
        box: ee,
        gap: le.d.minGap
      }
    }
    const xe = new WeakMap,
      Re = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Le(ee, Pe) {
      var Ne;
      const Me = `${Pe.x},${Pe.y}`;
      if ((null !== (Ne = xe.get(ee)) && void 0 !== Ne ? Ne : "0,0") !== Me) {
        xe.set(ee, Me);
        for (const [Ne, qe] of [
            [Re[0], 0 === Pe.x ? "" : `${Pe.x}px`],
            [Re[1], 0 === Pe.y ? "" : `${Pe.y}px`],
            [Re[2], "0,0" === Me ? "" : "1"]
          ]) "" === qe ? ee.style.removeProperty(Ne) : ee.style.setProperty(Ne, qe)
      }
    }
    const me = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
      he = ".LeftCentre",
      ue = `${he} .CustomIcon`,
      He = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
      Xe = ".InGameHeaderAndChat",
      de = `${Xe} > .Chat`;

    function Ve(ee) {
      const {
        classList: Pe,
        style: Ne
      } = ee, Me = Pe.contains("Resting") || Pe.contains("AutorunHome");
      return [Pe.contains("Resting"), Me, Ne.display, Ne.width, Me ? Ne.transform : "" !== Ne.transform].join("|")
    }

    function Fe(ee) {
      var Pe;
      const Ne = ee.documentElement.classList,
        le = ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        xe = null === le || void 0 === le ? void 0 : le.closest(".BottomMiddleElements"),
        Re = null !== xe && void 0 !== xe ? xe : ee.querySelector(".BottomMiddleElements"),
        he = ee.defaultView,
        Xe = (0, ye.j)(ee.documentElement, "shop"),
        de = (0, qe.y)(Ne) && !Xe;
      if (!le || !xe || !he || !Ne.contains("TouchHotbar") || Xe || !de && (!Ne.contains("TouchHotbarKeysAbove") || !0 !== (null === (Pe = he.matchMedia) || void 0 === Pe ? void 0 : Pe.call(he, Ye.d).matches)) || "hidden" === getComputedStyle(le).visibility) return void(Re && Le(Re, {
        x: 0,
        y: 0
      }));
      if (le.closest(".InventoryOpen") || ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Ve = function(ee, Pe) {
        const Ne = ee.querySelector(".JoystickZone .Joystick"),
          qe = null === Ne || void 0 === Ne ? void 0 : Ne.closest(".JoystickZone");
        if (!Ne || !qe) return null;
        const ye = Ne.classList.contains("Resting"),
          Ye = ye && ee.documentElement.classList.contains(te.e),
          le = function(ee) {
            let {
              resting: Pe,
              shown: Ne,
              placed: Me
            } = ee;
            return Pe ? Ne ? "drawn" : "none" : Ne ? Me ? "hold" : "drawn" : "placeholder"
          }({
            resting: ye || Ne.classList.contains("AutorunHome"),
            shown: !Ye && "none" !== Pe.getComputedStyle(Ne).display,
            placed: "" !== Ne.style.transform
          });
        if ("hold" === le || "none" === le) return "hold" === le ? "hold" : null;
        const se = qe.getBoundingClientRect();
        if (0 === se.width || 0 === se.height) return null;
        const Qe = "drawn" === le && (ye || Ne.classList.contains("AutorunHome")) ? function(ee, Pe) {
          const Ne = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(ee.style.transform),
            Me = parseFloat(ee.style.width);
          if (!Ne || !(Me > 0)) return null;
          const qe = Pe.left + Number(Ne[1]),
            ye = Pe.top + Number(Ne[2]);
          return {
            left: qe,
            top: ye,
            right: qe + Me,
            bottom: ye + Me
          }
        }(Ne, se) : null;
        if (Qe) return Qe;
        if ("drawn" === le) {
          var xe;
          const ee = (null !== (xe = Ne.querySelector(".JoystickBase")) && void 0 !== xe ? xe : Ne).getBoundingClientRect();
          return ee.width > 0 ? (0, Me.h)(ee) : null
        }
        const Re = parseFloat(Ne.style.width);
        if (!(Re > 0)) return null;
        const Le = se.left + .15 * Pe.innerWidth,
          me = se.top + .5 * Pe.innerHeight;
        return {
          left: Le,
          top: me,
          right: Le + Re,
          bottom: me + Re
        }
      }(ee, he);
      if ("hold" === Ve) return;
      Le(xe, {
        x: 0,
        y: 0
      });
      const Fe = (0, ye.d)(le);
      if (0 === Fe.width) return;
      const Se = {
          left: Math.min(Fe.left, Fe.right - se),
          top: Math.min(Fe.top, Fe.bottom - se),
          right: Fe.right,
          bottom: Fe.bottom
        },
        Ze = ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        je = Ze && "hidden" !== getComputedStyle(Ze).visibility ? (0, ye.d)(Ze) : null,
        Ke = je && je.width > 0 && je.height > 0 ? [{
          left: je.left,
          top: Math.min(je.top, je.bottom - se),
          right: Math.max(je.right, je.left + se),
          bottom: je.bottom
        }] : [],
        ze = de ? (0, qe.B)(xe) : [],
        We = (0, Me.w)([...ee.querySelectorAll(me), ...ze]),
        ke = {
          left: 0,
          top: 0,
          right: he.innerWidth,
          bottom: he.innerHeight
        };
      if (de) return void Le(xe, function(ee, Pe, Ne, ye) {
        if (!Pe || !(0, Me.m)(ee, (0, Me.C)(Pe, qe.d), 0)) return {
          x: 0,
          y: 0
        };
        const Ye = (0, qe.J)(Math.floor(Pe.top - qe.d - ee.bottom), ye, (Pe => ({
          left: ee.left,
          top: ee.top + Pe,
          right: ee.right,
          bottom: ee.bottom + Pe
        })), (Pe => Math.floor(Pe - qe.d - ee.bottom)));
        return ee.top + Ye >= Ne.top ? {
          x: 0,
          y: Ye
        } : {
          x: 0,
          y: 0
        }
      }(Se, Ve, ke, Ke.concat(We)));
      var De;
      Le(xe, function(ee, Pe, Ne, qe, ye) {
        var Ye, te, le;
        const se = Pe.map((ee => {
            let {
              box: Pe,
              gap: Ne
            } = ee;
            return (0, Me.C)(Pe, Ne)
          })),
          Qe = Pe => ({
            left: ee.left + Pe.x,
            top: ee.top + Pe.y,
            right: ee.right + Pe.x,
            bottom: ee.bottom + Pe.y
          }),
          xe = (ee, Pe) => !ee.some((ee => (0, Me.m)(Qe(Pe), ee, 0)));
        if (xe(se, {
            x: 0,
            y: 0
          })) return {
          x: 0,
          y: 0
        };
        const Re = se.flatMap((Pe => [{
            x: 0,
            y: Pe.top - ee.bottom
          }, {
            x: 0,
            y: Pe.bottom - ee.top
          }, {
            x: Pe.left - ee.right,
            y: 0
          }, {
            x: Pe.right - ee.left,
            y: 0
          }])).sort(((ee, Pe) => Math.abs(ee.x) + Math.abs(ee.y) - (Math.abs(Pe.x) + Math.abs(Pe.y)))),
          Le = ee => {
            const Pe = Qe(ee);
            return Pe.left >= Ne.left && Pe.top >= Ne.top && Pe.right <= Ne.right && Pe.bottom <= Ne.bottom
          },
          me = null !== (Ye = null !== (te = null !== (le = Re.find((ee => xe(se, ee) && Le(ee) && xe(qe, ee) && xe(ye, ee)))) && void 0 !== le ? le : Re.find((ee => xe(se, ee) && Le(ee) && xe(qe, ee)))) && void 0 !== te ? te : Re.find(Le)) && void 0 !== Ye ? Ye : Re[0];
        return {
          x: Math.round(me.x),
          y: Math.round(me.y)
        }
      }(Se, (Ve ? [(De = Ve, {
        box: De,
        gap: qe.d
      })] : []).concat((0, Me.w)(ee.querySelectorAll(ue)).map(Qe)), ke, Ke, We.concat((0, Me.w)(ee.querySelectorAll(He)))))
    }
  },
  12952: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se,
      f: () => Qe
    });
    var Me = Ne(64),
      qe = Ne(1159),
      ye = Ne(1449),
      Ye = Ne(1966),
      te = Ne(4402);

    function le(ee, Pe) {
      return parseFloat(getComputedStyle(ee.documentElement).getPropertyValue(Pe))
    }

    function se(ee) {
      var Pe, Ne;
      if (le(ee, "--touch-hotbar-ends-spare") >= 0) return "ends";
      const Me = ee.defaultView;
      return (!0 === (null === Me || void 0 === Me || null === (Pe = Me.matchMedia) || void 0 === Pe ? void 0 : Pe.call(Me, ye.c).matches) || !0 === (null === Me || void 0 === Me || null === (Ne = Me.matchMedia) || void 0 === Ne ? void 0 : Ne.call(Me, ye.d).matches)) && !ee.documentElement.classList.contains(te.n) && le(ee, "--touch-hotbar-bag-only-spare") >= 0 ? "bagOnly" : "above"
    }

    function Qe() {
      const ee = (0, qe.l)(((ee, Pe) => `${ee}:${(0,ye.e)(ee,Pe)?"portrait":"landscape"}`)),
        [Pe, Ne] = (0, Me.useState)((() => se(document)));
      return (0, Me.useLayoutEffect)((() => {
        Ne(se(document))
      }), [ee]), (0, Ye.i)(te.f, (() => {
        Ne(se(document))
      })), Pe
    }
  },
  12929: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      h: () => xe,
      k: () => he
    });
    var Me = Ne(64),
      qe = Ne(29),
      ye = Ne(12905),
      Ye = Ne(4402),
      te = Ne(12915),
      le = Ne(12908),
      se = Ne(6426);

    function Qe(ee) {
      const Pe = ee.getBoundingClientRect();
      return Pe.width > 0 && Pe.height > 0 ? (0, ye.h)(Pe) : null
    }

    function xe(ee) {
      if (ee.classList.contains("TouchInventoryKey") && ee.classList.contains("Hidden")) return null;
      const Pe = ee.ownerDocument.documentElement.classList,
        Ne = ee.classList.contains("ShopKey") ? "HudHide-shop" : ee.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Ne && (Pe.contains(Ne) || Pe.contains("HudHide-inventory")) ? null : Qe(ee)
    }

    function Re(ee) {
      const Pe = Qe(ee),
        Ne = ee.firstElementChild;
      if (null === Pe) return null;
      const {
        x: Me,
        y: qe
      } = (0, ye.b)(Pe), Ye = Ne.offsetWidth / 2, te = Ne.offsetHeight / 2;
      return {
        left: Me - Ye,
        top: qe - te,
        right: Me + Ye,
        bottom: qe + te
      }
    }
    const Le = `.TouchInventoryKey, .TouchSprintKey, ${Ye.e}`;

    function me(ee, Pe) {
      const Ne = Pe.map((Pe => {
        const Ne = ee.ownerDocument.createElement("div");
        return Ne.className = `TouchSlotProbe TouchSlot${Pe}`, {
          slot: Pe,
          probe: Ne
        }
      }));
      ee.append(...Ne.map((ee => {
        let {
          probe: Pe
        } = ee;
        return Pe
      })));
      try {
        const Me = Ne.map((ee => {
          let {
            slot: Pe,
            probe: Ne
          } = ee;
          return {
            slot: Pe,
            face: Qe(Ne)
          }
        }));
        if (Me.every((ee => {
            let {
              face: Pe
            } = ee;
            return null === Pe
          }))) return null;
        const qe = [...ee.querySelectorAll(":scope > .TouchKeyHit")].filter((ee => ee.classList.contains("BoostKey") || !Pe.some((Pe => ee.classList.contains(`TouchSlot${Pe}`))))).map(Re),
          Ye = [...ee.ownerDocument.querySelectorAll(Le)].map(xe);
        return function(ee, Pe) {
          const Ne = [...Pe],
            Me = [],
            qe = [];
          for (const {
              face: te,
              slot: se
            }
            of ee) null !== te && (Ne.some((ee => (0, ye.m)(te, ee, le.d))) ? qe.push(se) : (Me.push(se), Ne.push(te)));
          const Ye = [...Me, ...qe];
          return ee.map((ee => {
            let {
              slot: Pe,
              face: Ne
            } = ee;
            return null === Ne ? Pe : Ye.shift()
          }))
        }(Me, [...qe, ...Ye].filter((ee => null !== ee)))
      } finally {
        for (const {
            probe: ee
          }
          of Ne) ee.remove()
      }
    }

    function he(ee, Pe) {
      const [Ne, ye] = (0, Me.useState)((() => (0, te.i)(ee)));
      return (0, Me.useLayoutEffect)((() => {
        var Ne;
        const Me = Pe.current;
        if (!Me) return;
        const le = (0, te.i)(ee),
          Qe = () => {
            const ee = me(Me, le);
            ye((Pe => {
              const Ne = null !== ee && void 0 !== ee ? ee : Pe.length === le.length ? Pe : le;
              return Ne.join() === Pe.join() ? Pe : Ne
            }))
          };
        Qe(), window.addEventListener("resize", Qe);
        const xe = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Qe);
        null === xe || void 0 === xe || xe.observe(null !== (Ne = Me.closest(".BottomRightElements")) && void 0 !== Ne ? Ne : Me);
        const Re = [(0, qe.m)(Ye.f, Qe), (0, qe.m)(se.e, Qe), (0, qe.m)(Ye.z, Qe)];
        return () => {
          window.removeEventListener("resize", Qe), null === xe || void 0 === xe || xe.disconnect();
          for (const ee of Re) ee()
        }
      }), [ee, Pe]), Ne.length === (0, te.i)(ee).length ? Ne : (0, te.i)(ee)
    }
  },
  12905: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => Le,
      C: () => te,
      E: () => Qe,
      F: () => me,
      I: () => xe,
      K: () => ue,
      N: () => ye,
      b: () => qe,
      f: () => se,
      h: () => Me,
      l: () => He,
      m: () => he,
      q: () => Re,
      s: () => Ye,
      w: () => le
    });
    const Me = ee => ({
      left: ee.left,
      top: ee.top,
      right: ee.right,
      bottom: ee.bottom
    });

    function qe(ee) {
      return {
        x: (ee.left + ee.right) / 2,
        y: (ee.top + ee.bottom) / 2
      }
    }

    function ye(ee) {
      return 0 === ee.length ? null : ee.reduce(((ee, Pe) => ({
        left: Math.min(ee.left, Pe.left),
        top: Math.min(ee.top, Pe.top),
        right: Math.max(ee.right, Pe.right),
        bottom: Math.max(ee.bottom, Pe.bottom)
      })))
    }

    function Ye(ee, Pe) {
      const Ne = Math.max(0, (Pe - (ee.right - ee.left)) / 2),
        Me = Math.max(0, (Pe - (ee.bottom - ee.top)) / 2);
      return {
        left: ee.left - Ne,
        top: ee.top - Me,
        right: ee.right + Ne,
        bottom: ee.bottom + Me
      }
    }

    function te(ee, Pe) {
      return {
        left: ee.left - Pe,
        top: ee.top - Pe,
        right: ee.right + Pe,
        bottom: ee.bottom + Pe
      }
    }

    function le(ee) {
      return Array.from(ee).flatMap((ee => {
        const Pe = ee.getBoundingClientRect();
        return Pe.width > 0 && Pe.height > 0 ? [Me(Pe)] : []
      }))
    }

    function se(ee, Pe) {
      return Pe.x >= ee.left && Pe.x <= ee.right && Pe.y >= ee.top && Pe.y <= ee.bottom
    }

    function Qe(ee, Pe, Ne) {
      let Me = null,
        ye = 1 / 0;
      for (const {
          id: qe,
          box: Ye
        }
        of Pe) {
        const Pe = (Ye.right - Ye.left) * (Ye.bottom - Ye.top);
        se(Ye, ee) && Pe < ye && (ye = Pe, Me = qe)
      }
      if (null !== Me) return Me;
      let te = 1 / 0;
      for (const {
          id: le,
          box: Qe
        }
        of Pe) {
        if (!se(Ye(Qe, Ne), ee)) continue;
        const Pe = qe(Qe),
          ye = Math.hypot(ee.x - Pe.x, ee.y - Pe.y);
        ye < te && (te = ye, Me = le)
      }
      return Me
    }

    function xe(ee, Pe, Ne) {
      return {
        left: Ne.left,
        top: Ne.top,
        right: ee - Ne.right,
        bottom: Pe - Ne.bottom
      }
    }

    function Re(ee, Pe, Ne, Me) {
      const qe = (ee, Pe, Ne) => Math.max(Math.min(Pe, 0), Math.min(Math.max(Ne, 0), ee));
      return {
        x: qe(Pe, Me.left - ee.left, Me.right - ee.right),
        y: qe(Ne, Me.top - ee.top, Me.bottom - ee.bottom)
      }
    }

    function Le(ee, Pe, Ne, Me, qe) {
      const ye = ee.dx * Me + Pe,
        Ye = ee.dy * qe + Ne,
        te = ee => Math.max(-1, Math.min(1, ee));
      return {
        dx: te(ye / Me),
        dy: te(Ye / qe)
      }
    }

    function me(ee, Pe, Ne, Me) {
      return Pe <= 0 || Ne <= 0 ? 1 : Math.max(.05, Math.min(1, ee / Pe, Me / Ne))
    }

    function he(ee, Pe, Ne) {
      return Math.min(ee.right, Pe.right) - Math.max(ee.left, Pe.left) > Ne && Math.min(ee.bottom, Pe.bottom) - Math.max(ee.top, Pe.top) > Ne
    }

    function ue(ee, Pe) {
      const Ne = (ee, Pe, Ne, Me) => Pe - ee > Me - Ne ? Ne - ee > Pe - Me ? Me - Pe : Ne - ee : ee < Ne ? Ne - ee : Pe > Me ? Me - Pe : 0;
      return {
        x: Ne(ee.left, ee.right, Pe.left, Pe.right),
        y: Ne(ee.top, ee.bottom, Pe.top, Pe.bottom)
      }
    }

    function He(ee, Pe, Ne) {
      return he(ee, {
        left: 0,
        top: 0,
        right: Pe,
        bottom: Ne
      }, 0)
    }
  },
  12900: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      C: () => Le,
      E: () => Re,
      F: () => xe,
      b: () => te,
      f: () => Ve,
      i: () => de,
      k: () => Xe,
      l: () => le,
      n: () => me,
      q: () => Qe,
      t: () => Se,
      v: () => Fe,
      y: () => se
    });
    var Me = Ne(12905),
      qe = Ne(4317);
    const ye = {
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
        ...Object.fromEntries(qe.L.map((ee => [ee, "menu"])))
      },
      Ye = ee => qe.D.filter((Pe => ye[Pe] === ee)),
      te = new Set(Ye("cluster")),
      le = new Set(Ye("inventory")),
      se = ee => "inventory" === ee || le.has(ee),
      Qe = ee => {
        const Pe = ye[ee];
        return void 0 === Pe ? [] : [Pe, ...Qe(Pe)]
      },
      xe = ee => [ee, ...Qe(ee)],
      Re = (ee, Pe, Ne) => "bag" === ee && Pe ? Ne("inventory") ? ["inventory"] : Ne("shop") ? [ee, "shop"] : [ee] : [ee],
      Le = (ee, Pe, Ne, qe) => {
        const ye = ee => {
          const ye = Pe[ee],
            {
              x: Ye,
              y: te
            } = ye && qe(ee) ? (0, Me.K)(ye, Ne) : {
              x: 0,
              y: 0
            };
          return ye && {
            left: ye.left + Ye,
            top: ye.top + te,
            right: ye.right + Ye,
            bottom: ye.bottom + te
          }
        };
        return ee.flatMap((ee => {
          const Ye = Pe[ee];
          if ("inventory" !== ee || !Ye || Ye.right - Ye.left <= Ne.right - Ne.left && Ye.bottom - Ye.top <= Ne.bottom - Ne.top) return [ee];
          const [te, le] = [ye("shop"), ye("bag")];
          return te && le && !(0, Me.m)(te, le, 0) ? ["shop", "bag"].filter(qe) : [ee]
        }))
      },
      me = new Map([
        ["cluster", te],
        ["inventory", le]
      ]),
      he = ["cluster"],
      ue = [...he, ...qe.D.filter((ee => !he.includes(ee) && !ye[ee]))],
      He = ee => [ee, ...Ye(ee).flatMap(He)],
      Xe = ue.flatMap(He).map((ee => ({
        id: ee,
        label: `hudLayout:${ee}`,
        ...qe.z[ee],
        parent: ye[ee]
      }))),
      de = Object.fromEntries(Xe.map((ee => [ee.id, ee]))),
      Ve = "data-hud-el";

    function Fe(ee, Pe, Ne, Me) {
      const qe = Ne(function(ee, Pe) {
          return "attack" !== ee || Pe ? de[ee].label : "hudLayout:attackContext"
        }(ee, Pe)),
        ye = Me[ee];
      return ye ? Ne("hudLayout:slotWithKey", {
        slot: qe,
        key: ye
      }) : qe
    }

    function Se(ee, Pe, Ne, Me) {
      return ee.map((ee => Fe(ee, Pe, Ne, Me))).join(", ")
    }
  },
  12915: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      f: () => qe,
      h: () => Me,
      i: () => ye,
      m: () => xe,
      p: () => le,
      s: () => Qe,
      t: () => se,
      x: () => te
    });
    const Me = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      qe = {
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

    function ye(ee) {
      return ee ? ["X"] : ["P", "X"]
    }
    const Ye = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null
    });

    function te(ee) {
      const Pe = ee.querySelector(".InGameUi .TouchComponentsButtons");
      if (!Pe) return Ye;
      const Ne = {},
        qe = {};
      for (const Ye of Me) {
        const ee = Pe.querySelector(`.TouchSlot${Ye} > .TouchKey`);
        if (ee) {
          var ye, te;
          Ne[Ye] = ee.cloneNode(!0);
          const Pe = (null !== (ye = null === (te = ee.querySelector(".TouchKeyLabel")) || void 0 === te ? void 0 : te.textContent) && void 0 !== ye ? ye : "").split(/\s+/).filter((ee => !/[\d\xd7]/.test(ee))).join(" ");
          Pe && (qe[Ye] = Pe)
        }
      }
      const le = Pe => {
          const Ne = ee.querySelector(`.InGameUi ${Pe}`);
          return null !== Ne && !Ne.classList.contains("Hidden")
        },
        se = [...ee.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ee => ee.cloneNode(!0)));
      return {
        faces: Object.keys(Ne).length > 0 ? Ne : null,
        names: qe,
        shop: le(".TouchInventoryKey.ShopKey"),
        bag: le(".TouchInventoryKey.BagKey"),
        sprint: le(".TouchSprintHit"),
        items: se.length > 0 ? se : null
      }
    }

    function le(ee, Pe) {
      const {
        faces: Ne
      } = ee;
      return null === Ne || Me.some((ee => qe[ee] === Pe && void 0 !== Ne[ee]))
    }

    function se(ee, Pe) {
      const Ne = {};
      for (const Me of [...ye(Pe), "G"]) {
        const Pe = ee.names[Me];
        Pe && (Ne[qe[Me]] = Pe)
      }
      return Ne
    }

    function Qe(ee, Pe) {
      const {
        faces: Ne
      } = ee;
      if (null === Ne) return [];
      const Me = new Set(Object.keys(Ne).map((ee => qe[ee])));
      return ye(Pe).filter((ee => !Me.has(qe[ee])))
    }

    function xe(ee, Pe) {
      ee.replaceChildren(...[...Pe.childNodes].map((ee => ee.cloneNode(!0))))
    }
  },
  12908: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      h: () => Qe
    });
    var Me = Ne(12905),
      qe = Ne(12900),
      ye = Ne(4317),
      Ye = Ne(4389);
    const te = 2,
      le = new Set(["effects"]),
      se = (ee, Pe, Ne) => {
        const Me = (0, qe.q)(Pe).includes(ee) ? ee : (0, qe.q)(ee).includes(Pe) ? Pe : null;
        if (null === Me || "joystick" === Me || "chat" === Me) return !1;
        const te = Me === ee ? Pe : ee;
        if ("menu" === Me) return (0, Ye.w)(te, Ne.hudElements[te]);
        if ("hotbar" !== Me || !(0, qe.y)(te)) return !0;
        if ((0, ye.V)(Ne.hudElements[te]) || (0, ye.V)(Ne.hudElements.inventory)) return !1;
        return !(Ne.hudLocked.includes(te) || Ne.hudLocked.includes("inventory")) || (0, ye.S)(Ne.hudElements.hotbar)
      };

    function Qe(ee, Pe, Ne) {
      const Ye = ee => (0, qe.F)(ee).some((ee => (0, ye.x)(Ne.hudElements, ee)));
      if (Ye(ee) || le.has(ee)) return [];
      const Qe = ee => {
          var Pe, Me;
          return "shop" === ee && 1 !== (null !== (Pe = null === (Me = Ne.hudElements.bag) || void 0 === Me ? void 0 : Me[2]) && void 0 !== Pe ? Pe : 1) || (0, qe.F)(ee).some((ee => void 0 !== Ne.hudElements[ee]))
        },
        xe = qe.n.get(ee),
        Re = Pe.filter((Pe => {
          let {
            id: Ne
          } = Pe;
          return xe ? xe.has(Ne) && !Ye(Ne) : Ne === ee
        })),
        Le = new Set;
      for (const qe of Pe) qe.id === ee || null !== xe && void 0 !== xe && xe.has(qe.id) || Le.has(qe.id) || Ye(qe.id) || le.has(qe.id) || Re.some((ee => {
        let {
          id: Pe,
          box: ye
        } = ee;
        return !se(Pe, qe.id, Ne) && (Qe(Pe) || Qe(qe.id)) && (0, Me.m)(ye, qe.box, te)
      })) && Le.add(qe.id);
      return [...Le]
    }
  },
  10322: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      d: () => xe
    });
    var Me = Ne(64);
    const qe = "data-tab-swipe-ignore",
      ye = {
        [qe]: ""
      },
      Ye = 60,
      te = 2.5,
      le = 700,
      se = 24,
      Qe = `input, textarea, select, [contenteditable], [${qe}]`;

    function xe(ee, Pe, Ne) {
      const qe = (0, Me.useRef)(Ne);
      qe.current = Ne, (0, Me.useEffect)((() => {
        const Ne = ee.current;
        if (!Pe || null === Ne) return;
        let Me = null;
        const ye = ee => {
            Me = null;
            const Pe = ee.touches[0];
            1 !== ee.touches.length || !(ee.target instanceof Element) || Pe.clientX < se || Pe.clientX > window.innerWidth - se || null !== ee.target.closest(Qe) || (Me = {
              x: Pe.clientX,
              y: Pe.clientY,
              time: ee.timeStamp,
              target: ee.target
            })
          },
          xe = ee => {
            const Pe = Me;
            if (Me = null, null === Pe || ee.touches.length > 0 || ee.timeStamp - Pe.time > le) return;
            const ye = ee.changedTouches[0],
              se = ye.clientX - Pe.x,
              Qe = ye.clientY - Pe.y;
            Math.abs(se) >= Ye && Math.abs(se) >= te * Math.abs(Qe) && ! function(ee, Pe) {
              for (let Ne = ee; null !== Ne && Ne !== Pe; Ne = Ne.parentElement)
                if (Ne.scrollWidth > Ne.clientWidth + 1) {
                  const ee = getComputedStyle(Ne).overflowX;
                  if ("auto" === ee || "scroll" === ee) return !0
                } return !1
            }(Pe.target, Ne) && qe.current(se < 0 ? 1 : -1)
          },
          Re = () => {
            Me = null
          };
        return Ne.addEventListener("touchstart", ye, {
          passive: !0
        }), Ne.addEventListener("touchend", xe, {
          passive: !0
        }), Ne.addEventListener("touchcancel", Re, {
          passive: !0
        }), () => {
          Ne.removeEventListener("touchstart", ye), Ne.removeEventListener("touchend", xe), Ne.removeEventListener("touchcancel", Re)
        }
      }), [ee, Pe])
    }
  },
  12638: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      d: () => Me
    });
    const Me = "controllerOpenKeyboard",
      qe = "controllerKeyboardVisible"
  },
  12779: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => He,
      e: () => Fe,
      f: () => Ve,
      j: () => de,
      k: () => Se,
      n: () => Ze
    });
    var Me = Ne(459),
      qe = Ne(64),
      ye = Ne(1966),
      Ye = Ne(1535),
      te = Ne(29),
      le = Ne(37),
      se = Ne(12772);
    const Qe = "quickChatPhrases",
      xe = "quickChatCustomPhrasesChanged",
      Re = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Le = ee => {
        if ("string" !== typeof ee) return null;
        const Pe = ee.trim().slice(0, Me.Hc).trim();
        return "" === Pe || Pe.startsWith("/") ? null : Pe
      },
      me = ee => {
        const Pe = {};
        if (!Array.isArray(ee)) return Pe;
        for (const Ne of ee) {
          if (!Array.isArray(Ne)) continue;
          const ee = se.g.find((ee => Re[ee] === Ne[0])),
            Me = Le(Ne[1]);
          void 0 !== ee && null !== Me && (Pe[ee] = Me)
        }
        return Pe
      };
    let he = me(le.k.getItem(Qe));
    const ue = () => {
      he = me(le.k.getItem(Qe))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ee => {
      ee.key !== le.k.userKeyToStorageKey(Qe) && null !== ee.key || (ue(), te.l.Dx(xe, he))
    }));
    const He = () => he,
      Xe = ee => {
        he = ee;
        const Pe = (ee => se.g.flatMap((Pe => {
          const Ne = ee[Pe];
          return void 0 === Ne ? [] : [
            [Re[Pe], Ne]
          ]
        })))(ee);
        0 === Pe.length ? le.k.removeItem(Qe) : le.k.setItem(Qe, Pe), te.l.Dx(xe, ee)
      },
      de = (ee, Pe, Ne) => {
        const Me = Le(Pe),
          qe = {
            ...he
          };
        null === Me || Me === Ne ? delete qe[ee] : qe[ee] = Me, qe[ee] !== he[ee] && Xe(qe)
      },
      Ve = ee => {
        if (void 0 !== he[ee]) {
          const Pe = {
            ...he
          };
          delete Pe[ee], Xe(Pe)
        }
      },
      Fe = () => {
        Object.keys(he).length > 0 && Xe({})
      },
      Se = () => (0, ye.k)(xe, he),
      Ze = () => {
        const {
          t: ee
        } = (0, Ye.D)(), Pe = Se();
        return (0, qe.useMemo)((() => se.g.map((Ne => {
          var Me;
          return null !== (Me = Pe[Ne]) && void 0 !== Me ? Me : ee(Ne)
        }))), [ee, Pe])
      }
  },
  12772: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye,
      g: () => Me,
      i: () => qe
    });
    const Me = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const qe = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(ee) {
          return !(ee - this.lastSendMs < 2e3) && (this.lastSendMs = ee, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      ye = (ee, Pe, Ne) => {
        if (!ee.startsWith("/")) return [];
        const Me = [];
        for (let qe = Pe.length - 1; qe >= 0 && Me.length < Ne; qe--) {
          const Ne = Pe[qe].trim();
          Ne.startsWith(ee) && Ne !== ee && !Me.includes(Ne) && Me.push(Ne)
        }
        return Me
      }
  },
  12887: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      e: () => le
    });
    var Me = Ne(23),
      qe = Ne(1818),
      ye = Ne(99);
    const Ye = {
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

    function te() {
      return (0, ye.isMobile)() && "function" === typeof navigator.vibrate
    }
    const le = new class {
      constructor(ee) {
        this.deps = ee, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ee, Pe) {
        var Ne;
        if (!this.deps.enabled()) return;
        const Me = Ye[ee],
          qe = null !== Pe && void 0 !== Pe ? Pe : Me.pattern;
        if (null === qe) return void console.warn("No vibration pattern for", ee);
        const ye = this.deps.now();
        ye - this.lastAnyAt < 40 && Me.priority < this.playingPriority || ye - (null !== (Ne = this.lastAt.get(ee)) && void 0 !== Ne ? Ne : -1 / 0) < Me.minGapMs || ye < this.playingUntil && Me.priority < this.playingPriority || (this.lastAt.set(ee, ye), this.lastAnyAt = ye, this.playingUntil = ye + qe.reduce(((ee, Pe) => ee + Pe), 0), this.playingPriority = Me.priority, this.deps.vibrate(qe))
      }
    }({
      vibrate: ee => {
        navigator.vibrate([...ee])
      },
      now: () => performance.now(),
      enabled: () => te() && Me.d.get("isTouchScreen") && Me.d.get("clientEscMenuOptions").vibration && !(0, qe.f)()
    })
  },
  12835: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      h: () => qe
    });
    let Me = null;

    function qe() {
      Me = performance.now()
    }

    function ye() {
      return Me
    }
  },
  7697: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me
    });
    const Me = {
      minTarget: 44,
      minFrequent: 60,
      minGap: 8,
      minText: 11,
      reachPx: 360
    }
  },
  12764: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return !ee.hidden && (Pe || !ee.isRewardedAd)
    }

    function qe(ee) {
      return "object" === typeof ee ? ee.option : ee
    }

    function ye(ee, Pe) {
      var Ne;
      if ("dropdown" === (null === (Ne = ee.userInput) || void 0 === Ne ? void 0 : Ne.type) && "object" === typeof ee.userInput.dropdownOptions[0]) {
        for (const Ne of ee.userInput.dropdownOptions)
          if (qe(Ne) === Pe) return "object" === typeof Ne ? Ne.cost : ee.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ee, "input:", Pe)
      }
      return ee.cost
    }

    function Ye(ee, Pe, Ne) {
      var Me;
      const qe = null !== (Me = Ne.excludedPlayers) && void 0 !== Me ? Me : [Pe];
      return ee.filter((ee => !qe.includes(ee)))
    }
    Ne.d(Pe, {
      c: () => ye,
      d: () => qe,
      h: () => Ye,
      j: () => Me
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);