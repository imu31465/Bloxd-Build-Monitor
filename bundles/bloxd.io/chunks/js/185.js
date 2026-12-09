export const id = 185;
export const ids = [185];
export const modules = {
  11267: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => we,
      C: () => ie,
      G: () => Ye,
      H: () => Ae,
      J: () => Se,
      N: () => he,
      R: () => re,
      b: () => Me,
      c: () => ae,
      f: () => fe,
      g: () => Re,
      j: () => pe,
      n: () => oe,
      q: () => ve,
      t: () => ne,
      x: () => me
    });
    var le = je(11262);
    const Me = 6,
      ae = 4,
      Re = ["HudMove-inventory", "HudLocked-inventory"];

    function ne(ee) {
      return ee.contains("TouchHotbar") && !ee.contains("TouchHotbarKeysAbove") && !Re.some((Qe => ee.contains(Qe)))
    }

    function Ye(ee) {
      let {
        left: Qe,
        right: je,
        height: le,
        rowTop: Re,
        besideBottom: ne,
        obstacles: Ye
      } = ee;
      const re = Ye.filter((ee => ee.left < je + Me && ee.right > Qe - Me));
      let oe = ne;
      for (let Me = 0; Me <= re.length; Me++) {
        const ee = re.filter((ee => ee.top < oe + ae && ee.bottom > oe - le - ae));
        if (0 === ee.length) break;
        oe = Math.min(...ee.map((ee => ee.top))) - ae
      }
      return oe === ne ? null : Math.ceil(Re - oe)
    }

    function re(ee) {
      let {
        start: Qe,
        end: je,
        width: le,
        zoneRight: ae
      } = ee;
      const Re = Math.max(0, Math.floor(je - Qe - le));
      return null === ae ? 0 : Math.min(Re, Math.max(0, Math.ceil(ae + Me - Qe)))
    }

    function oe(ee) {
      var Qe;
      const je = ee.querySelector(".JoystickZone"),
        le = null === je || void 0 === je ? void 0 : je.getBoundingClientRect();
      if (!je || !le || 0 === le.width) return null;
      const Me = null === (Qe = je.parentElement) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect();
      return Me && Me.width > 0 ? Math.min(le.right, Me.left + Me.width * Ke) : le.right
    }
    const Ke = .35;

    function ie(ee) {
      return Array.from(ee.children).filter((ee => !ee.classList.contains("HotBarRow")))
    }

    function Ae(ee, Qe, je, le) {
      let Me = ee;
      for (let ae = 0; ae < Qe.length; ae++) {
        const ee = je(Me),
          ae = Qe.filter((Qe => Qe.left < ee.right && Qe.right > ee.left && Qe.top < ee.bottom && Qe.bottom > ee.top));
        if (0 === ae.length) break;
        Me = le(Math.min(...ae.map((ee => ee.top))))
      }
      return Me
    }

    function we(ee) {
      return function(ee) {
        const Qe = [],
          je = (ee, le) => {
            const Me = ee.getBoundingClientRect();
            if (Me.width > 0 && Me.height > 0) Qe.push(ee);
            else if (le < 2)
              for (const Qe of Array.from(ee.children)) je(Qe, le + 1)
          };
        for (const le of ee) je(le, 0);
        return Qe
      }(ie(ee).flatMap((ee => ee.classList.contains("AuraBarWrapper") ? [] : ee.classList.contains("BottomScreenStatBarList") ? Array.from(ee.children) : [ee]))).filter((ee => !ee.matches(fe)))
    }
    const fe = "[data-over-keys]",
      Ne = 8;

    function Pe(ee, Qe, je) {
      const le = (ee.top + ee.bottom) / 2;
      let Me = ee.bottom;
      for (let Re = 0; Re <= Qe.length; Re++) {
        const je = Me - (ee.bottom - ee.top),
          ae = Qe.filter((Qe => Qe.left < ee.right && Qe.right > ee.left && Qe.top < Me + Ne && Qe.bottom > je));
        if (0 === ae.length) break;
        const Re = ae.reduce(((ee, Qe) => Qe.top < ee.top ? Qe : ee));
        if (Re.top < le && Re.bottom < ee.bottom) return 0;
        Me = Re.top - Ne
      }
      const ae = Math.ceil(ee.bottom - Me);
      return ee.top - ae < je ? 0 : ae
    }

    function me(ee) {
      const Qe = ee.querySelector(".BottomMiddleElements"),
        je = Qe ? Array.from(Qe.querySelectorAll(fe)) : [];
      if (0 === je.length || ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Me = Array.from(ee.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(le.e).filter((ee => null !== ee));
      for (const le of je) {
        const ee = le.getBoundingClientRect(),
          Qe = parseFloat(le.style.getPropertyValue("--over-keys-lift")) || 0,
          je = ee.width > 0 ? Pe({
            left: ee.left,
            top: ee.top + Qe,
            right: ee.right,
            bottom: ee.bottom + Qe
          }, Me, 0) : 0;
        je !== Qe && (0 === je ? le.style.removeProperty("--over-keys-lift") : le.style.setProperty("--over-keys-lift", `${je}px`))
      }
    }

    function pe(ee, Qe) {
      var je;
      const le = null === (je = ee.querySelector(":scope > .AuraBarWrapper")) || void 0 === je ? void 0 : je.getBoundingClientRect();
      return (le && le.height > 0 ? le.top : Qe) - ae
    }
    const ce = ".BottomScreenMessage, [data-passing-over-row]";

    function ve(ee, Qe, je, le, Me) {
      const ae = ee => ee.map((ee => ee.getBoundingClientRect())),
        Re = Ye({
          ...je,
          obstacles: ae(je.obstacles.filter((ee => !ee.matches(ce))))
        }),
        ne = Qe.ownerDocument.defaultView,
        re = `${null===ne||void 0===ne?void 0:ne.innerWidth}x${null===ne||void 0===ne?void 0:ne.innerHeight}:${le}:${Math.round(je.rowTop)}`,
        oe = ee.get(Qe),
        Ke = (null === oe || void 0 === oe ? void 0 : oe.at) === re ? (ie = oe.rise, Ae = Re, null === ie ? Ae : null === Ae ? ie : Math.max(ie, Ae)) : Re;
      var ie, Ae;
      const we = Ye({
        ...je,
        besideBottom: null === Ke ? je.besideBottom : je.rowTop - Ke,
        obstacles: ae(je.obstacles)
      });
      return Me && ee.set(Qe, {
        at: re,
        rise: Ke
      }), null !== we && void 0 !== we ? we : Ke
    }

    function Se(ee, Qe, je, le) {
      var Me;
      return (null === Qe || void 0 === Qe ? void 0 : Qe.shift) !== je.shift && ee.style.setProperty(le.shift, `${je.shift}px`), (null === Qe || void 0 === Qe ? void 0 : Qe.rise) !== je.rise && he(ee, le.riseClass, le.rise, je.rise), (null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.shift) && void 0 !== Me ? Me : 0) !== je.shift
    }

    function he(ee, Qe, je, le) {
      ee.classList.toggle(Qe, null !== le), null === le ? ee.style.removeProperty(je) : ee.style.setProperty(je, `${le}px`)
    }
  },
  11272: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye,
      h: () => oe
    });
    var le = je(11267);
    const Me = new WeakMap,
      ae = new WeakMap,
      Re = new WeakMap,
      ne = new WeakMap,
      Ye = "(orientation: portrait) and (max-width: 600px)";

    function re(ee, Qe) {
      const je = ee.getBoundingClientRect();
      if (0 === je.width) return null;
      const le = [je, ...Array.from(ee.children).filter((ee => !(ee => Qe.contains(ee.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(ee))).map((ee => ee.getBoundingClientRect())).filter((ee => ee.width > 0))];
      return {
        left: Math.min(...le.map((ee => ee.left))),
        top: Math.min(...le.map((ee => ee.top))),
        right: Math.max(...le.map((ee => ee.right))),
        bottom: Math.max(...le.map((ee => ee.bottom)))
      }
    }

    function oe(ee) {
      Ke(ee) && Ke(ee)
    }

    function Ke(ee) {
      var Qe, je, oe;
      const Ke = ee.documentElement.classList;
      if (!Ke.contains("TouchHotbar") || !Ke.contains("TouchHotbarKeysAbove") || le.g.some((ee => Ke.contains(ee))) || !1 !== (null === (Qe = ee.defaultView) || void 0 === Qe || null === (je = Qe.matchMedia) || void 0 === je ? void 0 : je.call(Qe, Ye).matches)) return !1;
      const ie = ee.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Ae = null === ie || void 0 === ie ? void 0 : ie.closest(".BottomMiddleElements"),
        we = null === ie || void 0 === ie ? void 0 : ie.parentElement,
        fe = null === we || void 0 === we ? void 0 : we.querySelector(".HotBarGameItemsContainer");
      if (!ie || !Ae || !we || !fe || Ae.classList.contains("TouchInventoryOpen") || ie.querySelector("[data-pressing]")) return !1;
      const Ne = re(ie, Ke),
        Pe = Re.get(Ae),
        me = {
          shift: 0,
          rise: null
        };
      let pe = 0;
      if (Ne) {
        var ce;
        const Qe = fe.getBoundingClientRect(),
          je = Ne.right - Ne.left,
          Re = Ne.bottom - Ne.top;
        me.shift = (0, le.R)({
          start: Qe.left,
          end: Qe.right,
          width: je,
          zoneRight: (0, le.n)(ee)
        });
        const ne = we.getBoundingClientRect().top,
          Ye = (0, le.j)(Ae, ne),
          re = (0, le.B)(Ae).filter((ee => !ee.classList.contains("BottomScreenMessage"))),
          oe = (null !== (ce = null === Pe || void 0 === Pe ? void 0 : Pe.shift) && void 0 !== ce ? ce : 0) === me.shift,
          ie = (ee, Me) => {
            const ae = Qe.left + Me;
            return (0, le.q)(ee, Ae, {
              left: ae,
              right: ae + je,
              height: Re,
              rowTop: ne,
              besideBottom: Ye,
              obstacles: re
            }, `${Math.round(Qe.left)}+${Me}:${Math.round(je)}x${Math.round(Re)}`, oe)
          };
        if (me.rise = ie(Me, me.shift), 0 !== me.shift && (Ke.contains("HudMove-shop") || Ke.contains("HudMove-bag"))) {
          const ee = ee => null === ee ? Ye : ne - ee;
          pe = Math.round(ee(ie(ae, 0)) - ee(me.rise))
        }
      }
      return Re.set(Ae, me), (null !== (oe = ne.get(Ae)) && void 0 !== oe ? oe : 0) !== pe && (0 === pe ? Ae.style.removeProperty("--touch-keys-above-moved-drop") : Ae.style.setProperty("--touch-keys-above-moved-drop", `${pe}px`), ne.set(Ae, pe)), (0, le.J)(Ae, Pe, me, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11253: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Fe,
      h: () => Le
    });
    var le = je(69),
      Me = je(28),
      ae = je(11239),
      Re = je(4005),
      ne = je(11262),
      Ye = je(5546),
      re = je(1329),
      oe = je(11267),
      Ke = je(11272);
    const ie = 8,
      Ae = 10,
      we = 6.5;

    function fe(ee) {
      var Qe, je, le, Me;
      const ae = ee.querySelector(".BottomMiddleElements"),
        Re = null === ae || void 0 === ae || null === (Qe = ae.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect();
      if (!ae || !Re || 0 === Re.width || ae.classList.contains("TouchInventoryOpen")) return;
      const Ye = null === (je = ae.querySelector(":scope > .AuraBarWrapper")) || void 0 === je ? void 0 : je.getBoundingClientRect(),
        re = parseFloat(null !== (le = null === (Me = ee.defaultView) || void 0 === Me ? void 0 : Me.getComputedStyle(ee.documentElement).fontSize) && void 0 !== le ? le : "") || 16,
        Ke = [...(0, oe.B)(ae), ...Array.from(ae.querySelectorAll(oe.f)), ...Array.from(ae.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((ee => ee.classList.contains("TouchInventoryKey") ? (0, ne.e)(ee) : ee.getBoundingClientRect())).filter((ee => null !== ee && ee.right > ee.left && ee.bottom > ee.top)),
        fe = Ye && Ye.height > 0 ? null : function(ee) {
          let {
            slotsLeft: Qe,
            slotsRight: je,
            slotsTop: le,
            reach: Me,
            minRoom: ae,
            boxes: Re
          } = ee, ne = je + ie;
          for (const re of Re) re.left < je && re.right > Qe && re.top < le && re.bottom > le - Me && (ne = Math.min(ne, re.left));
          const Ye = Math.floor(ne - ie - Qe);
          return Ye >= ae ? Ye : null
        }({
          slotsLeft: Re.left,
          slotsRight: Re.right,
          slotsTop: Re.top,
          reach: we * re,
          minRoom: Ae * re,
          boxes: Ke
        }),
        Ne = null === fe ? "" : `${fe}px`;
      ae.style.getPropertyValue("--selected-name-room") !== Ne && (0, oe.N)(ae, "NameOverSlots", "--selected-name-room", fe)
    }
    var Ne = je(11278);

    function Pe(ee) {
      var Qe, je, le, Me;
      let ae = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qe => (0, oe.G)({
        ...ee,
        ...Qe
      });
      if (ee.shopMoved) {
        const Qe = (0, oe.R)({
            start: ee.slotsLeft,
            end: ee.slotsRight,
            width: ee.width,
            zoneRight: ee.zoneRight
          }),
          je = ee.slotsLeft + Qe;
        return {
          overSlots: !0,
          shift: Qe,
          rise: ae({
            overSlots: !0,
            left: je,
            right: je + ee.width,
            height: ee.height,
            besideBottom: ee.besideBottom
          })
        }
      }
      const Re = null !== (Qe = ee.endLift) && void 0 !== Qe ? Qe : 0,
        ne = Math.min(null !== (je = ee.roomWidth) && void 0 !== je ? je : ee.width, ee.width),
        Ye = Math.min(null !== (le = ee.roomHeight) && void 0 !== le ? le : ee.height, ee.height),
        re = Re > 0 || ne !== ee.width || Ye !== ee.height,
        Ke = {
          overSlots: !1,
          left: ee.endRight - ne,
          right: ee.endRight,
          height: Ye,
          besideBottom: ee.endBottom,
          judge: re
        },
        ie = function(ee, Qe, je, le) {
          const Me = oe.b;
          return ce(ee, Qe, je, le, ee.touchKeys, Me, (ee => ({
            left: Qe.left - Me,
            top: ee - Qe.height - Me,
            right: Qe.right + Me,
            bottom: ee + Me
          })))
        }(ee, Ke, ae(Ke), ae);
      if (!re) return {
        overSlots: !1,
        shift: 0,
        rise: me(ee, pe(ee, Ke, ie, ae))
      };
      const Ae = ee.endBottom - Re,
        we = null === ie ? Ae : Math.min(Ae, ee.rowTop - ie),
        fe = {
          overSlots: !1,
          left: ee.endRight - ee.width,
          right: ee.endRight,
          height: ee.height,
          besideBottom: we
        },
        Ne = we === Ae ? ae(fe) : null !== (Me = ae(fe)) && void 0 !== Me ? Me : Math.ceil(ee.rowTop - we);
      return {
        overSlots: !1,
        shift: 0,
        rise: me(ee, pe(ee, fe, Ne, ae))
      }
    }

    function me(ee, Qe) {
      return null === Qe ? null : Math.min(Qe, Math.max(0, Math.floor(ee.rowTop - ee.height)))
    }

    function pe(ee, Qe, je, le) {
      var Me;
      const ae = Qe.right - Math.max(ee.width, ve);
      return ce(ee, Qe, je, le, null !== (Me = ee.keyFaces) && void 0 !== Me ? Me : [], oe.c, (je => ({
        left: ae,
        top: je - Math.max(ee.height, ve),
        right: Qe.right,
        bottom: je
      })))
    }

    function ce(ee, Qe, je, le, Me, ae, Re) {
      return (0, oe.H)(je, Me, (je => Re(null === je ? Qe.besideBottom : ee.rowTop - je)), (je => {
        var Me;
        const Re = je - ae;
        return null !== (Me = le({
          ...Qe,
          besideBottom: Re,
          judge: !0
        })) && void 0 !== Me ? Me : Math.ceil(ee.rowTop - Re)
      }))
    }
    const ve = 36,
      Se = 6,
      he = new WeakMap,
      Ge = new WeakMap;

    function Fe(ee) {
      ge(ee) && ge(ee), (0, Ke.h)(ee), (0, Ne.c)(ee), (0, oe.x)(ee), fe(ee)
    }

    function ge(ee) {
      var Qe, je, le;
      const Me = ee.documentElement.classList;
      if (!(0, oe.t)(Me) || Me.contains("HudMove-shop") && (null === (Qe = ee.defaultView) || void 0 === Qe || null === (je = Qe.matchMedia) || void 0 === je || !je.call(Qe, re.d).matches)) return !1;
      const ae = ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Re = null === ae || void 0 === ae ? void 0 : ae.parentElement,
        ne = null === ae || void 0 === ae ? void 0 : ae.closest(".BottomMiddleElements"),
        Ye = null === ne || void 0 === ne ? void 0 : ne.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!ae || !Re || !ne || !Ye || ne.classList.contains("TouchInventoryOpen")) return !1;
      const Ke = ae.getBoundingClientRect(),
        ie = function(ee, Qe) {
          var je;
          const le = Qe.querySelector(".BagKey");
          if (ee.documentElement.classList.contains("TouchHotbarHasBag") && le) {
            const ee = Qe.getBoundingClientRect(),
              je = le.offsetHeight,
              Me = Math.max(0, le.getBoundingClientRect().height - je);
            return je > 0 ? {
              right: ee.right,
              bottom: ee.bottom - je - Se,
              lift: Me
            } : null
          }
          const Me = ee.querySelector(".HotBarContainer.Touch .HotBarArrow.Next"),
            ae = null === Me || void 0 === Me || null === (je = Me.querySelector(":scope > .UiItemIcon")) || void 0 === je ? void 0 : je.getBoundingClientRect();
          return Me && ae && ae.height > 0 ? {
            right: Me.getBoundingClientRect().right,
            bottom: ae.top - Se,
            lift: 0
          } : null
        }(ee, Re);
      if (0 === Ke.width || null === ie) return !1;
      const Ae = Ye.getBoundingClientRect(),
        we = Re.getBoundingClientRect().top,
        fe = he.get(ne),
        Ne = (0, oe.B)(ne),
        me = Pe({
          slotsLeft: Ae.left,
          slotsRight: Ae.right,
          width: Ke.width,
          height: Ke.height,
          roomWidth: ae.offsetWidth || Ke.width,
          roomHeight: ae.offsetHeight || Ke.height,
          zoneRight: (0, oe.n)(ee),
          rowTop: we,
          besideBottom: (0, oe.j)(ne, we),
          obstacles: [],
          endRight: ie.right,
          endBottom: ie.bottom,
          endLift: ie.lift,
          touchKeys: ze(ee),
          keyFaces: te(ee),
          shopMoved: Me.contains("HudMove-shop")
        }, (ee => {
          var Qe;
          const {
            overSlots: je,
            judge: le = !1
          } = ee, Me = Math.round(ee.left - Ae.left);
          return (0, oe.q)(Ge, ne, {
            ...ee,
            rowTop: we,
            obstacles: Ne
          }, `${je?`slots ${Me}`:`end ${Math.round(ie.bottom-ee.besideBottom)}`}:${Math.round(ee.right-ee.left)}x${Math.round(ee.height)}`, !le && (null !== (Qe = null === fe || void 0 === fe ? void 0 : fe.overSlots) && void 0 !== Qe && Qe) === je && (!je || (null === fe || void 0 === fe ? void 0 : fe.shift) === Me))
        }));
      he.set(ne, me), (null === fe || void 0 === fe ? void 0 : fe.overSlots) !== me.overSlots && ne.classList.toggle("ShopOverSlots", me.overSlots);
      return (0, oe.J)(ne, fe, me, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (le = null === fe || void 0 === fe ? void 0 : fe.overSlots) && void 0 !== le && le) !== me.overSlots
    }

    function te(ee) {
      return Array.from(ee.querySelectorAll(Be)).flatMap((ee => {
        const Qe = ee.firstElementChild ? (0, ne.c)(ee) : null;
        return Qe && Qe.right > Qe.left && Qe.bottom > Qe.top ? [Qe] : []
      }))
    }
    const Be = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function ze(ee) {
      return Array.from(ee.querySelectorAll(Be)).flatMap((ee => {
        const Qe = ee.getBoundingClientRect();
        return Qe.width > 0 && Qe.height > 0 ? [(0, ae.h)(Qe)] : []
      }))
    }

    function Le(ee, Qe, je) {
      (0, le.useLayoutEffect)((() => {
        var Qe;
        const le = null === (Qe = ee.current) || void 0 === Qe ? void 0 : Qe.closest(".BottomMiddleElements");
        if (!le || je) return;
        const ae = new ResizeObserver((() => {
          we(!1)
        }));
        let ne = "";
        const re = new MutationObserver((ee => {
            const Qe = (0, Ne.g)(ee[0].target);
            Qe !== ne && (ne = Qe, we(!1))
          })),
          Ke = () => {
            ae.disconnect(), re.disconnect();
            const ee = document.querySelector(".JoystickZone"),
              Qe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".Joystick");
            Qe && (ne = (0, Ne.g)(Qe), re.observe(Qe, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const je of [ee, document.querySelector(".BottomRightElements"), le, le.querySelector(".HotBarGameItemsContainer"), ...(0, oe.B)(le), ...le.querySelectorAll(oe.f)]) je && ae.observe(je)
          };
        let ie = null,
          Ae = !1;
        const we = ee => {
            Ae ||= ee, ie ??= requestAnimationFrame((() => {
              ie = null, Ae && (Ae = !1, Ke()), Fe(document)
            }))
          },
          fe = new MutationObserver((() => {
            we(!0)
          }));
        fe.observe(le, {
          childList: !0
        });
        for (const ee of (0, oe.C)(le)) fe.observe(ee, {
          childList: !0,
          subtree: !0
        });
        Fe(document), Ke();
        const Pe = () => {
            we(!0)
          },
          me = [(0, Me.k)(Re.e, Pe), (0, Me.k)(Ye.d, Pe)],
          pe = new MutationObserver((() => {
            we(!1)
          }));
        return ee.current && pe.observe(ee.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          pe.disconnect(), null !== ie && cancelAnimationFrame(ie), ae.disconnect(), re.disconnect(), fe.disconnect();
          for (const ee of me) ee()
        }
      }), [ee, Qe, je])
    }
  },
  11278: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => fe,
      g: () => we
    });
    var le = je(11239),
      Me = je(11267),
      ae = je(11272),
      Re = je(5986);
    const ne = 36;

    function Ye(ee, Qe, je, ae) {
      var Re, ne;
      let Ye = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Me.b;
      if (!Qe) return {
        x: 0,
        y: 0
      };
      const re = {
        left: Qe.left - Ye,
        top: Qe.top - Ye,
        right: Qe.right + Ye,
        bottom: Qe.bottom + Ye
      };
      if (!(0, le.o)(ee, re, 0)) return {
        x: 0,
        y: 0
      };
      const oe = [{
          x: 0,
          y: re.top - ee.bottom
        }, {
          x: 0,
          y: re.bottom - ee.top
        }, {
          x: re.left - ee.right,
          y: 0
        }, {
          x: re.right - ee.left,
          y: 0
        }].sort(((ee, Qe) => Math.abs(ee.x) + Math.abs(ee.y) - (Math.abs(Qe.x) + Math.abs(Qe.y)))),
        Ke = Qe => ({
          left: ee.left + Qe.x,
          top: ee.top + Qe.y,
          right: ee.right + Qe.x,
          bottom: ee.bottom + Qe.y
        }),
        ie = ee => {
          const Qe = Ke(ee);
          return Qe.left >= je.left && Qe.top >= je.top && Qe.right <= je.right && Qe.bottom <= je.bottom
        },
        Ae = null !== (Re = null !== (ne = oe.find((ee => ie(ee) && (ee => !ae.some((Qe => (0, le.o)(Ke(ee), Qe, 0))))(ee)))) && void 0 !== ne ? ne : oe.find(ie)) && void 0 !== Re ? Re : oe[0];
      return {
        x: Math.round(Ae.x),
        y: Math.round(Ae.y)
      }
    }

    function re(ee, Qe, je, ae) {
      let Re = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Me.b;
      if (!Qe || !(0, le.o)(ee, {
          left: Qe.left - Re,
          top: Qe.top - Re,
          right: Qe.right + Re,
          bottom: Qe.bottom + Re
        }, 0)) return {
        x: 0,
        y: 0
      };
      const ne = (0, Me.H)(Math.floor(Qe.top - Re - ee.bottom), ae, (Qe => ({
        left: ee.left,
        top: ee.top + Qe,
        right: ee.right,
        bottom: ee.bottom + Qe
      })), (Qe => Math.floor(Qe - Re - ee.bottom)));
      return ee.top + ne >= je.top ? {
        x: 0,
        y: ne
      } : {
        x: 0,
        y: 0
      }
    }
    const oe = new WeakMap,
      Ke = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function ie(ee, Qe) {
      var je;
      const le = `${Qe.x},${Qe.y}`;
      if ((null !== (je = oe.get(ee)) && void 0 !== je ? je : "0,0") !== le) {
        oe.set(ee, le);
        for (const [je, Me] of [
            [Ke[0], 0 === Qe.x ? "" : `${Qe.x}px`],
            [Ke[1], 0 === Qe.y ? "" : `${Qe.y}px`],
            [Ke[2], "0,0" === le ? "" : "1"]
          ]) "" === Me ? ee.style.removeProperty(je) : ee.style.setProperty(je, Me)
      }
    }
    const Ae = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".HotBarContainer.Touch .HotBarArrow", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function we(ee) {
      const {
        classList: Qe,
        style: je
      } = ee, le = Qe.contains("Resting") || Qe.contains("AutorunHome");
      return [Qe.contains("Resting"), le, je.display, je.width, le ? je.transform : "" !== je.transform].join("|")
    }

    function fe(ee) {
      var Qe;
      const je = ee.documentElement.classList,
        le = ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        oe = null === le || void 0 === le ? void 0 : le.closest(".BottomMiddleElements"),
        Ke = null !== oe && void 0 !== oe ? oe : ee.querySelector(".BottomMiddleElements"),
        we = ee.defaultView,
        fe = (0, Me.t)(je) && !je.contains("HudMove-shop");
      if (!le || !oe || !we || !je.contains("TouchHotbar") || !fe && (!je.contains("TouchHotbarKeysAbove") || !0 !== (null === (Qe = we.matchMedia) || void 0 === Qe ? void 0 : Qe.call(we, ae.e).matches)) || "hidden" === getComputedStyle(le).visibility) return void(Ke && ie(Ke, {
        x: 0,
        y: 0
      }));
      if (le.closest(".InventoryOpen") || ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Ne = function(ee, Qe) {
        const je = ee.querySelector(".JoystickZone .Joystick"),
          le = null === je || void 0 === je ? void 0 : je.closest(".JoystickZone");
        if (!je || !le) return null;
        const Me = je.classList.contains("Resting"),
          ae = Me && ee.documentElement.classList.contains(Re.c),
          ne = function(ee) {
            let {
              resting: Qe,
              shown: je,
              placed: le
            } = ee;
            return Qe ? je ? "drawn" : "none" : je ? le ? "hold" : "drawn" : "placeholder"
          }({
            resting: Me || je.classList.contains("AutorunHome"),
            shown: !ae && "none" !== Qe.getComputedStyle(je).display,
            placed: "" !== je.style.transform
          });
        if ("hold" === ne || "none" === ne) return "hold" === ne ? "hold" : null;
        const Ye = le.getBoundingClientRect();
        if (0 === Ye.width || 0 === Ye.height) return null;
        const re = "drawn" === ne && (Me || je.classList.contains("AutorunHome")) ? function(ee, Qe) {
          const je = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(ee.style.transform),
            le = parseFloat(ee.style.width);
          if (!je || !(le > 0)) return null;
          const Me = Qe.left + Number(je[1]),
            ae = Qe.top + Number(je[2]);
          return {
            left: Me,
            top: ae,
            right: Me + le,
            bottom: ae + le
          }
        }(je, Ye) : null;
        if (re) return re;
        if ("drawn" === ne) {
          var oe;
          const ee = (null !== (oe = je.querySelector(".JoystickBase")) && void 0 !== oe ? oe : je).getBoundingClientRect();
          return ee.width > 0 ? {
            left: ee.left,
            top: ee.top,
            right: ee.right,
            bottom: ee.bottom
          } : null
        }
        const Ke = parseFloat(je.style.width);
        if (!(Ke > 0)) return null;
        const ie = Ye.left + .15 * Qe.innerWidth,
          Ae = Ye.top + .5 * Qe.innerHeight;
        return {
          left: ie,
          top: Ae,
          right: ie + Ke,
          bottom: Ae + Ke
        }
      }(ee, we);
      if ("hold" === Ne) return;
      ie(oe, {
        x: 0,
        y: 0
      });
      const Pe = le.getBoundingClientRect();
      if (0 === Pe.width) return;
      const me = {
          left: Math.min(Pe.left, Pe.right - ne),
          top: Math.min(Pe.top, Pe.bottom - ne),
          right: Pe.right,
          bottom: Pe.bottom
        },
        pe = ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        ce = pe && "hidden" !== getComputedStyle(pe).visibility ? pe.getBoundingClientRect() : null,
        ve = ce && ce.width > 0 && ce.height > 0 ? [{
          left: ce.left,
          top: Math.min(ce.top, ce.bottom - ne),
          right: Math.max(ce.right, ce.left + ne),
          bottom: ce.bottom
        }] : [],
        Se = fe ? (0, Me.B)(oe) : [],
        he = ve.concat(Array.from(ee.querySelectorAll(Ae)).concat(Se).flatMap((ee => {
          const Qe = ee.getBoundingClientRect();
          return Qe.width > 0 && Qe.height > 0 ? [{
            left: Qe.left,
            top: Qe.top,
            right: Qe.right,
            bottom: Qe.bottom
          }] : []
        })));
      ie(oe, (fe ? re : Ye)(me, Ne, {
        left: 0,
        top: 0,
        right: we.innerWidth,
        bottom: we.innerHeight
      }, he))
    }
  },
  11262: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ie,
      e: () => Ke,
      g: () => fe
    });
    var le = je(69),
      Me = je(28),
      ae = je(11239),
      Re = je(4005),
      ne = je(11249),
      Ye = je(11241),
      re = je(5546);

    function oe(ee) {
      const Qe = ee.getBoundingClientRect();
      return Qe.width > 0 && Qe.height > 0 ? (0, ae.h)(Qe) : null
    }

    function Ke(ee) {
      if (ee.classList.contains("TouchInventoryKey") && ee.classList.contains("Hidden")) return null;
      const Qe = ee.ownerDocument.documentElement.classList,
        je = ee.classList.contains("ShopKey") ? "HudHide-shop" : ee.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== je && (Qe.contains(je) || Qe.contains("HudHide-inventory")) ? null : oe(ee)
    }

    function ie(ee) {
      const Qe = oe(ee),
        je = ee.firstElementChild;
      if (null === Qe) return null;
      const {
        x: le,
        y: Me
      } = (0, ae.c)(Qe), Re = je.offsetWidth / 2, ne = je.offsetHeight / 2;
      return {
        left: le - Re,
        top: Me - ne,
        right: le + Re,
        bottom: Me + ne
      }
    }
    const Ae = `.TouchInventoryKey, .TouchSprintKey, ${Re.b}`;

    function we(ee, Qe) {
      const je = Qe.map((Qe => {
        const je = ee.ownerDocument.createElement("div");
        return je.className = `TouchSlotProbe TouchSlot${Qe}`, {
          slot: Qe,
          probe: je
        }
      }));
      ee.append(...je.map((ee => {
        let {
          probe: Qe
        } = ee;
        return Qe
      })));
      try {
        const le = je.map((ee => {
          let {
            slot: Qe,
            probe: je
          } = ee;
          return {
            slot: Qe,
            face: oe(je)
          }
        }));
        if (le.every((ee => {
            let {
              face: Qe
            } = ee;
            return null === Qe
          }))) return null;
        const Me = [...ee.querySelectorAll(":scope > .TouchKeyHit")].filter((ee => ee.classList.contains("BoostKey") || !Qe.some((Qe => ee.classList.contains(`TouchSlot${Qe}`))))).map(ie),
          Re = [...ee.ownerDocument.querySelectorAll(Ae)].map(Ke);
        return function(ee, Qe) {
          const je = [...Qe],
            le = [],
            Me = [];
          for (const {
              face: ne,
              slot: re
            }
            of ee) null !== ne && (je.some((ee => (0, ae.o)(ne, ee, Ye.e))) ? Me.push(re) : (le.push(re), je.push(ne)));
          const Re = [...le, ...Me];
          return ee.map((ee => {
            let {
              slot: Qe,
              face: je
            } = ee;
            return null === je ? Qe : Re.shift()
          }))
        }(le, [...Me, ...Re].filter((ee => null !== ee)))
      } finally {
        for (const {
            probe: ee
          }
          of je) ee.remove()
      }
    }

    function fe(ee, Qe) {
      const [je, ae] = (0, le.useState)((() => (0, ne.o)(ee)));
      return (0, le.useLayoutEffect)((() => {
        var je;
        const le = Qe.current;
        if (!le) return;
        const Ye = (0, ne.o)(ee),
          oe = () => {
            const ee = we(le, Ye);
            ae((Qe => {
              const je = null !== ee && void 0 !== ee ? ee : Qe.length === Ye.length ? Qe : Ye;
              return je.join() === Qe.join() ? Qe : je
            }))
          };
        oe(), window.addEventListener("resize", oe);
        const Ke = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(oe);
        null === Ke || void 0 === Ke || Ke.observe(null !== (je = le.closest(".BottomRightElements")) && void 0 !== je ? je : le);
        const ie = [(0, Me.k)(Re.e, oe), (0, Me.k)(re.d, oe), (0, Me.k)(Re.p, oe)];
        return () => {
          window.removeEventListener("resize", oe), null === Ke || void 0 === Ke || Ke.disconnect();
          for (const ee of ie) ee()
        }
      }), [ee, Qe]), je.length === (0, ne.o)(ee).length ? je : (0, ne.o)(ee)
    }
  },
  11239: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => Ye,
      D: () => ie,
      F: () => re,
      H: () => we,
      L: () => ae,
      c: () => Me,
      g: () => ne,
      h: () => le,
      k: () => fe,
      o: () => Ae,
      p: () => oe,
      t: () => Re,
      v: () => Ne,
      y: () => Ke
    });
    const le = ee => ({
      left: ee.left,
      top: ee.top,
      right: ee.right,
      bottom: ee.bottom
    });

    function Me(ee) {
      return {
        x: (ee.left + ee.right) / 2,
        y: (ee.top + ee.bottom) / 2
      }
    }

    function ae(ee) {
      return 0 === ee.length ? null : ee.reduce(((ee, Qe) => ({
        left: Math.min(ee.left, Qe.left),
        top: Math.min(ee.top, Qe.top),
        right: Math.max(ee.right, Qe.right),
        bottom: Math.max(ee.bottom, Qe.bottom)
      })))
    }

    function Re(ee, Qe) {
      const je = Math.max(0, (Qe - (ee.right - ee.left)) / 2),
        le = Math.max(0, (Qe - (ee.bottom - ee.top)) / 2);
      return {
        left: ee.left - je,
        top: ee.top - le,
        right: ee.right + je,
        bottom: ee.bottom + le
      }
    }

    function ne(ee, Qe) {
      return Qe.x >= ee.left && Qe.x <= ee.right && Qe.y >= ee.top && Qe.y <= ee.bottom
    }

    function Ye(ee, Qe, je) {
      let le = null,
        ae = 1 / 0;
      for (const {
          id: Me,
          box: Re
        }
        of Qe) {
        const Qe = (Re.right - Re.left) * (Re.bottom - Re.top);
        ne(Re, ee) && Qe < ae && (ae = Qe, le = Me)
      }
      if (null !== le) return le;
      let Ye = 1 / 0;
      for (const {
          id: re,
          box: oe
        }
        of Qe) {
        if (!ne(Re(oe, je), ee)) continue;
        const Qe = Me(oe),
          ae = Math.hypot(ee.x - Qe.x, ee.y - Qe.y);
        ae < Ye && (Ye = ae, le = re)
      }
      return le
    }

    function re(ee, Qe, je) {
      return {
        left: je.left,
        top: je.top,
        right: ee - je.right,
        bottom: Qe - je.bottom
      }
    }

    function oe(ee, Qe, je, le) {
      const Me = (ee, Qe, je) => Math.max(Math.min(Qe, 0), Math.min(Math.max(je, 0), ee));
      return {
        x: Me(Qe, le.left - ee.left, le.right - ee.right),
        y: Me(je, le.top - ee.top, le.bottom - ee.bottom)
      }
    }

    function Ke(ee, Qe, je, le, Me) {
      const ae = ee.dx * le + Qe,
        Re = ee.dy * Me + je,
        ne = ee => Math.max(-1, Math.min(1, ee));
      return {
        dx: ne(ae / le),
        dy: ne(Re / Me)
      }
    }

    function ie(ee, Qe, je, le) {
      return Qe <= 0 || je <= 0 ? 1 : Math.max(.05, Math.min(1, ee / Qe, le / je))
    }

    function Ae(ee, Qe, je) {
      return Math.min(ee.right, Qe.right) - Math.max(ee.left, Qe.left) > je && Math.min(ee.bottom, Qe.bottom) - Math.max(ee.top, Qe.top) > je
    }

    function we(ee, Qe) {
      const je = (ee, Qe, je, le) => Qe - ee > le - je ? je - ee > Qe - le ? le - Qe : je - ee : ee < je ? je - ee : Qe > le ? le - Qe : 0;
      return {
        x: je(ee.left, ee.right, Qe.left, Qe.right),
        y: je(ee.top, ee.bottom, Qe.top, Qe.bottom)
      }
    }

    function fe(ee, Qe, je) {
      return Ae(ee, {
        left: 0,
        top: 0,
        right: Qe,
        bottom: je
      }, 0)
    }

    function Ne(ee, Qe) {
      let {
        avoid: je = null,
        bounds: le = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, Me = 0, ae = 1 / 0;
      return ee.forEach(((ee, Re) => {
        const ne = Qe.filter((Qe => Ae(ee, Qe, 0))).length,
          Ye = null !== le && (ee.left < le.left || ee.top < le.top || ee.right > le.right || ee.bottom > le.bottom),
          re = ne + (je && Ae(ee, je, 0) ? 1e3 : 0) + (Ye ? 1e6 : 0);
        re < ae && (Me = Re, ae = re)
      })), Me
    }
  },
  11232: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => ve,
      F: () => re,
      J: () => Ae,
      N: () => ie,
      O: () => Ke,
      e: () => ne,
      f: () => ce,
      h: () => pe,
      l: () => me,
      p: () => Ye,
      r: () => we,
      u: () => oe,
      y: () => Se
    });
    var le = je(11239),
      Me = je(3940);
    const ae = {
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
        ...Object.fromEntries(Me.G.map((ee => [ee, "menu"])))
      },
      Re = ee => Me.z.filter((Qe => ae[Qe] === ee)),
      ne = new Set(Re("cluster")),
      Ye = new Set(Re("inventory")),
      re = ee => "inventory" === ee || Ye.has(ee),
      oe = ee => {
        const Qe = ae[ee];
        return void 0 === Qe ? [] : [Qe, ...oe(Qe)]
      },
      Ke = ee => [ee, ...oe(ee)],
      ie = (ee, Qe, je) => "bag" === ee && Qe ? je("inventory") ? ["inventory"] : je("shop") ? [ee, "shop"] : [ee] : [ee],
      Ae = (ee, Qe, je, Me) => {
        const ae = ee => {
          const ae = Qe[ee],
            {
              x: Re,
              y: ne
            } = ae && Me(ee) ? (0, le.H)(ae, je) : {
              x: 0,
              y: 0
            };
          return ae && {
            left: ae.left + Re,
            top: ae.top + ne,
            right: ae.right + Re,
            bottom: ae.bottom + ne
          }
        };
        return ee.flatMap((ee => {
          const Re = Qe[ee];
          if ("inventory" !== ee || !Re || Re.right - Re.left <= je.right - je.left && Re.bottom - Re.top <= je.bottom - je.top) return [ee];
          const [ne, Ye] = [ae("shop"), ae("bag")];
          return ne && Ye && !(0, le.o)(ne, Ye, 0) ? ["shop", "bag"].filter(Me) : [ee]
        }))
      },
      we = new Map([
        ["cluster", ne],
        ["inventory", Ye]
      ]),
      fe = ["cluster"],
      Ne = [...fe, ...Me.z.filter((ee => !fe.includes(ee) && !ae[ee]))],
      Pe = ee => [ee, ...Re(ee).flatMap(Pe)],
      me = Ne.flatMap(Pe).map((ee => ({
        id: ee,
        label: `hudLayout:${ee}`,
        ...Me.x[ee],
        parent: ae[ee]
      }))),
      pe = Object.fromEntries(me.map((ee => [ee.id, ee]))),
      ce = "data-hud-el";

    function ve(ee, Qe, je, le) {
      const Me = je(function(ee, Qe) {
          return "attack" !== ee || Qe ? pe[ee].label : "hudLayout:attackContext"
        }(ee, Qe)),
        ae = le[ee];
      return ae ? je("hudLayout:slotWithKey", {
        slot: Me,
        key: ae
      }) : Me
    }

    function Se(ee, Qe, je, le) {
      return ee.map((ee => ve(ee, Qe, je, le))).join(", ")
    }
  },
  11249: (ee, Qe, je) => {
    je.d(Qe, {
      B: () => Ye,
      d: () => ne,
      h: () => ae,
      l: () => Me,
      o: () => Re,
      s: () => ie,
      v: () => re,
      w: () => Ke,
      z: () => oe
    });
    var le = je(3940);
    const Me = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      ae = {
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

    function Re(ee) {
      return ee ? ["X"] : ["P", "X"]
    }
    const ne = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: le.G,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function Ye(ee, Qe, je) {
      const le = ee.querySelector(".InGameUi .TouchComponentsButtons");
      if (!le) return ne;
      const ae = {},
        Re = {};
      for (const ne of Me) {
        const ee = le.querySelector(`.TouchSlot${ne} > .TouchKey`);
        if (ee) {
          var Ye, re;
          ae[ne] = ee.cloneNode(!0);
          const Qe = (null !== (Ye = null === (re = ee.querySelector(".TouchKeyLabel")) || void 0 === re ? void 0 : re.textContent) && void 0 !== Ye ? Ye : "").split(/\s+/).filter((ee => !/[\d\xd7]/.test(ee))).join(" ");
          Qe && (Re[ne] = Qe)
        }
      }
      const oe = Qe => {
          const je = ee.querySelector(`.InGameUi ${Qe}`);
          return null !== je && !je.classList.contains("Hidden")
        },
        Ke = [...ee.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ee => ee.cloneNode(!0)));
      return {
        faces: Object.keys(ae).length > 0 ? ae : null,
        names: Re,
        shop: oe(".TouchInventoryKey.ShopKey"),
        bag: oe(".TouchInventoryKey.BagKey"),
        sprint: oe(".TouchSprintHit"),
        items: Ke.length > 0 ? Ke : null,
        rowIcons: Qe,
        pinnedIcons: je
      }
    }

    function re(ee, Qe) {
      const {
        faces: je
      } = ee;
      return null === je || Me.some((ee => ae[ee] === Qe && void 0 !== je[ee]))
    }

    function oe(ee, Qe) {
      const je = {};
      for (const le of [...Re(Qe), "G"]) {
        const Qe = ee.names[le];
        Qe && (je[ae[le]] = Qe)
      }
      return je
    }

    function Ke(ee, Qe) {
      const {
        faces: je
      } = ee;
      if (null === je) return [];
      const le = new Set(Object.keys(je).map((ee => ae[ee])));
      return Re(Qe).filter((ee => !le.has(ae[ee])))
    }

    function ie(ee, Qe) {
      ee.replaceChildren(...[...Qe.childNodes].map((ee => ee.cloneNode(!0))))
    }
  },
  11241: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne,
      f: () => oe
    });
    var le = je(11239),
      Me = je(11232),
      ae = je(3940),
      Re = je(3994);
    const ne = 2,
      Ye = new Set(["effects"]),
      re = (ee, Qe, je) => {
        const le = (0, Me.u)(Qe).includes(ee) ? ee : (0, Me.u)(ee).includes(Qe) ? Qe : null;
        if (null === le || "joystick" === le || "chat" === le) return !1;
        const ne = le === ee ? Qe : ee;
        if ("menu" === le) return (0, Re.y)(ne, je.hudElements[ne]);
        if ("hotbar" !== le || !(0, Me.F)(ne)) return !0;
        if ((0, ae.L)(je.hudElements[ne]) || (0, ae.L)(je.hudElements.inventory)) return !1;
        return !(je.hudLocked.includes(ne) || je.hudLocked.includes("inventory")) || (0, ae.J)(je.hudElements.hotbar)
      };

    function oe(ee, Qe, je, oe) {
      const Ke = ee => (0, Me.O)(ee).some((ee => (0, ae.w)(je.hudElements, ee) || (0, Re.w)(ee, je, oe)));
      if (Ke(ee) || Ye.has(ee)) return [];
      const ie = ee => {
          var Qe, le;
          return "shop" === ee && 1 !== (null !== (Qe = null === (le = je.hudElements.bag) || void 0 === le ? void 0 : le[2]) && void 0 !== Qe ? Qe : 1) || (0, Me.O)(ee).some((ee => void 0 !== je.hudElements[ee]))
        },
        Ae = Me.r.get(ee),
        we = Qe.filter((Qe => {
          let {
            id: je
          } = Qe;
          return Ae ? Ae.has(je) && !Ke(je) : je === ee
        })),
        fe = new Set;
      for (const Me of Qe) Me.id === ee || null !== Ae && void 0 !== Ae && Ae.has(Me.id) || fe.has(Me.id) || Ke(Me.id) || Ye.has(Me.id) || we.some((ee => {
        let {
          id: Qe,
          box: ae
        } = ee;
        return !re(Qe, Me.id, je) && (ie(Qe) || ie(Me.id)) && (0, le.o)(ae, Me.box, ne)
      })) && fe.add(Me.id);
      return [...fe]
    }
  },
  10986: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      f: () => le
    });
    const le = "controllerOpenKeyboard",
      Me = "controllerKeyboardVisible"
  },
  11114: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Pe,
      g: () => ve,
      i: () => ce,
      m: () => pe,
      p: () => Se,
      s: () => he
    });
    var le = je(450),
      Me = je(69),
      ae = je(1765),
      Re = je(1412),
      ne = je(28),
      Ye = je(42),
      re = je(11105);
    const oe = "quickChatPhrases",
      Ke = "quickChatCustomPhrasesChanged",
      ie = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Ae = ee => {
        if ("string" !== typeof ee) return null;
        const Qe = ee.trim().slice(0, le.nd).trim();
        return "" === Qe || Qe.startsWith("/") ? null : Qe
      },
      we = ee => {
        const Qe = {};
        if (!Array.isArray(ee)) return Qe;
        for (const je of ee) {
          if (!Array.isArray(je)) continue;
          const ee = re.g.find((ee => ie[ee] === je[0])),
            le = Ae(je[1]);
          void 0 !== ee && null !== le && (Qe[ee] = le)
        }
        return Qe
      };
    let fe = we(Ye.i.getItem(oe));
    const Ne = () => {
      fe = we(Ye.i.getItem(oe))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ee => {
      ee.key !== Ye.i.userKeyToStorageKey(oe) && null !== ee.key || (Ne(), ne.i.iK(Ke, fe))
    }));
    const Pe = () => fe,
      me = ee => {
        fe = ee;
        const Qe = (ee => re.g.flatMap((Qe => {
          const je = ee[Qe];
          return void 0 === je ? [] : [
            [ie[Qe], je]
          ]
        })))(ee);
        0 === Qe.length ? Ye.i.removeItem(oe) : Ye.i.setItem(oe, Qe), ne.i.iK(Ke, ee)
      },
      pe = (ee, Qe, je) => {
        const le = Ae(Qe),
          Me = {
            ...fe
          };
        null === le || le === je ? delete Me[ee] : Me[ee] = le, Me[ee] !== fe[ee] && me(Me)
      },
      ce = ee => {
        if (void 0 !== fe[ee]) {
          const Qe = {
            ...fe
          };
          delete Qe[ee], me(Qe)
        }
      },
      ve = () => {
        Object.keys(fe).length > 0 && me({})
      },
      Se = () => (0, ae.f)(Ke, fe),
      he = () => {
        const {
          t: ee
        } = (0, Re.F)(), Qe = Se();
        return (0, Me.useMemo)((() => re.g.map((je => {
          var le;
          return null !== (le = Qe[je]) && void 0 !== le ? le : ee(je)
        }))), [ee, Qe])
      }
  },
  11105: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      g: () => le,
      h: () => Me
    });
    const le = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Me = new class {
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
      ae = (ee, Qe, je) => {
        if (!ee.startsWith("/")) return [];
        const le = [];
        for (let Me = Qe.length - 1; Me >= 0 && le.length < je; Me--) {
          const je = Qe[Me].trim();
          je.startsWith(ee) && je !== ee && !le.includes(je) && le.push(je)
        }
        return le
      }
  },
  11222: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      e: () => Ye
    });
    var le = je(20),
      Me = je(1624),
      ae = je(117);
    const Re = {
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

    function ne() {
      return (0, ae.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Ye = new class {
      constructor(ee) {
        this.deps = ee, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ee, Qe) {
        var je;
        if (!this.deps.enabled()) return;
        const le = Re[ee],
          Me = null !== Qe && void 0 !== Qe ? Qe : le.pattern;
        if (null === Me) return void console.warn("No vibration pattern for", ee);
        const ae = this.deps.now();
        ae - this.lastAnyAt < 40 && le.priority < this.playingPriority || ae - (null !== (je = this.lastAt.get(ee)) && void 0 !== je ? je : -1 / 0) < le.minGapMs || ae < this.playingUntil && le.priority < this.playingPriority || (this.lastAt.set(ee, ae), this.lastAnyAt = ae, this.playingUntil = ae + Me.reduce(((ee, Qe) => ee + Qe), 0), this.playingPriority = le.priority, this.deps.vibrate(Me))
      }
    }({
      vibrate: ee => {
        navigator.vibrate([...ee])
      },
      now: () => performance.now(),
      enabled: () => ne() && le.d.get("isTouchScreen") && le.d.get("clientEscMenuOptions").vibration && !(0, Me.h)()
    })
  },
  11213: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      f: () => Re,
      g: () => ne,
      h: () => Ye
    });
    var le = je(28);
    const Me = "touchSprintChanged";
    let ae = !0;

    function Re() {
      return ae
    }

    function ne(ee) {
      ee !== ae && (ae = ee, le.i.iK(Me, ee))
    }

    function Ye(ee, Qe) {
      return null !== ee && null !== Qe && ee > Qe
    }
  },
  11099: (ee, Qe, je) => {
    function le(ee, Qe) {
      return !ee.hidden && (Qe || !ee.isRewardedAd)
    }

    function Me(ee) {
      return "object" === typeof ee ? ee.option : ee
    }

    function ae(ee, Qe) {
      var je;
      if ("dropdown" === (null === (je = ee.userInput) || void 0 === je ? void 0 : je.type) && "object" === typeof ee.userInput.dropdownOptions[0]) {
        for (const je of ee.userInput.dropdownOptions)
          if (Me(je) === Qe) return "object" === typeof je ? je.cost : ee.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ee, "input:", Qe)
      }
      return ee.cost
    }

    function Re(ee, Qe, je) {
      var le;
      const Me = null !== (le = je.excludedPlayers) && void 0 !== le ? le : [Qe];
      return ee.filter((ee => !Me.includes(ee)))
    }
    je.d(Qe, {
      d: () => ae,
      g: () => Me,
      i: () => Re,
      k: () => le
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);