export const id = 50;
export const ids = [50];
export const modules = {
  6699: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      LEAVE_POINTER_MARGIN_PX: () => Ye,
      RECHECK_MS: () => ne,
      iframeHost: () => ie,
      isNear: () => Ge,
      leaveCoverLine: () => ve,
      overlaps: () => he,
      resetLeaveCoverDebugForTest: () => te,
      startLeaveCoverDebug: () => ze,
      startLeaveCoverProbe: () => Be,
      whereIs: () => ce
    });
    var le = je(6705),
      Me = je(4462),
      ae = je(2095),
      Re = je(6711);
    const ne = 2e3,
      Ye = 32,
      re = 80,
      oe = ".EverythingMenuBannerDiv";

    function Ke(ee) {
      const Qe = ee.trim().replace(/[\s=]+/g, ".").slice(0, re);
      return "" === Qe ? "-" : Qe
    }

    function ie(ee, Qe) {
      const je = ee.getAttribute("src");
      if (null === je || "" === je.trim()) return "none";
      try {
        const ee = new URL(je, Qe);
        return "http:" === ee.protocol || "https:" === ee.protocol ? ee.hostname : ee.protocol.replace(":", "")
      } catch {
        return "invalid"
      }
    }

    function Ae(ee) {
      const Qe = ee.closest(`#${Re.e}`);
      return null === Qe ? "no" : Qe === ee ? "self" : "inside"
    }

    function we(ee) {
      const Qe = Number.parseFloat(ee.opacity);
      return Number.isNaN(Qe) ? 1 : Qe
    }

    function fe(ee, Qe) {
      return String(Number(ee.toFixed(Qe)))
    }
    const Ne = {
      opacity: "-",
      visibility: "-",
      display: "-"
    };

    function Pe(ee, Qe) {
      const je = Qe.getComputedStyle(ee);
      let le = we(je);
      for (let Me = ee.parentElement; null !== Me; Me = Me.parentElement) le *= we(Qe.getComputedStyle(Me));
      return {
        opacity: `${Ke(je.opacity)}/${fe(le,2)}`,
        visibility: Ke(je.visibility),
        display: Ke(je.display)
      }
    }

    function me(ee) {
      const Qe = ee.getBoundingClientRect();
      return `${Math.round(Qe.width)}x${Math.round(Qe.height)}`
    }

    function pe() {
      if ((0, ae.f)()) return "showing";
      const ee = (0, ae.c)();
      return null === ee ? "-" : fe(Math.max(0, performance.now() - ee.endedAt) / 1e3, 1)
    }

    function ce(ee, Qe) {
      return null !== ee.closest(oe) ? "banner" : null !== Qe && Qe.contains(ee) ? "app" : "body"
    }

    function ve(ee, Qe, je, le) {
      var Me, ae, Re;
      if (null === ee || ee === Qe || Qe.contains(ee)) return null;
      const ne = ee.ownerDocument.defaultView,
        Ye = null === ne || void 0 === ne ? void 0 : ne.getComputedStyle(ee),
        re = null === ne ? Ne : Pe(ee, ne),
        oe = "IFRAME" === ee.tagName ? ee : ee.contains(Qe) ? null : ee.querySelector("iframe"),
        we = null === oe || null === ne ? Ne : Pe(oe, ne);
      return `leave covered ${[["trigger",le],["where",ce(ee,je)],["tag",ee.tagName.toLowerCase()],["id",Ke(ee.id)],["class",Ke(null!==(Me=ee.getAttribute("class"))&&void 0!==Me?Me:"")],["z",Ke(null!==(ae=null===Ye||void 0===Ye?void 0:Ye.zIndex)&&void 0!==ae?ae:"")],["position",Ke(null!==(Re=null===Ye||void 0===Ye?void 0:Ye.position)&&void 0!==Re?Re:"")],["size",me(ee)],["iframe",null===oe?"-":Ke(ie(oe,ee.ownerDocument.baseURI))],["preroll",Ae(ee)],["opacity",re.opacity],["visibility",re.visibility],["display",re.display],["frameSize",null===oe?"-":me(oe)],["frameOpacity",we.opacity],["frameVisibility",we.visibility],["frameDisplay",we.display],["adEndedAgo",pe()]].map((ee=>{let[Qe,je]=ee;return`${Qe}=${je}`})).join(" ")}`
    }

    function Se(ee) {
      const Qe = ee.getBoundingClientRect();
      return 0 === Qe.width || 0 === Qe.height ? null : {
        x: Qe.left + Qe.width / 2,
        y: Qe.top + Qe.height / 2
      }
    }

    function he(ee, Qe) {
      const je = ee.getBoundingClientRect(),
        le = Qe.getBoundingClientRect();
      return Math.max(je.left, le.left) < Math.min(je.right, le.right) && Math.max(je.top, le.top) < Math.min(je.bottom, le.bottom)
    }

    function Ge(ee, Qe, je, le) {
      const Me = ee.getBoundingClientRect();
      return Qe >= Me.left - le && Qe <= Me.right + le && je >= Me.top - le && je <= Me.bottom + le
    }

    function Fe(ee) {
      (0, Me.p)("leavecover", ee)
    }
    const ge = new Set;

    function te() {
      ge.clear()
    }

    function Be(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fe;
      const je = ee.ownerDocument,
        le = je.defaultView;
      if (null === le) return () => {};
      const Me = (ee, je) => {
          null === ee || ge.has(je) || (ge.add(je), Qe(ee))
        },
        ae = Qe => {
          const le = ee.isConnected ? Se(ee) : null;
          if (null === le) return;
          const ae = je.elementFromPoint(le.x, le.y);
          if (null !== ae) {
            const le = je.getElementById("root");
            Me(ve(ae, ee, le, Qe), ce(ae, le))
          }
        };
      let Re = null;
      const re = ee => {
        Re = {
          x: ee.clientX,
          y: ee.clientY
        }
      };
      let oe = null;
      const Ke = () => {
          oe = setTimeout((() => {
            oe = null;
            const Qe = je.activeElement;
            if ("IFRAME" !== (null === Qe || void 0 === Qe ? void 0 : Qe.tagName) || !ee.isConnected) return;
            const le = Se(ee),
              ae = null !== le && Ge(Qe, le.x, le.y, 0),
              ne = Re,
              re = null !== ne && Ge(ee, ne.x, ne.y, Ye);
            if (he(Qe, ee) && (ae || re)) {
              const le = je.getElementById("root");
              Me(ve(Qe, ee, le, "blurIframe"), ce(Qe, le))
            }
          }), 0)
        },
        ie = le.requestAnimationFrame((() => {
          ae("open")
        })),
        Ae = setTimeout((() => {
          ae("recheck")
        }), ne);
      return le.addEventListener("pointermove", re, {
        capture: !0,
        passive: !0
      }), le.addEventListener("pointerdown", re, {
        capture: !0,
        passive: !0
      }), le.addEventListener("blur", Ke), () => {
        le.cancelAnimationFrame(ie), clearTimeout(Ae), null !== oe && clearTimeout(oe), le.removeEventListener("pointermove", re, {
          capture: !0
        }), le.removeEventListener("pointerdown", re, {
          capture: !0
        }), le.removeEventListener("blur", Ke)
      }
    }

    function ze() {
      (0, le.j)(Be)
    }
  },
  6705: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      f: () => ae,
      j: () => Me
    });
    let le = null;

    function Me(ee) {
      le = ee
    }

    function ae() {
      return le
    }

    function Re(ee) {
      return "bloxd" === ee.site && !ee.isMobileApp && !ee.isTouchScreen
    }
  },
  6711: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ne,
      e: () => Me,
      h: () => Ae
    });
    var le = je(6719);
    const Me = "preroll",
      ae = "PrerollWaiting",
      Re = 1e4,
      ne = /click the play icon/i,
      Ye = 200;
    let re = 0;

    function oe(ee) {
      const Qe = [...ee.querySelectorAll("video")];
      for (const je of ee.querySelectorAll("iframe")) {
        let ee = null;
        try {
          ee = je.contentDocument
        } catch {}
        null !== ee && Qe.push(...oe(ee))
      }
      return Qe
    }

    function Ke(ee) {
      return ee.clientWidth > 1 && ee.clientHeight > 1
    }

    function ie(ee) {
      return !ee.paused && ee.currentTime > 0
    }
    const Ae = 6e4,
      we = 1e3,
      fe = 5e3;

    function Ne(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ae;
      const Ne = document.getElementById(Me);
      if (null === Ne) return ee(!0), () => {};
      let Pe = !1;
      const me = () => {
        Pe || (Pe = !0, clearTimeout(ye), re--, 0 === re && Ne.classList.remove(ae))
      };
      let pe = !1;
      const ce = Qe => {
          if (!pe) {
            pe = !0, clearInterval(Le), clearTimeout(Ie), ze.disconnect(), he.clear();
            for (const ee of qe) ee.removeEventListener("resize", Ue);
            window.removeEventListener("orientationchange", Ue), ge.abort(), me(), Qe && ee(!0)
          }
        },
        ve = new WeakSet,
        Se = new WeakSet,
        he = new Set,
        Ge = ee => {
          ze.observe(ee, {
            subtree: !0,
            childList: !0,
            characterData: !0,
            attributeFilter: ["autoplay"],
            attributeOldValue: !0
          })
        },
        Fe = new WeakSet,
        ge = new AbortController,
        te = ee => {
          if (pe) return;
          Fe.has(ee) || (Fe.add(ee), ee.addEventListener("load", (() => {
            te(ee)
          }), {
            signal: ge.signal
          }));
          let Qe = null;
          try {
            Qe = ee.contentDocument
          } catch {}
          if (null !== Qe && !he.has(Qe)) {
            he.add(Qe), Ge(Qe);
            for (const ee of Qe.querySelectorAll("iframe")) te(ee)
          }
        },
        Be = ee => {
          let Qe = !1;
          for (const Me of ee) {
            var je;
            "characterData" === Me.type && ne.test(null !== (je = Me.target.textContent) && void 0 !== je ? je : "") && (Qe = !0), "attributes" === Me.type && (null === Me.oldValue || Me.target.hasAttribute("autoplay") || ve.add(Me.target));
            for (const ee of Me.addedNodes) {
              var le;
              if (ne.test(null !== (le = ee.textContent) && void 0 !== le ? le : "") && (Qe = !0), "IFRAME" === ee.nodeName) te(ee);
              else if (ee.nodeType === Node.ELEMENT_NODE)
                for (const Qe of ee.querySelectorAll("iframe")) te(Qe)
            }
          }
          Qe && ce(!0)
        },
        ze = new MutationObserver(Be);
      Ge(Ne);
      for (const le of Ne.querySelectorAll("iframe")) te(le);
      re++, Ne.classList.add(ae);
      const Le = setInterval((() => {
        if (Be(ze.takeRecords()), !pe) {
          for (const ee of Ne.querySelectorAll("iframe")) te(ee);
          if ((0, le.d)(Ne)) ce(!0);
          else
            for (const ee of oe(Ne))
              if (ee.autoplay ? Se.add(ee) : Se.has(ee) && ve.add(ee), Ke(ee) && (ie(ee) || ve.has(ee) && !ee.autoplay)) return void ce(!0)
        }
      }), Ye);
      let Te = -1 / 0;
      const Ue = () => {
          Te = Date.now()
        },
        qe = [window, ...window.visualViewport ? [window.visualViewport] : []];
      for (const le of qe) le.addEventListener("resize", Ue);
      window.addEventListener("orientationchange", Ue);
      const Je = Date.now(),
        We = Je + Qe + fe,
        Ce = () => {
          const Qe = Te + we - Date.now();
          Qe > 0 && Date.now() < We ? ye = setTimeout(Ce, Math.min(Qe, We - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-Je)/1e3}s, letting it take clicks`), me(), ee(!1))
        };
      let ye = setTimeout(Ce, Qe);
      const Ie = setTimeout((() => {
        ce(!1)
      }), Math.max(Qe, je));
      return () => {
        ce(!1)
      }
    }
  },
  6719: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => ae,
      k: () => le
    });
    const le = .05,
      Me = .25;

    function ae(ee, Qe) {
      const je = Number.parseFloat(Qe.getComputedStyle(ee).opacity);
      return Number.isNaN(je) ? 1 : je
    }

    function Re(ee, Qe, je) {
      let le = 1,
        Me = ee;
      for (; null !== Me;) le *= ae(Me, je), Me = Me === Qe ? null : Me.parentElement;
      return le
    }

    function ne(ee) {
      const Qe = ee.ownerDocument.defaultView;
      if (null === Qe) return !1;
      const je = Qe.innerWidth * Qe.innerHeight * Me;
      for (const Me of ee.querySelectorAll("iframe")) {
        var ae;
        if (!(Me.clientWidth * Me.clientHeight < je || !1 === (null === (ae = Me.checkVisibility) || void 0 === ae ? void 0 : ae.call(Me, {
            visibilityProperty: !0
          }))) && Re(Me, ee, Qe) >= le) return !0
      }
      return !1
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);