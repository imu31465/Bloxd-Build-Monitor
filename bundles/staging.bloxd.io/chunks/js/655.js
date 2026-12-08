export const id = 655;
export const ids = [655];
export const modules = {
  57218: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => tJ
    });
    var AP = RP(57224),
      fP = RP(57264),
      sP = RP(57270),
      SP = RP(71),
      GP = RP(93),
      lP = RP(57282),
      wP = RP(57287),
      IP = RP(6815),
      gP = RP(57292),
      jP = RP(2359),
      vP = RP(57298),
      yP = RP(57314),
      zP = RP.n(yP),
      pP = RP(57272),
      xP = RP(57279),
      LP = RP(1797),
      HP = RP(40704),
      ZP = RP(795),
      nP = RP(3859),
      DP = RP(39603),
      TP = RP(1781),
      hP = RP(766),
      aP = RP(1481),
      YP = RP(57345),
      iP = RP(57227),
      WP = RP(57233),
      mP = RP(2404),
      OP = RP(3127),
      rP = RP(23),
      XP = RP(1364);
    const oP = 1e4,
      NP = 250,
      cP = 250;
    var FP = RP(57245);
    const kP = 50,
      qP = 100;
    const eP = 2e3,
      dP = iP.D.define(),
      KP = iP.D.define(),
      BP = iP.D.define();
    class QP extends WP.n {
      constructor(PP, JP, RP) {
        super(), this.colour = PP, this.playerName = JP, this.showName = RP
      }
      toDOM() {
        const PP = document.createElement("span");
        PP.className = "cm-remote-cursor-wrapper", PP.style.borderLeftColor = this.colour;
        const JP = document.createElement("span");
        if (JP.className = "cm-remote-cursor", JP.style.borderLeftColor = this.colour, PP.appendChild(JP), this.showName) {
          const JP = document.createElement("span");
          JP.className = "cm-remote-cursor-name", JP.style.backgroundColor = this.colour, JP.textContent = this.playerName, PP.appendChild(JP)
        }
        return PP
      }
      eq(PP) {
        return this.colour === PP.colour && this.playerName === PP.playerName && this.showName === PP.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function CP(PP, JP) {
      const RP = [],
        AP = [];
      for (const [, SP] of PP) {
        const PP = JP - SP.lastMoved < eP;
        if (RP.push({
            pos: SP.head,
            decoration: WP.c.widget({
              widget: new QP(SP.colour, SP.playerName, PP),
              side: 1
            })
          }), SP.anchor !== SP.head) {
          const PP = Math.min(SP.anchor, SP.head),
            JP = Math.max(SP.anchor, SP.head);
          AP.push({
            from: PP,
            to: JP,
            decoration: WP.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${SP.colour}33`
              }
            })
          })
        }
      }
      const fP = new iP.w,
        sP = [];
      for (const SP of RP) sP.push({
        bias: 1,
        deco: SP.decoration,
        from: SP.pos,
        to: SP.pos
      });
      for (const SP of AP) sP.push({
        bias: 0,
        deco: SP.decoration,
        from: SP.from,
        to: SP.to
      });
      sP.sort(((PP, JP) => PP.from - JP.from || PP.deco.startSide - JP.deco.startSide || PP.bias - JP.bias));
      for (const SP of sP) fP.add(SP.from, SP.to, SP.deco);
      return fP.finish()
    }
    const MP = iP.H.define({
      create: () => ({
        cursors: new Map,
        BA: WP.c.none
      }),
      update(PP, JP) {
        let RP = PP.cursors,
          AP = !1;
        if (JP.docChanged) {
          const PP = new Map;
          for (const [AP, fP] of RP) PP.set(AP, {
            ...fP,
            anchor: JP.changes.mapPos(fP.anchor, 1),
            head: JP.changes.mapPos(fP.head, 1)
          });
          RP = PP, AP = !0
        }
        for (const fP of JP.effects)
          if (fP.is(dP)) {
            if (!Number.isInteger(fP.value.anchor) || !Number.isInteger(fP.value.head)) {
              console.warn(`Code Editor: ignored player ${fP.value.playerId}'s cursor at ${fP.value.anchor}-${fP.value.head}`);
              continue
            }
            const sP = JP.state.doc.length,
              SP = {
                ...fP.value,
                anchor: Math.min(fP.value.anchor, sP),
                head: Math.min(fP.value.head, sP)
              };
            RP === PP.cursors && (RP = new Map(RP)), RP.set(SP.playerId, SP), AP = !0
          } else fP.is(KP) ? RP.has(fP.value) && (RP === PP.cursors && (RP = new Map(RP)), RP.delete(fP.value), AP = !0) : fP.is(BP) && (AP = !0);
        return AP ? {
          cursors: RP,
          BA: CP(RP, Date.now())
        } : PP
      },
      provide: PP => WP.f.BA.from(PP, (PP => PP.BA))
    });
    const UP = iP.D.define(),
      tP = WP.c.mark({
        class: "CodeInsertFlash"
      }),
      bP = iP.H.define({
        create: () => WP.c.none,
        update(PP, JP) {
          let RP = PP.map(JP.changes);
          for (const AP of JP.effects) AP.is(UP) && (RP = AP.value ? WP.c.set(tP.range(AP.value.from, AP.value.to)) : WP.c.none);
          return RP
        },
        provide: PP => WP.f.BA.from(PP)
      }),
      VP = iP.H.define({
        create: () => !1,
        update: (PP, JP) => PP || void 0 !== JP.annotation(iP.L.userEvent) && !JP.annotation(iP.L.remote)
      }),
      EP = [bP, VP];

    function uP(PP) {
      return PP.field(VP)
    }
    const PJ = 3e4;

    function JJ(PP, JP) {
      const RP = (0, SP.useRef)(null);
      (0, SP.useEffect)((() => {
        var PP;
        (null === (PP = RP.current) || void 0 === PP ? void 0 : PP.path) !== JP && (RP.current = null)
      }), [JP]);
      const AP = PP => {
        var AP;
        const fP = RP.current;
        if (null === PP || void 0 === PP || !PP.dom.isConnected || !fP || fP.path !== JP) return;
        RP.current = null;
        const {
          jg: SP
        } = fP;
        if (SP && null !== SP.text && performance.now() - SP.at < PJ) {
          const JP = function(PP, JP) {
            if (PP === JP) return null;
            const RP = Math.min(PP.length, JP.length);
            let AP = 0;
            for (; AP < RP && PP[AP] === JP[AP];) AP++;
            let fP = 0;
            for (; fP < RP - AP && PP[PP.length - 1 - fP] === JP[JP.length - 1 - fP];) fP++;
            return {
              from: AP,
              to: PP.length - fP,
              insert: JP.slice(AP, JP.length - fP)
            }
          }(PP.state.doc.toString(), SP.text);
          null !== JP && PP.dispatch({
            changes: JP,
            userEvent: SP.placed ? "input" : void 0
          })
        }
        const {
          doc: GP
        } = PP.state, lP = GP.line(Math.min(Math.max(fP.line, 1), GP.lines)), wP = lP.from + Math.min(null !== (AP = fP.column) && void 0 !== AP ? AP : 0, lP.length);
        PP.dispatch({
          selection: {
            anchor: wP
          },
          effects: sP.e.scrollIntoView(wP, {
            y: "center"
          }),
          userEvent: null !== SP && void 0 !== SP && SP.placed ? "select" : void 0
        }), !1 !== (null === SP || void 0 === SP ? void 0 : SP.focused) && PP.focus()
      };
      return (0, TP.h)("CodeEditorGoToLine", (JP => {
        RP.current = JP, AP(PP.current)
      })), (0, TP.h)("CodeEditorKeepEdits", (() => {
        const AP = PP.current;
        if (null === AP || !AP.dom.isConnected || null === JP) return;
        const {
          doc: fP,
          selection: sP
        } = AP.state, {
          head: SP
        } = sP.main, GP = fP.lineAt(SP), lP = {
          text: (0, YP.l)(AP.state).length > 0 ? fP.toString() : null,
          at: performance.now(),
          focused: AP.hasFocus,
          placed: uP(AP.state)
        };
        RP.current = {
          path: JP,
          line: GP.number,
          column: SP - GP.from,
          jg: lP
        }
      })), PP => {
        var fP;
        const sP = RP.current;
        !1 === (null === sP || void 0 === sP || null === (fP = sP.jg) || void 0 === fP ? void 0 : fP.focused) && sP.path === JP || PP.focus(), AP(PP)
      }
    }
    var RJ = RP(5934),
      AJ = RP(1442);

    function fJ(PP, JP) {
      const {
        t: RP
      } = (0, AJ.A)();
      (0, TP.h)("CodeEditorInsertText", (AP => {
        let {
          text: fP,
          focus: sP
        } = AP;
        const SP = PP.current,
          GP = null !== SP && void 0 !== SP && SP.dom.isConnected ? function(PP, JP) {
            if (!uP(PP)) return null;
            const {
              from: RP,
              to: AP
            } = PP.selection.main, fP = RP + JP.length;
            return {
              changes: {
                from: RP,
                to: AP,
                insert: JP
              },
              selection: {
                anchor: fP
              },
              effects: [WP.f.scrollIntoView(fP, {
                y: "center"
              }), UP.of({
                from: RP,
                to: fP
              })],
              userEvent: "input"
            }
          }(SP.state, fP) : null;
        null !== SP && null !== GP ? (SP.dispatch(GP), sP && SP.focus(), setTimeout((() => {
          SP.dom.isConnected && SP.dispatch({
            effects: UP.of(null)
          })
        }), 1500)) : (0, RJ.b)(fP).then((() => {
          JP({
            message: RP("codeEditorWorld:pickCopied", {
              coords: fP
            }),
            type: "success"
          })
        }), (PP => {
          console.error("Pick could not copy the coordinates", PP), JP({
            message: RP("codeEditorWorld:pickPlaceCursor", {
              coords: fP
            }),
            type: "warning"
          })
        }))
      }))
    }
    var sJ = RP(57256);
    const SJ = "#e45649",
      GJ = "#383a42",
      lJ = "#696c77",
      wJ = "#986801",
      IJ = "#e5e5e6",
      gJ = "#fafafa",
      jJ = "#eaeaeb",
      vJ = "#526fff",
      yJ = WP.f.theme({
        "&": {
          color: GJ,
          backgroundColor: gJ
        },
        ".cm-content": {
          caretColor: vJ
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: vJ
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: GJ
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
          backgroundColor: gJ,
          color: lJ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: IJ
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: jJ
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: jJ,
          borderBottomColor: jJ
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: IJ,
            color: GJ
          }
        }
      }, {
        dark: !1
      }),
      zJ = FP.b.define([{
        tag: sJ.k.keyword,
        color: "#a626a4"
      }, {
        tag: [sJ.k.name, sJ.k.deleted, sJ.k.character, sJ.k.propertyName, sJ.k.macroName],
        color: SJ
      }, {
        tag: [sJ.k.function(sJ.k.variableName), sJ.k.labelName],
        color: "#4078f2"
      }, {
        tag: [sJ.k.color, sJ.k.constant(sJ.k.name), sJ.k.standard(sJ.k.name)],
        color: wJ
      }, {
        tag: [sJ.k.definition(sJ.k.name), sJ.k.separator],
        color: GJ
      }, {
        tag: [sJ.k.typeName, sJ.k.className, sJ.k.number, sJ.k.changed, sJ.k.annotation, sJ.k.modifier, sJ.k.self, sJ.k.namespace],
        color: "#c18401"
      }, {
        tag: [sJ.k.operator, sJ.k.operatorKeyword, sJ.k.url, sJ.k.escape, sJ.k.regexp, sJ.k.link, sJ.k.special(sJ.k.string)],
        color: "#0184bc"
      }, {
        tag: [sJ.k.meta, sJ.k.comment],
        color: lJ
      }, {
        tag: sJ.k.strong,
        fontWeight: "bold"
      }, {
        tag: sJ.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: sJ.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: sJ.k.link,
        color: lJ,
        textDecoration: "underline"
      }, {
        tag: sJ.k.heading,
        fontWeight: "bold",
        color: SJ
      }, {
        tag: [sJ.k.atom, sJ.k.bool, sJ.k.special(sJ.k.variableName)],
        color: wJ
      }, {
        tag: [sJ.k.processingInstruction, sJ.k.string, sJ.k.inserted],
        color: "#50a14f"
      }, {
        tag: sJ.k.invalid,
        color: "#000000"
      }]),
      pJ = [yJ, (0, FP.mb)(zJ)];
    var xJ = RP(40795),
      LJ = RP(57349);
    const HJ = sP.m.define(),
      ZJ = sP.o.define({
        create: () => !1,
        update(PP, JP) {
          for (const RP of JP.effects) RP.is(HJ) && (PP = RP.value);
          return PP
        }
      }),
      nJ = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function DJ(PP, JP) {
      return [ZJ, sP.p.fromClass(class {
        constructor(PP) {
          this.view = PP, this.onDown = PP => {
            const JP = PP.target instanceof Element && null !== PP.target.closest(".cm-tooltip");
            0 !== PP.button || JP || this.view.state.field(ZJ) || this.view.dispatch({
              effects: HJ.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(ZJ) && this.view.dispatch({
              effects: HJ.of(!1)
            })
          }, PP.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), sP.A.compute(["selection", ZJ], (RP => function(PP, JP, RP) {
        const AP = PP.selection.main;
        return AP.empty || PP.field(ZJ) || PP.sliceDoc(AP.from, AP.to).trim().length < 2 ? null : {
          pos: AP.from,
          above: !0,
          create: PP => {
            const AP = document.createElement("div");
            AP.className = "CodeSelectionActions", AP.setAttribute("role", "toolbar"), AP.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: fP,
                label: sP
              }
              of nJ) {
              if (!RP && "explain" !== fP) continue;
              const SP = document.createElement("button");
              SP.type = "button", SP.textContent = sP, "change" !== fP && (SP.title = LJ.d, SP.dataset.asksAi = "true"), SP.addEventListener("mousedown", (PP => {
                PP.preventDefault()
              })), SP.addEventListener("click", (() => {
                const RP = PP.state.selection.main;
                if (RP.empty) return;
                const AP = {
                  action: fP,
                  path: JP,
                  fromLine: PP.state.doc.lineAt(RP.from).number,
                  toLine: PP.state.doc.lineAt(RP.to > RP.from && PP.state.doc.lineAt(RP.to).from === RP.to ? RP.to - 1 : RP.to).number,
                  text: PP.state.sliceDoc(RP.from, RP.to)
                };
                rP.m.lg("WorldCodeAiSelection", AP), PP.dispatch({
                  selection: {
                    anchor: RP.to
                  }
                })
              })), AP.appendChild(SP)
            }
            return {
              dom: AP
            }
          }
        }
      }(RP, PP, JP)))]
    }

    function TJ(PP, JP, RP) {
      const AP = RP || "\n",
        fP = PP.getSourceFile(JP);
      (null === fP || void 0 === fP ? void 0 : fP.text) !== AP && (fP && PP.deleteFile(JP), PP.createFile(JP, AP))
    }
    const hJ = new WeakMap;

    function aJ(PP, JP) {
      let RP;
      const AP = new Map;
      return fP => {
        var sP, SP, GP;
        null === (sP = RP) || void 0 === sP || sP.disconnect(), RP = new iJ;
        const lP = RP.whenVisible,
          wP = PP.languageService.getCompletionsAtPosition(JP, fP.pos, {}),
          IP = PP.getSourceFile(JP);
        if (!wP) return {
          from: fP.pos,
          options: []
        };
        let gP = null !== (SP = null === (GP = wP.optionalReplacementSpan) || void 0 === GP ? void 0 : GP.start) && void 0 !== SP ? SP : fP.pos;
        if (!wP.optionalReplacementSpan) {
          const PP = fP.state.doc.sliceString(0, fP.pos);
          for (; gP > 0 && /[\w$]/.test(PP[gP - 1]);) gP--
        }
        const jP = wP.entries.filter((PP => PP.kind !== zP().ScriptElementKind.warning));
        return {
          from: gP,
          options: jP.map((RP => {
            var sP, SP, GP, wP;
            const jP = null !== (sP = null === (SP = RP.replacementSpan) || void 0 === SP ? void 0 : SP.start) && void 0 !== sP ? sP : gP,
              vP = RP.replacementSpan ? RP.replacementSpan.start + RP.replacementSpan.length : fP.pos,
              yP = null !== (GP = RP.insertText) && void 0 !== GP ? GP : RP.name;
            let pP;
            const xP = () => (pP || PP.getSourceFile(JP) !== IP || (pP = PP.languageService.getCompletionEntryDetails(JP, fP.pos, RP.name, {}, RP.source, {}, RP.data)), pP),
              LP = {
                label: RP.name,
                info: () => {
                  var PP;
                  const JP = zP().displayPartsToString(null === (PP = xP()) || void 0 === PP ? void 0 : PP.documentation);
                  return JP ? document.createTextNode(JP) : null
                },
                apply: PP => {
                  PP.dispatch({
                    changes: {
                      from: jP,
                      to: vP,
                      insert: yP
                    },
                    selection: {
                      anchor: jP + yP.length
                    }
                  })
                }
              };
            return hJ.set(LP, {
              details: xP,
              whenVisible: lP,
              knownType: AP,
              typeKey: `${RP.name}\0${null!==(wP=RP.source)&&void 0!==wP?wP:""}`
            }), LP
          }))
        }
      }
    }
    const YJ = {
      position: 80,
      render(PP) {
        const JP = hJ.get(PP);
        if (!JP) return null;
        const RP = document.createElement("span");
        return RP.className = "cm-completionDetail", RP.textContent = JP.knownType.get(JP.typeKey) || "\xa0", JP.whenVisible(RP, (() => {
          const PP = JP.details();
          if (PP) {
            const AP = zP().displayPartsToString(PP.displayParts);
            JP.knownType.set(JP.typeKey, AP), RP.textContent = AP || "\xa0"
          }
        })), RP
      }
    };
    class iJ {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((PP => {
          for (const AP of PP) {
            var JP, RP;
            if (AP.isIntersecting) null === (JP = this.observer) || void 0 === JP || JP.unobserve(AP.target), null === (RP = this.callbacks.get(AP.target)) || void 0 === RP || RP()
          }
        })), this.whenVisible = (PP, JP) => {
          this.observer ? (this.callbacks.set(PP, JP), this.observer.observe(PP)) : JP()
        }
      }
      disconnect() {
        var PP;
        null === (PP = this.observer) || void 0 === PP || PP.disconnect()
      }
    }
    var WJ = RP(1536);
    const mJ = new Set(["(", "{", "[", "<"]),
      OJ = new Set([")", "}", "]", ">"]),
      rJ = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function XJ(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function RP(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = [];
        for (const fP of PP) {
          let PP;
          PP = "punctuation" === fP.kind ? rJ.text : "parameterName" === fP.kind ? rJ.parameterName : JP, AP.push({
            str: fP.text,
            style: {
              color: PP,
              opacity: RP ? .5 : void 0
            }
          })
        }
        return AP
      }
      const AP = [];
      if (AP.push(...RP(PP.prefixDisplayParts, rJ.text)), PP.parameters.length > 0) {
        AP.push("\n");
        for (let fP = 0; fP < PP.parameters.length; fP++) {
          const sP = PP.parameters[fP];
          AP.push("\t"), AP.push(...RP(sP.displayParts, rJ.parameter, null !== JP && fP !== JP)), AP.push("\n")
        }
      }
      return AP.push(...RP(PP.suffixDisplayParts, rJ.suffix)), PP.documentation && (AP.push("\n\n"), AP.push(...RP(PP.documentation, rJ.docs))), AP
    }
    var oJ = function(PP) {
      return PP[PP.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", PP[PP.DuplicateIdentifier = 2300] = "DuplicateIdentifier", PP
    }(oJ || {});
    const NJ = new Set([oJ.DuplicateIdentifier]),
      cJ = new Set([oJ.VariableDefinedElsewhere]),
      FJ = new Set([]),
      kJ = "/index.js";

    function qJ(PP) {
      return "/" + PP
    }

    function eJ(PP) {
      return !!PP && ((0, nP.q)(PP) || (0, nP.m)(PP))
    }

    function dJ(PP, JP, RP) {
      return () => {
        let AP = [...JP.languageService.getSemanticDiagnostics(RP), ...JP.languageService.getSyntacticDiagnostics(RP)];
        return AP = AP.filter((PP => !(0, hP.J)(PP.start) && !(0, hP.J)(PP.length) && !NJ.has(PP.code))), PP || (AP = AP.filter((PP => !cJ.has(PP.code)))), AP.map((PP => ({
          from: PP.start,
          to: PP.start + PP.length,
          message: "string" === typeof PP.messageText ? PP.messageText : PP.messageText.messageText,
          severity: FJ.has(PP.code) ? "warning" : "error"
        })))
      }
    }

    function KJ(PP) {
      return JP => {
        const RP = document.createElement("div");
        RP.className = "CodeEditorTooltip";
        let AP = !1;
        return queueMicrotask((() => {
          AP || (GP.render((0, WJ.jsx)(jP.d, {
            text: PP
          }), RP), JP.requestMeasure())
        })), {
          dom: RP,
          destroy() {
            AP = !0, queueMicrotask((() => {
              GP.unmountComponentAtNode(RP)
            }))
          }
        }
      }
    }

    function BJ(PP, JP, RP) {
      return AP => {
        var fP;
        if (!JP) return [];
        const sP = null === (fP = AP.selection.Dp[0]) || void 0 === fP ? void 0 : fP.head;
        if (void 0 === sP) return [];
        const SP = PP.languageService.getSignatureHelpItems(RP, sP, {});
        if (!SP || !SP.items.length) return [];
        const GP = SP.applicableSpan.start - SP.items[0].prefixDisplayParts.map((PP => PP.text)).join("").length,
          lP = SP.applicableSpan.start,
          wP = AP.doc.lineAt(sP),
          IP = wP.from,
          gP = Math.min(wP.to, sP);
        let jP, vP;
        return GP < IP ? (jP = IP, vP = gP) : (jP = GP, vP = lP), [{
          pos: jP,
          end: vP,
          above: !1,
          create: KJ(XJ(SP.items[0], SP.argumentIndex))
        }]
      }
    }

    function QJ(PP, JP) {
      return (RP, AP, fP) => {
        const sP = PP.languageService.getQuickInfoAtPosition(JP, AP);
        if (!sP) return [];
        const SP = sP.textSpan.start,
          GP = sP.textSpan.start + sP.textSpan.length;
        if (AP < SP || AP >= GP) return [];
        if (sP.kind === zP().ScriptElementKind.memberFunctionElement || sP.kind === zP().ScriptElementKind.variableElement && "declare" === sP.kindModifiers) {
          const PP = sP.displayParts.findIndex((PP => "space" === PP.kind)); - 1 !== PP && (sP.displayParts = sP.displayParts.slice(PP));
          const JP = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            RP = sP.displayParts.findIndex((PP => "punctuation" === PP.kind && "(" === PP.text)); - 1 !== RP && (JP.prefixDisplayParts = sP.displayParts.slice(0, RP + 1), sP.displayParts = sP.displayParts.slice(RP + 1));
          const AP = sP.displayParts.findLastIndex((PP => "punctuation" === PP.kind && ")" === PP.text)); - 1 !== AP && (JP.suffixDisplayParts = sP.displayParts.slice(AP), sP.displayParts = sP.displayParts.slice(0, AP));
          let fP = 0,
            lP = [];
          for (const SP of sP.displayParts)
            if (mJ.has(SP.text) ? fP++ : OJ.has(SP.text) && fP--, "lineBreak" !== SP.kind) {
              if ("space" === SP.kind) {
                if (0 === lP.length) continue;
                lP.push({
                  kind: "space",
                  text: " "
                })
              } else lP.push(SP);
              0 === fP && "," === SP.text && (JP.parameters.push({
                displayParts: lP
              }), lP = [])
            } return lP.length > 0 && JP.parameters.push({
            displayParts: lP
          }), JP.documentation = sP.documentation, [{
            pos: SP,
            end: GP,
            above: !0,
            create: KJ(XJ(JP))
          }]
        }
        const lP = [];
        for (const PP of sP.displayParts) lP.push({
          str: PP.text,
          style: {
            color: rJ.text
          }
        });
        if (sP.documentation) {
          lP.push("\n\n");
          for (const PP of sP.documentation) lP.push({
            str: PP.text,
            style: {
              color: rJ.docs
            }
          })
        }
        return [{
          pos: SP,
          end: GP,
          above: !0,
          create: KJ(lP)
        }]
      }
    }
    const CJ = {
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
      semicolons: zP().SemicolonPreference.Insert
    };
    const MJ = sP.m.define(),
      UJ = {
        lineNumbers: !0,
        tabSize: 4
      };

    function tJ(PP) {
      let {
        isLobbyCode: JP,
        code: RP,
        onChange: GP,
        canEditCode: jP,
        setTemporaryMessage: yP,
        close: hP,
        showTooltips: QP,
        lightMode: CP,
        collabState: UP,
        onRemoteDocChange: tP,
        files: bP,
        activePath: VP,
        pluginName: uP,
        pluginFile: PJ,
        pluginSource: RJ,
        setActiveDocReplacer: AJ,
        showAiHints: sJ,
        canAiChangeCode: SJ = jP
      } = PP;
      const [GJ, lJ] = (0, SP.useState)(null), wJ = null === UP || void 0 === UP ? void 0 : UP.version, IJ = null === UP || void 0 === UP ? void 0 : UP.clientID, gJ = (0, SP.useRef)({
        isLobbyCode: JP,
        files: bP,
        code: RP,
        activePath: VP
      }), jJ = (0, SP.useRef)(tP);
      jJ.current = tP;
      const vJ = (0, SP.useRef)(null),
        yJ = (0, SP.useRef)(UP);
      yJ.current = UP;
      const zJ = (0, SP.useRef)(null),
        LJ = (0, SP.useRef)(null),
        HJ = (0, SP.useRef)(null),
        ZJ = (0, SP.useRef)(hP);
      ZJ.current = hP;
      const nJ = (0, SP.useRef)(RP);
      nJ.current = RP;
      const hJ = (0, SP.useRef)(RJ);
      hJ.current = RJ;
      const iJ = function(PP, JP, RP, AP) {
        return RP ? `/plugin-preview/${RP}/${null!==AP&&void 0!==AP?AP:"index.ts"}` : PP ? qJ(null !== JP && void 0 !== JP ? JP : ZP.f) : kJ
      }(JP, VP, uP, PJ);
      (0, SP.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: PP,
            files: JP,
            code: RP,
            activePath: AP
          } = gJ.current, fP = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: zP().ModuleKind.ESNext,
            moduleResolution: zP().ModuleResolutionKind.Bundler,
            target: zP().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(HP.e).map((PP => [PP.specifier, [PP.typesVfsPath]])))
            }
          }, sP = new Map, SP = [];
          if (PP) {
            const PP = null !== JP && void 0 !== JP ? JP : {
              [ZP.f]: RP || "\n"
            };
            for (const [JP, RP] of Object.entries(PP)) {
              const PP = qJ(JP);
              sP.set(PP, RP || "\n"), SP.push(PP)
            }
            const fP = qJ(null !== AP && void 0 !== AP ? AP : ZP.f);
            sP.has(fP) ? sP.set(fP, RP || "\n") : (sP.set(fP, RP || "\n"), SP.push(fP)), sP.set("/node_modules/@bloxd/index.d.ts", IP.default), SP.push("/node_modules/@bloxd/index.d.ts");
            for (const JP of Object.values(HP.e)) {
              sP.set(JP.typesVfsPath, JP.types), SP.push(JP.typesVfsPath);
              for (const [PP, RP] of Object.entries(JP.files)) {
                const AP = `/plugin-preview/${JP.name}/${PP}`;
                sP.set(AP, RP || "\n"), SP.push(AP)
              }
            }
          } else sP.set(kJ, RP || "\n"), SP.push(kJ);
          sP.set("/globals.d.ts", PP ? wP.b : lP.c), sP.set("/lib.d.ts", gP.b), SP.push("/globals.d.ts", "/lib.d.ts");
          const GP = vP.b(sP),
            jP = vP.e(GP, SP, zP(), fP);
          lJ({
            Wg: jP,
            fsMap: sP
          })
        }()
      }), []), (0, SP.useEffect)((() => {
        var PP, AP;
        if (!GJ || !JP) return;
        const {
          Wg: fP,
          fsMap: sP
        } = GJ;
        if (function(PP, JP, RP) {
            const AP = new Set;
            for (const [fP, sP] of Object.entries(RP)) {
              const RP = qJ(fP);
              AP.add(RP);
              const SP = sP || "\n";
              JP.get(RP) !== SP && (JP.set(RP, SP), TJ(PP, RP, SP))
            }
            for (const fP of [...JP.keys()]) "/globals.d.ts" === fP || "/lib.d.ts" === fP || fP.startsWith("/node_modules/") || fP.startsWith("/plugin-preview/") || AP.has(fP) || (JP.delete(fP), PP.getSourceFile(fP) && PP.deleteFile(fP))
          }(fP, sP, null !== bP && void 0 !== bP ? bP : {
            [ZP.f]: RP || "\n"
          }), uP) return void TJ(fP, iJ, RJ || "\n");
        const SP = null !== (PP = null === (AP = vJ.current) || void 0 === AP ? void 0 : AP.state.doc.toString()) && void 0 !== PP ? PP : RP;
        TJ(fP, iJ, SP || "\n")
      }), [bP, VP, GJ, uP, RJ, iJ, RP, JP]), (0, SP.useEffect)((() => {
        if (!GJ) return;
        const {
          Wg: PP
        } = GJ;
        TJ(PP, iJ, (uP ? RJ : RP) || "\n")
      }), [RP, uP, RJ, iJ, GJ]), (0, SP.useEffect)((() => () => {
        LJ.current && (LJ.current(), LJ.current = null)
      }), []), (0, SP.useEffect)((() => (AJ(((PP, JP) => {
        if (uP) return !1;
        const RP = vJ.current,
          AP = yJ.current,
          fP = AP ? (0, nP.w)(AP.docKey) : null;
        if (!RP || !AP || zJ.current !== AP.clientID || PP !== fP) return !1;
        const sP = RP.state.doc.toString();
        return sP !== JP && RP.dispatch({
          changes: {
            from: 0,
            to: sP.length,
            insert: JP
          }
        }), !0
      })), () => {
        vJ.current = null, zJ.current = null, AJ(null)
      })), [AJ, uP]);
      const mJ = JP ? uP ? null : null !== VP && void 0 !== VP ? VP : ZP.f : xJ.c,
        OJ = JJ(vJ, mJ);
      fJ(vJ, yP), (0, TP.h)("FormatCode", (() => {
        if (!GJ || !vJ.current || uP) return;
        const {
          Wg: PP,
          fsMap: RP
        } = GJ, AP = PP.getSourceFile(iJ).getFullText();
        let fP = 0;
        if (JP && bP)
          for (const [JP, GP] of Object.entries(bP)) JP !== (null !== VP && void 0 !== VP ? VP : ZP.f) && (fP += GP.length);
        const sP = function(PP, JP, RP, AP, fP) {
          const sP = PP.languageService.getFormattingEditsForDocument(AP, CJ);
          if (!sP.length) return aP.e.error("Code is already formatted.");
          sP.sort(((PP, JP) => JP.span.start - PP.span.start));
          let SP = PP.getSourceFile(AP).getFullText();
          for (const GP of sP) SP = SP.slice(0, GP.span.start) + GP.Ew + SP.slice(GP.span.start + GP.span.length);
          return SP !== (RP ? (0, DP.l)(SP, fP) : (0, DP.k)(SP)) ? aP.e.error("Formatting the code will go beyond the character limit.") : aP.e.value(SP)
        }(PP, 0, JP, iJ, fP);
        if (sP.isError()) return void yP({
          message: sP.asError().message,
          type: "warning"
        });
        const SP = sP.getValue();
        SP && (vJ.current.dispatch({
          changes: {
            from: 0,
            to: AP.length,
            insert: SP
          },
          selection: {
            anchor: SP.length
          }
        }), TJ(PP, iJ, SP), GP(SP))
      }));
      const rJ = (0, SP.useMemo)((() => {
        if (!GJ) return [];
        const {
          Wg: PP,
          fsMap: RP
        } = GJ;
        ! function(PP, JP, RP, AP) {
          if (PP.getSourceFile(RP)) return;
          const fP = AP || "\n";
          JP.set(RP, fP), PP.createFile(RP, fP)
        }(PP, RP, iJ, (uP ? hJ.current : nJ.current) || "\n");
        const SP = JP && eJ(uP ? null !== PJ && void 0 !== PJ ? PJ : "index.ts" : VP),
          GP = [(0, fP.b)({
            jsx: !1,
            typescript: SP
          }), sP.i.highest(sP.e.domEventHandlers({
            keydown: PP => "Escape" === PP.key ? (ZJ.current(), PP.stopPropagation(), !0) : (PP.stopPropagation(), !1)
          })), (0, AP.e)({
            override: [aJ(PP, iJ)],
            addToOptions: [YJ]
          }), WP.j.fromClass(class {
            constructor(PP) {
              this.view = PP, this.timeout = null, this.scheduleParse()
            }
            update(PP) {
              (PP.docChanged || PP.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const PP = this.view.viewport.to;
                (0, FP.nb)(this.view.state, PP) || (0, FP.U)(this.view, PP, kP) || this.scheduleParse()
              }), qP))
            }
          }), ...EP, sP.e.lineWrapping, sP.o.define({
            create: BJ(PP, QP, iJ),
            update(JP, RP) {
              const AP = RP.effects.some((PP => PP.is(MJ)));
              return RP.docChanged || RP.selection || AP ? (TJ(PP, iJ, RP.state.doc.toString()), BJ(PP, QP, iJ)(RP.state)) : JP
            },
            provide: PP => sP.A.computeN([PP], (JP => JP.field(PP)))
          }), (0, sP.x)(QJ(PP, iJ)), (0, xP.c)(dJ(JP, PP, iJ)), sP.p.fromClass(class {
            constructor(PP) {
              this.view = PP, this.searchPanel = null
            }
            update(PP) {
              const JP = PP.view.dom.querySelector(".cm-search");
              if (JP !== this.searchPanel) {
                if (this.searchPanel = JP, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (PP => {
                  "Escape" === PP.key && (0, pP.b)(this.view), PP.stopPropagation()
                }))
              }
            }
          })];
        sJ && !uP && GP.push(DJ(JP ? null !== VP && void 0 !== VP ? VP : ZP.f : xJ.c, SJ));
        const lP = yJ.current;
        if (lP && !uP) {
          GP.push(... function(PP, JP, RP, AP, fP) {
            let sP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const SP = (0, nP.w)(RP),
              GP = WP.j.fromClass(class {
                constructor(PP) {
                  this.view = PP, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = rP.m.subscribe("codeCollab", (PP => {
                    PP.docKey === SP && PP.type === nP.e.Updates && (PP.updates ? this.applyUpdates(PP.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(PP) {
                  const JP = JSON.parse(PP).map((PP => ({
                    clientID: PP.clientID,
                    changes: iP.ChangeSet.fromJSON(PP.changes)
                  })));
                  JP.length > 0 && (this.view.dispatch((0, YP.j)(this.view.state, JP)), fP && fP(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(PP) {
                  sP && (PP.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const PP = (0, YP.l)(this.view.state);
                  if (this.pushing || !PP.length) return;
                  const JP = Date.now() - this.lastPushTime;
                  if (JP < cP) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), cP - JP)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), oP);
                  const RP = (0, YP.g)(this.view.state),
                    fP = PP.map((PP => ({
                      clientID: PP.clientID,
                      changes: PP.changes.toJSON()
                    }))),
                    sP = JSON.stringify(fP);
                  sP.length <= nP.i ? mP.gameBridge.send("sendCodeCollab", {
                    vR: nP.b.Push,
                    yR: SP,
                    zR: RP,
                    LR: sP
                  }) : (0, XP.postJsonWithMetricsCookiesAndJsonResponse)(`${AP.gsUrl}/code/collab-push`, OP.l["collab-push"].toBuffer({
                    gameNameWithVariation: AP.gameNameWithVariation,
                    lobbyName: AP.lobbyName,
                    docKey: SP,
                    version: RP,
                    updates: sP
                  }), {
                    retries: 0
                  }).catch((PP => {
                    console.error("[CodeCollab] HTTP push failed", PP)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const PP = (0, YP.g)(this.view.state);
                  (0, XP.postJsonWithMetricsCookiesAndJsonResponse)(`${AP.gsUrl}/code/collab-pull`, OP.l["collab-pull"].toBuffer({
                    gameNameWithVariation: AP.gameNameWithVariation,
                    lobbyName: AP.lobbyName,
                    docKey: SP,
                    fromVersion: PP
                  }), {
                    retries: 1
                  }).then((PP => {
                    this.destroyed || (PP.fullDoc ? rP.m.lg("codeCollabRejoin", {
                      docKey: SP,
                      doc: PP.fullDoc,
                      version: PP.version
                    }) : this.applyUpdates(PP.updates))
                  })).catch((PP => {
                    console.error("[CodeCollab] Pull failed", PP)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const PP = Date.now();
                  if (PP - this.lastCursorSent < NP) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), NP)));
                  this.lastCursorSent = PP;
                  const JP = this.view.state.selection.main;
                  mP.gameBridge.send("sendCodeCollab", {
                    vR: nP.b.Cursor,
                    yR: SP,
                    DR: JP.anchor,
                    hR: JP.head
                  })
                }
                destroy() {
                  this.destroyed = !0, rP.m.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, YP.d)({
              startVersion: PP,
              clientID: JP
            }), GP]
          }(wJ, IJ, lP.docKey, lP.httpConfig, (PP => {
            var JP;
            null === (JP = jJ.current) || void 0 === JP || JP.call(jJ, PP)
          }), jP));
          const PP = function(PP, JP) {
            const RP = (0, nP.w)(PP);
            return {
              extensions: [MP],
              connect(PP) {
                if (JP) {
                  const RP = JP.map((PP => dP.of({
                    playerId: PP.playerId,
                    playerName: PP.playerName,
                    colour: PP.colour,
                    anchor: PP.anchor,
                    head: PP.head,
                    lastMoved: Date.now()
                  })));
                  RP.length > 0 && PP.dispatch({
                    effects: RP
                  })
                }
                const AP = rP.m.subscribe("codeCollab", (JP => {
                    if (JP.docKey === RP)
                      if (JP.type === nP.e.RemoteCursor) PP.dispatch({
                        effects: dP.of({
                          playerId: JP.playerId,
                          playerName: JP.playerName,
                          colour: JP.colour,
                          anchor: JP.anchor,
                          head: JP.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (JP.type === nP.e.Presence) {
                      const RP = JSON.parse(JP.peers),
                        AP = new Set(RP.map((PP => PP.playerId))),
                        fP = PP.state.field(MP),
                        sP = [];
                      for (const [PP] of fP.cursors) AP.has(PP) || sP.push(KP.of(PP));
                      sP.length > 0 && PP.dispatch({
                        effects: sP
                      })
                    }
                  })),
                  fP = setInterval((() => {
                    PP.dom.isConnected ? PP.dispatch({
                      effects: BP.of(Date.now())
                    }) : clearInterval(fP)
                  }), eP);
                return () => {
                  rP.m.unsubscribe(AP), clearInterval(fP)
                }
              }
            }
          }(lP.docKey, lP.existingCursors);
          GP.push(...PP.extensions), HJ.current = PP.connect
        } else HJ.current = null;
        return GP
      }), [JP, GJ, QP, wJ, IJ, iJ, VP, uP, PJ, jP, sJ, SJ]);
      if (!GJ || !UP && !uP) return (0, WJ.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, WJ.jsx)(LP.b, {})
      });
      const XJ = uP ? `plugin-${uP}-${null!==PJ&&void 0!==PJ?PJ:"index.ts"}` : UP ? `collab-${UP.clientID}` : `local-${JP}`;
      return (0, WJ.jsx)(sP.t, {
        value: uP ? null !== RJ && void 0 !== RJ ? RJ : "" : RP,
        onChange: GP,
        extensions: rJ,
        className: "CodeEditorContent",
        theme: CP ? pJ : "dark",
        editable: jP && !uP,
        basicSetup: UJ,
        onCreateEditor: PP => {
          var JP;
          vJ.current = PP, zJ.current = null !== (JP = null === UP || void 0 === UP ? void 0 : UP.clientID) && void 0 !== JP ? JP : null, OJ(PP), LJ.current && LJ.current(), HJ.current && (LJ.current = HJ.current(PP))
        }
      }, XJ)
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);