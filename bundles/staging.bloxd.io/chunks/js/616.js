export const id = 616;
export const ids = [616];
export const modules = {
  54185: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => mD
    });
    var oC = lC(54187),
      aC = lC(54231),
      PC = lC(54239),
      AC = lC(81),
      KC = lC(100),
      LC = lC(54248),
      vC = lC(54250),
      bC = lC(5894),
      cC = lC(54258),
      hC = lC(2186),
      kC = lC(54262),
      QC = lC(54276),
      rC = lC.n(QC),
      yC = lC(54242),
      iC = lC(54244),
      XC = lC(1572),
      RC = lC(38897),
      EC = lC(1370),
      xC = lC(3559),
      nC = lC(38126),
      wC = lC(1692),
      uC = lC(702),
      jC = lC(1378),
      SC = lC(54320),
      BC = lC(54195),
      sC = lC(54200),
      ZC = lC(2215),
      UC = lC(2656),
      TC = lC(29),
      dC = lC(1237);
    const MC = 1e4,
      IC = 250,
      eC = 250;
    var qC = lC(54214);
    const tC = 50,
      FC = 100;
    const JC = 2e3,
      OC = BC.D.define(),
      VC = BC.D.define(),
      HC = BC.D.define();
    class WC extends sC.u {
      constructor(CC, DC, lC) {
        super(), this.colour = CC, this.playerName = DC, this.showName = lC
      }
      toDOM() {
        const CC = document.createElement("span");
        CC.className = "cm-remote-cursor-wrapper", CC.style.borderLeftColor = this.colour;
        const DC = document.createElement("span");
        if (DC.className = "cm-remote-cursor", DC.style.borderLeftColor = this.colour, CC.appendChild(DC), this.showName) {
          const DC = document.createElement("span");
          DC.className = "cm-remote-cursor-name", DC.style.backgroundColor = this.colour, DC.textContent = this.playerName, CC.appendChild(DC)
        }
        return CC
      }
      eq(CC) {
        return this.colour === CC.colour && this.playerName === CC.playerName && this.showName === CC.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function mC(CC, DC) {
      const lC = [],
        oC = [];
      for (const [, AC] of CC) {
        const CC = DC - AC.lastMoved < JC;
        if (lC.push({
            pos: AC.head,
            decoration: sC.d.widget({
              widget: new WC(AC.colour, AC.playerName, CC),
              side: 1
            })
          }), AC.anchor !== AC.head) {
          const CC = Math.min(AC.anchor, AC.head),
            DC = Math.max(AC.anchor, AC.head);
          oC.push({
            from: CC,
            to: DC,
            decoration: sC.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${AC.colour}33`
              }
            })
          })
        }
      }
      const aC = new BC.w,
        PC = [];
      for (const AC of lC) PC.push({
        bias: 1,
        deco: AC.decoration,
        from: AC.pos,
        to: AC.pos
      });
      for (const AC of oC) PC.push({
        bias: 0,
        deco: AC.decoration,
        from: AC.from,
        to: AC.to
      });
      PC.sort(((CC, DC) => CC.from - DC.from || CC.deco.startSide - DC.deco.startSide || CC.bias - DC.bias));
      for (const AC of PC) aC.add(AC.from, AC.to, AC.deco);
      return aC.finish()
    }
    const fC = BC.G.define({
      create: () => ({
        cursors: new Map,
        Pl: sC.d.none
      }),
      update(CC, DC) {
        let lC = CC.cursors,
          oC = !1;
        if (DC.docChanged) {
          const CC = new Map;
          for (const [oC, aC] of lC) CC.set(oC, {
            ...aC,
            anchor: DC.changes.mapPos(aC.anchor, 1),
            head: DC.changes.mapPos(aC.head, 1)
          });
          lC = CC, oC = !0
        }
        for (const aC of DC.effects)
          if (aC.is(OC)) {
            if (!Number.isInteger(aC.value.anchor) || !Number.isInteger(aC.value.head)) {
              console.warn(`Code Editor: ignored player ${aC.value.playerId}'s cursor at ${aC.value.anchor}-${aC.value.head}`);
              continue
            }
            const PC = DC.state.doc.length,
              AC = {
                ...aC.value,
                anchor: Math.min(aC.value.anchor, PC),
                head: Math.min(aC.value.head, PC)
              };
            lC === CC.cursors && (lC = new Map(lC)), lC.set(AC.playerId, AC), oC = !0
          } else aC.is(VC) ? lC.has(aC.value) && (lC === CC.cursors && (lC = new Map(lC)), lC.delete(aC.value), oC = !0) : aC.is(HC) && (oC = !0);
        return oC ? {
          cursors: lC,
          Pl: mC(lC, Date.now())
        } : CC
      },
      provide: CC => sC.j.Pl.from(CC, (CC => CC.Pl))
    });
    const GC = BC.D.define(),
      gC = sC.d.mark({
        class: "CodeInsertFlash"
      }),
      zC = BC.G.define({
        create: () => sC.d.none,
        update(CC, DC) {
          let lC = CC.map(DC.changes);
          for (const oC of DC.effects) oC.is(GC) && (lC = oC.value ? sC.d.set(gC.range(oC.value.from, oC.value.to)) : sC.d.none);
          return lC
        },
        provide: CC => sC.j.Pl.from(CC)
      }),
      YC = BC.G.define({
        create: () => !1,
        update: (CC, DC) => CC || void 0 !== DC.annotation(BC.M.userEvent) && !DC.annotation(BC.M.remote)
      }),
      NC = [zC, YC];

    function pC(CC) {
      return CC.field(YC)
    }
    const CD = 3e4;

    function DD(CC, DC) {
      const lC = (0, AC.useRef)(null);
      (0, AC.useEffect)((() => {
        var CC;
        (null === (CC = lC.current) || void 0 === CC ? void 0 : CC.path) !== DC && (lC.current = null)
      }), [DC]);
      const oC = CC => {
        var oC;
        const aC = lC.current;
        if (null === CC || void 0 === CC || !CC.dom.isConnected || !aC || aC.path !== DC) return;
        lC.current = null;
        const {
          pb: AC
        } = aC;
        if (AC && null !== AC.text && performance.now() - AC.at < CD) {
          const DC = function(CC, DC) {
            if (CC === DC) return null;
            const lC = Math.min(CC.length, DC.length);
            let oC = 0;
            for (; oC < lC && CC[oC] === DC[oC];) oC++;
            let aC = 0;
            for (; aC < lC - oC && CC[CC.length - 1 - aC] === DC[DC.length - 1 - aC];) aC++;
            return {
              from: oC,
              to: CC.length - aC,
              insert: DC.slice(oC, DC.length - aC)
            }
          }(CC.state.doc.toString(), AC.text);
          null !== DC && CC.dispatch({
            changes: DC,
            userEvent: AC.placed ? "input" : void 0
          })
        }
        const {
          doc: KC
        } = CC.state, LC = KC.line(Math.min(Math.max(aC.line, 1), KC.lines)), vC = LC.from + Math.min(null !== (oC = aC.column) && void 0 !== oC ? oC : 0, LC.length);
        CC.dispatch({
          selection: {
            anchor: vC
          },
          effects: PC.e.scrollIntoView(vC, {
            y: "center"
          }),
          userEvent: null !== AC && void 0 !== AC && AC.placed ? "select" : void 0
        }), !1 !== (null === AC || void 0 === AC ? void 0 : AC.focused) && CC.focus()
      };
      return (0, wC.h)("CodeEditorGoToLine", (DC => {
        lC.current = DC, oC(CC.current)
      })), (0, wC.h)("CodeEditorKeepEdits", (() => {
        const oC = CC.current;
        if (null === oC || !oC.dom.isConnected || null === DC) return;
        const {
          doc: aC,
          selection: PC
        } = oC.state, {
          head: AC
        } = PC.main, KC = aC.lineAt(AC), LC = {
          text: (0, SC.k)(oC.state).length > 0 ? aC.toString() : null,
          at: performance.now(),
          focused: oC.hasFocus,
          placed: pC(oC.state)
        };
        lC.current = {
          path: DC,
          line: KC.number,
          column: AC - KC.from,
          pb: LC
        }
      })), CC => {
        var aC;
        const PC = lC.current;
        !1 === (null === PC || void 0 === PC || null === (aC = PC.pb) || void 0 === aC ? void 0 : aC.focused) && PC.path === DC || CC.focus(), oC(CC)
      }
    }
    var lD = lC(5376),
      oD = lC(1312);

    function aD(CC, DC) {
      const {
        t: lC
      } = (0, oD.E)();
      (0, wC.h)("CodeEditorInsertText", (oC => {
        let {
          text: aC,
          focus: PC
        } = oC;
        const AC = CC.current,
          KC = null !== AC && void 0 !== AC && AC.dom.isConnected ? function(CC, DC) {
            if (!pC(CC)) return null;
            const {
              from: lC,
              to: oC
            } = CC.selection.main, aC = lC + DC.length;
            return {
              changes: {
                from: lC,
                to: oC,
                insert: DC
              },
              selection: {
                anchor: aC
              },
              effects: [sC.j.scrollIntoView(aC, {
                y: "center"
              }), GC.of({
                from: lC,
                to: aC
              })],
              userEvent: "input"
            }
          }(AC.state, aC) : null;
        null !== AC && null !== KC ? (AC.dispatch(KC), PC && AC.focus(), setTimeout((() => {
          AC.dom.isConnected && AC.dispatch({
            effects: GC.of(null)
          })
        }), 1500)) : (0, lD.b)(aC).then((() => {
          DC({
            message: lC("codeEditorWorld:pickCopied", {
              coords: aC
            }),
            type: "success"
          })
        }), (CC => {
          console.error("Pick could not copy the coordinates", CC), DC({
            message: lC("codeEditorWorld:pickPlaceCursor", {
              coords: aC
            }),
            type: "warning"
          })
        }))
      }))
    }
    var PD = lC(54227);
    const AD = "#e45649",
      KD = "#383a42",
      LD = "#696c77",
      vD = "#986801",
      bD = "#e5e5e6",
      cD = "#fafafa",
      hD = "#eaeaeb",
      kD = "#526fff",
      QD = sC.j.theme({
        "&": {
          color: KD,
          backgroundColor: cD
        },
        ".cm-content": {
          caretColor: kD
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: kD
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: KD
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
          backgroundColor: cD,
          color: LD,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: bD
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: hD
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: hD,
          borderBottomColor: hD
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: bD,
            color: KD
          }
        }
      }, {
        dark: !1
      }),
      rD = qC.c.define([{
        tag: PD.m.keyword,
        color: "#a626a4"
      }, {
        tag: [PD.m.name, PD.m.deleted, PD.m.character, PD.m.propertyName, PD.m.macroName],
        color: AD
      }, {
        tag: [PD.m.function(PD.m.variableName), PD.m.labelName],
        color: "#4078f2"
      }, {
        tag: [PD.m.color, PD.m.constant(PD.m.name), PD.m.standard(PD.m.name)],
        color: vD
      }, {
        tag: [PD.m.definition(PD.m.name), PD.m.separator],
        color: KD
      }, {
        tag: [PD.m.typeName, PD.m.className, PD.m.number, PD.m.changed, PD.m.annotation, PD.m.modifier, PD.m.self, PD.m.namespace],
        color: "#c18401"
      }, {
        tag: [PD.m.operator, PD.m.operatorKeyword, PD.m.url, PD.m.escape, PD.m.regexp, PD.m.link, PD.m.special(PD.m.string)],
        color: "#0184bc"
      }, {
        tag: [PD.m.meta, PD.m.comment],
        color: LD
      }, {
        tag: PD.m.strong,
        fontWeight: "bold"
      }, {
        tag: PD.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: PD.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: PD.m.link,
        color: LD,
        textDecoration: "underline"
      }, {
        tag: PD.m.heading,
        fontWeight: "bold",
        color: AD
      }, {
        tag: [PD.m.atom, PD.m.bool, PD.m.special(PD.m.variableName)],
        color: vD
      }, {
        tag: [PD.m.processingInstruction, PD.m.string, PD.m.inserted],
        color: "#50a14f"
      }, {
        tag: PD.m.invalid,
        color: "#000000"
      }]),
      yD = [QD, (0, qC.fb)(rD)];
    var iD = lC(38969),
      XD = lC(54323);
    const RD = PC.h.define(),
      ED = PC.j.define({
        create: () => !1,
        update(CC, DC) {
          for (const lC of DC.effects) lC.is(RD) && (CC = lC.value);
          return CC
        }
      }),
      xD = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function nD(CC, DC) {
      return [ED, PC.m.fromClass(class {
        constructor(CC) {
          this.view = CC, this.onDown = CC => {
            const DC = CC.target instanceof Element && null !== CC.target.closest(".cm-tooltip");
            0 !== CC.button || DC || this.view.state.field(ED) || this.view.dispatch({
              effects: RD.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(ED) && this.view.dispatch({
              effects: RD.of(!1)
            })
          }, CC.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), PC.w.compute(["selection", ED], (lC => function(CC, DC, lC) {
        const oC = CC.selection.main;
        return oC.empty || CC.field(ED) || CC.sliceDoc(oC.from, oC.to).trim().length < 2 ? null : {
          pos: oC.from,
          above: !0,
          create: CC => {
            const oC = document.createElement("div");
            oC.className = "CodeSelectionActions", oC.setAttribute("role", "toolbar"), oC.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: aC,
                label: PC
              }
              of xD) {
              if (!lC && "explain" !== aC) continue;
              const AC = document.createElement("button");
              AC.type = "button", AC.textContent = PC, "change" !== aC && (AC.title = XD.d, AC.dataset.asksAi = "true"), AC.addEventListener("mousedown", (CC => {
                CC.preventDefault()
              })), AC.addEventListener("click", (() => {
                const lC = CC.state.selection.main;
                if (lC.empty) return;
                const oC = {
                  action: aC,
                  path: DC,
                  fromLine: CC.state.doc.lineAt(lC.from).number,
                  toLine: CC.state.doc.lineAt(lC.to > lC.from && CC.state.doc.lineAt(lC.to).from === lC.to ? lC.to - 1 : lC.to).number,
                  text: CC.state.sliceDoc(lC.from, lC.to)
                };
                TC.h.zb("WorldCodeAiSelection", oC), CC.dispatch({
                  selection: {
                    anchor: lC.to
                  }
                })
              })), oC.appendChild(AC)
            }
            return {
              dom: oC
            }
          }
        }
      }(lC, CC, DC)))]
    }
    var wD = lC(1431);
    const uD = new Set(["(", "{", "[", "<"]),
      jD = new Set([")", "}", "]", ">"]),
      SD = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function BD(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function lC(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = [];
        for (const aC of CC) {
          let CC;
          CC = "punctuation" === aC.kind ? SD.text : "parameterName" === aC.kind ? SD.parameterName : DC, oC.push({
            str: aC.text,
            style: {
              color: CC,
              opacity: lC ? .5 : void 0
            }
          })
        }
        return oC
      }
      const oC = [];
      if (oC.push(...lC(CC.prefixDisplayParts, SD.text)), CC.parameters.length > 0) {
        oC.push("\n");
        for (let aC = 0; aC < CC.parameters.length; aC++) {
          const PC = CC.parameters[aC];
          oC.push("\t"), oC.push(...lC(PC.displayParts, SD.parameter, null !== DC && aC !== DC)), oC.push("\n")
        }
      }
      return oC.push(...lC(CC.suffixDisplayParts, SD.suffix)), CC.documentation && (oC.push("\n\n"), oC.push(...lC(CC.documentation, SD.docs))), oC
    }
    var sD = function(CC) {
      return CC[CC.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", CC[CC.DuplicateIdentifier = 2300] = "DuplicateIdentifier", CC
    }(sD || {});
    const ZD = new Set([sD.DuplicateIdentifier]),
      UD = new Set([sD.VariableDefinedElsewhere]),
      TD = new Set([]),
      dD = "/index.js";

    function MD(CC) {
      return "/" + CC
    }

    function ID(CC, DC, lC) {
      CC.getSourceFile(DC) && CC.deleteFile(DC), CC.createFile(DC, lC)
    }

    function eD(CC) {
      return !!CC && ((0, xC.l)(CC) || (0, xC.k)(CC))
    }

    function qD(CC, DC, lC) {
      return () => {
        let oC = [...DC.languageService.getSemanticDiagnostics(lC), ...DC.languageService.getSyntacticDiagnostics(lC)];
        return oC = oC.filter((CC => !(0, uC.O)(CC.start) && !(0, uC.O)(CC.length) && !ZD.has(CC.code))), CC || (oC = oC.filter((CC => !UD.has(CC.code)))), oC.map((CC => ({
          from: CC.start,
          to: CC.start + CC.length,
          message: "string" === typeof CC.messageText ? CC.messageText : CC.messageText.messageText,
          severity: TD.has(CC.code) ? "warning" : "error"
        })))
      }
    }

    function tD(CC, DC) {
      return lC => {
        var oC, aC;
        const PC = CC.languageService.getCompletionsAtPosition(DC, lC.pos, {});
        if (!PC) return {
          from: lC.pos,
          options: []
        };
        let AC = null !== (oC = null === (aC = PC.optionalReplacementSpan) || void 0 === aC ? void 0 : aC.start) && void 0 !== oC ? oC : lC.pos;
        if (!PC.optionalReplacementSpan) {
          const CC = lC.state.doc.sliceString(0, lC.pos);
          for (; AC > 0 && /[\w$]/.test(CC[AC - 1]);) AC--
        }
        return PC.entries = PC.entries.filter((CC => CC.kind !== rC().ScriptElementKind.warning)), {
          from: AC,
          options: PC.entries.map((oC => {
            var aC, PC, KC, LC;
            const vC = CC.languageService.getCompletionEntryDetails(DC, lC.pos, oC.name, {}, oC.source, {}, oC.data),
              bC = null !== (aC = null === (PC = oC.replacementSpan) || void 0 === PC ? void 0 : PC.start) && void 0 !== aC ? aC : AC,
              cC = oC.replacementSpan ? oC.replacementSpan.start + oC.replacementSpan.length : lC.pos,
              hC = null !== (KC = oC.insertText) && void 0 !== KC ? KC : oC.name;
            return {
              label: oC.name,
              detail: null === vC || void 0 === vC ? void 0 : vC.displayParts.map((CC => CC.text)).join(""),
              info: null === vC || void 0 === vC || null === (LC = vC.documentation) || void 0 === LC ? void 0 : LC.map((CC => CC.text)).join(""),
              apply: CC => {
                CC.dispatch({
                  changes: {
                    from: bC,
                    to: cC,
                    insert: hC
                  },
                  selection: {
                    anchor: bC + hC.length
                  }
                })
              }
            }
          }))
        }
      }
    }

    function FD(CC) {
      return DC => {
        const lC = document.createElement("div");
        lC.className = "CodeEditorTooltip";
        let oC = !1;
        return queueMicrotask((() => {
          oC || (KC.render((0, wD.jsx)(hC.b, {
            text: CC
          }), lC), DC.requestMeasure())
        })), {
          dom: lC,
          destroy() {
            oC = !0, queueMicrotask((() => {
              KC.unmountComponentAtNode(lC)
            }))
          }
        }
      }
    }

    function JD(CC, DC, lC) {
      return oC => {
        var aC;
        if (!DC) return [];
        const PC = null === (aC = oC.selection.Ey[0]) || void 0 === aC ? void 0 : aC.head;
        if (void 0 === PC) return [];
        const AC = CC.languageService.getSignatureHelpItems(lC, PC, {});
        if (!AC || !AC.items.length) return [];
        const KC = AC.applicableSpan.start - AC.items[0].prefixDisplayParts.map((CC => CC.text)).join("").length,
          LC = AC.applicableSpan.start,
          vC = oC.doc.lineAt(PC),
          bC = vC.from,
          cC = Math.min(vC.to, PC);
        let hC, kC;
        return KC < bC ? (hC = bC, kC = cC) : (hC = KC, kC = LC), [{
          pos: hC,
          end: kC,
          above: !1,
          create: FD(BD(AC.items[0], AC.argumentIndex))
        }]
      }
    }

    function OD(CC, DC) {
      return (lC, oC, aC) => {
        const PC = CC.languageService.getQuickInfoAtPosition(DC, oC);
        if (!PC) return [];
        const AC = PC.textSpan.start,
          KC = PC.textSpan.start + PC.textSpan.length;
        if (oC < AC || oC >= KC) return [];
        if (PC.kind === rC().ScriptElementKind.memberFunctionElement || PC.kind === rC().ScriptElementKind.variableElement && "declare" === PC.kindModifiers) {
          const CC = PC.displayParts.findIndex((CC => "space" === CC.kind)); - 1 !== CC && (PC.displayParts = PC.displayParts.slice(CC));
          const DC = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            lC = PC.displayParts.findIndex((CC => "punctuation" === CC.kind && "(" === CC.text)); - 1 !== lC && (DC.prefixDisplayParts = PC.displayParts.slice(0, lC + 1), PC.displayParts = PC.displayParts.slice(lC + 1));
          const oC = PC.displayParts.findLastIndex((CC => "punctuation" === CC.kind && ")" === CC.text)); - 1 !== oC && (DC.suffixDisplayParts = PC.displayParts.slice(oC), PC.displayParts = PC.displayParts.slice(0, oC));
          let aC = 0,
            LC = [];
          for (const AC of PC.displayParts)
            if (uD.has(AC.text) ? aC++ : jD.has(AC.text) && aC--, "lineBreak" !== AC.kind) {
              if ("space" === AC.kind) {
                if (0 === LC.length) continue;
                LC.push({
                  kind: "space",
                  text: " "
                })
              } else LC.push(AC);
              0 === aC && "," === AC.text && (DC.parameters.push({
                displayParts: LC
              }), LC = [])
            } return LC.length > 0 && DC.parameters.push({
            displayParts: LC
          }), DC.documentation = PC.documentation, [{
            pos: AC,
            end: KC,
            above: !0,
            create: FD(BD(DC))
          }]
        }
        const LC = [];
        for (const CC of PC.displayParts) LC.push({
          str: CC.text,
          style: {
            color: SD.text
          }
        });
        if (PC.documentation) {
          LC.push("\n\n");
          for (const CC of PC.documentation) LC.push({
            str: CC.text,
            style: {
              color: SD.docs
            }
          })
        }
        return [{
          pos: AC,
          end: KC,
          above: !0,
          create: FD(LC)
        }]
      }
    }
    const VD = {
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
      semicolons: rC().SemicolonPreference.Insert
    };
    const HD = PC.h.define(),
      WD = {
        lineNumbers: !0,
        tabSize: 4
      };

    function mD(CC) {
      let {
        isLobbyCode: DC,
        code: lC,
        onChange: KC,
        canEditCode: hC,
        setTemporaryMessage: QC,
        close: uC,
        showTooltips: WC,
        lightMode: mC,
        collabState: GC,
        onRemoteDocChange: gC,
        files: zC,
        activePath: YC,
        pluginName: pC,
        pluginFile: CD,
        pluginSource: lD,
        setActiveDocReplacer: oD,
        showAiHints: PD,
        canAiChangeCode: AD = hC
      } = CC;
      const [KD, LD] = (0, AC.useState)(null), vD = null === GC || void 0 === GC ? void 0 : GC.version, bD = null === GC || void 0 === GC ? void 0 : GC.clientID, cD = (0, AC.useRef)({
        isLobbyCode: DC,
        files: zC,
        code: lC,
        activePath: YC
      }), hD = (0, AC.useRef)(gC);
      hD.current = gC;
      const kD = (0, AC.useRef)(null),
        QD = (0, AC.useRef)(GC);
      QD.current = GC;
      const rD = (0, AC.useRef)(null),
        XD = (0, AC.useRef)(null),
        RD = (0, AC.useRef)(null),
        ED = (0, AC.useRef)(uC);
      ED.current = uC;
      const xD = (0, AC.useRef)(lC);
      xD.current = lC;
      const uD = (0, AC.useRef)(lD);
      uD.current = lD;
      const jD = function(CC, DC, lC, oC) {
        return lC ? `/plugin-preview/${lC}/${null!==oC&&void 0!==oC?oC:"index.ts"}` : CC ? MD(null !== DC && void 0 !== DC ? DC : EC.h) : dD
      }(DC, YC, pC, CD);
      (0, AC.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: CC,
            files: DC,
            code: lC,
            activePath: oC
          } = cD.current, aC = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: rC().ModuleKind.ESNext,
            moduleResolution: rC().ModuleResolutionKind.Bundler,
            target: rC().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(RC.g).map((CC => [CC.specifier, [CC.typesVfsPath]])))
            }
          }, PC = new Map, AC = [];
          if (CC) {
            const CC = null !== DC && void 0 !== DC ? DC : {
              [EC.h]: lC || "\n"
            };
            for (const [DC, lC] of Object.entries(CC)) {
              const CC = MD(DC);
              PC.set(CC, lC || "\n"), AC.push(CC)
            }
            const aC = MD(null !== oC && void 0 !== oC ? oC : EC.h);
            PC.has(aC) ? PC.set(aC, lC || "\n") : (PC.set(aC, lC || "\n"), AC.push(aC)), PC.set("/node_modules/@bloxd/index.d.ts", bC.default), AC.push("/node_modules/@bloxd/index.d.ts");
            for (const DC of Object.values(RC.g)) {
              PC.set(DC.typesVfsPath, DC.types), AC.push(DC.typesVfsPath);
              for (const [CC, lC] of Object.entries(DC.files)) {
                const oC = `/plugin-preview/${DC.name}/${CC}`;
                PC.set(oC, lC || "\n"), AC.push(oC)
              }
            }
          } else PC.set(dD, lC || "\n"), AC.push(dD);
          PC.set("/globals.d.ts", CC ? vC.b : LC.d), PC.set("/lib.d.ts", cC.b), AC.push("/globals.d.ts", "/lib.d.ts");
          const KC = kC.e(PC),
            hC = kC.f(KC, AC, rC(), aC);
          LD({
            Xc: hC,
            fsMap: PC
          })
        }()
      }), []), (0, AC.useEffect)((() => {
        var CC, oC;
        if (!KD || !DC) return;
        const {
          Xc: aC,
          fsMap: PC
        } = KD;
        if (function(CC, DC, lC) {
            const oC = new Set;
            for (const [aC, PC] of Object.entries(lC)) {
              const lC = MD(aC);
              oC.add(lC);
              const AC = PC || "\n";
              DC.get(lC) !== AC && (DC.set(lC, AC), ID(CC, lC, AC))
            }
            for (const aC of [...DC.keys()]) "/globals.d.ts" === aC || "/lib.d.ts" === aC || aC.startsWith("/node_modules/") || aC.startsWith("/plugin-preview/") || oC.has(aC) || (DC.delete(aC), CC.getSourceFile(aC) && CC.deleteFile(aC))
          }(aC, PC, null !== zC && void 0 !== zC ? zC : {
            [EC.h]: lC || "\n"
          }), pC) return void ID(aC, jD, lD || "\n");
        const AC = null !== (CC = null === (oC = kD.current) || void 0 === oC ? void 0 : oC.state.doc.toString()) && void 0 !== CC ? CC : lC;
        ID(aC, jD, AC || "\n")
      }), [zC, YC, KD, pC, lD, jD, lC, DC]), (0, AC.useEffect)((() => {
        if (!KD) return;
        const {
          Xc: CC
        } = KD;
        ID(CC, jD, (pC ? lD : lC) || "\n")
      }), [lC, pC, lD, jD, KD]), (0, AC.useEffect)((() => () => {
        XD.current && (XD.current(), XD.current = null)
      }), []), (0, AC.useEffect)((() => (oD(((CC, DC) => {
        if (pC) return !1;
        const lC = kD.current,
          oC = QD.current,
          aC = oC ? (0, xC.v)(oC.docKey) : null;
        if (!lC || !oC || rD.current !== oC.clientID || CC !== aC) return !1;
        const PC = lC.state.doc.toString();
        return PC !== DC && lC.dispatch({
          changes: {
            from: 0,
            to: PC.length,
            insert: DC
          }
        }), !0
      })), () => {
        kD.current = null, rD.current = null, oD(null)
      })), [oD, pC]);
      const SD = DC ? pC ? null : null !== YC && void 0 !== YC ? YC : EC.h : iD.b,
        BD = DD(kD, SD);
      aD(kD, QC), (0, wC.h)("FormatCode", (() => {
        if (!KD || !kD.current || pC) return;
        const {
          Xc: CC,
          fsMap: lC
        } = KD, oC = CC.getSourceFile(jD).getFullText();
        let aC = 0;
        if (DC && zC)
          for (const [DC, KC] of Object.entries(zC)) DC !== (null !== YC && void 0 !== YC ? YC : EC.h) && (aC += KC.length);
        const PC = function(CC, DC, lC, oC, aC) {
          const PC = CC.languageService.getFormattingEditsForDocument(oC, VD);
          if (!PC.length) return jC.d.error("Code is already formatted.");
          PC.sort(((CC, DC) => DC.span.start - CC.span.start));
          let AC = CC.getSourceFile(oC).getFullText();
          for (const KC of PC) AC = AC.slice(0, KC.span.start) + KC.cK + AC.slice(KC.span.start + KC.span.length);
          return AC !== (lC ? (0, nC.n)(AC, aC) : (0, nC.m)(AC)) ? jC.d.error("Formatting the code will go beyond the character limit.") : jC.d.value(AC)
        }(CC, 0, DC, jD, aC);
        if (PC.isError()) return void QC({
          message: PC.asError().message,
          type: "warning"
        });
        const AC = PC.getValue();
        AC && (kD.current.dispatch({
          changes: {
            from: 0,
            to: oC.length,
            insert: AC
          },
          selection: {
            anchor: AC.length
          }
        }), ID(CC, jD, AC), KC(AC))
      }));
      const sD = (0, AC.useMemo)((() => {
        if (!KD) return [];
        const {
          Xc: CC,
          fsMap: lC
        } = KD;
        ! function(CC, DC, lC, oC) {
          if (CC.getSourceFile(lC)) return;
          const aC = oC || "\n";
          DC.set(lC, aC), CC.createFile(lC, aC)
        }(CC, lC, jD, (pC ? uD.current : xD.current) || "\n");
        const AC = DC && eD(pC ? null !== CD && void 0 !== CD ? CD : "index.ts" : YC),
          KC = [(0, aC.d)({
            jsx: !1,
            typescript: AC
          }), PC.f.highest(PC.e.domEventHandlers({
            keydown: CC => "Escape" === CC.key ? (ED.current(), CC.stopPropagation(), !0) : (CC.stopPropagation(), !1)
          })), (0, oC.c)({
            override: [tD(CC, jD)]
          }), sC.q.fromClass(class {
            constructor(CC) {
              this.view = CC, this.timeout = null, this.scheduleParse()
            }
            update(CC) {
              (CC.docChanged || CC.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const CC = this.view.viewport.to;
                (0, qC.gb)(this.view.state, CC) || (0, qC.M)(this.view, CC, tC) || this.scheduleParse()
              }), FC))
            }
          }), ...NC, PC.e.lineWrapping, PC.j.define({
            create: JD(CC, WC, jD),
            update(DC, lC) {
              const oC = lC.effects.some((CC => CC.is(HD)));
              return lC.docChanged || lC.selection || oC ? (ID(CC, jD, lC.state.doc.toString() || " "), JD(CC, WC, jD)(lC.state)) : DC
            },
            provide: CC => PC.w.computeN([CC], (DC => DC.field(CC)))
          }), (0, PC.t)(OD(CC, jD)), (0, iC.e)(qD(DC, CC, jD)), PC.m.fromClass(class {
            constructor(CC) {
              this.view = CC, this.searchPanel = null
            }
            update(CC) {
              const DC = CC.view.dom.querySelector(".cm-search");
              if (DC !== this.searchPanel) {
                if (this.searchPanel = DC, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (CC => {
                  "Escape" === CC.key && (0, yC.b)(this.view), CC.stopPropagation()
                }))
              }
            }
          })];
        PD && !pC && KC.push(nD(DC ? null !== YC && void 0 !== YC ? YC : EC.h : iD.b, AD));
        const LC = QD.current;
        if (LC && !pC) {
          KC.push(... function(CC, DC, lC, oC, aC) {
            let PC = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const AC = (0, xC.v)(lC),
              KC = sC.q.fromClass(class {
                constructor(CC) {
                  this.view = CC, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = TC.h.subscribe("codeCollab", (CC => {
                    CC.docKey === AC && CC.type === xC.d.Updates && (CC.updates ? this.applyUpdates(CC.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(CC) {
                  const DC = JSON.parse(CC).map((CC => ({
                    clientID: CC.clientID,
                    changes: BC.ChangeSet.fromJSON(CC.changes)
                  })));
                  DC.length > 0 && (this.view.dispatch((0, SC.h)(this.view.state, DC)), aC && aC(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(CC) {
                  PC && (CC.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const CC = (0, SC.k)(this.view.state);
                  if (this.pushing || !CC.length) return;
                  const DC = Date.now() - this.lastPushTime;
                  if (DC < eC) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), eC - DC)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), MC);
                  const lC = (0, SC.g)(this.view.state),
                    aC = CC.map((CC => ({
                      clientID: CC.clientID,
                      changes: CC.changes.toJSON()
                    }))),
                    PC = JSON.stringify(aC);
                  PC.length <= xC.h ? ZC.gameBridge.send("sendCodeCollab", {
                    pC: xC.c.Push,
                    CD: AC,
                    DD: lC,
                    aD: PC
                  }) : (0, dC.postJsonWithMetricsCookiesAndJsonResponse)(`${oC.gsUrl}/code/collab-push`, UC.s["collab-push"].toBuffer({
                    gameNameWithVariation: oC.gameNameWithVariation,
                    lobbyName: oC.lobbyName,
                    docKey: AC,
                    version: lC,
                    updates: PC
                  }), {
                    retries: 0
                  }).catch((CC => {
                    console.error("[CodeCollab] HTTP push failed", CC)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const CC = (0, SC.g)(this.view.state);
                  (0, dC.postJsonWithMetricsCookiesAndJsonResponse)(`${oC.gsUrl}/code/collab-pull`, UC.s["collab-pull"].toBuffer({
                    gameNameWithVariation: oC.gameNameWithVariation,
                    lobbyName: oC.lobbyName,
                    docKey: AC,
                    fromVersion: CC
                  }), {
                    retries: 1
                  }).then((CC => {
                    this.destroyed || (CC.fullDoc ? TC.h.zb("codeCollabRejoin", {
                      docKey: AC,
                      doc: CC.fullDoc,
                      version: CC.version
                    }) : this.applyUpdates(CC.updates))
                  })).catch((CC => {
                    console.error("[CodeCollab] Pull failed", CC)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const CC = Date.now();
                  if (CC - this.lastCursorSent < IC) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), IC)));
                  this.lastCursorSent = CC;
                  const DC = this.view.state.selection.main;
                  ZC.gameBridge.send("sendCodeCollab", {
                    pC: xC.c.Cursor,
                    CD: AC,
                    LD: DC.anchor,
                    vD: DC.head
                  })
                }
                destroy() {
                  this.destroyed = !0, TC.h.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, SC.c)({
              startVersion: CC,
              clientID: DC
            }), KC]
          }(vD, bD, LC.docKey, LC.httpConfig, (CC => {
            var DC;
            null === (DC = hD.current) || void 0 === DC || DC.call(hD, CC)
          }), hC));
          const CC = function(CC, DC) {
            const lC = (0, xC.v)(CC);
            return {
              extensions: [fC],
              connect(CC) {
                if (DC) {
                  const lC = DC.map((CC => OC.of({
                    playerId: CC.playerId,
                    playerName: CC.playerName,
                    colour: CC.colour,
                    anchor: CC.anchor,
                    head: CC.head,
                    lastMoved: Date.now()
                  })));
                  lC.length > 0 && CC.dispatch({
                    effects: lC
                  })
                }
                const oC = TC.h.subscribe("codeCollab", (DC => {
                    if (DC.docKey === lC)
                      if (DC.type === xC.d.RemoteCursor) CC.dispatch({
                        effects: OC.of({
                          playerId: DC.playerId,
                          playerName: DC.playerName,
                          colour: DC.colour,
                          anchor: DC.anchor,
                          head: DC.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (DC.type === xC.d.Presence) {
                      const lC = JSON.parse(DC.peers),
                        oC = new Set(lC.map((CC => CC.playerId))),
                        aC = CC.state.field(fC),
                        PC = [];
                      for (const [CC] of aC.cursors) oC.has(CC) || PC.push(VC.of(CC));
                      PC.length > 0 && CC.dispatch({
                        effects: PC
                      })
                    }
                  })),
                  aC = setInterval((() => {
                    CC.dom.isConnected ? CC.dispatch({
                      effects: HC.of(Date.now())
                    }) : clearInterval(aC)
                  }), JC);
                return () => {
                  TC.h.unsubscribe(oC), clearInterval(aC)
                }
              }
            }
          }(LC.docKey, LC.existingCursors);
          KC.push(...CC.extensions), RD.current = CC.connect
        } else RD.current = null;
        return KC
      }), [DC, KD, WC, vD, bD, jD, YC, pC, CD, hC, PD, AD]);
      if (!KD || !GC && !pC) return (0, wD.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, wD.jsx)(XC.e, {})
      });
      const ZD = pC ? `plugin-${pC}-${null!==CD&&void 0!==CD?CD:"index.ts"}` : GC ? `collab-${GC.clientID}` : `local-${DC}`;
      return (0, wD.jsx)(PC.q, {
        value: pC ? null !== lD && void 0 !== lD ? lD : "" : lC,
        onChange: KC,
        extensions: sD,
        className: "CodeEditorContent",
        theme: mC ? yD : "dark",
        editable: hC && !pC,
        basicSetup: WD,
        onCreateEditor: CC => {
          var DC;
          kD.current = CC, rD.current = null !== (DC = null === GC || void 0 === GC ? void 0 : GC.clientID) && void 0 !== DC ? DC : null, BD(CC), XD.current && XD.current(), RD.current && (XD.current = RD.current(CC))
        }
      }, ZD)
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);