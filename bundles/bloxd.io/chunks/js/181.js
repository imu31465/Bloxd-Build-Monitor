export const id = 181;
export const ids = [181];
export const modules = {
  10371: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => le,
      g: () => ye
    });
    var Be = Pe(59),
      fe = Pe(26),
      Ee = Pe(3645),
      Ne = Pe(4857),
      Qe = Pe(10378);
    const Fe = 6,
      ge = 4,
      Ue = ["HudMove-inventory", "HudLocked-inventory"];

    function Ke(ee) {
      let {
        left: Me,
        right: Pe,
        height: Be,
        rowTop: fe,
        besideBottom: Ee,
        obstacles: Ne
      } = ee;
      const Qe = Ne.filter((ee => ee.left < Pe + Fe && ee.right > Me - Fe));
      let Ue = Ee;
      for (let Fe = 0; Fe <= Qe.length; Fe++) {
        const ee = Qe.filter((ee => ee.top < Ue + ge && ee.bottom > Ue - Be - ge));
        if (0 === ee.length) break;
        Ue = Math.min(...ee.map((ee => ee.top))) - ge
      }
      return Ue === Ee ? null : Math.ceil(fe - Ue)
    }

    function ke(ee) {
      let {
        start: Me,
        end: Pe,
        width: Be,
        zoneRight: fe
      } = ee;
      const Ee = Math.max(0, Math.floor(Pe - Me - Be));
      return null === fe ? 0 : Math.min(Ee, Math.max(0, Math.ceil(fe + Fe - Me)))
    }

    function ie(ee) {
      var Me;
      const Pe = ee.querySelector(".JoystickZone"),
        Be = null === Pe || void 0 === Pe ? void 0 : Pe.getBoundingClientRect();
      if (!Pe || !Be || 0 === Be.width) return null;
      const fe = null === (Me = Pe.parentElement) || void 0 === Me ? void 0 : Me.getBoundingClientRect();
      return fe && fe.width > 0 ? Math.min(Be.right, fe.left + fe.width * de) : Be.right
    }
    const de = .35;

    function me(ee) {
      return Array.from(ee.children).filter((ee => !ee.classList.contains("HotBarRow")))
    }

    function Oe(ee) {
      return function(ee) {
        const Me = [],
          Pe = (ee, Be) => {
            const fe = ee.getBoundingClientRect();
            if (fe.width > 0 && fe.height > 0) Me.push(ee);
            else if (Be < 2)
              for (const Me of Array.from(ee.children)) Pe(Me, Be + 1)
          };
        for (const Be of ee) Pe(Be, 0);
        return Me
      }(me(ee).flatMap((ee => ee.classList.contains("AuraBarWrapper") ? [] : ee.classList.contains("BottomScreenStatBarList") ? Array.from(ee.children) : [ee]))).filter((ee => !ee.matches(Re)))
    }
    const Re = "[data-over-keys]",
      ue = 8;

    function Ze(ee, Me, Pe) {
      const Be = (ee.top + ee.bottom) / 2;
      let fe = ee.bottom;
      for (let Ne = 0; Ne <= Me.length; Ne++) {
        const Pe = fe - (ee.bottom - ee.top),
          Ee = Me.filter((Me => Me.left < ee.right && Me.right > ee.left && Me.top < fe + ue && Me.bottom > Pe));
        if (0 === Ee.length) break;
        const Ne = Ee.reduce(((ee, Me) => Me.top < ee.top ? Me : ee));
        if (Ne.top < Be && Ne.bottom < ee.bottom) return 0;
        fe = Ne.top - ue
      }
      const Ee = Math.ceil(ee.bottom - fe);
      return ee.top - Ee < Pe ? 0 : Ee
    }

    function Se(ee, Me) {
      var Pe;
      const Be = null === (Pe = ee.querySelector(":scope > .AuraBarWrapper")) || void 0 === Pe ? void 0 : Pe.getBoundingClientRect();
      return (Be && Be.height > 0 ? Be.top : Me) - ge
    }
    const re = ".BottomScreenMessage, [data-passing-over-row]";

    function Ie(ee, Me, Pe, Be, fe) {
      const Ee = ee => ee.map((ee => ee.getBoundingClientRect())),
        Ne = Ke({
          ...Pe,
          obstacles: Ee(Pe.obstacles.filter((ee => !ee.matches(re))))
        }),
        Qe = Me.ownerDocument.defaultView,
        Fe = `${null===Qe||void 0===Qe?void 0:Qe.innerWidth}x${null===Qe||void 0===Qe?void 0:Qe.innerHeight}:${Be}:${Math.round(Pe.rowTop)}`,
        ge = ee.get(Me),
        Ue = (null === ge || void 0 === ge ? void 0 : ge.at) === Fe ? (ke = ge.rise, ie = Ne, null === ke ? ie : null === ie ? ke : Math.max(ke, ie)) : Ne;
      var ke, ie;
      const de = Ke({
        ...Pe,
        besideBottom: null === Ue ? Pe.besideBottom : Pe.rowTop - Ue,
        obstacles: Ee(Pe.obstacles)
      });
      return fe && ee.set(Me, {
        at: Fe,
        rise: Ue
      }), null !== de && void 0 !== de ? de : Ue
    }

    function De(ee, Me, Pe, Be) {
      var fe;
      return (null === Me || void 0 === Me ? void 0 : Me.shift) !== Pe.shift && ee.style.setProperty(Be.shift, `${Pe.shift}px`), (null === Me || void 0 === Me ? void 0 : Me.rise) !== Pe.rise && function(ee, Me, Pe, Be) {
        ee.classList.toggle(Me, null !== Be), null === Be ? ee.style.removeProperty(Pe) : ee.style.setProperty(Pe, `${Be}px`)
      }(ee, Be.riseClass, Be.rise, Pe.rise), (null !== (fe = null === Me || void 0 === Me ? void 0 : Me.shift) && void 0 !== fe ? fe : 0) !== Pe.shift
    }
    const be = new WeakMap,
      ve = new WeakMap,
      ne = new WeakMap,
      Ae = new WeakMap,
      ae = "(orientation: portrait) and (max-width: 600px)";

    function oe(ee, Me) {
      const Pe = ee.getBoundingClientRect();
      if (0 === Pe.width) return null;
      const Be = [Pe, ...Array.from(ee.children).filter((ee => !(ee => Me.contains(ee.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(ee))).map((ee => ee.getBoundingClientRect())).filter((ee => ee.width > 0))];
      return {
        left: Math.min(...Be.map((ee => ee.left))),
        top: Math.min(...Be.map((ee => ee.top))),
        right: Math.max(...Be.map((ee => ee.right))),
        bottom: Math.max(...Be.map((ee => ee.bottom)))
      }
    }

    function we(ee) {
      var Me, Pe, Be;
      const fe = ee.documentElement.classList;
      if (!fe.contains("TouchHotbar") || !fe.contains("TouchHotbarKeysAbove") || Ue.some((ee => fe.contains(ee))) || !1 !== (null === (Me = ee.defaultView) || void 0 === Me || null === (Pe = Me.matchMedia) || void 0 === Pe ? void 0 : Pe.call(Me, ae).matches)) return !1;
      const Ee = ee.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Ne = null === Ee || void 0 === Ee ? void 0 : Ee.closest(".BottomMiddleElements"),
        Qe = null === Ee || void 0 === Ee ? void 0 : Ee.parentElement,
        Fe = null === Qe || void 0 === Qe ? void 0 : Qe.querySelector(".HotBarGameItemsContainer");
      if (!Ee || !Ne || !Qe || !Fe || Ne.classList.contains("TouchInventoryOpen") || Ee.querySelector("[data-pressing]")) return !1;
      const ge = oe(Ee, fe),
        Ke = ne.get(Ne),
        de = {
          shift: 0,
          rise: null
        };
      let me = 0;
      if (ge) {
        var Re;
        const Me = Fe.getBoundingClientRect(),
          Pe = ge.right - ge.left,
          Be = ge.bottom - ge.top;
        de.shift = ke({
          start: Me.left,
          end: Me.right,
          width: Pe,
          zoneRight: ie(ee)
        });
        const Ee = Qe.getBoundingClientRect().top,
          Ue = Se(Ne, Ee),
          ue = Oe(Ne).filter((ee => !ee.classList.contains("BottomScreenMessage"))),
          Ze = (null !== (Re = null === Ke || void 0 === Ke ? void 0 : Ke.shift) && void 0 !== Re ? Re : 0) === de.shift,
          re = (ee, fe) => {
            const Qe = Me.left + fe;
            return Ie(ee, Ne, {
              left: Qe,
              right: Qe + Pe,
              height: Be,
              rowTop: Ee,
              besideBottom: Ue,
              obstacles: ue
            }, `${Math.round(Me.left)}+${fe}:${Math.round(Pe)}x${Math.round(Be)}`, Ze)
          };
        if (de.rise = re(be, de.shift), 0 !== de.shift && (fe.contains("HudMove-shop") || fe.contains("HudMove-bag"))) {
          const ee = ee => null === ee ? Ue : Ee - ee;
          me = Math.round(ee(re(ve, 0)) - ee(de.rise))
        }
      }
      return ne.set(Ne, de), (null !== (Be = Ae.get(Ne)) && void 0 !== Be ? Be : 0) !== me && (0 === me ? Ne.style.removeProperty("--touch-keys-above-moved-drop") : Ne.style.setProperty("--touch-keys-above-moved-drop", `${me}px`), Ae.set(Ne, me)), De(Ne, Ke, de, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const Je = new WeakMap,
      Xe = new WeakMap;

    function le(ee) {
      Ge(ee) && Ge(ee),
        function(ee) {
          we(ee) && we(ee)
        }(ee),
        function(ee) {
          const Me = ee.querySelector(".BottomMiddleElements"),
            Pe = Me ? Array.from(Me.querySelectorAll(Re)) : [];
          if (0 === Pe.length || ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const Be = Array.from(ee.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Qe.e).filter((ee => null !== ee));
          for (const fe of Pe) {
            const ee = fe.getBoundingClientRect(),
              Me = parseFloat(fe.style.getPropertyValue("--over-keys-lift")) || 0,
              Pe = ee.width > 0 ? Ze({
                left: ee.left,
                top: ee.top + Me,
                right: ee.right,
                bottom: ee.bottom + Me
              }, Be, 0) : 0;
            Pe !== Me && (0 === Pe ? fe.style.removeProperty("--over-keys-lift") : fe.style.setProperty("--over-keys-lift", `${Pe}px`))
          }
        }(ee)
    }

    function Ge(ee) {
      var Me, Pe, Be;
      const fe = ee.documentElement.classList;
      if (!fe.contains("TouchHotbar") || fe.contains("TouchHotbarKeysAbove") || Ue.some((ee => fe.contains(ee))) || null === (Me = ee.defaultView) || void 0 === Me || null === (Pe = Me.matchMedia) || void 0 === Pe || !Pe.call(Me, Ve).matches) return !1;
      const Ee = ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Ne = null === Ee || void 0 === Ee ? void 0 : Ee.parentElement,
        Qe = null === Ee || void 0 === Ee ? void 0 : Ee.closest(".BottomMiddleElements"),
        Fe = null === Qe || void 0 === Qe ? void 0 : Qe.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Ee || !Ne || !Qe || !Fe || Qe.classList.contains("TouchInventoryOpen")) return !1;
      const ge = Ee.getBoundingClientRect();
      if (0 === ge.width) return !1;
      const Ke = Fe.getBoundingClientRect(),
        de = Ne.getBoundingClientRect().top,
        me = ke({
          start: Ke.left,
          end: Ke.right,
          width: ge.width,
          zoneRight: ie(ee)
        }),
        Re = Je.get(Qe),
        ue = Ke.left + me,
        Ze = {
          shift: me,
          rise: Ie(Xe, Qe, {
            left: ue,
            right: ue + ge.width,
            height: ge.height,
            rowTop: de,
            besideBottom: Se(Qe, de),
            obstacles: Oe(Qe)
          }, `${me}:${Math.round(ge.width)}`, (null !== (Be = null === Re || void 0 === Re ? void 0 : Re.shift) && void 0 !== Be ? Be : 0) === me)
        };
      return Je.set(Qe, Ze), De(Qe, Re, Ze, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }
    const Ve = "(orientation: landscape) and (max-height: 500px)";

    function ye(ee, Me, Pe) {
      (0, Be.useLayoutEffect)((() => {
        var Me;
        const Be = null === (Me = ee.current) || void 0 === Me ? void 0 : Me.closest(".BottomMiddleElements");
        if (!Be || Pe) return;
        const Qe = new ResizeObserver((() => {
            Ke(!1)
          })),
          Fe = () => {
            Qe.disconnect();
            const ee = document.querySelector(".JoystickZone");
            for (const Me of [ee, Be, Be.querySelector(".HotBarGameItemsContainer"), ...Oe(Be), ...Be.querySelectorAll(Re)]) Me && Qe.observe(Me)
          };
        let ge = null,
          Ue = !1;
        const Ke = ee => {
            Ue ||= ee, ge ??= requestAnimationFrame((() => {
              ge = null, Ue && (Ue = !1, Fe()), le(document)
            }))
          },
          ke = new MutationObserver((() => {
            Ke(!0)
          }));
        ke.observe(Be, {
          childList: !0
        });
        for (const ee of me(Be)) ke.observe(ee, {
          childList: !0,
          subtree: !0
        });
        le(document), Fe();
        const ie = () => {
            Ke(!0)
          },
          de = [(0, fe.j)(Ee.h, ie), (0, fe.j)(Ne.d, ie)],
          ue = new MutationObserver((() => {
            Ke(!1)
          }));
        return ee.current && ue.observe(ee.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          ue.disconnect(), null !== ge && cancelAnimationFrame(ge), Qe.disconnect(), ke.disconnect();
          for (const ee of de) ee()
        }
      }), [ee, Me, Pe])
    }
  },
  10378: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ke,
      h: () => me
    });
    var Be = Pe(59),
      fe = Pe(26),
      Ee = Pe(10352),
      Ne = Pe(3645),
      Qe = Pe(10365),
      Fe = Pe(10361),
      ge = Pe(4857);

    function Ue(ee) {
      const Me = ee.getBoundingClientRect();
      return Me.width > 0 && Me.height > 0 ? (0, Ee.j)(Me) : null
    }

    function Ke(ee) {
      const Me = ee.ownerDocument.documentElement.classList,
        Pe = ee.classList.contains("ShopKey") ? "HudHide-shop" : ee.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== Pe && (Me.contains(Pe) || Me.contains("HudHide-inventory")) ? null : Ue(ee)
    }

    function ke(ee) {
      const Me = Ue(ee),
        Pe = ee.firstElementChild;
      if (null === Me) return null;
      const {
        x: Be,
        y: fe
      } = (0, Ee.e)(Me), Ne = Pe.offsetWidth / 2, Qe = Pe.offsetHeight / 2;
      return {
        left: Be - Ne,
        top: fe - Qe,
        right: Be + Ne,
        bottom: fe + Qe
      }
    }
    const ie = `.TouchInventoryKey, .TouchSprintKey, ${Ne.d}`;

    function de(ee, Me) {
      const Pe = Me.map((Me => {
        const Pe = ee.ownerDocument.createElement("div");
        return Pe.className = `TouchSlotProbe TouchSlot${Me}`, {
          slot: Me,
          probe: Pe
        }
      }));
      ee.append(...Pe.map((ee => {
        let {
          probe: Me
        } = ee;
        return Me
      })));
      try {
        const Be = Pe.map((ee => {
          let {
            slot: Me,
            probe: Pe
          } = ee;
          return {
            slot: Me,
            face: Ue(Pe)
          }
        }));
        if (Be.every((ee => {
            let {
              face: Me
            } = ee;
            return null === Me
          }))) return null;
        const fe = [...ee.querySelectorAll(":scope > .TouchKeyHit")].filter((ee => ee.classList.contains("BoostKey") || !Me.some((Me => ee.classList.contains(`TouchSlot${Me}`))))).map(ke),
          Ne = [...ee.ownerDocument.querySelectorAll(ie)].map(Ke);
        return function(ee, Me) {
          const Pe = [...Me],
            Be = [],
            fe = [];
          for (const {
              face: Qe,
              slot: ge
            }
            of ee) null !== Qe && (Pe.some((ee => (0, Ee.q)(Qe, ee, Fe.e))) ? fe.push(ge) : (Be.push(ge), Pe.push(Qe)));
          const Ne = [...Be, ...fe];
          return ee.map((ee => {
            let {
              slot: Me,
              face: Pe
            } = ee;
            return null === Pe ? Me : Ne.shift()
          }))
        }(Be, [...fe, ...Ne].filter((ee => null !== ee)))
      } finally {
        for (const {
            probe: ee
          }
          of Pe) ee.remove()
      }
    }

    function me(ee, Me) {
      const [Pe, Ee] = (0, Be.useState)((() => (0, Qe.k)(ee)));
      return (0, Be.useLayoutEffect)((() => {
        var Pe;
        const Be = Me.current;
        if (!Be) return;
        const Fe = (0, Qe.k)(ee),
          Ue = () => {
            const ee = de(Be, Fe);
            Ee((Me => {
              const Pe = null !== ee && void 0 !== ee ? ee : Me.length === Fe.length ? Me : Fe;
              return Pe.join() === Me.join() ? Me : Pe
            }))
          };
        Ue(), window.addEventListener("resize", Ue);
        const Ke = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Ue);
        null === Ke || void 0 === Ke || Ke.observe(null !== (Pe = Be.closest(".BottomRightElements")) && void 0 !== Pe ? Pe : Be);
        const ke = [(0, fe.j)(Ne.h, Ue), (0, fe.j)(ge.d, Ue), (0, fe.j)(Ne.t, Ue)];
        return () => {
          window.removeEventListener("resize", Ue), null === Ke || void 0 === Ke || Ke.disconnect();
          for (const ee of ke) ee()
        }
      }), [ee, Me]), Pe.length === (0, Qe.k)(ee).length ? Pe : (0, Qe.k)(ee)
    }
  },
  10352: (ee, Me, Pe) => {
    Pe.d(Me, {
      B: () => Ke,
      E: () => Fe,
      F: () => ke,
      I: () => ge,
      M: () => de,
      O: () => Ee,
      e: () => fe,
      f: () => Qe,
      j: () => Be,
      n: () => me,
      q: () => ie,
      u: () => Ue,
      v: () => Ne,
      y: () => Oe
    });
    const Be = ee => ({
      left: ee.left,
      top: ee.top,
      right: ee.right,
      bottom: ee.bottom
    });

    function fe(ee) {
      return {
        x: (ee.left + ee.right) / 2,
        y: (ee.top + ee.bottom) / 2
      }
    }

    function Ee(ee) {
      return 0 === ee.length ? null : ee.reduce(((ee, Me) => ({
        left: Math.min(ee.left, Me.left),
        top: Math.min(ee.top, Me.top),
        right: Math.max(ee.right, Me.right),
        bottom: Math.max(ee.bottom, Me.bottom)
      })))
    }

    function Ne(ee, Me) {
      const Pe = Math.max(0, (Me - (ee.right - ee.left)) / 2),
        Be = Math.max(0, (Me - (ee.bottom - ee.top)) / 2);
      return {
        left: ee.left - Pe,
        top: ee.top - Be,
        right: ee.right + Pe,
        bottom: ee.bottom + Be
      }
    }

    function Qe(ee, Me) {
      return Me.x >= ee.left && Me.x <= ee.right && Me.y >= ee.top && Me.y <= ee.bottom
    }

    function Fe(ee, Me, Pe) {
      let Be = null,
        Ee = 1 / 0;
      for (const {
          id: fe,
          box: Ne
        }
        of Me) {
        const Me = (Ne.right - Ne.left) * (Ne.bottom - Ne.top);
        Qe(Ne, ee) && Me < Ee && (Ee = Me, Be = fe)
      }
      if (null !== Be) return Be;
      let Fe = 1 / 0;
      for (const {
          id: ge,
          box: Ue
        }
        of Me) {
        if (!Qe(Ne(Ue, Pe), ee)) continue;
        const Me = fe(Ue),
          Ee = Math.hypot(ee.x - Me.x, ee.y - Me.y);
        Ee < Fe && (Fe = Ee, Be = ge)
      }
      return Be
    }

    function ge(ee, Me, Pe) {
      return {
        left: Pe.left,
        top: Pe.top,
        right: ee - Pe.right,
        bottom: Me - Pe.bottom
      }
    }

    function Ue(ee, Me, Pe, Be) {
      const fe = (ee, Me, Pe) => Math.max(Math.min(Me, 0), Math.min(Math.max(Pe, 0), ee));
      return {
        x: fe(Me, Be.left - ee.left, Be.right - ee.right),
        y: fe(Pe, Be.top - ee.top, Be.bottom - ee.bottom)
      }
    }

    function Ke(ee, Me, Pe, Be, fe) {
      const Ee = ee.dx * Be + Me,
        Ne = ee.dy * fe + Pe,
        Qe = ee => Math.max(-1, Math.min(1, ee));
      return {
        dx: Qe(Ee / Be),
        dy: Qe(Ne / fe)
      }
    }

    function ke(ee, Me, Pe, Be) {
      return Me <= 0 || Pe <= 0 ? 1 : Math.max(.05, Math.min(1, ee / Me, Be / Pe))
    }

    function ie(ee, Me, Pe) {
      return Math.min(ee.right, Me.right) - Math.max(ee.left, Me.left) > Pe && Math.min(ee.bottom, Me.bottom) - Math.max(ee.top, Me.top) > Pe
    }

    function de(ee, Me) {
      const Pe = (ee, Me, Pe, Be) => Me - ee > Be - Pe ? Pe - ee > Me - Be ? Be - Me : Pe - ee : ee < Pe ? Pe - ee : Me > Be ? Be - Me : 0;
      return {
        x: Pe(ee.left, ee.right, Me.left, Me.right),
        y: Pe(ee.top, ee.bottom, Me.top, Me.bottom)
      }
    }

    function me(ee, Me, Pe) {
      return ie(ee, {
        left: 0,
        top: 0,
        right: Me,
        bottom: Pe
      }, 0)
    }

    function Oe(ee, Me) {
      let {
        avoid: Pe = null,
        bounds: Be = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, fe = 0, Ee = 1 / 0;
      return ee.forEach(((ee, Ne) => {
        const Qe = Me.filter((Me => ie(ee, Me, 0))).length,
          Fe = null !== Be && (ee.left < Be.left || ee.top < Be.top || ee.right > Be.right || ee.bottom > Be.bottom),
          ge = Qe + (Pe && ie(ee, Pe, 0) ? 1e3 : 0) + (Fe ? 1e6 : 0);
        ge < Ee && (fe = Ne, Ee = ge)
      })), fe
    }
  },
  10350: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => ge,
      E: () => ie,
      F: () => ke,
      G: () => Ke,
      c: () => Qe,
      g: () => Se,
      j: () => Ze,
      m: () => ue,
      p: () => Fe,
      q: () => de,
      t: () => Ue,
      x: () => Ie,
      z: () => re
    });
    var Be = Pe(10352),
      fe = Pe(3560);
    const Ee = {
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
        ...Object.fromEntries(fe.J.map((ee => [ee, "menu"])))
      },
      Ne = ee => fe.A.filter((Me => Ee[Me] === ee)),
      Qe = new Set(Ne("cluster")),
      Fe = new Set(Ne("inventory")),
      ge = ee => "inventory" === ee || Fe.has(ee),
      Ue = ee => {
        const Me = Ee[ee];
        return void 0 === Me ? [] : [Me, ...Ue(Me)]
      },
      Ke = ee => [ee, ...Ue(ee)],
      ke = (ee, Me, Pe) => "shop" === ee && Me ? Pe("inventory") ? ["inventory"] : Pe("bag") ? [ee, "bag"] : [ee] : [ee],
      ie = (ee, Me, Pe, fe) => {
        const Ee = ee => {
          const Ee = Me[ee],
            {
              x: Ne,
              y: Qe
            } = Ee && fe(ee) ? (0, Be.M)(Ee, Pe) : {
              x: 0,
              y: 0
            };
          return Ee && {
            left: Ee.left + Ne,
            top: Ee.top + Qe,
            right: Ee.right + Ne,
            bottom: Ee.bottom + Qe
          }
        };
        return ee.flatMap((ee => {
          const Ne = Me[ee];
          if ("inventory" !== ee || !Ne || Ne.right - Ne.left <= Pe.right - Pe.left && Ne.bottom - Ne.top <= Pe.bottom - Pe.top) return [ee];
          const [Qe, Fe] = [Ee("shop"), Ee("bag")];
          return Qe && Fe && !(0, Be.q)(Qe, Fe, 0) ? ["shop", "bag"].filter(fe) : [ee]
        }))
      },
      de = new Map([
        ["cluster", Qe],
        ["inventory", Fe]
      ]),
      me = ["cluster"],
      Oe = [...me, ...fe.A.filter((ee => !me.includes(ee) && !Ee[ee]))],
      Re = ee => [ee, ...Ne(ee).flatMap(Re)],
      ue = Oe.flatMap(Re).map((ee => ({
        id: ee,
        label: `hudLayout:${ee}`,
        ...fe.w[ee],
        parent: Ee[ee]
      }))),
      Ze = Object.fromEntries(ue.map((ee => [ee.id, ee]))),
      Se = "data-hud-el";

    function re(ee, Me, Pe, Be) {
      const fe = Pe(function(ee, Me) {
          return "attack" !== ee || Me ? Ze[ee].label : "hudLayout:attackContext"
        }(ee, Me)),
        Ee = Be[ee];
      return Ee ? Pe("hudLayout:slotWithKey", {
        slot: fe,
        key: Ee
      }) : fe
    }

    function Ie(ee, Me, Pe, Be) {
      return ee.map((ee => re(ee, Me, Pe, Be))).join(", ")
    }
  },
  10365: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      d: () => Ee,
      g: () => fe,
      k: () => Ne,
      l: () => ke,
      m: () => ge,
      p: () => Ke,
      s: () => Ue,
      v: () => Fe
    });
    var Be = Pe(3560);
    const fe = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Ee = {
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

    function Ne(ee) {
      return ee ? ["X"] : ["P", "X"]
    }
    const Qe = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: Be.J,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function Fe(ee, Me, Pe) {
      const Be = ee.querySelector(".InGameUi .TouchComponentsButtons");
      if (!Be) return Qe;
      const Ee = {},
        Ne = {};
      for (const Qe of fe) {
        const ee = Be.querySelector(`.TouchSlot${Qe} > .TouchKey`);
        if (ee) {
          var Fe, ge;
          Ee[Qe] = ee.cloneNode(!0);
          const Me = (null !== (Fe = null === (ge = ee.querySelector(".TouchKeyLabel")) || void 0 === ge ? void 0 : ge.textContent) && void 0 !== Fe ? Fe : "").split(/\s+/).filter((ee => !/[\d\xd7]/.test(ee))).join(" ");
          Me && (Ne[Qe] = Me)
        }
      }
      const Ue = Me => {
          const Pe = ee.querySelector(`.InGameUi ${Me}`);
          return null !== Pe && !Pe.classList.contains("Hidden")
        },
        Ke = [...ee.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ee => ee.cloneNode(!0)));
      return {
        faces: Object.keys(Ee).length > 0 ? Ee : null,
        names: Ne,
        shop: Ue(".TouchInventoryKey.ShopKey"),
        bag: Ue(".TouchInventoryKey.BagKey"),
        sprint: Ue(".TouchSprintHit"),
        items: Ke.length > 0 ? Ke : null,
        rowIcons: Me,
        pinnedIcons: Pe
      }
    }

    function ge(ee, Me) {
      const {
        faces: Pe
      } = ee;
      return null === Pe || fe.some((ee => Ee[ee] === Me && void 0 !== Pe[ee]))
    }

    function Ue(ee, Me) {
      const Pe = {};
      for (const Be of [...Ne(Me), "G"]) {
        const Me = ee.names[Be];
        Me && (Pe[Ee[Be]] = Me)
      }
      return Pe
    }

    function Ke(ee, Me) {
      const {
        faces: Pe
      } = ee;
      if (null === Pe) return [];
      const Be = new Set(Object.keys(Pe).map((ee => Ee[ee])));
      return Ne(Me).filter((ee => !Be.has(Ee[ee])))
    }

    function ke(ee, Me) {
      ee.replaceChildren(...[...Me.childNodes].map((ee => ee.cloneNode(!0))))
    }
  },
  10361: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Qe,
      i: () => Ue
    });
    var Be = Pe(10352),
      fe = Pe(10350),
      Ee = Pe(3560),
      Ne = Pe(3624);
    const Qe = 2,
      Fe = new Set(["effects"]),
      ge = (ee, Me, Pe) => {
        const Be = (0, fe.t)(Me).includes(ee) ? ee : (0, fe.t)(ee).includes(Me) ? Me : null;
        if (null === Be || "joystick" === Be || "chat" === Be) return !1;
        const Qe = Be === ee ? Me : ee;
        if ("menu" === Be) return (0, Ne.v)(Qe, Pe.hudElements[Qe]);
        if ("hotbar" !== Be || !(0, fe.A)(Qe)) return !0;
        if ((0, Ee.Q)(Pe.hudElements[Qe]) || (0, Ee.Q)(Pe.hudElements.inventory)) return !1;
        return !(Pe.hudLocked.includes(Qe) || Pe.hudLocked.includes("inventory")) || (0, Ee.O)(Pe.hudElements.hotbar)
      };

    function Ue(ee, Me, Pe, Ue) {
      const Ke = ee => (0, fe.G)(ee).some((ee => (0, Ee.t)(Pe.hudElements, ee) || (0, Ne.t)(ee, Pe, Ue)));
      if (Ke(ee) || Fe.has(ee)) return [];
      const ke = ee => {
          var Me, Be;
          return "bag" === ee && 1 !== (null !== (Me = null === (Be = Pe.hudElements.shop) || void 0 === Be ? void 0 : Be[2]) && void 0 !== Me ? Me : 1) || (0, fe.G)(ee).some((ee => void 0 !== Pe.hudElements[ee]))
        },
        ie = fe.q.get(ee),
        de = Me.filter((Me => {
          let {
            id: Pe
          } = Me;
          return ie ? ie.has(Pe) && !Ke(Pe) : Pe === ee
        })),
        me = new Set;
      for (const fe of Me) fe.id === ee || null !== ie && void 0 !== ie && ie.has(fe.id) || me.has(fe.id) || Ke(fe.id) || Fe.has(fe.id) || de.some((ee => {
        let {
          id: Me,
          box: Ee
        } = ee;
        return !ge(Me, fe.id, Pe) && (ke(Me) || ke(fe.id)) && (0, Be.q)(Ee, fe.box, Qe)
      })) && me.add(fe.id);
      return [...me]
    }
  },
  10115: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      h: () => Be
    });
    const Be = "controllerOpenKeyboard",
      fe = "controllerKeyboardVisible"
  },
  10232: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Re,
      h: () => re,
      j: () => Se,
      n: () => Ze,
      r: () => Ie,
      u: () => De
    });
    var Be = Pe(349),
      fe = Pe(59),
      Ee = Pe(1697),
      Ne = Pe(1355),
      Qe = Pe(26),
      Fe = Pe(36),
      ge = Pe(10224);
    const Ue = "quickChatPhrases",
      Ke = "quickChatCustomPhrasesChanged",
      ke = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      ie = ee => {
        if ("string" !== typeof ee) return null;
        const Me = ee.trim().slice(0, Be.$c).trim();
        return "" === Me || Me.startsWith("/") ? null : Me
      },
      de = ee => {
        const Me = {};
        if (!Array.isArray(ee)) return Me;
        for (const Pe of ee) {
          if (!Array.isArray(Pe)) continue;
          const ee = ge.e.find((ee => ke[ee] === Pe[0])),
            Be = ie(Pe[1]);
          void 0 !== ee && null !== Be && (Me[ee] = Be)
        }
        return Me
      };
    let me = de(Fe.k.getItem(Ue));
    const Oe = () => {
      me = de(Fe.k.getItem(Ue))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (ee => {
      ee.key !== Fe.k.userKeyToStorageKey(Ue) && null !== ee.key || (Oe(), Qe.i.cU(Ke, me))
    }));
    const Re = () => me,
      ue = ee => {
        me = ee;
        const Me = (ee => ge.e.flatMap((Me => {
          const Pe = ee[Me];
          return void 0 === Pe ? [] : [
            [ke[Me], Pe]
          ]
        })))(ee);
        0 === Me.length ? Fe.k.removeItem(Ue) : Fe.k.setItem(Ue, Me), Qe.i.cU(Ke, ee)
      },
      Ze = (ee, Me, Pe) => {
        const Be = ie(Me),
          fe = {
            ...me
          };
        null === Be || Be === Pe ? delete fe[ee] : fe[ee] = Be, fe[ee] !== me[ee] && ue(fe)
      },
      Se = ee => {
        if (void 0 !== me[ee]) {
          const Me = {
            ...me
          };
          delete Me[ee], ue(Me)
        }
      },
      re = () => {
        Object.keys(me).length > 0 && ue({})
      },
      Ie = () => (0, Ee.i)(Ke, me),
      De = () => {
        const {
          t: ee
        } = (0, Ne.A)(), Me = Ie();
        return (0, fe.useMemo)((() => ge.e.map((Pe => {
          var Be;
          return null !== (Be = Me[Pe]) && void 0 !== Be ? Be : ee(Pe)
        }))), [ee, Me])
      }
  },
  10224: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      e: () => Be,
      g: () => fe
    });
    const Be = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const fe = new class {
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
      Ee = (ee, Me, Pe) => {
        if (!ee.startsWith("/")) return [];
        const Be = [];
        for (let fe = Me.length - 1; fe >= 0 && Be.length < Pe; fe--) {
          const Pe = Me[fe].trim();
          Pe.startsWith(ee) && Pe !== ee && !Be.includes(Pe) && Be.push(Pe)
        }
        return Be
      }
  },
  10343: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe,
      f: () => Fe
    });
    var Be = Pe(24),
      fe = Pe(1551),
      Ee = Pe(105);
    const Ne = {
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

    function Qe() {
      return (0, Ee.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Fe = new class {
      constructor(ee) {
        this.deps = ee, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ee, Me) {
        var Pe;
        if (!this.deps.enabled()) return;
        const Be = Ne[ee],
          fe = null !== Me && void 0 !== Me ? Me : Be.pattern;
        if (null === fe) return void console.warn("No vibration pattern for", ee);
        const Ee = this.deps.now();
        Ee - this.lastAnyAt < 40 && Be.priority < this.playingPriority || Ee - (null !== (Pe = this.lastAt.get(ee)) && void 0 !== Pe ? Pe : -1 / 0) < Be.minGapMs || Ee < this.playingUntil && Be.priority < this.playingPriority || (this.lastAt.set(ee, Ee), this.lastAnyAt = Ee, this.playingUntil = Ee + fe.reduce(((ee, Me) => ee + Me), 0), this.playingPriority = Be.priority, this.deps.vibrate(fe))
      }
    }({
      vibrate: ee => {
        navigator.vibrate([...ee])
      },
      now: () => performance.now(),
      enabled: () => Qe() && Be.d.get("isTouchScreen") && Be.d.get("clientEscMenuOptions").vibration && !(0, fe.f)()
    })
  },
  10335: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe,
      f: () => Ne,
      i: () => Qe,
      k: () => Fe
    });
    var Be = Pe(26);
    const fe = "touchSprintChanged";
    let Ee = !0;

    function Ne() {
      return Ee
    }

    function Qe(ee) {
      ee !== Ee && (Ee = ee, Be.i.cU(fe, ee))
    }

    function Fe(ee, Me) {
      return null !== ee && null !== Me && ee > Me
    }
  },
  10215: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return !ee.hidden && (Me || !ee.isRewardedAd)
    }

    function fe(ee) {
      return "object" === typeof ee ? ee.option : ee
    }

    function Ee(ee, Me) {
      var Pe;
      if ("dropdown" === (null === (Pe = ee.userInput) || void 0 === Pe ? void 0 : Pe.type) && "object" === typeof ee.userInput.dropdownOptions[0]) {
        for (const Pe of ee.userInput.dropdownOptions)
          if (fe(Pe) === Me) return "object" === typeof Pe ? Pe.cost : ee.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ee, "input:", Me)
      }
      return ee.cost
    }

    function Ne(ee, Me, Pe) {
      var Be;
      const fe = null !== (Be = Pe.excludedPlayers) && void 0 !== Be ? Be : [Me];
      return ee.filter((ee => !fe.includes(ee)))
    }
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe,
      i: () => Ne,
      j: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);