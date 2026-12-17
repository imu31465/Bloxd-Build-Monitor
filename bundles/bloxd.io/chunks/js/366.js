export const id = 366;
export const ids = [366];
export const modules = {
  55472: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => TT
    });
    var TO = MO(55478),
      SO = MO(55528),
      HO = MO(55532),
      IO = MO(63),
      uO = MO(80),
      kO = MO(55542),
      aO = MO(55551),
      QO = MO(7698),
      LO = MO(55554),
      gO = MO(2558),
      zO = MO(55562),
      EO = MO(55583),
      PO = MO.n(EO),
      xO = MO(55536),
      XO = MO(55538),
      pO = MO(1951),
      wO = MO(42248),
      CO = MO(706),
      ZO = MO(4232),
      KO = MO(41313),
      UO = MO(1926),
      sO = MO(675),
      AO = MO(1538),
      RO = MO(55628),
      jO = MO(55481),
      eO = MO(55489),
      yO = MO(2601),
      iO = MO(3411),
      YO = MO(18),
      WO = MO(1415),
      fO = MO(42326);
    const NO = 1e4,
      lO = 250,
      dO = 250;
    var qO = MO(55507);
    const hO = 50,
      rO = 100;
    const cO = 2e3,
      JO = jO.y.define(),
      BO = jO.y.define(),
      mO = jO.y.define();
    class FO extends eO.t {
      constructor(OO, DO, MO) {
        super(), this.colour = OO, this.playerName = DO, this.showName = MO
      }
      toDOM() {
        const OO = document.createElement("span");
        OO.className = "cm-remote-cursor-wrapper", OO.style.borderLeftColor = this.colour;
        const DO = document.createElement("span");
        if (DO.className = "cm-remote-cursor", DO.style.borderLeftColor = this.colour, OO.appendChild(DO), this.showName) {
          const DO = document.createElement("span");
          DO.className = "cm-remote-cursor-name", DO.style.backgroundColor = this.colour, DO.textContent = this.playerName, OO.appendChild(DO)
        }
        return OO
      }
      eq(OO) {
        return this.colour === OO.colour && this.playerName === OO.playerName && this.showName === OO.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function tO(OO, DO) {
      const MO = [],
        TO = [];
      for (const [, IO] of OO) {
        const OO = DO - IO.lastMoved < cO;
        if (MO.push({
            pos: IO.head,
            decoration: eO.b.widget({
              widget: new FO(IO.colour, IO.playerName, OO),
              side: 1
            })
          }), IO.anchor !== IO.head) {
          const OO = Math.min(IO.anchor, IO.head),
            DO = Math.max(IO.anchor, IO.head);
          TO.push({
            from: OO,
            to: DO,
            decoration: eO.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${IO.colour}33`
              }
            })
          })
        }
      }
      const SO = new jO.r,
        HO = [];
      for (const IO of MO) HO.push({
        bias: 1,
        deco: IO.decoration,
        from: IO.pos,
        to: IO.pos
      });
      for (const IO of TO) HO.push({
        bias: 0,
        deco: IO.decoration,
        from: IO.from,
        to: IO.to
      });
      HO.sort(((OO, DO) => OO.from - DO.from || OO.deco.startSide - DO.deco.startSide || OO.bias - DO.bias));
      for (const IO of HO) SO.add(IO.from, IO.to, IO.deco);
      return SO.finish()
    }
    const oO = jO.A.define({
      create: () => ({
        cursors: new Map,
        eS: eO.b.none
      }),
      update(OO, DO) {
        let MO = OO.cursors,
          TO = !1;
        if (DO.docChanged) {
          const OO = new Map;
          for (const [TO, SO] of MO) OO.set(TO, {
            ...SO,
            anchor: DO.changes.mapPos(SO.anchor, 1),
            head: DO.changes.mapPos(SO.head, 1)
          });
          MO = OO, TO = !0
        }
        for (const SO of DO.effects)
          if (SO.is(JO)) {
            if (!Number.isInteger(SO.value.anchor) || !Number.isInteger(SO.value.head)) {
              console.warn(`Code Editor: ignored player ${SO.value.playerId}'s cursor at ${SO.value.anchor}-${SO.value.head}`);
              continue
            }
            const HO = DO.state.doc.length,
              IO = {
                ...SO.value,
                anchor: Math.min(SO.value.anchor, HO),
                head: Math.min(SO.value.head, HO)
              };
            MO === OO.cursors && (MO = new Map(MO)), MO.set(IO.playerId, IO), TO = !0
          } else SO.is(BO) ? MO.has(SO.value) && (MO === OO.cursors && (MO = new Map(MO)), MO.delete(SO.value), TO = !0) : SO.is(mO) && (TO = !0);
        return TO ? {
          cursors: MO,
          eS: tO(MO, Date.now())
        } : OO
      },
      provide: OO => eO.j.eS.from(OO, (OO => OO.eS))
    });
    const vO = jO.y.define(),
      VO = eO.b.mark({
        class: "CodeInsertFlash"
      }),
      bO = jO.A.define({
        create: () => eO.b.none,
        update(OO, DO) {
          let MO = OO.map(DO.changes);
          for (const TO of DO.effects) TO.is(vO) && (MO = TO.value ? eO.b.set(VO.range(TO.value.from, TO.value.to)) : eO.b.none);
          return MO
        },
        provide: OO => eO.j.eS.from(OO)
      }),
      GO = jO.A.define({
        create: () => !1,
        update: (OO, DO) => OO || void 0 !== DO.annotation(jO.C.userEvent) && !DO.annotation(jO.C.remote)
      }),
      nO = [bO, GO];

    function OD(OO) {
      return OO.field(GO)
    }
    const DD = jO.y.define(),
      MD = ["CodeLineFlash", "CodeLineFlashAgain"].map((OO => eO.b.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${OO} 1500ms ease-out`
        }
      }))),
      TD = [jO.A.define({
        create: () => eO.b.none,
        update(OO, DO) {
          let MO = OO.map(DO.changes);
          for (const TO of DO.effects)
            if (TO.is(DD)) {
              const OO = MD[MO.iter().value === MD[0] ? 1 : 0];
              MO = null === TO.value ? eO.b.none : eO.b.set(OO.range(TO.value))
            } return MO
        },
        provide: OO => eO.j.eS.from(OO)
      }), eO.q.fromClass(class {
        constructor(OO) {
          this.view = OO, this.timer = void 0
        }
        update(OO) {
          OO.transactions.some((OO => OO.effects.some((OO => OO.is(DD) && null !== OO.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: DD.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      SD = 3e4;

    function HD(OO, DO) {
      const MO = (0, IO.useRef)(null);
      (0, IO.useEffect)((() => {
        var OO;
        (null === (OO = MO.current) || void 0 === OO ? void 0 : OO.path) !== DO && (MO.current = null)
      }), [DO]);
      const TO = OO => {
        var TO;
        const SO = MO.current;
        if (null === OO || void 0 === OO || !OO.dom.isConnected || !SO || SO.path !== DO) return;
        MO.current = null;
        const {
          LL: IO
        } = SO;
        if (IO && null !== IO.text && performance.now() - IO.at < SD) {
          const DO = function(OO, DO) {
            if (OO === DO) return null;
            const MO = Math.min(OO.length, DO.length);
            let TO = 0;
            for (; TO < MO && OO[TO] === DO[TO];) TO++;
            let SO = 0;
            for (; SO < MO - TO && OO[OO.length - 1 - SO] === DO[DO.length - 1 - SO];) SO++;
            return {
              from: TO,
              to: OO.length - SO,
              insert: DO.slice(TO, DO.length - SO)
            }
          }(OO.state.doc.toString(), IO.text);
          null !== DO && OO.dispatch({
            changes: DO,
            userEvent: IO.placed ? "input" : void 0
          })
        }
        const {
          doc: uO
        } = OO.state, kO = uO.line(Math.min(Math.max(SO.line, 1), uO.lines)), aO = kO.from + Math.min(null !== (TO = SO.column) && void 0 !== TO ? TO : 0, kO.length), QO = [HO.d.scrollIntoView(aO, {
          y: "center"
        }), ...IO ? [] : [DD.of(kO.from)]];
        OO.dispatch({
          selection: {
            anchor: aO
          },
          effects: QO,
          userEvent: null !== IO && void 0 !== IO && IO.placed ? "select" : void 0
        }), !1 !== (null === IO || void 0 === IO ? void 0 : IO.focused) && OO.focus()
      };
      return (0, UO.f)("CodeEditorGoToLine", (DO => {
        MO.current = DO, TO(OO.current)
      })), (0, UO.f)("CodeEditorKeepEdits", (() => {
        const TO = OO.current;
        if (null === TO || !TO.dom.isConnected || null === DO) return;
        const {
          doc: SO,
          selection: HO
        } = TO.state, {
          head: IO
        } = HO.main, uO = SO.lineAt(IO), kO = {
          text: (0, RO.k)(TO.state).length > 0 ? SO.toString() : null,
          at: performance.now(),
          focused: TO.hasFocus,
          placed: OD(TO.state)
        };
        MO.current = {
          path: DO,
          line: uO.number,
          column: IO - uO.from,
          LL: kO
        }
      })), OO => {
        var SO;
        const HO = MO.current;
        !1 === (null === HO || void 0 === HO || null === (SO = HO.LL) || void 0 === SO ? void 0 : SO.focused) && HO.path === DO || OO.focus(), TO(OO)
      }
    }
    var ID = MO(5307),
      uD = MO(1489);

    function kD(OO, DO) {
      const {
        t: MO
      } = (0, uD.E)();
      (0, UO.f)("CodeEditorInsertText", (TO => {
        let {
          text: SO,
          focus: HO
        } = TO;
        const IO = OO.current,
          uO = null !== IO && void 0 !== IO && IO.dom.isConnected ? function(OO, DO) {
            if (!OD(OO)) return null;
            const {
              from: MO,
              to: TO
            } = OO.selection.main, SO = MO + DO.length;
            return {
              changes: {
                from: MO,
                to: TO,
                insert: DO
              },
              selection: {
                anchor: SO
              },
              effects: [eO.j.scrollIntoView(SO, {
                y: "center"
              }), vO.of({
                from: MO,
                to: SO
              })],
              userEvent: "input"
            }
          }(IO.state, SO) : null;
        null !== IO && null !== uO ? (IO.dispatch(uO), HO && IO.focus(), setTimeout((() => {
          IO.dom.isConnected && IO.dispatch({
            effects: vO.of(null)
          })
        }), 1500)) : (0, ID.l)(SO).then((() => {
          DO({
            message: MO("codeEditorWorld:pickCopied", {
              coords: SO
            }),
            type: "success"
          })
        }), (OO => {
          console.error("Pick could not copy the coordinates", OO), DO({
            message: MO("codeEditorWorld:pickPlaceCursor", {
              coords: SO
            }),
            type: "warning"
          })
        }))
      }))
    }
    var aD = MO(42324);

    function QD(OO, DO) {
      var MO;
      if ("ExportDeclaration" === OO.name) {
        var TO;
        const MO = null !== (TO = OO.getChild("FunctionDeclaration")) && void 0 !== TO ? TO : OO.getChild("VariableDeclaration");
        return MO ? QD(MO, DO) : []
      }
      if ("FunctionDeclaration" === OO.name || "VariableDeclaration" === OO.name) return OO.getChildren("VariableDefinition");
      const SO = "ExpressionStatement" === OO.name ? null === (MO = OO.getChild("AssignmentExpression")) || void 0 === MO ? void 0 : MO.firstChild : null;
      return "VariableName" === (null === SO || void 0 === SO ? void 0 : SO.name) ? [SO] : "MemberExpression" === (null === SO || void 0 === SO ? void 0 : SO.name) && "globalThis." === DO(SO.from, SO.from + 11) && SO.lastChild ? [SO.lastChild] : []
    }
    var LD = MO(42234);
    const gD = 3e3;

    function zD(OO) {
      return OO >= 10 ? 5 * Math.round(OO / 5) : Math.max(1, Math.round(OO))
    }

    function ED(OO) {
      return OO < 10 ? Math.round(10 * OO) / 10 : OO < 1e3 ? Math.round(OO) : 100 * Math.round(OO / 100)
    }

    function PD(OO) {
      const DO = Math.floor(OO / 1e3);
      return DO < 60 ? {
        unit: "s",
        count: DO
      } : {
        unit: "min",
        count: Math.floor(DO / 60)
      }
    }
    var xD = MO(9432),
      XD = MO(1540);

    function pD(OO, DO) {
      return (0, uD.z)(XD.d.get().getCurrentLanguageCode(), OO, DO)
    }

    function wD() {
      return XD.d.get().getCurrentLanguageCode() === XD.b.ENGLISH ? xD.q : new Map
    }

    function CD(OO, DO) {
      let {
        agoMs: MO
      } = OO;
      if (null === MO || MO < 1e3) return DO("codeEditorWhatRan:justNow");
      const {
        unit: TO,
        count: SO
      } = PD(MO);
      return DO("s" === TO ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(SO)
      })
    }

    function ZD(OO, DO) {
      let {
        errors: MO
      } = OO;
      return 1 === MO ? DO("codeEditorConsole:activityErrorsOne") : DO("codeEditorConsole:activityErrors", {
        count: String(MO)
      })
    }

    function KD(OO, DO) {
      let {
        ms: MO
      } = OO;
      const TO = ED(MO);
      return TO < 1e3 ? DO("codeEditorWhatRan:msTotal", {
        ms: String(TO)
      }) : DO("codeEditorWhatRan:secondsTotal", {
        seconds: (TO / 1e3).toFixed(1)
      })
    }

    function UD(OO, DO) {
      let MO;
      return "waiting" === OO.state ? DO("codeEditorWhatRan:notYet") : (MO = "running" === OO.state ? DO("codeEditorWhatRan:running", {
        count: String(zD(OO.perSecond))
      }) : 1 === OO.runs ? DO("codeEditorWhatRan:ranOnce", {
        ago: CD(OO, DO)
      }) : DO("codeEditorWhatRan:ranTimes", {
        count: String(OO.runs),
        ago: CD(OO, DO)
      }), MO = DO("codeEditorWhatRan:withTotal", {
        label: MO,
        total: KD(OO, DO)
      }), OO.errors > 0 ? DO("codeEditorWhatRan:withErrors", {
        label: MO,
        errors: ZD(OO, DO)
      }) : MO)
    }

    function sD(OO, DO, MO) {
      const TO = MO.get(OO);
      return void 0 === TO ? DO("codeEditorWhatRan:waitsForUnknown") : DO("codeEditorWhatRan:waitsFor", {
        when: TO
      })
    }
    const AD = 1e3,
      RD = 3e3,
      jD = jO.y.define(),
      eD = jO.A.define({
        create: () => null,
        update(OO, DO) {
          for (const MO of DO.effects) MO.is(jD) && (OO = MO.value);
          return OO
        }
      });

    function yD(OO) {
      var DO;
      return JSON.stringify(null !== (DO = null === OO || void 0 === OO ? void 0 : OO.map((OO => {
        let {
          callback: DO,
          state: MO,
          runs: TO,
          errors: SO,
          ms: HO,
          fresh: IO,
          perSecond: uO,
          agoMs: kO
        } = OO;
        return [DO, MO, TO, SO, ED(HO), IO, zD(uO), null === kO ? null : PD(kO)]
      }))) && void 0 !== DO ? DO : null)
    }

    function iD(OO) {
      var DO;
      let {
        source: MO,
        now: TO
      } = OO;
      const {
        activity: SO,
        runs: HO
      } = MO.getState();
      return null === SO || "notStarted" === (null === (DO = (0, aD.g)(HO)) || void 0 === DO ? void 0 : DO.verdict) ? null : function(OO, DO) {
        const MO = Math.max(1, OO.windowMs / 1e3);
        return OO.callbacks.filter((OO => {
          let {
            callback: DO
          } = OO;
          return DO !== LD.i
        })).map((OO => {
          let {
            callback: TO,
            runs: SO,
            recentRuns: HO,
            errors: IO,
            ms: uO,
            lastRanAt: kO
          } = OO;
          const aO = null === kO ? null : Math.max(0, DO - kO),
            QO = HO / MO;
          let LO = "waiting";
          return null !== aO && (LO = QO > 1 ? "running" : "ran"), {
            callback: TO,
            state: LO,
            runs: SO,
            errors: IO,
            ms: uO,
            fresh: null !== aO && aO <= gD,
            perSecond: QO,
            agoMs: aO
          }
        }))
      }(SO, TO())
    }

    function YD(OO) {
      return eO.q.fromClass(class {
        constructor(DO) {
          this.view = DO, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = yD(DO.state.field(eD)), this.unsubscribe = OO.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), AD)
        }
        refresh() {
          let DO = iD(OO);
          const MO = this.view.state.field(eD);
          null === DO && null !== MO ? (this.clearedAt ??= OO.now(), OO.now() - this.clearedAt < RD && (DO = MO)) : this.clearedAt = null;
          const TO = yD(DO);
          TO !== this.shown && (this.shown = TO, this.view.dispatch({
            effects: jD.of(DO)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class WD extends eO.t {
      constructor(OO, DO) {
        super(), this.text = OO, this.className = DO
      }
      eq(OO) {
        return OO.text === this.text && OO.className === this.className
      }
      toDOM() {
        const OO = document.createElement("span");
        return OO.className = this.className, OO.textContent = this.text, OO
      }
    }
    class fD extends eO.t {
      constructor(OO, DO) {
        super(), this.title = OO, this.text = DO
      }
      eq(OO) {
        return OO.title === this.title && OO.text === this.text
      }
      toDOM() {
        const OO = document.createElement("div");
        OO.className = "WhatRanWaitingBox";
        const DO = document.createElement("strong");
        return DO.textContent = this.title, OO.append(DO, ` ${this.text}`), OO
      }
    }

    function ND(OO) {
      let {
        state: DO,
        fresh: MO,
        errors: TO
      } = OO;
      return `WhatRan-${DO}${MO?" WhatRanFresh":""}${TO>0?" WhatRanErrors":""}`
    }

    function lD(OO, DO) {
      let {
        translate: MO,
        plainWords: TO
      } = DO;
      const SO = OO.field(eD);
      if (null === SO) return eO.b.none;
      const HO = new Map(SO.map((OO => [OO.callback, OO]))),
        IO = (DO, MO) => OO.sliceDoc(DO, MO),
        uO = TO(),
        kO = [];
      for (const {
          callback: aO,
          from: QO,
          to: LO
        }
        of
        function(OO, DO, MO) {
          const TO = new Map;
          for (let SO = OO.topNode.firstChild; null !== SO; SO = SO.nextSibling)
            for (const OO of QD(SO, DO)) {
              const HO = DO(OO.from, OO.to);
              MO.has(HO) && (TO.delete(HO), TO.set(HO, {
                callback: HO,
                from: SO.from,
                to: SO.to
              }))
            }
          return [...TO.values()]
        }((0, qO.eb)(OO), IO, new Set(HO.keys()))) {
        const DO = HO.get(aO),
          TO = ND(DO),
          SO = eO.b.line({
            class: `WhatRanLine ${TO}`
          }),
          IO = OO.doc.lineAt(QO),
          gO = OO.doc.lineAt(LO);
        for (let MO = IO.number; MO <= gO.number; MO++) kO.push(SO.range(OO.doc.line(MO).from));
        const zO = new WD(UD(DO, MO), `WhatRanLabel ${TO}`);
        if (kO.push(eO.b.widget({
            widget: zO,
            side: 1
          }).range(IO.to)), "waiting" === DO.state) {
          const OO = new fD(MO("codeEditorWhatRan:waitingTitle"), sD(aO, MO, uO));
          kO.push(eO.b.widget({
            widget: OO,
            block: !0,
            side: 2
          }).range(IO.to))
        }
      }
      return eO.b.set(kO, !0)
    }

    function dD(OO) {
      return jO.A.define({
        create: DO => lD(DO, OO),
        update: (DO, MO) => MO.state.field(eD) !== MO.startState.field(eD, !1) || MO.docChanged || (0, qO.eb)(MO.state) !== (0, qO.eb)(MO.startState) ? lD(MO.state, OO) : DO,
        provide: OO => eO.j.eS.from(OO)
      })
    }
    var qD = MO(55519);
    const hD = "#e45649",
      rD = "#383a42",
      cD = "#696c77",
      JD = "#986801",
      BD = "#e5e5e6",
      mD = "#fafafa",
      FD = "#eaeaeb",
      tD = "#526fff",
      oD = eO.j.theme({
        "&": {
          color: rD,
          backgroundColor: mD
        },
        ".cm-content": {
          caretColor: tD
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: tD
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: rD
        },
        ".cm-panels.cm-panels-top": {
          borderBottom: "2px solid #d4d4d6"
        },
        ".cm-panels.cm-panels-bottom": {
          borderTop: "2px solid #d4d4d6"
        },
        ".cm-searchMatch": {
          backgroundColor: "#72a1ff40",
          outline: "1px solid #457dff"
        },
        ".cm-searchMatch.cm-searchMatch-selected": {
          backgroundColor: "#6199ff2f"
        },
        ".cm-activeLine": {
          backgroundColor: "#383a420a"
        },
        ".cm-selectionMatch": {
          backgroundColor: "#50a14f26"
        },
        "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#4078f233"
        },
        ".cm-gutters": {
          backgroundColor: mD,
          color: cD,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: BD
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: FD
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: FD,
          borderBottomColor: FD
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: BD,
            color: rD
          }
        }
      }, {
        dark: !1
      }),
      vD = qO.b.define([{
        tag: qD.n.keyword,
        color: "#a626a4"
      }, {
        tag: [qD.n.name, qD.n.deleted, qD.n.character, qD.n.propertyName, qD.n.macroName],
        color: hD
      }, {
        tag: [qD.n.function(qD.n.variableName), qD.n.labelName],
        color: "#4078f2"
      }, {
        tag: [qD.n.color, qD.n.constant(qD.n.name), qD.n.standard(qD.n.name)],
        color: JD
      }, {
        tag: [qD.n.definition(qD.n.name), qD.n.separator],
        color: rD
      }, {
        tag: [qD.n.typeName, qD.n.className, qD.n.number, qD.n.changed, qD.n.annotation, qD.n.modifier, qD.n.self, qD.n.namespace],
        color: "#c18401"
      }, {
        tag: [qD.n.operator, qD.n.operatorKeyword, qD.n.url, qD.n.escape, qD.n.regexp, qD.n.link, qD.n.special(qD.n.string)],
        color: "#0184bc"
      }, {
        tag: [qD.n.meta, qD.n.comment],
        color: cD
      }, {
        tag: qD.n.strong,
        fontWeight: "bold"
      }, {
        tag: qD.n.emphasis,
        fontStyle: "italic"
      }, {
        tag: qD.n.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: qD.n.link,
        color: cD,
        textDecoration: "underline"
      }, {
        tag: qD.n.heading,
        fontWeight: "bold",
        color: hD
      }, {
        tag: [qD.n.atom, qD.n.bool, qD.n.special(qD.n.variableName)],
        color: JD
      }, {
        tag: [qD.n.processingInstruction, qD.n.string, qD.n.inserted],
        color: "#50a14f"
      }, {
        tag: qD.n.invalid,
        color: "#000000"
      }]),
      VD = [oD, (0, qO.$)(vD)];
    var bD = MO(42350),
      GD = MO(55636);
    const nD = HO.k.define(),
      OM = HO.o.define({
        create: () => !1,
        update(OO, DO) {
          for (const MO of DO.effects) MO.is(nD) && (OO = MO.value);
          return OO
        }
      }),
      DM = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function MM(OO, DO) {
      return [OM, HO.q.fromClass(class {
        constructor(OO) {
          this.view = OO, this.onDown = OO => {
            const DO = OO.target instanceof Element && null !== OO.target.closest(".cm-tooltip");
            0 !== OO.button || DO || this.view.state.field(OM) || this.view.dispatch({
              effects: nD.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(OM) && this.view.dispatch({
              effects: nD.of(!1)
            })
          }, OO.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), HO.w.compute(["selection", OM], (MO => function(OO, DO, MO) {
        const TO = OO.selection.main;
        return TO.empty || OO.field(OM) || OO.sliceDoc(TO.from, TO.to).trim().length < 2 ? null : {
          pos: TO.from,
          above: !0,
          create: OO => {
            const TO = document.createElement("div");
            TO.className = "CodeSelectionActions", TO.setAttribute("role", "toolbar"), TO.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: SO,
                label: HO
              }
              of DM) {
              if (!MO && "explain" !== SO) continue;
              const IO = document.createElement("button");
              IO.type = "button", IO.textContent = HO, "change" !== SO && (IO.title = GD.e, IO.dataset.asksAi = "true"), IO.addEventListener("mousedown", (OO => {
                OO.preventDefault()
              })), IO.addEventListener("click", (() => {
                const MO = OO.state.selection.main;
                if (MO.empty) return;
                const TO = {
                  action: SO,
                  path: DO,
                  fromLine: OO.state.doc.lineAt(MO.from).number,
                  toLine: OO.state.doc.lineAt(MO.to > MO.from && OO.state.doc.lineAt(MO.to).from === MO.to ? MO.to - 1 : MO.to).number,
                  text: OO.state.sliceDoc(MO.from, MO.to)
                };
                YO.k.kL("WorldCodeAiSelection", TO), OO.dispatch({
                  selection: {
                    anchor: MO.to
                  }
                })
              })), TO.appendChild(IO)
            }
            return {
              dom: TO
            }
          }
        }
      }(MO, OO, DO)))]
    }
    var TM = MO(42320);
    const SM = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      HM = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function IM(OO, DO) {
      const MO = OO[DO];
      let TO = "",
        SO = !1,
        HO = DO + 1;
      for (; HO < OO.length && OO[HO] !== MO && ("`" === MO || "\n" !== OO[HO]);)
        if ("\\" !== OO[HO]) "`" === MO && "$" === OO[HO] && "{" === OO[HO + 1] && (SO = !0), SO || (TO += OO[HO]), HO++;
        else {
          var IO;
          const DO = null !== (IO = OO[HO + 1]) && void 0 !== IO ? IO : "";
          var uO;
          SO || (TO += null !== (uO = HM[DO]) && void 0 !== uO ? uO : DO), HO += 2
        } return {
        end: HO + 1,
        text: TO,
        dynamic: SO
      }
    }

    function uM(OO) {
      const DO = [],
        MO = new Map,
        TO = [];
      let SO = 1,
        HO = 0;
      for (; HO < OO.length;) {
        const uO = OO[HO];
        if ("\n" === uO) SO++, HO++;
        else if ("/" === uO && "/" === OO[HO + 1]) HO = OO.indexOf("\n", HO), HO = -1 === HO ? OO.length : HO;
        else if ("/" === uO && "*" === OO[HO + 1]) {
          const DO = OO.indexOf("*/", HO + 2),
            MO = -1 === DO ? OO.length : DO + 2;
          SO += OO.slice(HO, MO).split("\n").length - 1, HO = MO
        } else if ("'" === uO || '"' === uO || "`" === uO) {
          const {
            end: DO
          } = IM(OO, HO);
          SO += OO.slice(HO, DO).split("\n").length - 1, HO = DO
        } else if ("{" === uO) TO.push(HO++);
        else if ("}" === uO) {
          const OO = TO.pop();
          void 0 !== OO && MO.set(OO, HO), HO++
        } else {
          var IO;
          SM.lastIndex = HO;
          if (!(/[\w$.]/.test(null !== (IO = OO[HO - 1]) && void 0 !== IO ? IO : "") ? null : SM.exec(OO))) {
            HO++;
            continue
          }
          const MO = SM.lastIndex,
            TO = OO[MO],
            uO = "'" === TO || '"' === TO || "`" === TO ? IM(OO, MO).text : "";
          DO.push({
            pos: HO,
            line: SO,
            literal: "" === uO ? null : uO
          }), HO = MO
        }
      }
      return {
        code: OO,
        logCalls: DO,
        closingBrace: MO
      }
    }

    function kM(OO, DO) {
      const MO = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${TO=DO,TO.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var TO;
      const SO = [...OO.matchAll(MO)];
      if (1 !== SO.length) return;
      const {
        index: HO
      } = SO[0];
      return {
        line: OO.slice(0, HO).split("\n").length,
        index: HO,
        end: HO + SO[0][0].length
      }
    }

    function aM(OO, DO) {
      var MO;
      return null === (MO = kM(OO, DO)) || void 0 === MO ? void 0 : MO.line
    }

    function QM(OO, DO) {
      const MO = kM(OO.code, DO);
      if (!MO) return;
      const TO = OO.code.indexOf("\n", OO.code.indexOf("\n", MO.end) + 1),
        SO = -1 === TO ? OO.code.length : TO;
      for (const [HO, IO] of OO.closingBrace)
        if (HO >= MO.end && HO < SO) return {
          from: HO,
          to: IO
        }
    }

    function LM(OO, DO, MO, TO) {
      const SO = new Map;
      for (const IO of new Set([...TO, MO])) {
        const DO = QM(OO, IO);
        DO && SO.set(IO, DO)
      }
      if (MO !== LD.i && !SO.has(MO)) return;
      const HO = OO.logCalls.filter((OO => {
        if (null !== OO.literal && !DO.startsWith(`"${OO.literal}`)) return !1;
        for (const [DO, TO] of SO)
          if (DO !== MO && OO.pos > TO.from && OO.pos < TO.to) return !1;
        return !0
      }));
      return 1 === HO.length ? HO[0].line : void 0
    }

    function gM(OO) {
      var DO;
      const MO = OO.runs.at(-1);
      return "pending" === (null === MO || void 0 === MO ? void 0 : MO.verdict) ? null : null !== (DO = null === MO || void 0 === MO ? void 0 : MO.id) && void 0 !== DO ? DO : 0
    }

    function zM(OO, DO) {
      return "notStarted" === OO.kind || "notStarted" !== (null === DO || void 0 === DO ? void 0 : DO.verdict) && ("error" === OO.kind || "log" === OO.kind)
    }

    function EM(OO, DO, MO) {
      const TO = (0, LD.n)(OO.kind);
      return {
        line: DO,
        kind: TO ? "error" : "log",
        anchor: MO,
        ...void 0 !== OO.callback ? {
          callback: OO.callback
        } : {},
        text: TO ? (0, TM.c)(OO.text).text : OO.text,
        raw: OO.text,
        count: OO.count,
        lastAt: OO.lastAt,
        emptyValue: TO && /\b(?:undefined|null)\b/.test(OO.text),
        entryIds: [OO.id]
      }
    }

    function PM(OO) {
      return ("error" === OO.kind ? 2 : 0) + ("line" === OO.anchor ? 1 : 0)
    }

    function xM(OO, DO, MO, TO) {
      var SO;
      const HO = OO.runs.at(-1),
        IO = null !== (SO = null === HO || void 0 === HO ? void 0 : HO.callbacks) && void 0 !== SO ? SO : [],
        uO = new Map,
        kO = OO => {
          const DO = uO.get(OO.line);
          uO.set(OO.line, DO ? function(OO, DO) {
            const [MO, TO] = PM(DO) > PM(OO) || PM(DO) === PM(OO) && DO.lastAt >= OO.lastAt ? [DO, OO] : [OO, DO];
            return {
              ...MO,
              count: MO.kind === TO.kind ? MO.count + TO.count : MO.count,
              lastAt: Math.max(MO.lastAt, TO.lastAt),
              entryIds: [...MO.entryIds, ...TO.entryIds]
            }
          }(DO, OO) : OO)
        };
      let aO;
      for (const QO of function(OO) {
          const DO = gM(OO);
          return OO.entries.filter((OO => OO.runId === DO))
        }(OO)) {
        if (!zM(QO, HO) || !((0, LD.n)(QO.kind) ? TO.errors : TO.logs)) continue;
        if (QO.location) {
          QO.location.path === DO && kO(EM(QO, QO.location.line, "line"));
          continue
        }
        const OO = QO.codeBlock && DO === bD.c ? LD.i : QO.callback;
        if (void 0 === OO) continue;
        if ("log" === QO.kind) {
          aO ??= uM(MO);
          const DO = LM(aO, QO.text, OO, IO);
          void 0 !== DO && kO(EM(QO, DO, "line"));
          continue
        }
        const SO = OO === LD.i ? void 0 : aM(MO, OO);
        void 0 !== SO && kO(EM(QO, SO, "callback"))
      }
      return [...uO.values()].sort(((OO, DO) => OO.line - DO.line))
    }

    function XM(OO, DO) {
      return (0, uD.z)(XD.d.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${OO}`, DO)
    }

    function pM(OO, DO, MO) {
      const TO = document.createElement(OO);
      return TO.className = DO, MO.appendChild(TO), TO
    }
    class wM {
      constructor(OO) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const DO = pM("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = pM("strong", "cm-codeNotePopoverTitle", DO);
        const MO = pM("button", "cm-codeNotePopoverClose", DO);
        MO.type = "button", MO.textContent = "\xd7", MO.setAttribute("aria-label", XM("close")), MO.addEventListener("mousedown", (OO => {
          OO.preventDefault()
        })), MO.addEventListener("click", OO), this.value = pM("pre", "cm-codeNotePopoverValue", this.dom), this.count = pM("div", "cm-codeNotePopoverCount", this.dom), this.where = pM("div", "cm-codeNotePopoverWhere", this.dom), this.stale = pM("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = XM("stale"), this.raw = pM("details", "cm-codeNotePopoverRaw", this.dom), pM("summary", "", this.raw).textContent = XM("raw"), this.rawText = pM("pre", "", this.raw)
      }
      show(OO) {
        var DO;
        const MO = "error" === OO.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", MO), this.title.textContent = MO ? OO.text : XM("logTitle"), this.value.hidden = MO, this.value.textContent = MO ? "" : OO.text, this.count.hidden = OO.count < 2, this.count.textContent = XM(MO ? "happened" : "printed", {
          count: String(OO.count)
        }), this.where.textContent = XM(function(OO) {
          return "log" === OO.kind ? "whereLog" : "callback" === OO.anchor ? "whereCallback" : OO.emptyValue ? "whereEmpty" : "whereLine"
        }(OO), {
          callback: null !== (DO = OO.callback) && void 0 !== DO ? DO : ""
        }), this.stale.hidden = !OO.stale, this.raw.hidden = !MO || OO.raw === OO.text, this.rawText.textContent = OO.raw
      }
    }
    const CM = 3,
      ZM = 250,
      KM = new WeakMap,
      UM = jO.y.define(),
      sM = jO.y.define();

    function AM(OO, DO, MO) {
      return DO.notes.flatMap((TO => {
        const SO = function(OO, DO, MO) {
          if (MO < 1 || MO > OO.lines) return null;
          const {
            from: TO,
            to: SO
          } = OO.line(MO);
          return {
            pos: DO.mapPos(TO, 1),
            stale: !1 !== DO.touchesRange(TO, SO)
          }
        }(DO.ran, DO.changes, TO.line);
        return SO ? [{
          ...TO,
          path: OO,
          lineNow: MO.lineAt(SO.pos).number,
          stale: SO.stale || DO.lostEdits
        }] : []
      }))
    }

    function RM(OO) {
      return JSON.stringify(OO.map((OO => {
        let {
          line: DO,
          kind: MO,
          anchor: TO,
          count: SO,
          text: HO
        } = OO;
        return [DO, MO, TO, SO, HO]
      })))
    }
    class jM extends eO.t {
      constructor(OO, DO) {
        super(), this.note = OO, this.toggle = DO
      }
      eq(OO) {
        const [DO, MO] = [this.note, OO.note];
        return DO.line === MO.line && DO.kind === MO.kind && DO.anchor === MO.anchor && DO.text === MO.text && DO.count === MO.count && DO.stale === MO.stale
      }
      toDOM() {
        const {
          note: OO
        } = this, DO = document.createElement("span");
        DO.className = `cm-codeNoteChip cm-codeNote-${OO.kind}`, DO.classList.toggle("cm-codeNoteSomewhere", "callback" === OO.anchor), DO.classList.toggle("cm-codeNoteStale", OO.stale), DO.setAttribute("role", "button"), DO.title = OO.text;
        const MO = document.createElement("span");
        if (MO.className = "cm-codeNoteChipText", MO.textContent = function(OO) {
            return "log" === OO.kind ? OO.text : (0, TM.c)(OO.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(OO), DO.appendChild(MO), OO.count > 1) {
          const MO = document.createElement("span");
          MO.className = "cm-codeNoteChipCount", MO.textContent = `\xd7${OO.count}`, DO.appendChild(MO)
        }
        return DO.addEventListener("mousedown", (OO => {
          OO.preventDefault()
        })), DO.addEventListener("click", (() => {
          this.toggle(OO.line)
        })), DO
      }
    }
    class eM extends eO.m {
      constructor(OO) {
        super(), this.note = OO
      }
      eq(OO) {
        var DO, MO, TO, SO, HO, IO;
        return (null === (DO = this.note) || void 0 === DO ? void 0 : DO.kind) === (null === (MO = OO.note) || void 0 === MO ? void 0 : MO.kind) && (null === (TO = this.note) || void 0 === TO ? void 0 : TO.anchor) === (null === (SO = OO.note) || void 0 === SO ? void 0 : SO.anchor) && (null === (HO = this.note) || void 0 === HO ? void 0 : HO.stale) === (null === (IO = OO.note) || void 0 === IO ? void 0 : IO.stale)
      }
      toDOM() {
        const OO = document.createElement("span"),
          {
            note: DO
          } = this;
        return OO.className = DO ? `cm-codeNoteDot cm-codeNote-${DO.kind}` : "cm-codeNoteDot", OO.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === DO || void 0 === DO ? void 0 : DO.anchor)), OO.classList.toggle("cm-codeNoteStale", !0 === (null === DO || void 0 === DO ? void 0 : DO.stale)), OO
      }
    }

    function yM(OO, DO, MO) {
      var TO;
      if (!DO.errors && !DO.logs) return [];
      const SO = null !== (TO = KM.get(MO)) && void 0 !== TO ? TO : new Map;
      KM.set(MO, SO);
      const HO = jO.A.define({
          create(TO) {
            const HO = MO.getState(),
              IO = gM(HO),
              uO = SO.get(OO),
              kO = {
                ran: TO.doc,
                changes: jO.ChangeSet.empty(TO.doc.length),
                lostEdits: !1
              };
            let aO = kO;
            uO && uO.runKey === IO && (aO = uO.changes.apply(uO.ran).eq(TO.doc) ? uO : {
              ...kO,
              lostEdits: !0
            });
            const QO = null === IO ? [] : xM(HO, OO, aO.ran.toString(), DO),
              LO = {
                runKey: IO,
                ran: aO.ran,
                changes: aO.changes,
                lostEdits: aO.lostEdits,
                notes: QO,
                openLine: null
              };
            return {
              ...LO,
              placed: AM(OO, LO, TO.doc)
            }
          },
          update(DO, MO) {
            let TO = DO;
            MO.docChanged && (TO = {
              ...TO,
              changes: TO.changes.compose(MO.changes)
            });
            for (const OO of MO.effects)
              if (OO.is(UM)) {
                const {
                  runKey: DO,
                  notes: SO
                } = OO.value, HO = DO !== TO.runKey;
                HO && null !== TO.runKey && (TO = {
                  ...TO,
                  ran: MO.state.doc,
                  changes: jO.ChangeSet.empty(MO.state.doc.length),
                  lostEdits: !1
                }), TO = {
                  ...TO,
                  runKey: DO,
                  notes: SO,
                  openLine: HO ? null : TO.openLine
                }
              } else OO.is(sM) && (TO = {
                ...TO,
                openLine: OO.value
              });
            return TO === DO ? DO : {
              ...TO,
              placed: AM(OO, TO, MO.state.doc)
            }
          },
          provide: OO => eO.qb.compute([OO], (DO => {
            const {
              openLine: MO,
              placed: TO
            } = DO.field(OO), SO = TO.find((OO => OO.line === MO));
            return SO ? {
              pos: DO.doc.line(SO.lineNow).to,
              above: !1,
              create: uO(SO.line)
            } : null
          }))
        }),
        IO = new Map;

      function uO(OO) {
        let DO = IO.get(OO);
        return DO || (DO = DO => {
          const MO = new wM((() => {
              DO.dispatch({
                effects: sM.of(null)
              })
            })),
            TO = DO => {
              const TO = DO.field(HO).placed.find((DO => DO.line === OO));
              TO && MO.show(TO)
            };
          return TO(DO.state), {
            dom: MO.dom,
            update: OO => {
              TO(OO.state)
            }
          }
        }, IO.set(OO, DO)), DO
      }
      const kO = eO.q.fromClass(class {
        constructor(OO) {
          this.view = OO, this.eS = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = OO => {
            const DO = this.view.state.field(HO).openLine;
            this.view.dispatch({
              effects: sM.of(DO === OO ? null : OO)
            })
          }, this.eS = this.chips(), this.unsubscribe = MO.subscribe((() => {
            this.schedule()
          }))
        }
        update(DO) {
          const MO = DO.state.field(HO);
          (DO.docChanged || DO.viewportChanged || DO.startState.field(HO) !== MO) && (this.eS = this.chips()), DO.docChanged && this.schedule(), SO.set(OO, MO)
        }
        destroy() {
          var OO;
          window.clearTimeout(null !== (OO = this.timer) && void 0 !== OO ? OO : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: OO
          } = this.view, DO = [... function(OO, DO, MO) {
            const TO = OO.filter(DO).sort(((OO, DO) => PM(DO) - PM(OO) || OO.line - DO.line));
            return new Set(TO.slice(0, MO))
          }(OO.field(HO).placed, (DO => {
            const {
              from: MO,
              to: TO
            } = OO.doc.line(DO.lineNow);
            return this.view.HMO.some((OO => OO.from <= TO && OO.to >= MO))
          }), CM)].map((DO => eO.b.widget({
            widget: new jM(DO, this.toggle),
            side: 1
          }).range(OO.doc.line(DO.lineNow).to)));
          return eO.b.set(DO, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), ZM))
        }
        refresh() {
          const TO = MO.getState(),
            SO = gM(TO),
            IO = this.view.state.field(HO),
            uO = SO !== IO.runKey && null !== IO.runKey ? this.view.state.doc : IO.ran,
            kO = null === SO ? [] : xM(TO, OO, uO.toString(), DO);
          SO === IO.runKey && RM(kO) === RM(IO.notes) || this.view.dispatch({
            effects: UM.of({
              runKey: SO,
              notes: kO
            })
          })
        }
      }, {
        provide: OO => eO.j.eS.of((DO => {
          var MO, TO;
          return null !== (MO = null === (TO = DO.plugin(OO)) || void 0 === TO ? void 0 : TO.eS) && void 0 !== MO ? MO : eO.b.none
        }))
      });
      return [HO, kO, (0, eO.F)({
        class: "cm-codeNotesGutter",
        markers: OO => {
          const {
            doc: DO
          } = OO.state, MO = OO.state.field(HO).placed.map((OO => new eM(OO).range(DO.line(OO.lineNow).from)));
          return jO.u.of(MO, !0)
        },
        initialSpacer: () => new eM(null),
        domEventHandlers: {
          mousedown: (OO, DO, MO) => {
            const TO = ((OO, DO) => {
              const {
                placed: MO,
                openLine: TO
              } = OO.state.field(HO), SO = MO.find((OO => OO.lineNow === DO));
              return !!SO && (OO.dispatch({
                effects: sM.of(TO === SO.line ? null : SO.line)
              }), !0)
            })(OO, OO.state.doc.lineAt(DO.from).number);
            return TO && MO.preventDefault(), TO
          }
        }
      })]
    }
    var iM = MO(42293);

    function YM(OO, DO, MO) {
      const TO = MO || "\n",
        SO = OO.getSourceFile(DO);
      (null === SO || void 0 === SO ? void 0 : SO.text) !== TO && (SO && OO.deleteFile(DO), OO.createFile(DO, TO))
    }
    const WM = new WeakMap;

    function fM(OO, DO) {
      let MO;
      const TO = new Map;
      return SO => {
        var HO, IO, uO;
        null === (HO = MO) || void 0 === HO || HO.disconnect(), MO = new lM;
        const kO = MO.whenVisible,
          aO = OO.languageService.getCompletionsAtPosition(DO, SO.pos, {}),
          QO = OO.getSourceFile(DO);
        if (!aO) return {
          from: SO.pos,
          options: []
        };
        let LO = null !== (IO = null === (uO = aO.optionalReplacementSpan) || void 0 === uO ? void 0 : uO.start) && void 0 !== IO ? IO : SO.pos;
        if (!aO.optionalReplacementSpan) {
          const OO = SO.state.doc.sliceString(0, SO.pos);
          for (; LO > 0 && /[\w$]/.test(OO[LO - 1]);) LO--
        }
        const gO = aO.entries.filter((OO => OO.kind !== PO().ScriptElementKind.warning));
        return {
          from: LO,
          options: gO.map((MO => {
            var HO, IO, uO, aO;
            const gO = null !== (HO = null === (IO = MO.replacementSpan) || void 0 === IO ? void 0 : IO.start) && void 0 !== HO ? HO : LO,
              zO = MO.replacementSpan ? MO.replacementSpan.start + MO.replacementSpan.length : SO.pos,
              EO = null !== (uO = MO.insertText) && void 0 !== uO ? uO : MO.name;
            let xO;
            const XO = () => (xO || OO.getSourceFile(DO) !== QO || (xO = OO.languageService.getCompletionEntryDetails(DO, SO.pos, MO.name, {}, MO.source, {}, MO.data)), xO),
              pO = {
                label: MO.name,
                info: () => {
                  var OO;
                  const DO = PO().displayPartsToString(null === (OO = XO()) || void 0 === OO ? void 0 : OO.documentation);
                  return DO ? document.createTextNode(DO) : null
                },
                apply: OO => {
                  OO.dispatch({
                    changes: {
                      from: gO,
                      to: zO,
                      insert: EO
                    },
                    selection: {
                      anchor: gO + EO.length
                    }
                  })
                }
              };
            return WM.set(pO, {
              details: XO,
              whenVisible: kO,
              knownType: TO,
              typeKey: `${MO.name}\0${null!==(aO=MO.source)&&void 0!==aO?aO:""}`
            }), pO
          }))
        }
      }
    }
    const NM = {
      position: 80,
      render(OO) {
        const DO = WM.get(OO);
        if (!DO) return null;
        const MO = document.createElement("span");
        return MO.className = "cm-completionDetail", MO.textContent = DO.knownType.get(DO.typeKey) || "\xa0", DO.whenVisible(MO, (() => {
          const OO = DO.details();
          if (OO) {
            const TO = PO().displayPartsToString(OO.displayParts);
            DO.knownType.set(DO.typeKey, TO), MO.textContent = TO || "\xa0"
          }
        })), MO
      }
    };
    class lM {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((OO => {
          for (const TO of OO) {
            var DO, MO;
            if (TO.isIntersecting) null === (DO = this.observer) || void 0 === DO || DO.unobserve(TO.target), null === (MO = this.callbacks.get(TO.target)) || void 0 === MO || MO()
          }
        })), this.whenVisible = (OO, DO) => {
          this.observer ? (this.callbacks.set(OO, DO), this.observer.observe(OO)) : DO()
        }
      }
      disconnect() {
        var OO;
        null === (OO = this.observer) || void 0 === OO || OO.disconnect()
      }
    }
    var dM = MO(1386);
    const qM = new Set(["(", "{", "[", "<"]),
      hM = new Set([")", "}", "]", ">"]),
      rM = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function cM(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function MO(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const TO = [];
        for (const SO of OO) {
          let OO;
          OO = "punctuation" === SO.kind ? rM.text : "parameterName" === SO.kind ? rM.parameterName : DO, TO.push({
            str: SO.text,
            style: {
              color: OO,
              opacity: MO ? .5 : void 0
            }
          })
        }
        return TO
      }
      const TO = [];
      if (TO.push(...MO(OO.prefixDisplayParts, rM.text)), OO.parameters.length > 0) {
        TO.push("\n");
        for (let SO = 0; SO < OO.parameters.length; SO++) {
          const HO = OO.parameters[SO];
          TO.push("\t"), TO.push(...MO(HO.displayParts, rM.parameter, null !== DO && SO !== DO)), TO.push("\n")
        }
      }
      return TO.push(...MO(OO.suffixDisplayParts, rM.suffix)), OO.documentation && (TO.push("\n\n"), TO.push(...MO(OO.documentation, rM.docs))), TO
    }
    var JM = function(OO) {
      return OO[OO.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", OO[OO.DuplicateIdentifier = 2300] = "DuplicateIdentifier", OO
    }(JM || {});
    const BM = new Set([JM.DuplicateIdentifier]),
      mM = new Set([JM.VariableDefinedElsewhere]),
      FM = new Set([]),
      tM = "/index.js";

    function oM(OO) {
      return "/" + OO
    }

    function vM(OO) {
      return !!OO && ((0, ZO.r)(OO) || (0, ZO.n)(OO))
    }

    function VM(OO, DO, MO) {
      return () => {
        let TO = [...DO.languageService.getSemanticDiagnostics(MO), ...DO.languageService.getSyntacticDiagnostics(MO)];
        return TO = TO.filter((OO => !(0, sO.B)(OO.start) && !(0, sO.B)(OO.length) && !BM.has(OO.code))), OO || (TO = TO.filter((OO => !mM.has(OO.code)))), TO.map((OO => ({
          from: OO.start,
          to: OO.start + OO.length,
          message: "string" === typeof OO.messageText ? OO.messageText : OO.messageText.messageText,
          severity: FM.has(OO.code) ? "warning" : "error"
        })))
      }
    }

    function bM(OO) {
      return DO => {
        const MO = document.createElement("div");
        MO.className = "CodeEditorTooltip";
        let TO = !1;
        return queueMicrotask((() => {
          TO || (uO.render((0, dM.jsx)(gO.d, {
            text: OO
          }), MO), DO.requestMeasure())
        })), {
          dom: MO,
          destroy() {
            TO = !0, queueMicrotask((() => {
              uO.unmountComponentAtNode(MO)
            }))
          }
        }
      }
    }

    function GM(OO, DO, MO) {
      return TO => {
        var SO;
        if (!DO) return [];
        const HO = null === (SO = TO.selection.nL[0]) || void 0 === SO ? void 0 : SO.head;
        if (void 0 === HO) return [];
        const IO = OO.languageService.getSignatureHelpItems(MO, HO, {});
        if (!IO || !IO.items.length) return [];
        const uO = IO.applicableSpan.start - IO.items[0].prefixDisplayParts.map((OO => OO.text)).join("").length,
          kO = IO.applicableSpan.start,
          aO = TO.doc.lineAt(HO),
          QO = aO.from,
          LO = Math.min(aO.to, HO);
        let gO, zO;
        return uO < QO ? (gO = QO, zO = LO) : (gO = uO, zO = kO), [{
          pos: gO,
          end: zO,
          above: !1,
          create: bM(cM(IO.items[0], IO.argumentIndex))
        }]
      }
    }

    function nM(OO, DO) {
      return (MO, TO, SO) => {
        const HO = OO.languageService.getQuickInfoAtPosition(DO, TO);
        if (!HO) return [];
        const IO = HO.textSpan.start,
          uO = HO.textSpan.start + HO.textSpan.length;
        if (TO < IO || TO >= uO) return [];
        if (HO.kind === PO().ScriptElementKind.memberFunctionElement || HO.kind === PO().ScriptElementKind.variableElement && "declare" === HO.kindModifiers) {
          const OO = HO.displayParts.findIndex((OO => "space" === OO.kind)); - 1 !== OO && (HO.displayParts = HO.displayParts.slice(OO));
          const DO = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            MO = HO.displayParts.findIndex((OO => "punctuation" === OO.kind && "(" === OO.text)); - 1 !== MO && (DO.prefixDisplayParts = HO.displayParts.slice(0, MO + 1), HO.displayParts = HO.displayParts.slice(MO + 1));
          const TO = HO.displayParts.findLastIndex((OO => "punctuation" === OO.kind && ")" === OO.text)); - 1 !== TO && (DO.suffixDisplayParts = HO.displayParts.slice(TO), HO.displayParts = HO.displayParts.slice(0, TO));
          let SO = 0,
            kO = [];
          for (const IO of HO.displayParts)
            if (qM.has(IO.text) ? SO++ : hM.has(IO.text) && SO--, "lineBreak" !== IO.kind) {
              if ("space" === IO.kind) {
                if (0 === kO.length) continue;
                kO.push({
                  kind: "space",
                  text: " "
                })
              } else kO.push(IO);
              0 === SO && "," === IO.text && (DO.parameters.push({
                displayParts: kO
              }), kO = [])
            } return kO.length > 0 && DO.parameters.push({
            displayParts: kO
          }), DO.documentation = HO.documentation, [{
            pos: IO,
            end: uO,
            above: !0,
            create: bM(cM(DO))
          }]
        }
        const kO = [];
        for (const OO of HO.displayParts) kO.push({
          str: OO.text,
          style: {
            color: rM.text
          }
        });
        if (HO.documentation) {
          kO.push("\n\n");
          for (const OO of HO.documentation) kO.push({
            str: OO.text,
            style: {
              color: rM.docs
            }
          })
        }
        return [{
          pos: IO,
          end: uO,
          above: !0,
          create: bM(kO)
        }]
      }
    }
    const OT = {
      indentSize: 4,
      tabSize: 4,
      newLineCharacter: "\n",
      convertTabsToSpaces: !0,
      insertSpaceAfterCommaDelimiter: !0,
      insertSpaceAfterSemicolonInForStatements: !0,
      insertSpaceBeforeAndAfterBinaryOperators: !0,
      insertSpaceAfterKeywordsInControlFlowStatements: !0,
      insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
      insertSpaceBeforeFunctionParenthesis: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
      insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
      insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
      insertSpaceAfterTypeAssertion: !1,
      placeOpenBraceOnNewLineForFunctions: !1,
      placeOpenBraceOnNewLineForControlBlocks: !1,
      semicolons: PO().SemicolonPreference.Insert
    };
    const DT = HO.k.define(),
      MT = {
        lineNumbers: !0,
        tabSize: 4
      };

    function TT(OO) {
      let {
        isLobbyCode: DO,
        code: MO,
        onChange: uO,
        canEditCode: gO,
        setTemporaryMessage: EO,
        onEscape: sO,
        showTooltips: FO,
        lightMode: tO,
        collabState: vO,
        onRemoteDocChange: VO,
        files: bO,
        activePath: GO,
        pluginName: OD,
        pluginFile: DD,
        pluginSource: MD,
        setActiveDocReplacer: SD,
        showAiHints: ID,
        canAiChangeCode: uD = gO,
        consoleStore: aD
      } = OO;
      const [QD, LD] = (0, IO.useState)(null), gD = null === vO || void 0 === vO ? void 0 : vO.version, zD = null === vO || void 0 === vO ? void 0 : vO.clientID, ED = (0, IO.useRef)({
        isLobbyCode: DO,
        files: bO,
        code: MO,
        activePath: GO
      }), PD = (0, IO.useRef)(VO);
      PD.current = VO;
      const xD = (0, IO.useRef)(null),
        XD = (0, IO.useRef)(vO);
      XD.current = vO;
      const CD = (0, IO.useRef)(null),
        ZD = (0, IO.useRef)(null),
        KD = (0, IO.useRef)(null),
        UD = (0, IO.useRef)(sO);
      UD.current = sO;
      const sD = (0, IO.useRef)(MO);
      sD.current = MO;
      const AD = (0, IO.useRef)(MD);
      AD.current = MD;
      const [RD] = (0, iM.t)(iM.k), [jD] = (0, iM.t)(iM.o), [yD] = (0, iM.t)(iM.s), WD = function(OO, DO, MO, TO) {
        return MO ? `/plugin-preview/${MO}/${null!==TO&&void 0!==TO?TO:"index.ts"}` : OO ? oM(null !== DO && void 0 !== DO ? DO : CO.d) : tM
      }(DO, GO, OD, DD);
      (0, IO.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: OO,
            files: DO,
            code: MO,
            activePath: TO
          } = ED.current, SO = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: PO().ModuleKind.ESNext,
            moduleResolution: PO().ModuleResolutionKind.Bundler,
            target: PO().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(wO.e).map((OO => [OO.specifier, [OO.typesVfsPath]])))
            }
          }, HO = new Map, IO = [];
          if (OO) {
            const OO = null !== DO && void 0 !== DO ? DO : {
              [CO.d]: MO || "\n"
            };
            for (const [DO, MO] of Object.entries(OO)) {
              const OO = oM(DO);
              HO.set(OO, MO || "\n"), IO.push(OO)
            }
            const SO = oM(null !== TO && void 0 !== TO ? TO : CO.d);
            HO.has(SO) ? HO.set(SO, MO || "\n") : (HO.set(SO, MO || "\n"), IO.push(SO)), HO.set("/node_modules/@bloxd/index.d.ts", QO.default), IO.push("/node_modules/@bloxd/index.d.ts");
            for (const DO of Object.values(wO.e)) {
              HO.set(DO.typesVfsPath, DO.types), IO.push(DO.typesVfsPath);
              for (const [OO, MO] of Object.entries(DO.files)) {
                const TO = `/plugin-preview/${DO.name}/${OO}`;
                HO.set(TO, MO || "\n"), IO.push(TO)
              }
            }
          } else HO.set(tM, MO || "\n"), IO.push(tM);
          HO.set("/globals.d.ts", OO ? aO.d : kO.b), HO.set("/lib.d.ts", LO.b), IO.push("/globals.d.ts", "/lib.d.ts");
          const uO = zO.b(HO),
            gO = zO.d(uO, IO, PO(), SO);
          LD({
            RL: gO,
            fsMap: HO
          })
        }()
      }), []), (0, IO.useEffect)((() => {
        var OO, TO;
        if (!QD || !DO) return;
        const {
          RL: SO,
          fsMap: HO
        } = QD;
        if (function(OO, DO, MO) {
            const TO = new Set;
            for (const [SO, HO] of Object.entries(MO)) {
              const MO = oM(SO);
              TO.add(MO);
              const IO = HO || "\n";
              DO.get(MO) !== IO && (DO.set(MO, IO), YM(OO, MO, IO))
            }
            for (const SO of [...DO.keys()]) "/globals.d.ts" === SO || "/lib.d.ts" === SO || SO.startsWith("/node_modules/") || SO.startsWith("/plugin-preview/") || TO.has(SO) || (DO.delete(SO), OO.getSourceFile(SO) && OO.deleteFile(SO))
          }(SO, HO, null !== bO && void 0 !== bO ? bO : {
            [CO.d]: MO || "\n"
          }), OD) return void YM(SO, WD, MD || "\n");
        const IO = null !== (OO = null === (TO = xD.current) || void 0 === TO ? void 0 : TO.state.doc.toString()) && void 0 !== OO ? OO : MO;
        YM(SO, WD, IO || "\n")
      }), [bO, GO, QD, OD, MD, WD, MO, DO]), (0, IO.useEffect)((() => {
        if (!QD) return;
        const {
          RL: OO
        } = QD;
        YM(OO, WD, (OD ? MD : MO) || "\n")
      }), [MO, OD, MD, WD, QD]), (0, IO.useEffect)((() => () => {
        ZD.current && (ZD.current(), ZD.current = null)
      }), []), (0, IO.useEffect)((() => (SD(((OO, DO) => {
        if (OD) return !1;
        const MO = xD.current,
          TO = XD.current,
          SO = TO ? (0, ZO.z)(TO.docKey) : null;
        if (!MO || !TO || CD.current !== TO.clientID || OO !== SO) return !1;
        const HO = MO.state.doc.toString();
        return HO !== DO && MO.dispatch({
          changes: {
            from: 0,
            to: HO.length,
            insert: DO
          }
        }), !0
      })), () => {
        xD.current = null, CD.current = null, SD(null)
      })), [SD, OD]);
      const fD = DO ? OD ? null : null !== GO && void 0 !== GO ? GO : CO.d : bD.c,
        ND = HD(xD, fD);
      kD(xD, EO), (0, UO.f)("FormatCode", (() => {
        if (!QD || !xD.current || OD) return;
        const {
          RL: OO,
          fsMap: MO
        } = QD, TO = OO.getSourceFile(WD).getFullText();
        let SO = 0;
        if (DO && bO)
          for (const [DO, uO] of Object.entries(bO)) DO !== (null !== GO && void 0 !== GO ? GO : CO.d) && (SO += uO.length);
        const HO = function(OO, DO, MO, TO, SO) {
          const HO = OO.languageService.getFormattingEditsForDocument(TO, OT);
          if (!HO.length) return AO.d.error("Code is already formatted.");
          HO.sort(((OO, DO) => DO.span.start - OO.span.start));
          let IO = OO.getSourceFile(TO).getFullText();
          for (const uO of HO) IO = IO.slice(0, uO.span.start) + uO.Hu + IO.slice(uO.span.start + uO.span.length);
          return IO !== (MO ? (0, KO.o)(IO, SO) : (0, KO.m)(IO)) ? AO.d.error("Formatting the code will go beyond the character limit.") : AO.d.value(IO)
        }(OO, 0, DO, WD, SO);
        if (HO.isError()) return void EO({
          message: HO.asError().message,
          type: "warning"
        });
        const IO = HO.getValue();
        IO && (xD.current.dispatch({
          changes: {
            from: 0,
            to: TO.length,
            insert: IO
          },
          selection: {
            anchor: IO.length
          }
        }), YM(OO, WD, IO), uO(IO))
      }));
      const lD = (0, IO.useMemo)((() => {
        if (!QD) return [];
        const {
          RL: OO,
          fsMap: MO
        } = QD;
        ! function(OO, DO, MO, TO) {
          if (OO.getSourceFile(MO)) return;
          const SO = TO || "\n";
          DO.set(MO, SO), OO.createFile(MO, SO)
        }(OO, MO, WD, (OD ? AD.current : sD.current) || "\n");
        const IO = DO && vM(OD ? null !== DD && void 0 !== DD ? DD : "index.ts" : GO),
          uO = [(0, SO.c)({
            jsx: !1,
            typescript: IO
          }), HO.h.highest(HO.d.domEventHandlers({
            keydown: OO => (OO.stopPropagation(), !1)
          })), HO.h.lowest(HO.d.domEventHandlers({
            keydown: OO => "Escape" === OO.key && (UD.current(), !0)
          })), (0, TO.d)({
            override: [fM(OO, WD)],
            addToOptions: [NM]
          }), eO.q.fromClass(class {
            constructor(OO) {
              this.view = OO, this.timeout = null, this.scheduleParse()
            }
            update(OO) {
              (OO.docChanged || OO.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const OO = this.view.viewport.to;
                (0, qO.bb)(this.view.state, OO) || (0, qO.K)(this.view, OO, hO) || this.scheduleParse()
              }), rO))
            }
          }), ...nO, ...TD, HO.d.lineWrapping, HO.o.define({
            create: GM(OO, FO, WD),
            update(DO, MO) {
              const TO = MO.effects.some((OO => OO.is(DT)));
              return MO.docChanged || MO.selection || TO ? (YM(OO, WD, MO.state.doc.toString()), GM(OO, FO, WD)(MO.state)) : DO
            },
            provide: OO => HO.w.computeN([OO], (DO => DO.field(OO)))
          }), (0, HO.u)(nM(OO, WD)), (0, XO.f)(VM(DO, OO, WD)), HO.q.fromClass(class {
            constructor(OO) {
              this.view = OO, this.searchPanel = null
            }
            update(OO) {
              const DO = OO.view.dom.querySelector(".cm-search");
              if (DO !== this.searchPanel) {
                if (this.searchPanel = DO, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (OO => {
                  "Escape" === OO.key && (0, xO.c)(this.view), OO.stopPropagation()
                }))
              }
            }
          })];
        var kO;
        DO && !OD && yD && uO.push((kO = {
          source: fO.f,
          now: Date.now,
          translate: pD,
          plainWords: wD
        }, [eD.init((() => iD(kO))), YD(kO), dD(kO)])), ID && !OD && uO.push(MM(DO ? null !== GO && void 0 !== GO ? GO : CO.d : bD.c, uD)), aD && !OD && uO.push(yM(DO ? null !== GO && void 0 !== GO ? GO : CO.d : bD.c, {
          errors: RD,
          logs: jD
        }, aD));
        const aO = XD.current;
        if (aO && !OD) {
          uO.push(... function(OO, DO, MO, TO, SO) {
            let HO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const IO = (0, ZO.z)(MO),
              uO = eO.q.fromClass(class {
                constructor(OO) {
                  this.view = OO, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = YO.k.subscribe("codeCollab", (OO => {
                    OO.docKey === IO && OO.type === ZO.h.Updates && (OO.updates ? this.applyUpdates(OO.updates) : this.pull())
                  })), this.runToken = YO.k.subscribe("codeCollabRun", (OO => {
                    OO.docKey === IO && (this.queuedRuns.push({
                      runId: OO.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, RO.k)(this.view.state).length > 0) return;
                  const OO = Date.now() - fO.e / 2;
                  for (const {
                      runId: DO,
                      queuedAt: MO
                    }
                    of this.queuedRuns) MO >= OO && yO.gameBridge.send("sendCodeCollab", {
                    sT: ZO.d.Run,
                    AT: IO,
                    RT: DO
                  });
                  this.queuedRuns = []
                }
                applyUpdates(OO) {
                  const DO = JSON.parse(OO).map((OO => ({
                    clientID: OO.clientID,
                    changes: jO.ChangeSet.fromJSON(OO.changes)
                  })));
                  DO.length > 0 && (this.view.dispatch((0, RO.g)(this.view.state, DO)), SO && SO(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(OO) {
                  HO && (OO.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const OO = (0, RO.k)(this.view.state);
                  if (this.pushing || !OO.length) return;
                  const DO = Date.now() - this.lastPushTime;
                  if (DO < dO) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), dO - DO)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), NO);
                  const MO = (0, RO.f)(this.view.state),
                    SO = OO.map((OO => ({
                      clientID: OO.clientID,
                      changes: OO.changes.toJSON()
                    }))),
                    HO = JSON.stringify(SO);
                  HO.length <= ZO.i ? yO.gameBridge.send("sendCodeCollab", {
                    sT: ZO.d.Push,
                    AT: IO,
                    RT: MO,
                    yT: HO
                  }) : (0, WO.postJsonWithMetricsCookiesAndJsonResponse)(`${TO.gsUrl}/code/collab-push`, iO.k["collab-push"].toBuffer({
                    gameNameWithVariation: TO.gameNameWithVariation,
                    lobbyName: TO.lobbyName,
                    docKey: IO,
                    version: MO,
                    updates: HO
                  }), {
                    retries: 0
                  }).catch((OO => {
                    console.error("[CodeCollab] HTTP push failed", OO)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const OO = (0, RO.f)(this.view.state);
                  (0, WO.postJsonWithMetricsCookiesAndJsonResponse)(`${TO.gsUrl}/code/collab-pull`, iO.k["collab-pull"].toBuffer({
                    gameNameWithVariation: TO.gameNameWithVariation,
                    lobbyName: TO.lobbyName,
                    docKey: IO,
                    fromVersion: OO
                  }), {
                    retries: 1
                  }).then((OO => {
                    this.destroyed || (OO.fullDoc ? YO.k.kL("codeCollabRejoin", {
                      docKey: IO,
                      doc: OO.fullDoc,
                      version: OO.version
                    }) : this.applyUpdates(OO.updates))
                  })).catch((OO => {
                    console.error("[CodeCollab] Pull failed", OO)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const OO = Date.now();
                  if (OO - this.lastCursorSent < lO) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), lO)));
                  this.lastCursorSent = OO;
                  const DO = this.view.state.selection.main;
                  yO.gameBridge.send("sendCodeCollab", {
                    sT: ZO.d.Cursor,
                    AT: IO,
                    fT: DO.anchor,
                    NT: DO.head
                  })
                }
                destroy() {
                  this.destroyed = !0, YO.k.unsubscribe(this.subToken), YO.k.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, RO.d)({
              startVersion: OO,
              clientID: DO
            }), uO]
          }(gD, zD, aO.docKey, aO.httpConfig, (OO => {
            var DO;
            null === (DO = PD.current) || void 0 === DO || DO.call(PD, OO)
          }), gO));
          const OO = function(OO, DO) {
            const MO = (0, ZO.z)(OO);
            return {
              extensions: [oO],
              connect(OO) {
                if (DO) {
                  const MO = DO.map((OO => JO.of({
                    playerId: OO.playerId,
                    playerName: OO.playerName,
                    colour: OO.colour,
                    anchor: OO.anchor,
                    head: OO.head,
                    lastMoved: Date.now()
                  })));
                  MO.length > 0 && OO.dispatch({
                    effects: MO
                  })
                }
                const TO = YO.k.subscribe("codeCollab", (DO => {
                    if (DO.docKey === MO)
                      if (DO.type === ZO.h.RemoteCursor) OO.dispatch({
                        effects: JO.of({
                          playerId: DO.playerId,
                          playerName: DO.playerName,
                          colour: DO.colour,
                          anchor: DO.anchor,
                          head: DO.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (DO.type === ZO.h.Presence) {
                      const MO = JSON.parse(DO.peers),
                        TO = new Set(MO.map((OO => OO.playerId))),
                        SO = OO.state.field(oO),
                        HO = [];
                      for (const [OO] of SO.cursors) TO.has(OO) || HO.push(BO.of(OO));
                      HO.length > 0 && OO.dispatch({
                        effects: HO
                      })
                    }
                  })),
                  SO = setInterval((() => {
                    OO.dom.isConnected ? OO.dispatch({
                      effects: mO.of(Date.now())
                    }) : clearInterval(SO)
                  }), cO);
                return () => {
                  YO.k.unsubscribe(TO), clearInterval(SO)
                }
              }
            }
          }(aO.docKey, aO.existingCursors);
          uO.push(...OO.extensions), KD.current = OO.connect
        } else KD.current = null;
        return uO
      }), [DO, QD, FO, gD, zD, WD, GO, OD, DD, gO, ID, uD, RD, jD, yD, aD]);
      if (!QD || !vO && !OD) return (0, dM.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, dM.jsx)(pO.c, {})
      });
      const qD = OD ? `plugin-${OD}-${null!==DD&&void 0!==DD?DD:"index.ts"}` : vO ? `collab-${vO.clientID}` : `local-${DO}`;
      return (0, dM.jsx)(HO.r, {
        value: OD ? null !== MD && void 0 !== MD ? MD : "" : MO,
        onChange: uO,
        extensions: lD,
        className: "CodeEditorContent",
        theme: tO ? VD : "dark",
        editable: gO && !OD,
        basicSetup: MT,
        onCreateEditor: OO => {
          var DO;
          xD.current = OO, CD.current = null !== (DO = null === vO || void 0 === vO ? void 0 : vO.clientID) && void 0 !== DO ? DO : null, ND(OO), ZD.current && ZD.current(), KD.current && (ZD.current = KD.current(OO))
        }
      }, qD)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);