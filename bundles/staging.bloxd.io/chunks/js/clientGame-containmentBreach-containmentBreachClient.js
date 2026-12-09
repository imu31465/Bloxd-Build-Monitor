export const id = 17;
export const ids = [17];
export const modules = {
  40686: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ge,
      g: () => Se,
      i: () => he,
      j: () => we
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(69),
      Re = je(89),
      ne = je(1657),
      Ye = je(1768),
      re = je(1652),
      oe = je(1504),
      Ke = je(1412),
      ie = je(40695),
      Ae = je(1515);

    function we(ee) {
      const [Qe, je] = (0, ae.useState)((() => (0, ie.q)(ee)));
      return (0, ae.useEffect)((() => (je((0, ie.q)(ee)), (0, ie.P)((() => {
        je((0, ie.q)(ee))
      })))), [ee]), Qe
    }

    function fe(ee, Qe) {
      "function" === typeof ee ? ee(Qe) : ee && (ee.current = Qe)
    }

    function Ne(ee) {
      let {
        tutorial: Qe,
        step: je,
        enabled: le = !0
      } = ee;
      const Me = we(Qe);
      return le && Me === je
    }

    function Pe(ee, Qe) {
      const je = (0, ie.u)(ee),
        le = je.indexOf(Qe);
      return !je.slice(le + 1).some((Qe => (0, ie.D)(ee, Qe)))
    }

    function me(ee, Qe, je, le) {
      let {
        tutorial: Me,
        step: ae,
        waitForClick: Re = !1,
        onPrevious: ne
      } = ee;
      const Ye = Qe && (0, ie.z)(Me, ae),
        re = Qe && !Pe(Me, ae),
        Ke = Re ? le : je;
      let Ae = null;
      Ye ? Ae = () => {
        null === ne || void 0 === ne || ne(), (0, ie.y)(Me, ae)
      } : re && (Ae = () => {
        (0, ie.m)(Me)
      }), (0, oe.u)("popup", null !== Ke && void 0 !== Ke ? Ke : je, Ae, Qe && null !== Ke, null, Ye ? void 0 : "controller:menusSkipTutorial")
    }

    function pe(ee) {
      let {
        tutorial: Qe,
        step: je,
        text: le,
        waitForClick: Me = !1,
        onPrevious: ae
      } = ee;
      const {
        t: Re
      } = (0, Ke.F)(), ne = Pe(Qe, je);
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, Ae.jsx)("div", {
          className: "TutorialStepText",
          children: le
        }), (0, Ae.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ie.z)(Qe, je) && (0, Ae.jsx)(Ye.m, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ae || void 0 === ae || ae(), (0, ie.y)(Qe, je)
            },
            children: Re("tutorial:back")
          }), !Me && (0, Ae.jsx)(Ye.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ie.h)(je)
            },
            padDefaultFocus: !0,
            children: Re(ne ? "tutorial:done" : "tutorial:next")
          }), !ne && (0, Ae.jsx)(Ye.m, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ie.m)(Qe)
            },
            children: Re("tutorial:skip")
          })]
        })]
      })
    }
    const ce = 6;

    function ve(ee) {
      let {
        rect: Qe,
        margin: je
      } = ee;
      const le = Math.max(0, Qe.top - je),
        Me = Qe.bottom + je,
        ae = Math.max(0, Qe.left - je),
        Re = Qe.right + je;
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, Ae.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: le
          }
        }), (0, Ae.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Me,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ae.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: le,
            left: 0,
            width: ae,
            height: Me - le
          }
        }), (0, Ae.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: le,
            left: Re,
            right: 0,
            height: Me - le
          }
        })]
      })
    }

    function Se(ee) {
      let {
        target: Qe,
        placement: je,
        boxRef: le,
        className: Ye,
        spotlight: oe = !0,
        spotlightMargin: Ke = ce,
        children: ie
      } = ee;
      const {
        getArrowProps: we,
        getTooltipProps: fe,
        setTooltipRef: Ne,
        setTriggerRef: Pe,
        update: me
      } = (0, ne.c)({
        placement: je,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Ke]
      });
      (0, ae.useLayoutEffect)((() => {
        Pe(Qe)
      }), [Qe, Pe]);
      const pe = function(ee, Qe) {
        const [je, le] = (0, ae.useState)(null);
        return (0, ae.useEffect)((() => {
          if (!Qe || !ee) return void le(null);
          let je = 0,
            Me = null;
          const ae = () => {
            const Qe = ee.getBoundingClientRect();
            Me && Qe.left === Me.left && Qe.top === Me.top && Qe.width === Me.width && Qe.height === Me.height || (Me = Qe, le(Qe)), je = requestAnimationFrame(ae)
          };
          return ae(), () => {
            cancelAnimationFrame(je)
          }
        }), [ee, Qe]), je
      }(Qe, oe);
      (0, ae.useEffect)((() => {
        null === me || void 0 === me || me()
      }), [pe, me]), (0, ae.useEffect)((() => {
        if (oe || !Qe || !me) return;
        const ee = new ResizeObserver((() => {
          me()
        }));
        return ee.observe(Qe), Qe.parentElement && ee.observe(Qe.parentElement), () => {
          ee.disconnect()
        }
      }), [Qe, oe, me]), (0, ae.useEffect)((() => {
        oe && (null === Qe || void 0 === Qe || Qe.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Qe, oe]);
      const Se = (0, ae.useCallback)((ee => {
        Ne(ee), le && (le.current = ee)
      }), [Ne, le]);
      return (0, Re.createPortal)((0, Ae.jsxs)(Ae.Fragment, {
        children: [pe && (0, Ae.jsx)(ve, {
          rect: pe,
          margin: Ke
        }), (0, Ae.jsxs)("div", {
          ref: Se,
          ...fe({
            className: Me()("tooltip-container SmallTextLight TutorialStep", Ye)
          }),
          children: [ie, (0, Ae.jsx)("div", {
            ...we({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, re.m)())
    }
    const he = (0, ae.forwardRef)((function(ee, Qe) {
      let {
        placement: je = "right",
        children: le,
        ...Me
      } = ee;
      const Re = Ne(Me),
        ne = (0, ae.useRef)(null),
        Ye = (0, ae.useRef)(null);
      me(Me, Re, ne, Ye);
      const [re, oe] = (0, ae.useState)(null), Ke = le.ref, ie = (0, ae.useCallback)((ee => {
        Ye.current = ee, oe(ee), fe(Qe, ee), fe(Ke, ee)
      }), [Qe, Ke]);
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, ae.cloneElement)(le, {
          ref: ie
        }), Re && (0, Ae.jsx)(Se, {
          target: re,
          placement: je,
          boxRef: ne,
          children: (0, Ae.jsx)(pe, {
            ...Me
          })
        })]
      })
    }));

    function Ge(ee) {
      const Qe = Ne(ee),
        je = (0, ae.useRef)(null);
      return me(ee, Qe, je, null), Qe ? (0, Re.createPortal)((0, Ae.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ae.jsx)("div", {
          ref: je,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ae.jsx)(pe, {
            ...ee
          })
        })
      }), (0, re.m)()) : null
    }
  },
  42446: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    class le {
      constructor(ee, Qe, je) {
        this.iK = ee, this.beforeOpen = Qe, this.afterClose = je, this.open = !1, this.sw = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.sw && (this.open = !0, this.beforeOpen(this), this.emit())
        }, this.close = () => {
          this.closePanel(!1)
        }, this.dismiss = () => {
          this.closePanel(!0)
        }
      }
      isOpen() {
        return this.open
      }
      showOrRefresh() {
        this.open ? this.emit() : this.show()
      }
      closePanel(ee) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ee)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.sw = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.sw || (this.snapshot = this.buildSnapshot(), this.iK(this.snapshot))
      }
    }
  },
  40695: (ee, Qe, je) => {
    je.d(Qe, {
      D: () => Fe,
      H: () => Je,
      J: () => We,
      K: () => Ce,
      O: () => qe,
      P: () => ye,
      d: () => Ye,
      h: () => Be,
      i: () => ne,
      m: () => Ue,
      q: () => ge,
      u: () => Se,
      y: () => Te,
      z: () => Le
    });
    var le = je(42);
    const Me = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ae = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Re = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      ne = ae.filter((ee => "docsButton" !== ee)),
      Ye = Re.filter((ee => "aiHelperButton" !== ee)),
      re = "codeEditorTutorials",
      oe = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Ke = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ie = null,
      Ae = null;
    const we = new Set,
      fe = new Set;
    let Ne = null;
    const Pe = new Set,
      me = new Set;

    function pe() {
      me.forEach((ee => {
        ee()
      }))
    }

    function ce() {
      if (!ie) {
        const ee = le.i.getItem(re);
        ie = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ee && null !== ee ? ee : {}
        }
      }
      return ie
    }

    function ve(ee) {
      const Qe = ce();
      Qe[ee] || (ie = {
        ...Qe,
        [ee]: !0
      }, le.i.setItem(re, ie))
    }

    function Se(ee) {
      return "docsOverview" === ee ? ae : "aiHelperOverview" === ee ? Re : Ae ? Me[Ae] : []
    }

    function he(ee) {
      return ("worldCodeButton" !== ee || !ce().worldCodeIntroShown) && !Pe.has(ee)
    }

    function Ge(ee) {
      var Qe;
      return (null === (Qe = Ne) || void 0 === Qe ? void 0 : Qe.name) === ee ? Ne.stepsDone : we
    }

    function Fe(ee, Qe) {
      if (! function(ee) {
          return Ne ? Ne.name === ee : "welcome" === ee
        }(ee) || !he(Qe) || Ge(ee).has(Qe)) return !1;
      if (Ne) return !0;
      const je = oe[Qe];
      return je ? !ce()[je] || fe.has(Qe) : !ce()[Ke[ee]]
    }

    function ge(ee) {
      var Qe;
      return null !== (Qe = Se(ee).find((Qe => Fe(ee, Qe)))) && void 0 !== Qe ? Qe : null
    }

    function te(ee) {
      var Qe;
      ve(Ke[ee]), (null === (Qe = Ne) || void 0 === Qe ? void 0 : Qe.name) === ee && (Ne = null)
    }

    function Be(ee) {
      const Qe = (Ne ? [Ne.name] : ["welcome", "docsOverview"]).find((Qe => ge(Qe) === ee));
      if (!Qe) return;
      Ge(Qe).add(ee);
      const je = oe[ee];
      je && (ve(je), Ne || fe.add(ee)), null === ge(Qe) && te(Qe), pe()
    }

    function ze(ee, Qe) {
      const je = Se(ee),
        le = Ge(ee);
      for (let Me = je.indexOf(Qe) - 1; Me >= 0; Me--)
        if (le.has(je[Me]) && he(je[Me])) return je[Me];
      return null
    }

    function Le(ee, Qe) {
      return null !== ze(ee, Qe)
    }

    function Te(ee, Qe) {
      const je = ze(ee, Qe);
      je && (Ge(ee).delete(je), pe())
    }

    function Ue(ee) {
      te(ee), "welcome" === ee && Se("welcome").forEach((ee => {
        const Qe = oe[ee];
        Qe && ve(Qe)
      })), pe()
    }

    function qe(ee) {
      Ne = {
        name: ee,
        stepsDone: new Set
      }, pe()
    }

    function Je() {
      (Ne || 0 !== we.size || 0 !== fe.size) && (Ne = null, we.clear(), fe.clear(), pe())
    }

    function We(ee, Qe) {
      const je = Qe ? ee : Ae === ee ? null : Ae;
      je !== Ae && (Ae = je, pe())
    }

    function Ce(ee, Qe) {
      Pe.has(ee) === Qe && (Qe ? Pe.delete(ee) : Pe.add(ee), pe())
    }

    function ye(ee) {
      return me.add(ee), () => {
        me.delete(ee)
      }
    }
  },
  42484: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);