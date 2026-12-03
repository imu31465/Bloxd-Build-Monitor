export const id = 646;
export const ids = [646];
export const modules = {
  56056: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => aR
    });
    var WI = sI(56059),
      QI = sI(56095),
      TI = sI(56104),
      eI = sI(73),
      gI = sI(95),
      MI = sI(56119),
      OI = sI(56121),
      lI = sI(6401),
      AI = sI(56124),
      cI = sI(2405),
      zI = sI(56127),
      JI = sI(56145),
      qI = sI.n(JI),
      XI = sI(56108),
      wI = sI(56115),
      EI = sI(1845),
      kI = sI(39969),
      bI = sI(1511),
      xI = sI(3843),
      SI = sI(39070),
      HI = sI(1825),
      pI = sI(744),
      vI = sI(1517),
      KI = sI(56189),
      rI = sI(56066),
      dI = sI(56068),
      jI = sI(2452),
      nI = sI(2944),
      ZI = sI(35),
      LI = sI(1394);
    const CI = 1e4,
      FI = 250,
      iI = 250;
    var mI = sI(56076);
    const VI = 50,
      DI = 100;
    const BI = 2e3,
      tI = rI.y.define(),
      fI = rI.y.define(),
      YI = rI.y.define();
    class UI extends dI.q {
      constructor(II, RI, sI) {
        super(), this.colour = II, this.playerName = RI, this.showName = sI
      }
      toDOM() {
        const II = document.createElement("span");
        II.className = "cm-remote-cursor-wrapper", II.style.borderLeftColor = this.colour;
        const RI = document.createElement("span");
        if (RI.className = "cm-remote-cursor", RI.style.borderLeftColor = this.colour, II.appendChild(RI), this.showName) {
          const RI = document.createElement("span");
          RI.className = "cm-remote-cursor-name", RI.style.backgroundColor = this.colour, RI.textContent = this.playerName, II.appendChild(RI)
        }
        return II
      }
      eq(II) {
        return this.colour === II.colour && this.playerName === II.playerName && this.showName === II.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function GI(II, RI) {
      const sI = [],
        WI = [];
      for (const [, eI] of II) {
        const II = RI - eI.lastMoved < BI;
        if (sI.push({
            pos: eI.head,
            decoration: dI.d.widget({
              widget: new UI(eI.colour, eI.playerName, II),
              side: 1
            })
          }), eI.anchor !== eI.head) {
          const II = Math.min(eI.anchor, eI.head),
            RI = Math.max(eI.anchor, eI.head);
          WI.push({
            from: II,
            to: RI,
            decoration: dI.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${eI.colour}33`
              }
            })
          })
        }
      }
      const QI = new rI.s,
        TI = [];
      for (const eI of sI) TI.push({
        bias: 1,
        deco: eI.decoration,
        from: eI.pos,
        to: eI.pos
      });
      for (const eI of WI) TI.push({
        bias: 0,
        deco: eI.decoration,
        from: eI.from,
        to: eI.to
      });
      TI.sort(((II, RI) => II.from - RI.from || II.deco.startSide - RI.deco.startSide || II.bias - RI.bias));
      for (const eI of TI) QI.add(eI.from, eI.to, eI.deco);
      return QI.finish()
    }
    const uI = rI.A.define({
      create: () => ({
        cursors: new Map,
        ws: dI.d.none
      }),
      update(II, RI) {
        let sI = II.cursors,
          WI = !1;
        if (RI.docChanged) {
          const II = new Map;
          for (const [WI, QI] of sI) II.set(WI, {
            ...QI,
            anchor: RI.changes.mapPos(QI.anchor, 1),
            head: RI.changes.mapPos(QI.head, 1)
          });
          sI = II, WI = !0
        }
        for (const QI of RI.effects)
          if (QI.is(tI)) {
            if (!Number.isInteger(QI.value.anchor) || !Number.isInteger(QI.value.head)) {
              console.warn(`Code Editor: ignored player ${QI.value.playerId}'s cursor at ${QI.value.anchor}-${QI.value.head}`);
              continue
            }
            const TI = RI.state.doc.length,
              eI = {
                ...QI.value,
                anchor: Math.min(QI.value.anchor, TI),
                head: Math.min(QI.value.head, TI)
              };
            sI === II.cursors && (sI = new Map(sI)), sI.set(eI.playerId, eI), WI = !0
          } else QI.is(fI) ? sI.has(QI.value) && (sI === II.cursors && (sI = new Map(sI)), sI.delete(QI.value), WI = !0) : QI.is(YI) && (WI = !0);
        return WI ? {
          cursors: sI,
          ws: GI(sI, Date.now())
        } : II
      },
      provide: II => dI.j.ws.from(II, (II => II.ws))
    });
    const NI = rI.y.define(),
      aI = dI.d.mark({
        class: "CodeInsertFlash"
      }),
      oI = rI.A.define({
        create: () => dI.d.none,
        update(II, RI) {
          let sI = II.map(RI.changes);
          for (const WI of RI.effects) WI.is(NI) && (sI = WI.value ? dI.d.set(aI.range(WI.value.from, WI.value.to)) : dI.d.none);
          return sI
        },
        provide: II => dI.j.ws.from(II)
      }),
      PI = rI.A.define({
        create: () => !1,
        update: (II, RI) => II || void 0 !== RI.annotation(rI.I.userEvent) && !RI.annotation(rI.I.remote)
      }),
      yI = [oI, PI];

    function hI(II) {
      return II.field(PI)
    }
    const IR = 3e4;

    function RR(II, RI) {
      const sI = (0, eI.useRef)(null);
      (0, eI.useEffect)((() => {
        var II;
        (null === (II = sI.current) || void 0 === II ? void 0 : II.path) !== RI && (sI.current = null)
      }), [RI]);
      const WI = II => {
        var WI;
        const QI = sI.current;
        if (null === II || void 0 === II || !II.dom.isConnected || !QI || QI.path !== RI) return;
        sI.current = null;
        const {
          gA: eI
        } = QI;
        if (eI && null !== eI.text && performance.now() - eI.at < IR) {
          const RI = function(II, RI) {
            if (II === RI) return null;
            const sI = Math.min(II.length, RI.length);
            let WI = 0;
            for (; WI < sI && II[WI] === RI[WI];) WI++;
            let QI = 0;
            for (; QI < sI - WI && II[II.length - 1 - QI] === RI[RI.length - 1 - QI];) QI++;
            return {
              from: WI,
              to: II.length - QI,
              insert: RI.slice(WI, RI.length - QI)
            }
          }(II.state.doc.toString(), eI.text);
          null !== RI && II.dispatch({
            changes: RI,
            userEvent: eI.placed ? "input" : void 0
          })
        }
        const {
          doc: gI
        } = II.state, MI = gI.line(Math.min(Math.max(QI.line, 1), gI.lines)), OI = MI.from + Math.min(null !== (WI = QI.column) && void 0 !== WI ? WI : 0, MI.length);
        II.dispatch({
          selection: {
            anchor: OI
          },
          effects: TI.e.scrollIntoView(OI, {
            y: "center"
          }),
          userEvent: null !== eI && void 0 !== eI && eI.placed ? "select" : void 0
        }), !1 !== (null === eI || void 0 === eI ? void 0 : eI.focused) && II.focus()
      };
      return (0, HI.g)("CodeEditorGoToLine", (RI => {
        sI.current = RI, WI(II.current)
      })), (0, HI.g)("CodeEditorKeepEdits", (() => {
        const WI = II.current;
        if (null === WI || !WI.dom.isConnected || null === RI) return;
        const {
          doc: QI,
          selection: TI
        } = WI.state, {
          head: eI
        } = TI.main, gI = QI.lineAt(eI), MI = {
          text: (0, KI.i)(WI.state).length > 0 ? QI.toString() : null,
          at: performance.now(),
          focused: WI.hasFocus,
          placed: hI(WI.state)
        };
        sI.current = {
          path: RI,
          line: gI.number,
          column: eI - gI.from,
          gA: MI
        }
      })), II => {
        var QI;
        const TI = sI.current;
        !1 === (null === TI || void 0 === TI || null === (QI = TI.gA) || void 0 === QI ? void 0 : QI.focused) && TI.path === RI || II.focus(), WI(II)
      }
    }
    var sR = sI(5776),
      WR = sI(1468);

    function QR(II, RI) {
      const {
        t: sI
      } = (0, WR.H)();
      (0, HI.g)("CodeEditorInsertText", (WI => {
        let {
          text: QI,
          focus: TI
        } = WI;
        const eI = II.current,
          gI = null !== eI && void 0 !== eI && eI.dom.isConnected ? function(II, RI) {
            if (!hI(II)) return null;
            const {
              from: sI,
              to: WI
            } = II.selection.main, QI = sI + RI.length;
            return {
              changes: {
                from: sI,
                to: WI,
                insert: RI
              },
              selection: {
                anchor: QI
              },
              effects: [dI.j.scrollIntoView(QI, {
                y: "center"
              }), NI.of({
                from: sI,
                to: QI
              })],
              userEvent: "input"
            }
          }(eI.state, QI) : null;
        null !== eI && null !== gI ? (eI.dispatch(gI), TI && eI.focus(), setTimeout((() => {
          eI.dom.isConnected && eI.dispatch({
            effects: NI.of(null)
          })
        }), 1500)) : (0, sR.e)(QI).then((() => {
          RI({
            message: sI("codeEditorWorld:pickCopied", {
              coords: QI
            }),
            type: "success"
          })
        }), (II => {
          console.error("Pick could not copy the coordinates", II), RI({
            message: sI("codeEditorWorld:pickPlaceCursor", {
              coords: QI
            }),
            type: "warning"
          })
        }))
      }))
    }
    var TR = sI(56086);
    const eR = "#e45649",
      gR = "#383a42",
      MR = "#696c77",
      OR = "#986801",
      lR = "#e5e5e6",
      AR = "#fafafa",
      cR = "#eaeaeb",
      zR = "#526fff",
      JR = dI.j.theme({
        "&": {
          color: gR,
          backgroundColor: AR
        },
        ".cm-content": {
          caretColor: zR
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: zR
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: gR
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
          backgroundColor: AR,
          color: MR,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: lR
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: cR
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: cR,
          borderBottomColor: cR
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: lR,
            color: gR
          }
        }
      }, {
        dark: !1
      }),
      qR = mI.e.define([{
        tag: TR.m.keyword,
        color: "#a626a4"
      }, {
        tag: [TR.m.name, TR.m.deleted, TR.m.character, TR.m.propertyName, TR.m.macroName],
        color: eR
      }, {
        tag: [TR.m.function(TR.m.variableName), TR.m.labelName],
        color: "#4078f2"
      }, {
        tag: [TR.m.color, TR.m.constant(TR.m.name), TR.m.standard(TR.m.name)],
        color: OR
      }, {
        tag: [TR.m.definition(TR.m.name), TR.m.separator],
        color: gR
      }, {
        tag: [TR.m.typeName, TR.m.className, TR.m.number, TR.m.changed, TR.m.annotation, TR.m.modifier, TR.m.self, TR.m.namespace],
        color: "#c18401"
      }, {
        tag: [TR.m.operator, TR.m.operatorKeyword, TR.m.url, TR.m.escape, TR.m.regexp, TR.m.link, TR.m.special(TR.m.string)],
        color: "#0184bc"
      }, {
        tag: [TR.m.meta, TR.m.comment],
        color: MR
      }, {
        tag: TR.m.strong,
        fontWeight: "bold"
      }, {
        tag: TR.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: TR.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: TR.m.link,
        color: MR,
        textDecoration: "underline"
      }, {
        tag: TR.m.heading,
        fontWeight: "bold",
        color: eR
      }, {
        tag: [TR.m.atom, TR.m.bool, TR.m.special(TR.m.variableName)],
        color: OR
      }, {
        tag: [TR.m.processingInstruction, TR.m.string, TR.m.inserted],
        color: "#50a14f"
      }, {
        tag: TR.m.invalid,
        color: "#000000"
      }]),
      XR = [JR, (0, mI.db)(qR)];
    var wR = sI(40059),
      ER = sI(56198);
    const kR = TI.j.define(),
      bR = TI.k.define({
        create: () => !1,
        update(II, RI) {
          for (const sI of RI.effects) sI.is(kR) && (II = sI.value);
          return II
        }
      }),
      xR = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function SR(II, RI) {
      return [bR, TI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.onDown = II => {
            const RI = II.target instanceof Element && null !== II.target.closest(".cm-tooltip");
            0 !== II.button || RI || this.view.state.field(bR) || this.view.dispatch({
              effects: kR.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(bR) && this.view.dispatch({
              effects: kR.of(!1)
            })
          }, II.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), TI.u.compute(["selection", bR], (sI => function(II, RI, sI) {
        const WI = II.selection.main;
        return WI.empty || II.field(bR) || II.sliceDoc(WI.from, WI.to).trim().length < 2 ? null : {
          pos: WI.from,
          above: !0,
          create: II => {
            const WI = document.createElement("div");
            WI.className = "CodeSelectionActions", WI.setAttribute("role", "toolbar"), WI.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: QI,
                label: TI
              }
              of xR) {
              if (!sI && "explain" !== QI) continue;
              const eI = document.createElement("button");
              eI.type = "button", eI.textContent = TI, "change" !== QI && (eI.title = ER.c, eI.dataset.asksAi = "true"), eI.addEventListener("mousedown", (II => {
                II.preventDefault()
              })), eI.addEventListener("click", (() => {
                const sI = II.state.selection.main;
                if (sI.empty) return;
                const WI = {
                  action: QI,
                  path: RI,
                  fromLine: II.state.doc.lineAt(sI.from).number,
                  toLine: II.state.doc.lineAt(sI.to > sI.from && II.state.doc.lineAt(sI.to).from === sI.to ? sI.to - 1 : sI.to).number,
                  text: II.state.sliceDoc(sI.from, sI.to)
                };
                ZI.m.QA("WorldCodeAiSelection", WI), II.dispatch({
                  selection: {
                    anchor: sI.to
                  }
                })
              })), WI.appendChild(eI)
            }
            return {
              dom: WI
            }
          }
        }
      }(sI, II, RI)))]
    }

    function HR(II, RI, sI) {
      const WI = sI || "\n",
        QI = II.getSourceFile(RI);
      (null === QI || void 0 === QI ? void 0 : QI.text) !== WI && (QI && II.deleteFile(RI), II.createFile(RI, WI))
    }
    const pR = new WeakMap;

    function vR(II, RI) {
      let sI;
      const WI = new Map;
      return QI => {
        var TI, eI, gI;
        null === (TI = sI) || void 0 === TI || TI.disconnect(), sI = new rR;
        const MI = sI.whenVisible,
          OI = II.languageService.getCompletionsAtPosition(RI, QI.pos, {}),
          lI = II.getSourceFile(RI);
        if (!OI) return {
          from: QI.pos,
          options: []
        };
        let AI = null !== (eI = null === (gI = OI.optionalReplacementSpan) || void 0 === gI ? void 0 : gI.start) && void 0 !== eI ? eI : QI.pos;
        if (!OI.optionalReplacementSpan) {
          const II = QI.state.doc.sliceString(0, QI.pos);
          for (; AI > 0 && /[\w$]/.test(II[AI - 1]);) AI--
        }
        const cI = OI.entries.filter((II => II.kind !== qI().ScriptElementKind.warning));
        return {
          from: AI,
          options: cI.map((sI => {
            var TI, eI, gI, OI;
            const cI = null !== (TI = null === (eI = sI.replacementSpan) || void 0 === eI ? void 0 : eI.start) && void 0 !== TI ? TI : AI,
              zI = sI.replacementSpan ? sI.replacementSpan.start + sI.replacementSpan.length : QI.pos,
              JI = null !== (gI = sI.insertText) && void 0 !== gI ? gI : sI.name;
            let XI;
            const wI = () => (XI || II.getSourceFile(RI) !== lI || (XI = II.languageService.getCompletionEntryDetails(RI, QI.pos, sI.name, {}, sI.source, {}, sI.data)), XI),
              EI = {
                label: sI.name,
                info: () => {
                  var II;
                  const RI = qI().displayPartsToString(null === (II = wI()) || void 0 === II ? void 0 : II.documentation);
                  return RI ? document.createTextNode(RI) : null
                },
                apply: II => {
                  II.dispatch({
                    changes: {
                      from: cI,
                      to: zI,
                      insert: JI
                    },
                    selection: {
                      anchor: cI + JI.length
                    }
                  })
                }
              };
            return pR.set(EI, {
              details: wI,
              whenVisible: MI,
              knownType: WI,
              typeKey: `${sI.name}\0${null!==(OI=sI.source)&&void 0!==OI?OI:""}`
            }), EI
          }))
        }
      }
    }
    const KR = {
      position: 80,
      render(II) {
        const RI = pR.get(II);
        if (!RI) return null;
        const sI = document.createElement("span");
        return sI.className = "cm-completionDetail", sI.textContent = RI.knownType.get(RI.typeKey) || "\xa0", RI.whenVisible(sI, (() => {
          const II = RI.details();
          if (II) {
            const WI = qI().displayPartsToString(II.displayParts);
            RI.knownType.set(RI.typeKey, WI), sI.textContent = WI || "\xa0"
          }
        })), sI
      }
    };
    class rR {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((II => {
          for (const WI of II) {
            var RI, sI;
            if (WI.isIntersecting) null === (RI = this.observer) || void 0 === RI || RI.unobserve(WI.target), null === (sI = this.callbacks.get(WI.target)) || void 0 === sI || sI()
          }
        })), this.whenVisible = (II, RI) => {
          this.observer ? (this.callbacks.set(II, RI), this.observer.observe(II)) : RI()
        }
      }
      disconnect() {
        var II;
        null === (II = this.observer) || void 0 === II || II.disconnect()
      }
    }
    var dR = sI(1575);
    const jR = new Set(["(", "{", "[", "<"]),
      nR = new Set([")", "}", "]", ">"]),
      ZR = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function LR(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function sI(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = [];
        for (const QI of II) {
          let II;
          II = "punctuation" === QI.kind ? ZR.text : "parameterName" === QI.kind ? ZR.parameterName : RI, WI.push({
            str: QI.text,
            style: {
              color: II,
              opacity: sI ? .5 : void 0
            }
          })
        }
        return WI
      }
      const WI = [];
      if (WI.push(...sI(II.prefixDisplayParts, ZR.text)), II.parameters.length > 0) {
        WI.push("\n");
        for (let QI = 0; QI < II.parameters.length; QI++) {
          const TI = II.parameters[QI];
          WI.push("\t"), WI.push(...sI(TI.displayParts, ZR.parameter, null !== RI && QI !== RI)), WI.push("\n")
        }
      }
      return WI.push(...sI(II.suffixDisplayParts, ZR.suffix)), II.documentation && (WI.push("\n\n"), WI.push(...sI(II.documentation, ZR.docs))), WI
    }
    var CR = function(II) {
      return II[II.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", II[II.DuplicateIdentifier = 2300] = "DuplicateIdentifier", II
    }(CR || {});
    const FR = new Set([CR.DuplicateIdentifier]),
      iR = new Set([CR.VariableDefinedElsewhere]),
      mR = new Set([]),
      VR = "/index.js";

    function DR(II) {
      return "/" + II
    }

    function BR(II) {
      return !!II && ((0, xI.p)(II) || (0, xI.m)(II))
    }

    function tR(II, RI, sI) {
      return () => {
        let WI = [...RI.languageService.getSemanticDiagnostics(sI), ...RI.languageService.getSyntacticDiagnostics(sI)];
        return WI = WI.filter((II => !(0, pI.L)(II.start) && !(0, pI.L)(II.length) && !FR.has(II.code))), II || (WI = WI.filter((II => !iR.has(II.code)))), WI.map((II => ({
          from: II.start,
          to: II.start + II.length,
          message: "string" === typeof II.messageText ? II.messageText : II.messageText.messageText,
          severity: mR.has(II.code) ? "warning" : "error"
        })))
      }
    }

    function fR(II) {
      return RI => {
        const sI = document.createElement("div");
        sI.className = "CodeEditorTooltip";
        let WI = !1;
        return queueMicrotask((() => {
          WI || (gI.render((0, dR.jsx)(cI.c, {
            text: II
          }), sI), RI.requestMeasure())
        })), {
          dom: sI,
          destroy() {
            WI = !0, queueMicrotask((() => {
              gI.unmountComponentAtNode(sI)
            }))
          }
        }
      }
    }

    function YR(II, RI, sI) {
      return WI => {
        var QI;
        if (!RI) return [];
        const TI = null === (QI = WI.selection.AX[0]) || void 0 === QI ? void 0 : QI.head;
        if (void 0 === TI) return [];
        const eI = II.languageService.getSignatureHelpItems(sI, TI, {});
        if (!eI || !eI.items.length) return [];
        const gI = eI.applicableSpan.start - eI.items[0].prefixDisplayParts.map((II => II.text)).join("").length,
          MI = eI.applicableSpan.start,
          OI = WI.doc.lineAt(TI),
          lI = OI.from,
          AI = Math.min(OI.to, TI);
        let cI, zI;
        return gI < lI ? (cI = lI, zI = AI) : (cI = gI, zI = MI), [{
          pos: cI,
          end: zI,
          above: !1,
          create: fR(LR(eI.items[0], eI.argumentIndex))
        }]
      }
    }

    function UR(II, RI) {
      return (sI, WI, QI) => {
        const TI = II.languageService.getQuickInfoAtPosition(RI, WI);
        if (!TI) return [];
        const eI = TI.textSpan.start,
          gI = TI.textSpan.start + TI.textSpan.length;
        if (WI < eI || WI >= gI) return [];
        if (TI.kind === qI().ScriptElementKind.memberFunctionElement || TI.kind === qI().ScriptElementKind.variableElement && "declare" === TI.kindModifiers) {
          const II = TI.displayParts.findIndex((II => "space" === II.kind)); - 1 !== II && (TI.displayParts = TI.displayParts.slice(II));
          const RI = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            sI = TI.displayParts.findIndex((II => "punctuation" === II.kind && "(" === II.text)); - 1 !== sI && (RI.prefixDisplayParts = TI.displayParts.slice(0, sI + 1), TI.displayParts = TI.displayParts.slice(sI + 1));
          const WI = TI.displayParts.findLastIndex((II => "punctuation" === II.kind && ")" === II.text)); - 1 !== WI && (RI.suffixDisplayParts = TI.displayParts.slice(WI), TI.displayParts = TI.displayParts.slice(0, WI));
          let QI = 0,
            MI = [];
          for (const eI of TI.displayParts)
            if (jR.has(eI.text) ? QI++ : nR.has(eI.text) && QI--, "lineBreak" !== eI.kind) {
              if ("space" === eI.kind) {
                if (0 === MI.length) continue;
                MI.push({
                  kind: "space",
                  text: " "
                })
              } else MI.push(eI);
              0 === QI && "," === eI.text && (RI.parameters.push({
                displayParts: MI
              }), MI = [])
            } return MI.length > 0 && RI.parameters.push({
            displayParts: MI
          }), RI.documentation = TI.documentation, [{
            pos: eI,
            end: gI,
            above: !0,
            create: fR(LR(RI))
          }]
        }
        const MI = [];
        for (const II of TI.displayParts) MI.push({
          str: II.text,
          style: {
            color: ZR.text
          }
        });
        if (TI.documentation) {
          MI.push("\n\n");
          for (const II of TI.documentation) MI.push({
            str: II.text,
            style: {
              color: ZR.docs
            }
          })
        }
        return [{
          pos: eI,
          end: gI,
          above: !0,
          create: fR(MI)
        }]
      }
    }
    const GR = {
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
      semicolons: qI().SemicolonPreference.Insert
    };
    const uR = TI.j.define(),
      NR = {
        lineNumbers: !0,
        tabSize: 4
      };

    function aR(II) {
      let {
        isLobbyCode: RI,
        code: sI,
        onChange: gI,
        canEditCode: cI,
        setTemporaryMessage: JI,
        close: pI,
        showTooltips: UI,
        lightMode: GI,
        collabState: NI,
        onRemoteDocChange: aI,
        files: oI,
        activePath: PI,
        pluginName: hI,
        pluginFile: IR,
        pluginSource: sR,
        setActiveDocReplacer: WR,
        showAiHints: TR,
        canAiChangeCode: eR = cI
      } = II;
      const [gR, MR] = (0, eI.useState)(null), OR = null === NI || void 0 === NI ? void 0 : NI.version, lR = null === NI || void 0 === NI ? void 0 : NI.clientID, AR = (0, eI.useRef)({
        isLobbyCode: RI,
        files: oI,
        code: sI,
        activePath: PI
      }), cR = (0, eI.useRef)(aI);
      cR.current = aI;
      const zR = (0, eI.useRef)(null),
        JR = (0, eI.useRef)(NI);
      JR.current = NI;
      const qR = (0, eI.useRef)(null),
        ER = (0, eI.useRef)(null),
        kR = (0, eI.useRef)(null),
        bR = (0, eI.useRef)(pI);
      bR.current = pI;
      const xR = (0, eI.useRef)(sI);
      xR.current = sI;
      const pR = (0, eI.useRef)(sR);
      pR.current = sR;
      const rR = function(II, RI, sI, WI) {
        return sI ? `/plugin-preview/${sI}/${null!==WI&&void 0!==WI?WI:"index.ts"}` : II ? DR(null !== RI && void 0 !== RI ? RI : bI.g) : VR
      }(RI, PI, hI, IR);
      (0, eI.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: II,
            files: RI,
            code: sI,
            activePath: WI
          } = AR.current, QI = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: qI().ModuleKind.ESNext,
            moduleResolution: qI().ModuleResolutionKind.Bundler,
            target: qI().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(kI.f).map((II => [II.specifier, [II.typesVfsPath]])))
            }
          }, TI = new Map, eI = [];
          if (II) {
            const II = null !== RI && void 0 !== RI ? RI : {
              [bI.g]: sI || "\n"
            };
            for (const [RI, sI] of Object.entries(II)) {
              const II = DR(RI);
              TI.set(II, sI || "\n"), eI.push(II)
            }
            const QI = DR(null !== WI && void 0 !== WI ? WI : bI.g);
            TI.has(QI) ? TI.set(QI, sI || "\n") : (TI.set(QI, sI || "\n"), eI.push(QI)), TI.set("/node_modules/@bloxd/index.d.ts", lI.default), eI.push("/node_modules/@bloxd/index.d.ts");
            for (const RI of Object.values(kI.f)) {
              TI.set(RI.typesVfsPath, RI.types), eI.push(RI.typesVfsPath);
              for (const [II, sI] of Object.entries(RI.files)) {
                const WI = `/plugin-preview/${RI.name}/${II}`;
                TI.set(WI, sI || "\n"), eI.push(WI)
              }
            }
          } else TI.set(VR, sI || "\n"), eI.push(VR);
          TI.set("/globals.d.ts", II ? OI.b : MI.c), TI.set("/lib.d.ts", AI.d), eI.push("/globals.d.ts", "/lib.d.ts");
          const gI = zI.c(TI),
            cI = zI.f(gI, eI, qI(), QI);
          MR({
            HA: cI,
            fsMap: TI
          })
        }()
      }), []), (0, eI.useEffect)((() => {
        var II, WI;
        if (!gR || !RI) return;
        const {
          HA: QI,
          fsMap: TI
        } = gR;
        if (function(II, RI, sI) {
            const WI = new Set;
            for (const [QI, TI] of Object.entries(sI)) {
              const sI = DR(QI);
              WI.add(sI);
              const eI = TI || "\n";
              RI.get(sI) !== eI && (RI.set(sI, eI), HR(II, sI, eI))
            }
            for (const QI of [...RI.keys()]) "/globals.d.ts" === QI || "/lib.d.ts" === QI || QI.startsWith("/node_modules/") || QI.startsWith("/plugin-preview/") || WI.has(QI) || (RI.delete(QI), II.getSourceFile(QI) && II.deleteFile(QI))
          }(QI, TI, null !== oI && void 0 !== oI ? oI : {
            [bI.g]: sI || "\n"
          }), hI) return void HR(QI, rR, sR || "\n");
        const eI = null !== (II = null === (WI = zR.current) || void 0 === WI ? void 0 : WI.state.doc.toString()) && void 0 !== II ? II : sI;
        HR(QI, rR, eI || "\n")
      }), [oI, PI, gR, hI, sR, rR, sI, RI]), (0, eI.useEffect)((() => {
        if (!gR) return;
        const {
          HA: II
        } = gR;
        HR(II, rR, (hI ? sR : sI) || "\n")
      }), [sI, hI, sR, rR, gR]), (0, eI.useEffect)((() => () => {
        ER.current && (ER.current(), ER.current = null)
      }), []), (0, eI.useEffect)((() => (WR(((II, RI) => {
        if (hI) return !1;
        const sI = zR.current,
          WI = JR.current,
          QI = WI ? (0, xI.x)(WI.docKey) : null;
        if (!sI || !WI || qR.current !== WI.clientID || II !== QI) return !1;
        const TI = sI.state.doc.toString();
        return TI !== RI && sI.dispatch({
          changes: {
            from: 0,
            to: TI.length,
            insert: RI
          }
        }), !0
      })), () => {
        zR.current = null, qR.current = null, WR(null)
      })), [WR, hI]);
      const jR = RI ? hI ? null : null !== PI && void 0 !== PI ? PI : bI.g : wR.d,
        nR = RR(zR, jR);
      QR(zR, JI), (0, HI.g)("FormatCode", (() => {
        if (!gR || !zR.current || hI) return;
        const {
          HA: II,
          fsMap: sI
        } = gR, WI = II.getSourceFile(rR).getFullText();
        let QI = 0;
        if (RI && oI)
          for (const [RI, gI] of Object.entries(oI)) RI !== (null !== PI && void 0 !== PI ? PI : bI.g) && (QI += gI.length);
        const TI = function(II, RI, sI, WI, QI) {
          const TI = II.languageService.getFormattingEditsForDocument(WI, GR);
          if (!TI.length) return vI.b.error("Code is already formatted.");
          TI.sort(((II, RI) => RI.span.start - II.span.start));
          let eI = II.getSourceFile(WI).getFullText();
          for (const gI of TI) eI = eI.slice(0, gI.span.start) + gI.Ce + eI.slice(gI.span.start + gI.span.length);
          return eI !== (sI ? (0, SI.n)(eI, QI) : (0, SI.m)(eI)) ? vI.b.error("Formatting the code will go beyond the character limit.") : vI.b.value(eI)
        }(II, 0, RI, rR, QI);
        if (TI.isError()) return void JI({
          message: TI.asError().message,
          type: "warning"
        });
        const eI = TI.getValue();
        eI && (zR.current.dispatch({
          changes: {
            from: 0,
            to: WI.length,
            insert: eI
          },
          selection: {
            anchor: eI.length
          }
        }), HR(II, rR, eI), gI(eI))
      }));
      const ZR = (0, eI.useMemo)((() => {
        if (!gR) return [];
        const {
          HA: II,
          fsMap: sI
        } = gR;
        ! function(II, RI, sI, WI) {
          if (II.getSourceFile(sI)) return;
          const QI = WI || "\n";
          RI.set(sI, QI), II.createFile(sI, QI)
        }(II, sI, rR, (hI ? pR.current : xR.current) || "\n");
        const eI = RI && BR(hI ? null !== IR && void 0 !== IR ? IR : "index.ts" : PI),
          gI = [(0, QI.d)({
            jsx: !1,
            typescript: eI
          }), TI.i.highest(TI.e.domEventHandlers({
            keydown: II => "Escape" === II.key ? (bR.current(), II.stopPropagation(), !0) : (II.stopPropagation(), !1)
          })), (0, WI.b)({
            override: [vR(II, rR)],
            addToOptions: [KR]
          }), dI.p.fromClass(class {
            constructor(II) {
              this.view = II, this.timeout = null, this.scheduleParse()
            }
            update(II) {
              (II.docChanged || II.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const II = this.view.viewport.to;
                (0, mI.hb)(this.view.state, II) || (0, mI.N)(this.view, II, VI) || this.scheduleParse()
              }), DI))
            }
          }), ...yI, TI.e.lineWrapping, TI.k.define({
            create: YR(II, UI, rR),
            update(RI, sI) {
              const WI = sI.effects.some((II => II.is(uR)));
              return sI.docChanged || sI.selection || WI ? (HR(II, rR, sI.state.doc.toString()), YR(II, UI, rR)(sI.state)) : RI
            },
            provide: II => TI.u.computeN([II], (RI => RI.field(II)))
          }), (0, TI.r)(UR(II, rR)), (0, wI.g)(tR(RI, II, rR)), TI.o.fromClass(class {
            constructor(II) {
              this.view = II, this.searchPanel = null
            }
            update(II) {
              const RI = II.view.dom.querySelector(".cm-search");
              if (RI !== this.searchPanel) {
                if (this.searchPanel = RI, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (II => {
                  "Escape" === II.key && (0, XI.d)(this.view), II.stopPropagation()
                }))
              }
            }
          })];
        TR && !hI && gI.push(SR(RI ? null !== PI && void 0 !== PI ? PI : bI.g : wR.d, eR));
        const MI = JR.current;
        if (MI && !hI) {
          gI.push(... function(II, RI, sI, WI, QI) {
            let TI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const eI = (0, xI.x)(sI),
              gI = dI.p.fromClass(class {
                constructor(II) {
                  this.view = II, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = ZI.m.subscribe("codeCollab", (II => {
                    II.docKey === eI && II.type === xI.e.Updates && (II.updates ? this.applyUpdates(II.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(II) {
                  const RI = JSON.parse(II).map((II => ({
                    clientID: II.clientID,
                    changes: rI.ChangeSet.fromJSON(II.changes)
                  })));
                  RI.length > 0 && (this.view.dispatch((0, KI.h)(this.view.state, RI)), QI && QI(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(II) {
                  TI && (II.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const II = (0, KI.i)(this.view.state);
                  if (this.pushing || !II.length) return;
                  const RI = Date.now() - this.lastPushTime;
                  if (RI < iI) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), iI - RI)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), CI);
                  const sI = (0, KI.f)(this.view.state),
                    QI = II.map((II => ({
                      clientID: II.clientID,
                      changes: II.changes.toJSON()
                    }))),
                    TI = JSON.stringify(QI);
                  TI.length <= xI.i ? jI.gameBridge.send("sendCodeCollab", {
                    zR: xI.b.Push,
                    JR: eI,
                    qR: sI,
                    ER: TI
                  }) : (0, LI.postJsonWithMetricsCookiesAndJsonResponse)(`${WI.gsUrl}/code/collab-push`, nI.h["collab-push"].toBuffer({
                    gameNameWithVariation: WI.gameNameWithVariation,
                    lobbyName: WI.lobbyName,
                    docKey: eI,
                    version: sI,
                    updates: TI
                  }), {
                    retries: 0
                  }).catch((II => {
                    console.error("[CodeCollab] HTTP push failed", II)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const II = (0, KI.f)(this.view.state);
                  (0, LI.postJsonWithMetricsCookiesAndJsonResponse)(`${WI.gsUrl}/code/collab-pull`, nI.h["collab-pull"].toBuffer({
                    gameNameWithVariation: WI.gameNameWithVariation,
                    lobbyName: WI.lobbyName,
                    docKey: eI,
                    fromVersion: II
                  }), {
                    retries: 1
                  }).then((II => {
                    this.destroyed || (II.fullDoc ? ZI.m.QA("codeCollabRejoin", {
                      docKey: eI,
                      doc: II.fullDoc,
                      version: II.version
                    }) : this.applyUpdates(II.updates))
                  })).catch((II => {
                    console.error("[CodeCollab] Pull failed", II)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const II = Date.now();
                  if (II - this.lastCursorSent < FI) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), FI)));
                  this.lastCursorSent = II;
                  const RI = this.view.state.selection.main;
                  jI.gameBridge.send("sendCodeCollab", {
                    zR: xI.b.Cursor,
                    JR: eI,
                    HR: RI.anchor,
                    pR: RI.head
                  })
                }
                destroy() {
                  this.destroyed = !0, ZI.m.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, KI.d)({
              startVersion: II,
              clientID: RI
            }), gI]
          }(OR, lR, MI.docKey, MI.httpConfig, (II => {
            var RI;
            null === (RI = cR.current) || void 0 === RI || RI.call(cR, II)
          }), cI));
          const II = function(II, RI) {
            const sI = (0, xI.x)(II);
            return {
              extensions: [uI],
              connect(II) {
                if (RI) {
                  const sI = RI.map((II => tI.of({
                    playerId: II.playerId,
                    playerName: II.playerName,
                    colour: II.colour,
                    anchor: II.anchor,
                    head: II.head,
                    lastMoved: Date.now()
                  })));
                  sI.length > 0 && II.dispatch({
                    effects: sI
                  })
                }
                const WI = ZI.m.subscribe("codeCollab", (RI => {
                    if (RI.docKey === sI)
                      if (RI.type === xI.e.RemoteCursor) II.dispatch({
                        effects: tI.of({
                          playerId: RI.playerId,
                          playerName: RI.playerName,
                          colour: RI.colour,
                          anchor: RI.anchor,
                          head: RI.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (RI.type === xI.e.Presence) {
                      const sI = JSON.parse(RI.peers),
                        WI = new Set(sI.map((II => II.playerId))),
                        QI = II.state.field(uI),
                        TI = [];
                      for (const [II] of QI.cursors) WI.has(II) || TI.push(fI.of(II));
                      TI.length > 0 && II.dispatch({
                        effects: TI
                      })
                    }
                  })),
                  QI = setInterval((() => {
                    II.dom.isConnected ? II.dispatch({
                      effects: YI.of(Date.now())
                    }) : clearInterval(QI)
                  }), BI);
                return () => {
                  ZI.m.unsubscribe(WI), clearInterval(QI)
                }
              }
            }
          }(MI.docKey, MI.existingCursors);
          gI.push(...II.extensions), kR.current = II.connect
        } else kR.current = null;
        return gI
      }), [RI, gR, UI, OR, lR, rR, PI, hI, IR, cI, TR, eR]);
      if (!gR || !NI && !hI) return (0, dR.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, dR.jsx)(EI.b, {})
      });
      const LR = hI ? `plugin-${hI}-${null!==IR&&void 0!==IR?IR:"index.ts"}` : NI ? `collab-${NI.clientID}` : `local-${RI}`;
      return (0, dR.jsx)(TI.q, {
        value: hI ? null !== sR && void 0 !== sR ? sR : "" : sI,
        onChange: gI,
        extensions: ZR,
        className: "CodeEditorContent",
        theme: GI ? XR : "dark",
        editable: cI && !hI,
        basicSetup: NR,
        onCreateEditor: II => {
          var RI;
          zR.current = II, qR.current = null !== (RI = null === NI || void 0 === NI ? void 0 : NI.clientID) && void 0 !== RI ? RI : null, nR(II), ER.current && ER.current(), kR.current && (ER.current = kR.current(II))
        }
      }, LR)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);