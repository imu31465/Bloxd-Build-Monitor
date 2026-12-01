export const id = 181;
export const ids = [181];
export const modules = {
  10323: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Dr,
      h: () => Wr
    });
    var pr = tr(72),
      sr = tr(33),
      Kr = tr(3754),
      Cr = tr(4970),
      br = tr(10330);
    const kr = 6,
      Sr = 4,
      Rr = ["HudMove-inventory", "HudLocked-inventory"];

    function Nr(rr) {
      let {
        left: Lr,
        right: tr,
        height: pr,
        rowTop: sr,
        besideBottom: Kr,
        obstacles: Cr
      } = rr;
      const br = Cr.filter((rr => rr.left < tr + kr && rr.right > Lr - kr));
      let Rr = Kr;
      for (let kr = 0; kr <= br.length; kr++) {
        const rr = br.filter((rr => rr.top < Rr + Sr && rr.bottom > Rr - pr - Sr));
        if (0 === rr.length) break;
        Rr = Math.min(...rr.map((rr => rr.top))) - Sr
      }
      return Rr === Kr ? null : Math.ceil(sr - Rr)
    }

    function yr(rr) {
      let {
        start: Lr,
        end: tr,
        width: pr,
        zoneRight: sr
      } = rr;
      const Kr = Math.max(0, Math.floor(tr - Lr - pr));
      return null === sr ? 0 : Math.min(Kr, Math.max(0, Math.ceil(sr + kr - Lr)))
    }

    function qr(rr) {
      var Lr;
      const tr = rr.querySelector(".JoystickZone"),
        pr = null === tr || void 0 === tr ? void 0 : tr.getBoundingClientRect();
      if (!tr || !pr || 0 === pr.width) return null;
      const sr = null === (Lr = tr.parentElement) || void 0 === Lr ? void 0 : Lr.getBoundingClientRect();
      return sr && sr.width > 0 ? Math.min(pr.right, sr.left + sr.width * Br) : pr.right
    }
    const Br = .35;

    function ar(rr) {
      return Array.from(rr.children).filter((rr => !rr.classList.contains("HotBarRow")))
    }

    function er(rr) {
      return function(rr) {
        const Lr = [],
          tr = (rr, pr) => {
            const sr = rr.getBoundingClientRect();
            if (sr.width > 0 && sr.height > 0) Lr.push(rr);
            else if (pr < 2)
              for (const Lr of Array.from(rr.children)) tr(Lr, pr + 1)
          };
        for (const pr of rr) tr(pr, 0);
        return Lr
      }(ar(rr).flatMap((rr => rr.classList.contains("AuraBarWrapper") ? [] : rr.classList.contains("BottomScreenStatBarList") ? Array.from(rr.children) : [rr]))).filter((rr => !rr.matches(Zr)))
    }
    const Zr = "[data-over-keys]",
      vr = 8;

    function wr(rr, Lr, tr) {
      const pr = (rr.top + rr.bottom) / 2;
      let sr = rr.bottom;
      for (let Cr = 0; Cr <= Lr.length; Cr++) {
        const tr = sr - (rr.bottom - rr.top),
          Kr = Lr.filter((Lr => Lr.left < rr.right && Lr.right > rr.left && Lr.top < sr + vr && Lr.bottom > tr));
        if (0 === Kr.length) break;
        const Cr = Kr.reduce(((rr, Lr) => Lr.top < rr.top ? Lr : rr));
        if (Cr.top < pr && Cr.bottom < rr.bottom) return 0;
        sr = Cr.top - vr
      }
      const Kr = Math.ceil(rr.bottom - sr);
      return rr.top - Kr < tr ? 0 : Kr
    }

    function xr(rr, Lr) {
      var tr;
      const pr = null === (tr = rr.querySelector(":scope > .AuraBarWrapper")) || void 0 === tr ? void 0 : tr.getBoundingClientRect();
      return (pr && pr.height > 0 ? pr.top : Lr) - Sr
    }
    const jr = ".BottomScreenMessage, [data-passing-over-row]";

    function gr(rr, Lr, tr, pr, sr) {
      const Kr = rr => rr.map((rr => rr.getBoundingClientRect())),
        Cr = Nr({
          ...tr,
          obstacles: Kr(tr.obstacles.filter((rr => !rr.matches(jr))))
        }),
        br = Lr.ownerDocument.defaultView,
        kr = `${null===br||void 0===br?void 0:br.innerWidth}x${null===br||void 0===br?void 0:br.innerHeight}:${pr}:${Math.round(tr.rowTop)}`,
        Sr = rr.get(Lr),
        Rr = (null === Sr || void 0 === Sr ? void 0 : Sr.at) === kr ? (yr = Sr.rise, qr = Cr, null === yr ? qr : null === qr ? yr : Math.max(yr, qr)) : Cr;
      var yr, qr;
      const Br = Nr({
        ...tr,
        besideBottom: null === Rr ? tr.besideBottom : tr.rowTop - Rr,
        obstacles: Kr(tr.obstacles)
      });
      return sr && rr.set(Lr, {
        at: kr,
        rise: Rr
      }), null !== Br && void 0 !== Br ? Br : Rr
    }

    function cr(rr, Lr, tr, pr) {
      var sr;
      return (null === Lr || void 0 === Lr ? void 0 : Lr.shift) !== tr.shift && rr.style.setProperty(pr.shift, `${tr.shift}px`), (null === Lr || void 0 === Lr ? void 0 : Lr.rise) !== tr.rise && function(rr, Lr, tr, pr) {
        rr.classList.toggle(Lr, null !== pr), null === pr ? rr.style.removeProperty(tr) : rr.style.setProperty(tr, `${pr}px`)
      }(rr, pr.riseClass, pr.rise, tr.rise), (null !== (sr = null === Lr || void 0 === Lr ? void 0 : Lr.shift) && void 0 !== sr ? sr : 0) !== tr.shift
    }
    const lr = new WeakMap,
      fr = new WeakMap,
      ur = new WeakMap,
      Hr = new WeakMap,
      Er = "(orientation: portrait) and (max-width: 600px)";

    function Yr(rr, Lr) {
      const tr = rr.getBoundingClientRect();
      if (0 === tr.width) return null;
      const pr = [tr, ...Array.from(rr.children).filter((rr => !(rr => Lr.contains(rr.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(rr))).map((rr => rr.getBoundingClientRect())).filter((rr => rr.width > 0))];
      return {
        left: Math.min(...pr.map((rr => rr.left))),
        top: Math.min(...pr.map((rr => rr.top))),
        right: Math.max(...pr.map((rr => rr.right))),
        bottom: Math.max(...pr.map((rr => rr.bottom)))
      }
    }

    function Fr(rr) {
      var Lr, tr, pr;
      const sr = rr.documentElement.classList;
      if (!sr.contains("TouchHotbar") || !sr.contains("TouchHotbarKeysAbove") || Rr.some((rr => sr.contains(rr))) || !1 !== (null === (Lr = rr.defaultView) || void 0 === Lr || null === (tr = Lr.matchMedia) || void 0 === tr ? void 0 : tr.call(Lr, Er).matches)) return !1;
      const Kr = rr.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Cr = null === Kr || void 0 === Kr ? void 0 : Kr.closest(".BottomMiddleElements"),
        br = null === Kr || void 0 === Kr ? void 0 : Kr.parentElement,
        kr = null === br || void 0 === br ? void 0 : br.querySelector(".HotBarGameItemsContainer");
      if (!Kr || !Cr || !br || !kr || Cr.classList.contains("TouchInventoryOpen") || Kr.querySelector("[data-pressing]")) return !1;
      const Sr = Yr(Kr, sr),
        Nr = ur.get(Cr),
        Br = {
          shift: 0,
          rise: null
        };
      let ar = 0;
      if (Sr) {
        var Zr;
        const Lr = kr.getBoundingClientRect(),
          tr = Sr.right - Sr.left,
          pr = Sr.bottom - Sr.top;
        Br.shift = yr({
          start: Lr.left,
          end: Lr.right,
          width: tr,
          zoneRight: qr(rr)
        });
        const Kr = br.getBoundingClientRect().top,
          Rr = xr(Cr, Kr),
          vr = er(Cr).filter((rr => !rr.classList.contains("BottomScreenMessage"))),
          wr = (null !== (Zr = null === Nr || void 0 === Nr ? void 0 : Nr.shift) && void 0 !== Zr ? Zr : 0) === Br.shift,
          jr = (rr, sr) => {
            const br = Lr.left + sr;
            return gr(rr, Cr, {
              left: br,
              right: br + tr,
              height: pr,
              rowTop: Kr,
              besideBottom: Rr,
              obstacles: vr
            }, `${Math.round(Lr.left)}+${sr}:${Math.round(tr)}x${Math.round(pr)}`, wr)
          };
        if (Br.rise = jr(lr, Br.shift), 0 !== Br.shift && (sr.contains("HudMove-shop") || sr.contains("HudMove-bag"))) {
          const rr = rr => null === rr ? Rr : Kr - rr;
          ar = Math.round(rr(jr(fr, 0)) - rr(Br.rise))
        }
      }
      return ur.set(Cr, Br), (null !== (pr = Hr.get(Cr)) && void 0 !== pr ? pr : 0) !== ar && (0 === ar ? Cr.style.removeProperty("--touch-keys-above-moved-drop") : Cr.style.setProperty("--touch-keys-above-moved-drop", `${ar}px`), Hr.set(Cr, ar)), cr(Cr, Nr, Br, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
    const ir = new WeakMap,
      nr = new WeakMap;

    function Dr(rr) {
      Tr(rr) && Tr(rr),
        function(rr) {
          Fr(rr) && Fr(rr)
        }(rr),
        function(rr) {
          const Lr = rr.querySelector(".BottomMiddleElements"),
            tr = Lr ? Array.from(Lr.querySelectorAll(Zr)) : [];
          if (0 === tr.length || rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
          const pr = Array.from(rr.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(br.d).filter((rr => null !== rr));
          for (const sr of tr) {
            const rr = sr.getBoundingClientRect(),
              Lr = parseFloat(sr.style.getPropertyValue("--over-keys-lift")) || 0,
              tr = rr.width > 0 ? wr({
                left: rr.left,
                top: rr.top + Lr,
                right: rr.right,
                bottom: rr.bottom + Lr
              }, pr, 0) : 0;
            tr !== Lr && (0 === tr ? sr.style.removeProperty("--over-keys-lift") : sr.style.setProperty("--over-keys-lift", `${tr}px`))
          }
        }(rr)
    }

    function Tr(rr) {
      var Lr, tr, pr;
      const sr = rr.documentElement.classList;
      if (!sr.contains("TouchHotbar") || sr.contains("TouchHotbarKeysAbove") || Rr.some((rr => sr.contains(rr))) || null === (Lr = rr.defaultView) || void 0 === Lr || null === (tr = Lr.matchMedia) || void 0 === tr || !tr.call(Lr, Jr).matches) return !1;
      const Kr = rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        Cr = null === Kr || void 0 === Kr ? void 0 : Kr.parentElement,
        br = null === Kr || void 0 === Kr ? void 0 : Kr.closest(".BottomMiddleElements"),
        kr = null === br || void 0 === br ? void 0 : br.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Kr || !Cr || !br || !kr || br.classList.contains("TouchInventoryOpen")) return !1;
      const Sr = Kr.getBoundingClientRect();
      if (0 === Sr.width) return !1;
      const Nr = kr.getBoundingClientRect(),
        Br = Cr.getBoundingClientRect().top,
        ar = yr({
          start: Nr.left,
          end: Nr.right,
          width: Sr.width,
          zoneRight: qr(rr)
        }),
        Zr = ir.get(br),
        vr = Nr.left + ar,
        wr = {
          shift: ar,
          rise: gr(nr, br, {
            left: vr,
            right: vr + Sr.width,
            height: Sr.height,
            rowTop: Br,
            besideBottom: xr(br, Br),
            obstacles: er(br)
          }, `${ar}:${Math.round(Sr.width)}`, (null !== (pr = null === Zr || void 0 === Zr ? void 0 : Zr.shift) && void 0 !== pr ? pr : 0) === ar)
        };
      return ir.set(br, wr), cr(br, Zr, wr, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      })
    }
    const Jr = "(orientation: landscape) and (max-height: 500px)";

    function Wr(rr, Lr, tr) {
      (0, pr.useLayoutEffect)((() => {
        var Lr;
        const pr = null === (Lr = rr.current) || void 0 === Lr ? void 0 : Lr.closest(".BottomMiddleElements");
        if (!pr || tr) return;
        const br = new ResizeObserver((() => {
            Nr(!1)
          })),
          kr = () => {
            br.disconnect();
            const rr = document.querySelector(".JoystickZone");
            for (const Lr of [rr, pr, pr.querySelector(".HotBarGameItemsContainer"), ...er(pr), ...pr.querySelectorAll(Zr)]) Lr && br.observe(Lr)
          };
        let Sr = null,
          Rr = !1;
        const Nr = rr => {
            Rr ||= rr, Sr ??= requestAnimationFrame((() => {
              Sr = null, Rr && (Rr = !1, kr()), Dr(document)
            }))
          },
          yr = new MutationObserver((() => {
            Nr(!0)
          }));
        yr.observe(pr, {
          childList: !0
        });
        for (const rr of ar(pr)) yr.observe(rr, {
          childList: !0,
          subtree: !0
        });
        Dr(document), kr();
        const qr = () => {
            Nr(!0)
          },
          Br = [(0, sr.o)(Kr.g, qr), (0, sr.o)(Cr.e, qr)],
          vr = new MutationObserver((() => {
            Nr(!1)
          }));
        return rr.current && vr.observe(rr.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          vr.disconnect(), null !== Sr && cancelAnimationFrame(Sr), br.disconnect(), yr.disconnect();
          for (const rr of Br) rr()
        }
      }), [rr, Lr, tr])
    }
  },
  10330: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Nr,
      f: () => ar
    });
    var pr = tr(72),
      sr = tr(33),
      Kr = tr(10316),
      Cr = tr(3754),
      br = tr(10321),
      kr = tr(10318),
      Sr = tr(4970);

    function Rr(rr) {
      const Lr = rr.getBoundingClientRect();
      return Lr.width > 0 && Lr.height > 0 ? (0, Kr.h)(Lr) : null
    }

    function Nr(rr) {
      const Lr = rr.ownerDocument.documentElement.classList,
        tr = rr.classList.contains("ShopKey") ? "HudHide-shop" : rr.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== tr && (Lr.contains(tr) || Lr.contains("HudHide-inventory")) ? null : Rr(rr)
    }

    function yr(rr) {
      const Lr = Rr(rr),
        tr = rr.firstElementChild;
      if (null === Lr) return null;
      const {
        x: pr,
        y: sr
      } = (0, Kr.c)(Lr), Cr = tr.offsetWidth / 2, br = tr.offsetHeight / 2;
      return {
        left: pr - Cr,
        top: sr - br,
        right: pr + Cr,
        bottom: sr + br
      }
    }
    const qr = `.TouchInventoryKey, .TouchSprintKey, ${Cr.c}`;

    function Br(rr, Lr) {
      const tr = Lr.map((Lr => {
        const tr = rr.ownerDocument.createElement("div");
        return tr.className = `TouchSlotProbe TouchSlot${Lr}`, {
          slot: Lr,
          probe: tr
        }
      }));
      rr.append(...tr.map((rr => {
        let {
          probe: Lr
        } = rr;
        return Lr
      })));
      try {
        const pr = tr.map((rr => {
          let {
            slot: Lr,
            probe: tr
          } = rr;
          return {
            slot: Lr,
            face: Rr(tr)
          }
        }));
        if (pr.every((rr => {
            let {
              face: Lr
            } = rr;
            return null === Lr
          }))) return null;
        const sr = [...rr.querySelectorAll(":scope > .TouchKeyHit")].filter((rr => rr.classList.contains("BoostKey") || !Lr.some((Lr => rr.classList.contains(`TouchSlot${Lr}`))))).map(yr),
          Cr = [...rr.ownerDocument.querySelectorAll(qr)].map(Nr);
        return function(rr, Lr) {
          const tr = [...Lr],
            pr = [],
            sr = [];
          for (const {
              face: br,
              slot: Sr
            }
            of rr) null !== br && (tr.some((rr => (0, Kr.o)(br, rr, kr.c))) ? sr.push(Sr) : (pr.push(Sr), tr.push(br)));
          const Cr = [...pr, ...sr];
          return rr.map((rr => {
            let {
              slot: Lr,
              face: tr
            } = rr;
            return null === tr ? Lr : Cr.shift()
          }))
        }(pr, [...sr, ...Cr].filter((rr => null !== rr)))
      } finally {
        for (const {
            probe: rr
          }
          of tr) rr.remove()
      }
    }

    function ar(rr, Lr) {
      const [tr, Kr] = (0, pr.useState)((() => (0, br.k)(rr)));
      return (0, pr.useLayoutEffect)((() => {
        var tr;
        const pr = Lr.current;
        if (!pr) return;
        const kr = (0, br.k)(rr),
          Rr = () => {
            const rr = Br(pr, kr);
            Kr((Lr => {
              const tr = null !== rr && void 0 !== rr ? rr : Lr.length === kr.length ? Lr : kr;
              return tr.join() === Lr.join() ? Lr : tr
            }))
          };
        Rr(), window.addEventListener("resize", Rr);
        const Nr = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Rr);
        null === Nr || void 0 === Nr || Nr.observe(null !== (tr = pr.closest(".BottomRightElements")) && void 0 !== tr ? tr : pr);
        const yr = [(0, sr.o)(Cr.g, Rr), (0, sr.o)(Sr.e, Rr), (0, sr.o)(Cr.u, Rr)];
        return () => {
          window.removeEventListener("resize", Rr), null === Nr || void 0 === Nr || Nr.disconnect();
          for (const rr of yr) rr()
        }
      }), [rr, Lr]), tr.length === (0, br.k)(rr).length ? tr : (0, br.k)(rr)
    }
  },
  10316: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => Nr,
      B: () => kr,
      D: () => yr,
      E: () => Sr,
      I: () => Br,
      K: () => Kr,
      c: () => sr,
      d: () => br,
      h: () => pr,
      l: () => ar,
      o: () => qr,
      r: () => Rr,
      u: () => Cr,
      y: () => er
    });
    const pr = rr => ({
      left: rr.left,
      top: rr.top,
      right: rr.right,
      bottom: rr.bottom
    });

    function sr(rr) {
      return {
        x: (rr.left + rr.right) / 2,
        y: (rr.top + rr.bottom) / 2
      }
    }

    function Kr(rr) {
      return 0 === rr.length ? null : rr.reduce(((rr, Lr) => ({
        left: Math.min(rr.left, Lr.left),
        top: Math.min(rr.top, Lr.top),
        right: Math.max(rr.right, Lr.right),
        bottom: Math.max(rr.bottom, Lr.bottom)
      })))
    }

    function Cr(rr, Lr) {
      const tr = Math.max(0, (Lr - (rr.right - rr.left)) / 2),
        pr = Math.max(0, (Lr - (rr.bottom - rr.top)) / 2);
      return {
        left: rr.left - tr,
        top: rr.top - pr,
        right: rr.right + tr,
        bottom: rr.bottom + pr
      }
    }

    function br(rr, Lr) {
      return Lr.x >= rr.left && Lr.x <= rr.right && Lr.y >= rr.top && Lr.y <= rr.bottom
    }

    function kr(rr, Lr, tr) {
      let pr = null,
        Kr = 1 / 0;
      for (const {
          id: sr,
          box: Cr
        }
        of Lr) {
        const Lr = (Cr.right - Cr.left) * (Cr.bottom - Cr.top);
        br(Cr, rr) && Lr < Kr && (Kr = Lr, pr = sr)
      }
      if (null !== pr) return pr;
      let kr = 1 / 0;
      for (const {
          id: Sr,
          box: Rr
        }
        of Lr) {
        if (!br(Cr(Rr, tr), rr)) continue;
        const Lr = sr(Rr),
          Kr = Math.hypot(rr.x - Lr.x, rr.y - Lr.y);
        Kr < kr && (kr = Kr, pr = Sr)
      }
      return pr
    }

    function Sr(rr, Lr, tr) {
      return {
        left: tr.left,
        top: tr.top,
        right: rr - tr.right,
        bottom: Lr - tr.bottom
      }
    }

    function Rr(rr, Lr, tr, pr) {
      const sr = (rr, Lr, tr) => Math.max(Math.min(Lr, 0), Math.min(Math.max(tr, 0), rr));
      return {
        x: sr(Lr, pr.left - rr.left, pr.right - rr.right),
        y: sr(tr, pr.top - rr.top, pr.bottom - rr.bottom)
      }
    }

    function Nr(rr, Lr, tr, pr, sr) {
      const Kr = rr.dx * pr + Lr,
        Cr = rr.dy * sr + tr,
        br = rr => Math.max(-1, Math.min(1, rr));
      return {
        dx: br(Kr / pr),
        dy: br(Cr / sr)
      }
    }

    function yr(rr, Lr, tr, pr) {
      return Lr <= 0 || tr <= 0 ? 1 : Math.max(.05, Math.min(1, rr / Lr, pr / tr))
    }

    function qr(rr, Lr, tr) {
      return Math.min(rr.right, Lr.right) - Math.max(rr.left, Lr.left) > tr && Math.min(rr.bottom, Lr.bottom) - Math.max(rr.top, Lr.top) > tr
    }

    function Br(rr, Lr) {
      const tr = (rr, Lr, tr, pr) => Lr - rr > pr - tr ? tr - rr > Lr - pr ? pr - Lr : tr - rr : rr < tr ? tr - rr : Lr > pr ? pr - Lr : 0;
      return {
        x: tr(rr.left, rr.right, Lr.left, Lr.right),
        y: tr(rr.top, rr.bottom, Lr.top, Lr.bottom)
      }
    }

    function ar(rr, Lr, tr) {
      return qr(rr, {
        left: 0,
        top: 0,
        right: Lr,
        bottom: tr
      }, 0)
    }

    function er(rr, Lr) {
      let {
        avoid: tr = null,
        bounds: pr = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, sr = 0, Kr = 1 / 0;
      return rr.forEach(((rr, Cr) => {
        const br = Lr.filter((Lr => qr(rr, Lr, 0))).length,
          kr = null !== pr && (rr.left < pr.left || rr.top < pr.top || rr.right > pr.right || rr.bottom > pr.bottom),
          Sr = br + (tr && qr(rr, tr, 0) ? 1e3 : 0) + (kr ? 1e6 : 0);
        Sr < Kr && (sr = Cr, Kr = Sr)
      })), sr
    }
  },
  10314: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => Sr,
      E: () => qr,
      F: () => yr,
      J: () => Nr,
      d: () => br,
      e: () => xr,
      f: () => wr,
      h: () => vr,
      k: () => kr,
      o: () => Br,
      q: () => Rr,
      t: () => gr,
      w: () => jr
    });
    var pr = tr(10316),
      sr = tr(3688);
    const Kr = {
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
        ...Object.fromEntries(sr.N.map((rr => [rr, "menu"])))
      },
      Cr = rr => sr.E.filter((Lr => Kr[Lr] === rr)),
      br = new Set(Cr("cluster")),
      kr = new Set(Cr("inventory")),
      Sr = rr => "inventory" === rr || kr.has(rr),
      Rr = rr => {
        const Lr = Kr[rr];
        return void 0 === Lr ? [] : [Lr, ...Rr(Lr)]
      },
      Nr = rr => [rr, ...Rr(rr)],
      yr = (rr, Lr, tr) => "shop" === rr && Lr ? tr("inventory") ? ["inventory"] : tr("bag") ? [rr, "bag"] : [rr] : [rr],
      qr = (rr, Lr, tr, sr) => {
        const Kr = rr => {
          const Kr = Lr[rr],
            {
              x: Cr,
              y: br
            } = Kr && sr(rr) ? (0, pr.I)(Kr, tr) : {
              x: 0,
              y: 0
            };
          return Kr && {
            left: Kr.left + Cr,
            top: Kr.top + br,
            right: Kr.right + Cr,
            bottom: Kr.bottom + br
          }
        };
        return rr.flatMap((rr => {
          const Cr = Lr[rr];
          if ("inventory" !== rr || !Cr || Cr.right - Cr.left <= tr.right - tr.left && Cr.bottom - Cr.top <= tr.bottom - tr.top) return [rr];
          const [br, kr] = [Kr("shop"), Kr("bag")];
          return br && kr && !(0, pr.o)(br, kr, 0) ? ["shop", "bag"].filter(sr) : [rr]
        }))
      },
      Br = new Map([
        ["cluster", br],
        ["inventory", kr]
      ]),
      ar = ["cluster"],
      er = [...ar, ...sr.E.filter((rr => !ar.includes(rr) && !Kr[rr]))],
      Zr = rr => [rr, ...Cr(rr).flatMap(Zr)],
      vr = er.flatMap(Zr).map((rr => ({
        id: rr,
        label: `hudLayout:${rr}`,
        ...sr.C[rr],
        parent: Kr[rr]
      }))),
      wr = Object.fromEntries(vr.map((rr => [rr.id, rr]))),
      xr = "data-hud-el";

    function jr(rr, Lr, tr, pr) {
      const sr = tr(function(rr, Lr) {
          return "attack" !== rr || Lr ? wr[rr].label : "hudLayout:attackContext"
        }(rr, Lr)),
        Kr = pr[rr];
      return Kr ? tr("hudLayout:slotWithKey", {
        slot: sr,
        key: Kr
      }) : sr
    }

    function gr(rr, Lr, tr, pr) {
      return rr.map((rr => jr(rr, Lr, tr, pr))).join(", ")
    }
  },
  10321: (rr, Lr, tr) => {
    tr.d(Lr, {
      A: () => kr,
      c: () => br,
      f: () => Kr,
      j: () => sr,
      k: () => Cr,
      n: () => yr,
      q: () => Sr,
      s: () => Nr,
      w: () => Rr
    });
    var pr = tr(3688);
    const sr = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Kr = {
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

    function Cr(rr) {
      return rr ? ["X"] : ["P", "X"]
    }
    const br = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: pr.N,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function kr(rr, Lr, tr) {
      const pr = rr.querySelector(".InGameUi .TouchComponentsButtons");
      if (!pr) return br;
      const Kr = {},
        Cr = {};
      for (const br of sr) {
        const rr = pr.querySelector(`.TouchSlot${br} > .TouchKey`);
        if (rr) {
          var kr, Sr;
          Kr[br] = rr.cloneNode(!0);
          const Lr = (null !== (kr = null === (Sr = rr.querySelector(".TouchKeyLabel")) || void 0 === Sr ? void 0 : Sr.textContent) && void 0 !== kr ? kr : "").split(/\s+/).filter((rr => !/[\d\xd7]/.test(rr))).join(" ");
          Lr && (Cr[br] = Lr)
        }
      }
      const Rr = Lr => {
          const tr = rr.querySelector(`.InGameUi ${Lr}`);
          return null !== tr && !tr.classList.contains("Hidden")
        },
        Nr = [...rr.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((rr => rr.cloneNode(!0)));
      return {
        faces: Object.keys(Kr).length > 0 ? Kr : null,
        names: Cr,
        shop: Rr(".TouchInventoryKey.ShopKey"),
        bag: Rr(".TouchInventoryKey.BagKey"),
        sprint: Rr(".TouchSprintHit"),
        items: Nr.length > 0 ? Nr : null,
        rowIcons: Lr,
        pinnedIcons: tr
      }
    }

    function Sr(rr, Lr) {
      const {
        faces: tr
      } = rr;
      return null === tr || sr.some((rr => Kr[rr] === Lr && void 0 !== tr[rr]))
    }

    function Rr(rr, Lr) {
      const tr = {};
      for (const pr of [...Cr(Lr), "G"]) {
        const Lr = rr.names[pr];
        Lr && (tr[Kr[pr]] = Lr)
      }
      return tr
    }

    function Nr(rr, Lr) {
      const {
        faces: tr
      } = rr;
      if (null === tr) return [];
      const pr = new Set(Object.keys(tr).map((rr => Kr[rr])));
      return Cr(Lr).filter((rr => !pr.has(Kr[rr])))
    }

    function yr(rr, Lr) {
      rr.replaceChildren(...[...Lr.childNodes].map((rr => rr.cloneNode(!0))))
    }
  },
  10318: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => br,
      f: () => Rr
    });
    var pr = tr(10316),
      sr = tr(10314),
      Kr = tr(3688),
      Cr = tr(3736);
    const br = 2,
      kr = new Set(["effects"]),
      Sr = (rr, Lr, tr) => {
        const pr = (0, sr.q)(Lr).includes(rr) ? rr : (0, sr.q)(rr).includes(Lr) ? Lr : null;
        if (null === pr || "joystick" === pr || "chat" === pr) return !1;
        const br = pr === rr ? Lr : rr;
        if ("menu" === pr) return (0, Cr.v)(br, tr.hudElements[br]);
        if ("hotbar" !== pr || !(0, sr.A)(br)) return !0;
        if ((0, Kr.T)(tr.hudElements[br]) || (0, Kr.T)(tr.hudElements.inventory)) return !1;
        return !(tr.hudLocked.includes(br) || tr.hudLocked.includes("inventory")) || (0, Kr.R)(tr.hudElements.hotbar)
      };

    function Rr(rr, Lr, tr, Rr) {
      const Nr = rr => (0, sr.J)(rr).some((rr => (0, Kr.z)(tr.hudElements, rr) || (0, Cr.r)(rr, tr, Rr)));
      if (Nr(rr) || kr.has(rr)) return [];
      const yr = rr => {
          var Lr, pr;
          return "bag" === rr && 1 !== (null !== (Lr = null === (pr = tr.hudElements.shop) || void 0 === pr ? void 0 : pr[2]) && void 0 !== Lr ? Lr : 1) || (0, sr.J)(rr).some((rr => void 0 !== tr.hudElements[rr]))
        },
        qr = sr.o.get(rr),
        Br = Lr.filter((Lr => {
          let {
            id: tr
          } = Lr;
          return qr ? qr.has(tr) && !Nr(tr) : tr === rr
        })),
        ar = new Set;
      for (const sr of Lr) sr.id === rr || null !== qr && void 0 !== qr && qr.has(sr.id) || ar.has(sr.id) || Nr(sr.id) || kr.has(sr.id) || Br.some((rr => {
        let {
          id: Lr,
          box: Kr
        } = rr;
        return !Sr(Lr, sr.id, tr) && (yr(Lr) || yr(sr.id)) && (0, pr.o)(Kr, sr.box, br)
      })) && ar.add(sr.id);
      return [...ar]
    }
  },
  10109: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr,
      e: () => pr
    });
    const pr = "controllerOpenKeyboard",
      sr = "controllerKeyboardVisible"
  },
  10210: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Zr,
      c: () => jr,
      f: () => xr,
      j: () => wr,
      l: () => gr,
      o: () => cr
    });
    var pr = tr(388),
      sr = tr(72),
      Kr = tr(1669),
      Cr = tr(1317),
      br = tr(33),
      kr = tr(50),
      Sr = tr(10205);
    const Rr = "quickChatPhrases",
      Nr = "quickChatCustomPhrasesChanged",
      yr = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      qr = rr => {
        if ("string" !== typeof rr) return null;
        const Lr = rr.trim().slice(0, pr.yd).trim();
        return "" === Lr || Lr.startsWith("/") ? null : Lr
      },
      Br = rr => {
        const Lr = {};
        if (!Array.isArray(rr)) return Lr;
        for (const tr of rr) {
          if (!Array.isArray(tr)) continue;
          const rr = Sr.f.find((rr => yr[rr] === tr[0])),
            pr = qr(tr[1]);
          void 0 !== rr && null !== pr && (Lr[rr] = pr)
        }
        return Lr
      };
    let ar = Br(kr.h.getItem(Rr));
    const er = () => {
      ar = Br(kr.h.getItem(Rr))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (rr => {
      rr.key !== kr.h.userKeyToStorageKey(Rr) && null !== rr.key || (er(), br.l.qN(Nr, ar))
    }));
    const Zr = () => ar,
      vr = rr => {
        ar = rr;
        const Lr = (rr => Sr.f.flatMap((Lr => {
          const tr = rr[Lr];
          return void 0 === tr ? [] : [
            [yr[Lr], tr]
          ]
        })))(rr);
        0 === Lr.length ? kr.h.removeItem(Rr) : kr.h.setItem(Rr, Lr), br.l.qN(Nr, rr)
      },
      wr = (rr, Lr, tr) => {
        const pr = qr(Lr),
          sr = {
            ...ar
          };
        null === pr || pr === tr ? delete sr[rr] : sr[rr] = pr, sr[rr] !== ar[rr] && vr(sr)
      },
      xr = rr => {
        if (void 0 !== ar[rr]) {
          const Lr = {
            ...ar
          };
          delete Lr[rr], vr(Lr)
        }
      },
      jr = () => {
        Object.keys(ar).length > 0 && vr({})
      },
      gr = () => (0, Kr.g)(Nr, ar),
      cr = () => {
        const {
          t: rr
        } = (0, Cr.z)(), Lr = gr();
        return (0, sr.useMemo)((() => Sr.f.map((tr => {
          var pr;
          return null !== (pr = Lr[tr]) && void 0 !== pr ? pr : rr(tr)
        }))), [rr, Lr])
      }
  },
  10205: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      f: () => pr,
      h: () => sr
    });
    const pr = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const sr = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(rr) {
          return !(rr - this.lastSendMs < 2e3) && (this.lastSendMs = rr, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Kr = (rr, Lr, tr) => {
        if (!rr.startsWith("/")) return [];
        const pr = [];
        for (let sr = Lr.length - 1; sr >= 0 && pr.length < tr; sr--) {
          const tr = Lr[sr].trim();
          tr.startsWith(rr) && tr !== rr && !pr.includes(tr) && pr.push(tr)
        }
        return pr
      }
  },
  10297: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => br,
      f: () => kr
    });
    var pr = tr(26),
      sr = tr(1516),
      Kr = tr(107);
    const Cr = {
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

    function br() {
      return (0, Kr.isMobile)() && "function" === typeof navigator.vibrate
    }
    const kr = new class {
      constructor(rr) {
        this.deps = rr, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(rr, Lr) {
        var tr;
        if (!this.deps.enabled()) return;
        const pr = Cr[rr],
          sr = null !== Lr && void 0 !== Lr ? Lr : pr.pattern;
        if (null === sr) return void console.warn("No vibration pattern for", rr);
        const Kr = this.deps.now();
        Kr - this.lastAnyAt < 40 && pr.priority < this.playingPriority || Kr - (null !== (tr = this.lastAt.get(rr)) && void 0 !== tr ? tr : -1 / 0) < pr.minGapMs || Kr < this.playingUntil && pr.priority < this.playingPriority || (this.lastAt.set(rr, Kr), this.lastAnyAt = Kr, this.playingUntil = Kr + sr.reduce(((rr, Lr) => rr + Lr), 0), this.playingPriority = pr.priority, this.deps.vibrate(sr))
      }
    }({
      vibrate: rr => {
        navigator.vibrate([...rr])
      },
      now: () => performance.now(),
      enabled: () => br() && pr.d.get("isTouchScreen") && pr.d.get("clientEscMenuOptions").vibration && !(0, sr.d)()
    })
  },
  10293: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => sr,
      f: () => Cr,
      h: () => br,
      j: () => kr
    });
    var pr = tr(33);
    const sr = "touchSprintChanged";
    let Kr = !0;

    function Cr() {
      return Kr
    }

    function br(rr) {
      rr !== Kr && (Kr = rr, pr.l.qN(sr, rr))
    }

    function kr(rr, Lr) {
      return null !== rr && null !== Lr && rr > Lr
    }
  },
  10199: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return !rr.hidden && (Lr || !rr.isRewardedAd)
    }

    function sr(rr) {
      return "object" === typeof rr ? rr.option : rr
    }

    function Kr(rr, Lr) {
      var tr;
      if ("dropdown" === (null === (tr = rr.userInput) || void 0 === tr ? void 0 : tr.type) && "object" === typeof rr.userInput.dropdownOptions[0]) {
        for (const tr of rr.userInput.dropdownOptions)
          if (sr(tr) === Lr) return "object" === typeof tr ? tr.cost : rr.cost;
        console.error("Didn't find matching option for dropdown item. Item:", rr, "input:", Lr)
      }
      return rr.cost
    }

    function Cr(rr, Lr, tr) {
      var pr;
      const sr = null !== (pr = tr.excludedPlayers) && void 0 !== pr ? pr : [Lr];
      return rr.filter((rr => !sr.includes(rr)))
    }
    tr.d(Lr, {
      b: () => Kr,
      e: () => sr,
      h: () => Cr,
      j: () => pr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);