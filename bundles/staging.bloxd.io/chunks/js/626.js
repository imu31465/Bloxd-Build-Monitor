export const id = 626;
export const ids = [626];
export const modules = {
  54964: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => cM
    });
    var Be = Pe(54969),
      fe = Pe(55017),
      Ee = Pe(55023),
      Ne = Pe(59),
      Qe = Pe(80),
      Fe = Pe(55042),
      ge = Pe(55049),
      Ue = Pe(5899),
      Ke = Pe(55052),
      ke = Pe(2242),
      ie = Pe(55061),
      de = Pe(55076),
      me = Pe.n(de),
      Oe = Pe(55026),
      Re = Pe(55033),
      ue = Pe(1576),
      Ze = Pe(39311),
      Se = Pe(1408),
      re = Pe(3527),
      Ie = Pe(38529),
      De = Pe(1697),
      be = Pe(666),
      ve = Pe(1411),
      ne = Pe(55126),
      Ae = Pe(54978),
      ae = Pe(54986),
      oe = Pe(2269),
      we = Pe(2680),
      Je = Pe(26),
      Xe = Pe(1276);
    const le = 1e4,
      Ge = 250,
      Ve = 250;
    var ye = Pe(55002);
    const Le = 50,
      Ce = 100;
    const We = 2e3,
      Ye = Ae.G.define(),
      Te = Ae.G.define(),
      xe = Ae.G.define();
    class He extends ae.t {
      constructor(ee, Me, Pe) {
        super(), this.colour = ee, this.playerName = Me, this.showName = Pe
      }
      toDOM() {
        const ee = document.createElement("span");
        ee.className = "cm-remote-cursor-wrapper", ee.style.borderLeftColor = this.colour;
        const Me = document.createElement("span");
        if (Me.className = "cm-remote-cursor", Me.style.borderLeftColor = this.colour, ee.appendChild(Me), this.showName) {
          const Me = document.createElement("span");
          Me.className = "cm-remote-cursor-name", Me.style.backgroundColor = this.colour, Me.textContent = this.playerName, ee.appendChild(Me)
        }
        return ee
      }
      eq(ee) {
        return this.colour === ee.colour && this.playerName === ee.playerName && this.showName === ee.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function qe(ee, Me) {
      const Pe = [],
        Be = [];
      for (const [, Ne] of ee) {
        const ee = Me - Ne.lastMoved < We;
        if (Pe.push({
            pos: Ne.head,
            decoration: ae.e.widget({
              widget: new He(Ne.colour, Ne.playerName, ee),
              side: 1
            })
          }), Ne.anchor !== Ne.head) {
          const ee = Math.min(Ne.anchor, Ne.head),
            Me = Math.max(Ne.anchor, Ne.head);
          Be.push({
            from: ee,
            to: Me,
            decoration: ae.e.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Ne.colour}33`
              }
            })
          })
        }
      }
      const fe = new Ae.y,
        Ee = [];
      for (const Ne of Pe) Ee.push({
        bias: 1,
        deco: Ne.decoration,
        from: Ne.pos,
        to: Ne.pos
      });
      for (const Ne of Be) Ee.push({
        bias: 0,
        deco: Ne.decoration,
        from: Ne.from,
        to: Ne.to
      });
      Ee.sort(((ee, Me) => ee.from - Me.from || ee.deco.startSide - Me.deco.startSide || ee.bias - Me.bias));
      for (const Ne of Ee) fe.add(Ne.from, Ne.to, Ne.deco);
      return fe.finish()
    }
    const ze = Ae.J.define({
      create: () => ({
        cursors: new Map,
        AM: ae.e.none
      }),
      update(ee, Me) {
        let Pe = ee.cursors,
          Be = !1;
        if (Me.docChanged) {
          const ee = new Map;
          for (const [Be, fe] of Pe) ee.set(Be, {
            ...fe,
            anchor: Me.changes.mapPos(fe.anchor, 1),
            head: Me.changes.mapPos(fe.head, 1)
          });
          Pe = ee, Be = !0
        }
        for (const fe of Me.effects)
          if (fe.is(Ye)) {
            if (!Number.isInteger(fe.value.anchor) || !Number.isInteger(fe.value.head)) {
              console.warn(`Code Editor: ignored player ${fe.value.playerId}'s cursor at ${fe.value.anchor}-${fe.value.head}`);
              continue
            }
            const Ee = Me.state.doc.length,
              Ne = {
                ...fe.value,
                anchor: Math.min(fe.value.anchor, Ee),
                head: Math.min(fe.value.head, Ee)
              };
            Pe === ee.cursors && (Pe = new Map(Pe)), Pe.set(Ne.playerId, Ne), Be = !0
          } else fe.is(Te) ? Pe.has(fe.value) && (Pe === ee.cursors && (Pe = new Map(Pe)), Pe.delete(fe.value), Be = !0) : fe.is(xe) && (Be = !0);
        return Be ? {
          cursors: Pe,
          AM: qe(Pe, Date.now())
        } : ee
      },
      provide: ee => ae.l.AM.from(ee, (ee => ee.AM))
    });
    const pe = Ae.G.define(),
      ce = ae.e.mark({
        class: "CodeInsertFlash"
      }),
      je = Ae.J.define({
        create: () => ae.e.none,
        update(ee, Me) {
          let Pe = ee.map(Me.changes);
          for (const Be of Me.effects) Be.is(pe) && (Pe = Be.value ? ae.e.set(ce.range(Be.value.from, Be.value.to)) : ae.e.none);
          return Pe
        },
        provide: ee => ae.l.AM.from(ee)
      }),
      se = Ae.J.define({
        create: () => !1,
        update: (ee, Me) => ee || void 0 !== Me.annotation(Ae.O.userEvent) && !Me.annotation(Ae.O.remote)
      }),
      he = [je, se];

    function te(ee) {
      return ee.field(se)
    }
    const eM = 3e4;

    function MM(ee, Me) {
      const Pe = (0, Ne.useRef)(null);
      (0, Ne.useEffect)((() => {
        var ee;
        (null === (ee = Pe.current) || void 0 === ee ? void 0 : ee.path) !== Me && (Pe.current = null)
      }), [Me]);
      const Be = ee => {
        var Be;
        const fe = Pe.current;
        if (null === ee || void 0 === ee || !ee.dom.isConnected || !fe || fe.path !== Me) return;
        Pe.current = null;
        const {
          hU: Ne
        } = fe;
        if (Ne && null !== Ne.text && performance.now() - Ne.at < eM) {
          const Me = function(ee, Me) {
            if (ee === Me) return null;
            const Pe = Math.min(ee.length, Me.length);
            let Be = 0;
            for (; Be < Pe && ee[Be] === Me[Be];) Be++;
            let fe = 0;
            for (; fe < Pe - Be && ee[ee.length - 1 - fe] === Me[Me.length - 1 - fe];) fe++;
            return {
              from: Be,
              to: ee.length - fe,
              insert: Me.slice(Be, Me.length - fe)
            }
          }(ee.state.doc.toString(), Ne.text);
          null !== Me && ee.dispatch({
            changes: Me,
            userEvent: Ne.placed ? "input" : void 0
          })
        }
        const {
          doc: Qe
        } = ee.state, Fe = Qe.line(Math.min(Math.max(fe.line, 1), Qe.lines)), ge = Fe.from + Math.min(null !== (Be = fe.column) && void 0 !== Be ? Be : 0, Fe.length);
        ee.dispatch({
          selection: {
            anchor: ge
          },
          effects: Ee.c.scrollIntoView(ge, {
            y: "center"
          }),
          userEvent: null !== Ne && void 0 !== Ne && Ne.placed ? "select" : void 0
        }), !1 !== (null === Ne || void 0 === Ne ? void 0 : Ne.focused) && ee.focus()
      };
      return (0, De.h)("CodeEditorGoToLine", (Me => {
        Pe.current = Me, Be(ee.current)
      })), (0, De.h)("CodeEditorKeepEdits", (() => {
        const Be = ee.current;
        if (null === Be || !Be.dom.isConnected || null === Me) return;
        const {
          doc: fe,
          selection: Ee
        } = Be.state, {
          head: Ne
        } = Ee.main, Qe = fe.lineAt(Ne), Fe = {
          text: (0, ne.m)(Be.state).length > 0 ? fe.toString() : null,
          at: performance.now(),
          focused: Be.hasFocus,
          placed: te(Be.state)
        };
        Pe.current = {
          path: Me,
          line: Qe.number,
          column: Ne - Qe.from,
          hU: Fe
        }
      })), ee => {
        var fe;
        const Ee = Pe.current;
        !1 === (null === Ee || void 0 === Ee || null === (fe = Ee.hU) || void 0 === fe ? void 0 : fe.focused) && Ee.path === Me || ee.focus(), Be(ee)
      }
    }
    var PM = Pe(5289),
      BM = Pe(1355);

    function fM(ee, Me) {
      const {
        t: Pe
      } = (0, BM.A)();
      (0, De.h)("CodeEditorInsertText", (Be => {
        let {
          text: fe,
          focus: Ee
        } = Be;
        const Ne = ee.current,
          Qe = null !== Ne && void 0 !== Ne && Ne.dom.isConnected ? function(ee, Me) {
            if (!te(ee)) return null;
            const {
              from: Pe,
              to: Be
            } = ee.selection.main, fe = Pe + Me.length;
            return {
              changes: {
                from: Pe,
                to: Be,
                insert: Me
              },
              selection: {
                anchor: fe
              },
              effects: [ae.l.scrollIntoView(fe, {
                y: "center"
              }), pe.of({
                from: Pe,
                to: fe
              })],
              userEvent: "input"
            }
          }(Ne.state, fe) : null;
        null !== Ne && null !== Qe ? (Ne.dispatch(Qe), Ee && Ne.focus(), setTimeout((() => {
          Ne.dom.isConnected && Ne.dispatch({
            effects: pe.of(null)
          })
        }), 1500)) : (0, PM.d)(fe).then((() => {
          Me({
            message: Pe("codeEditorWorld:pickCopied", {
              coords: fe
            }),
            type: "success"
          })
        }), (ee => {
          console.error("Pick could not copy the coordinates", ee), Me({
            message: Pe("codeEditorWorld:pickPlaceCursor", {
              coords: fe
            }),
            type: "warning"
          })
        }))
      }))
    }
    var EM = Pe(55014);
    const NM = "#e45649",
      QM = "#383a42",
      FM = "#696c77",
      gM = "#986801",
      UM = "#e5e5e6",
      KM = "#fafafa",
      kM = "#eaeaeb",
      iM = "#526fff",
      dM = ae.l.theme({
        "&": {
          color: QM,
          backgroundColor: KM
        },
        ".cm-content": {
          caretColor: iM
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: iM
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: QM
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
          backgroundColor: KM,
          color: FM,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: UM
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: kM
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: kM,
          borderBottomColor: kM
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: UM,
            color: QM
          }
        }
      }, {
        dark: !1
      }),
      mM = ye.c.define([{
        tag: EM.l.keyword,
        color: "#a626a4"
      }, {
        tag: [EM.l.name, EM.l.deleted, EM.l.character, EM.l.propertyName, EM.l.macroName],
        color: NM
      }, {
        tag: [EM.l.function(EM.l.variableName), EM.l.labelName],
        color: "#4078f2"
      }, {
        tag: [EM.l.color, EM.l.constant(EM.l.name), EM.l.standard(EM.l.name)],
        color: gM
      }, {
        tag: [EM.l.definition(EM.l.name), EM.l.separator],
        color: QM
      }, {
        tag: [EM.l.typeName, EM.l.className, EM.l.number, EM.l.changed, EM.l.annotation, EM.l.modifier, EM.l.self, EM.l.namespace],
        color: "#c18401"
      }, {
        tag: [EM.l.operator, EM.l.operatorKeyword, EM.l.url, EM.l.escape, EM.l.regexp, EM.l.link, EM.l.special(EM.l.string)],
        color: "#0184bc"
      }, {
        tag: [EM.l.meta, EM.l.comment],
        color: FM
      }, {
        tag: EM.l.strong,
        fontWeight: "bold"
      }, {
        tag: EM.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: EM.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: EM.l.link,
        color: FM,
        textDecoration: "underline"
      }, {
        tag: EM.l.heading,
        fontWeight: "bold",
        color: NM
      }, {
        tag: [EM.l.atom, EM.l.bool, EM.l.special(EM.l.variableName)],
        color: gM
      }, {
        tag: [EM.l.processingInstruction, EM.l.string, EM.l.inserted],
        color: "#50a14f"
      }, {
        tag: EM.l.invalid,
        color: "#000000"
      }]),
      OM = [dM, (0, ye.db)(mM)];
    var RM = Pe(39392),
      uM = Pe(55132);
    const ZM = Ee.k.define(),
      SM = Ee.l.define({
        create: () => !1,
        update(ee, Me) {
          for (const Pe of Me.effects) Pe.is(ZM) && (ee = Pe.value);
          return ee
        }
      }),
      rM = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function IM(ee, Me) {
      return [SM, Ee.p.fromClass(class {
        constructor(ee) {
          this.view = ee, this.onDown = ee => {
            const Me = ee.target instanceof Element && null !== ee.target.closest(".cm-tooltip");
            0 !== ee.button || Me || this.view.state.field(SM) || this.view.dispatch({
              effects: ZM.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(SM) && this.view.dispatch({
              effects: ZM.of(!1)
            })
          }, ee.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Ee.y.compute(["selection", SM], (Pe => function(ee, Me, Pe) {
        const Be = ee.selection.main;
        return Be.empty || ee.field(SM) || ee.sliceDoc(Be.from, Be.to).trim().length < 2 ? null : {
          pos: Be.from,
          above: !0,
          create: ee => {
            const Be = document.createElement("div");
            Be.className = "CodeSelectionActions", Be.setAttribute("role", "toolbar"), Be.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: fe,
                label: Ee
              }
              of rM) {
              if (!Pe && "explain" !== fe) continue;
              const Ne = document.createElement("button");
              Ne.type = "button", Ne.textContent = Ee, "change" !== fe && (Ne.title = uM.c, Ne.dataset.asksAi = "true"), Ne.addEventListener("mousedown", (ee => {
                ee.preventDefault()
              })), Ne.addEventListener("click", (() => {
                const Pe = ee.state.selection.main;
                if (Pe.empty) return;
                const Be = {
                  action: fe,
                  path: Me,
                  fromLine: ee.state.doc.lineAt(Pe.from).number,
                  toLine: ee.state.doc.lineAt(Pe.to > Pe.from && ee.state.doc.lineAt(Pe.to).from === Pe.to ? Pe.to - 1 : Pe.to).number,
                  text: ee.state.sliceDoc(Pe.from, Pe.to)
                };
                Je.i.cU("WorldCodeAiSelection", Be), ee.dispatch({
                  selection: {
                    anchor: Pe.to
                  }
                })
              })), Be.appendChild(Ne)
            }
            return {
              dom: Be
            }
          }
        }
      }(Pe, ee, Me)))]
    }

    function DM(ee, Me, Pe) {
      const Be = Pe || "\n",
        fe = ee.getSourceFile(Me);
      (null === fe || void 0 === fe ? void 0 : fe.text) !== Be && (fe && ee.deleteFile(Me), ee.createFile(Me, Be))
    }
    const bM = new WeakMap;

    function vM(ee, Me) {
      let Pe;
      const Be = new Map;
      return fe => {
        var Ee, Ne, Qe;
        null === (Ee = Pe) || void 0 === Ee || Ee.disconnect(), Pe = new AM;
        const Fe = Pe.whenVisible,
          ge = ee.languageService.getCompletionsAtPosition(Me, fe.pos, {}),
          Ue = ee.getSourceFile(Me);
        if (!ge) return {
          from: fe.pos,
          options: []
        };
        let Ke = null !== (Ne = null === (Qe = ge.optionalReplacementSpan) || void 0 === Qe ? void 0 : Qe.start) && void 0 !== Ne ? Ne : fe.pos;
        if (!ge.optionalReplacementSpan) {
          const ee = fe.state.doc.sliceString(0, fe.pos);
          for (; Ke > 0 && /[\w$]/.test(ee[Ke - 1]);) Ke--
        }
        const ke = ge.entries.filter((ee => ee.kind !== me().ScriptElementKind.warning));
        return {
          from: Ke,
          options: ke.map((Pe => {
            var Ee, Ne, Qe, ge;
            const ke = null !== (Ee = null === (Ne = Pe.replacementSpan) || void 0 === Ne ? void 0 : Ne.start) && void 0 !== Ee ? Ee : Ke,
              ie = Pe.replacementSpan ? Pe.replacementSpan.start + Pe.replacementSpan.length : fe.pos,
              de = null !== (Qe = Pe.insertText) && void 0 !== Qe ? Qe : Pe.name;
            let Oe;
            const Re = () => (Oe || ee.getSourceFile(Me) !== Ue || (Oe = ee.languageService.getCompletionEntryDetails(Me, fe.pos, Pe.name, {}, Pe.source, {}, Pe.data)), Oe),
              ue = {
                label: Pe.name,
                info: () => {
                  var ee;
                  const Me = me().displayPartsToString(null === (ee = Re()) || void 0 === ee ? void 0 : ee.documentation);
                  return Me ? document.createTextNode(Me) : null
                },
                apply: ee => {
                  ee.dispatch({
                    changes: {
                      from: ke,
                      to: ie,
                      insert: de
                    },
                    selection: {
                      anchor: ke + de.length
                    }
                  })
                }
              };
            return bM.set(ue, {
              details: Re,
              whenVisible: Fe,
              knownType: Be,
              typeKey: `${Pe.name}\0${null!==(ge=Pe.source)&&void 0!==ge?ge:""}`
            }), ue
          }))
        }
      }
    }
    const nM = {
      position: 80,
      render(ee) {
        const Me = bM.get(ee);
        if (!Me) return null;
        const Pe = document.createElement("span");
        return Pe.className = "cm-completionDetail", Pe.textContent = Me.knownType.get(Me.typeKey) || "\xa0", Me.whenVisible(Pe, (() => {
          const ee = Me.details();
          if (ee) {
            const Be = me().displayPartsToString(ee.displayParts);
            Me.knownType.set(Me.typeKey, Be), Pe.textContent = Be || "\xa0"
          }
        })), Pe
      }
    };
    class AM {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ee => {
          for (const Be of ee) {
            var Me, Pe;
            if (Be.isIntersecting) null === (Me = this.observer) || void 0 === Me || Me.unobserve(Be.target), null === (Pe = this.callbacks.get(Be.target)) || void 0 === Pe || Pe()
          }
        })), this.whenVisible = (ee, Me) => {
          this.observer ? (this.callbacks.set(ee, Me), this.observer.observe(ee)) : Me()
        }
      }
      disconnect() {
        var ee;
        null === (ee = this.observer) || void 0 === ee || ee.disconnect()
      }
    }
    var aM = Pe(1456);
    const oM = new Set(["(", "{", "[", "<"]),
      wM = new Set([")", "}", "]", ">"]),
      JM = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function XM(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Pe(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Be = [];
        for (const fe of ee) {
          let ee;
          ee = "punctuation" === fe.kind ? JM.text : "parameterName" === fe.kind ? JM.parameterName : Me, Be.push({
            str: fe.text,
            style: {
              color: ee,
              opacity: Pe ? .5 : void 0
            }
          })
        }
        return Be
      }
      const Be = [];
      if (Be.push(...Pe(ee.prefixDisplayParts, JM.text)), ee.parameters.length > 0) {
        Be.push("\n");
        for (let fe = 0; fe < ee.parameters.length; fe++) {
          const Ee = ee.parameters[fe];
          Be.push("\t"), Be.push(...Pe(Ee.displayParts, JM.parameter, null !== Me && fe !== Me)), Be.push("\n")
        }
      }
      return Be.push(...Pe(ee.suffixDisplayParts, JM.suffix)), ee.documentation && (Be.push("\n\n"), Be.push(...Pe(ee.documentation, JM.docs))), Be
    }
    var lM = function(ee) {
      return ee[ee.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ee[ee.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ee
    }(lM || {});
    const GM = new Set([lM.DuplicateIdentifier]),
      VM = new Set([lM.VariableDefinedElsewhere]),
      yM = new Set([]),
      LM = "/index.js";

    function CM(ee) {
      return "/" + ee
    }

    function WM(ee) {
      return !!ee && ((0, re.r)(ee) || (0, re.p)(ee))
    }

    function YM(ee, Me, Pe) {
      return () => {
        let Be = [...Me.languageService.getSemanticDiagnostics(Pe), ...Me.languageService.getSyntacticDiagnostics(Pe)];
        return Be = Be.filter((ee => !(0, be.M)(ee.start) && !(0, be.M)(ee.length) && !GM.has(ee.code))), ee || (Be = Be.filter((ee => !VM.has(ee.code)))), Be.map((ee => ({
          from: ee.start,
          to: ee.start + ee.length,
          message: "string" === typeof ee.messageText ? ee.messageText : ee.messageText.messageText,
          severity: yM.has(ee.code) ? "warning" : "error"
        })))
      }
    }

    function TM(ee) {
      return Me => {
        const Pe = document.createElement("div");
        Pe.className = "CodeEditorTooltip";
        let Be = !1;
        return queueMicrotask((() => {
          Be || (Qe.render((0, aM.jsx)(ke.e, {
            text: ee
          }), Pe), Me.requestMeasure())
        })), {
          dom: Pe,
          destroy() {
            Be = !0, queueMicrotask((() => {
              Qe.unmountComponentAtNode(Pe)
            }))
          }
        }
      }
    }

    function xM(ee, Me, Pe) {
      return Be => {
        var fe;
        if (!Me) return [];
        const Ee = null === (fe = Be.selection.OO[0]) || void 0 === fe ? void 0 : fe.head;
        if (void 0 === Ee) return [];
        const Ne = ee.languageService.getSignatureHelpItems(Pe, Ee, {});
        if (!Ne || !Ne.items.length) return [];
        const Qe = Ne.applicableSpan.start - Ne.items[0].prefixDisplayParts.map((ee => ee.text)).join("").length,
          Fe = Ne.applicableSpan.start,
          ge = Be.doc.lineAt(Ee),
          Ue = ge.from,
          Ke = Math.min(ge.to, Ee);
        let ke, ie;
        return Qe < Ue ? (ke = Ue, ie = Ke) : (ke = Qe, ie = Fe), [{
          pos: ke,
          end: ie,
          above: !1,
          create: TM(XM(Ne.items[0], Ne.argumentIndex))
        }]
      }
    }

    function HM(ee, Me) {
      return (Pe, Be, fe) => {
        const Ee = ee.languageService.getQuickInfoAtPosition(Me, Be);
        if (!Ee) return [];
        const Ne = Ee.textSpan.start,
          Qe = Ee.textSpan.start + Ee.textSpan.length;
        if (Be < Ne || Be >= Qe) return [];
        if (Ee.kind === me().ScriptElementKind.memberFunctionElement || Ee.kind === me().ScriptElementKind.variableElement && "declare" === Ee.kindModifiers) {
          const ee = Ee.displayParts.findIndex((ee => "space" === ee.kind)); - 1 !== ee && (Ee.displayParts = Ee.displayParts.slice(ee));
          const Me = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Pe = Ee.displayParts.findIndex((ee => "punctuation" === ee.kind && "(" === ee.text)); - 1 !== Pe && (Me.prefixDisplayParts = Ee.displayParts.slice(0, Pe + 1), Ee.displayParts = Ee.displayParts.slice(Pe + 1));
          const Be = Ee.displayParts.findLastIndex((ee => "punctuation" === ee.kind && ")" === ee.text)); - 1 !== Be && (Me.suffixDisplayParts = Ee.displayParts.slice(Be), Ee.displayParts = Ee.displayParts.slice(0, Be));
          let fe = 0,
            Fe = [];
          for (const Ne of Ee.displayParts)
            if (oM.has(Ne.text) ? fe++ : wM.has(Ne.text) && fe--, "lineBreak" !== Ne.kind) {
              if ("space" === Ne.kind) {
                if (0 === Fe.length) continue;
                Fe.push({
                  kind: "space",
                  text: " "
                })
              } else Fe.push(Ne);
              0 === fe && "," === Ne.text && (Me.parameters.push({
                displayParts: Fe
              }), Fe = [])
            } return Fe.length > 0 && Me.parameters.push({
            displayParts: Fe
          }), Me.documentation = Ee.documentation, [{
            pos: Ne,
            end: Qe,
            above: !0,
            create: TM(XM(Me))
          }]
        }
        const Fe = [];
        for (const ee of Ee.displayParts) Fe.push({
          str: ee.text,
          style: {
            color: JM.text
          }
        });
        if (Ee.documentation) {
          Fe.push("\n\n");
          for (const ee of Ee.documentation) Fe.push({
            str: ee.text,
            style: {
              color: JM.docs
            }
          })
        }
        return [{
          pos: Ne,
          end: Qe,
          above: !0,
          create: TM(Fe)
        }]
      }
    }
    const qM = {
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
      semicolons: me().SemicolonPreference.Insert
    };
    const zM = Ee.k.define(),
      pM = {
        lineNumbers: !0,
        tabSize: 4
      };

    function cM(ee) {
      let {
        isLobbyCode: Me,
        code: Pe,
        onChange: Qe,
        canEditCode: ke,
        setTemporaryMessage: de,
        close: be,
        showTooltips: He,
        lightMode: qe,
        collabState: pe,
        onRemoteDocChange: ce,
        files: je,
        activePath: se,
        pluginName: te,
        pluginFile: eM,
        pluginSource: PM,
        setActiveDocReplacer: BM,
        showAiHints: EM,
        canAiChangeCode: NM = ke
      } = ee;
      const [QM, FM] = (0, Ne.useState)(null), gM = null === pe || void 0 === pe ? void 0 : pe.version, UM = null === pe || void 0 === pe ? void 0 : pe.clientID, KM = (0, Ne.useRef)({
        isLobbyCode: Me,
        files: je,
        code: Pe,
        activePath: se
      }), kM = (0, Ne.useRef)(ce);
      kM.current = ce;
      const iM = (0, Ne.useRef)(null),
        dM = (0, Ne.useRef)(pe);
      dM.current = pe;
      const mM = (0, Ne.useRef)(null),
        uM = (0, Ne.useRef)(null),
        ZM = (0, Ne.useRef)(null),
        SM = (0, Ne.useRef)(be);
      SM.current = be;
      const rM = (0, Ne.useRef)(Pe);
      rM.current = Pe;
      const bM = (0, Ne.useRef)(PM);
      bM.current = PM;
      const AM = function(ee, Me, Pe, Be) {
        return Pe ? `/plugin-preview/${Pe}/${null!==Be&&void 0!==Be?Be:"index.ts"}` : ee ? CM(null !== Me && void 0 !== Me ? Me : Se.i) : LM
      }(Me, se, te, eM);
      (0, Ne.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ee,
            files: Me,
            code: Pe,
            activePath: Be
          } = KM.current, fe = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: me().ModuleKind.ESNext,
            moduleResolution: me().ModuleResolutionKind.Bundler,
            target: me().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Ze.e).map((ee => [ee.specifier, [ee.typesVfsPath]])))
            }
          }, Ee = new Map, Ne = [];
          if (ee) {
            const ee = null !== Me && void 0 !== Me ? Me : {
              [Se.i]: Pe || "\n"
            };
            for (const [Me, Pe] of Object.entries(ee)) {
              const ee = CM(Me);
              Ee.set(ee, Pe || "\n"), Ne.push(ee)
            }
            const fe = CM(null !== Be && void 0 !== Be ? Be : Se.i);
            Ee.has(fe) ? Ee.set(fe, Pe || "\n") : (Ee.set(fe, Pe || "\n"), Ne.push(fe)), Ee.set("/node_modules/@bloxd/index.d.ts", Ue.default), Ne.push("/node_modules/@bloxd/index.d.ts");
            for (const Me of Object.values(Ze.e)) {
              Ee.set(Me.typesVfsPath, Me.types), Ne.push(Me.typesVfsPath);
              for (const [ee, Pe] of Object.entries(Me.files)) {
                const Be = `/plugin-preview/${Me.name}/${ee}`;
                Ee.set(Be, Pe || "\n"), Ne.push(Be)
              }
            }
          } else Ee.set(LM, Pe || "\n"), Ne.push(LM);
          Ee.set("/globals.d.ts", ee ? ge.c : Fe.c), Ee.set("/lib.d.ts", Ke.c), Ne.push("/globals.d.ts", "/lib.d.ts");
          const Qe = ie.b(Ee),
            ke = ie.f(Qe, Ne, me(), fe);
          FM({
            dK: ke,
            fsMap: Ee
          })
        }()
      }), []), (0, Ne.useEffect)((() => {
        var ee, Be;
        if (!QM || !Me) return;
        const {
          dK: fe,
          fsMap: Ee
        } = QM;
        if (function(ee, Me, Pe) {
            const Be = new Set;
            for (const [fe, Ee] of Object.entries(Pe)) {
              const Pe = CM(fe);
              Be.add(Pe);
              const Ne = Ee || "\n";
              Me.get(Pe) !== Ne && (Me.set(Pe, Ne), DM(ee, Pe, Ne))
            }
            for (const fe of [...Me.keys()]) "/globals.d.ts" === fe || "/lib.d.ts" === fe || fe.startsWith("/node_modules/") || fe.startsWith("/plugin-preview/") || Be.has(fe) || (Me.delete(fe), ee.getSourceFile(fe) && ee.deleteFile(fe))
          }(fe, Ee, null !== je && void 0 !== je ? je : {
            [Se.i]: Pe || "\n"
          }), te) return void DM(fe, AM, PM || "\n");
        const Ne = null !== (ee = null === (Be = iM.current) || void 0 === Be ? void 0 : Be.state.doc.toString()) && void 0 !== ee ? ee : Pe;
        DM(fe, AM, Ne || "\n")
      }), [je, se, QM, te, PM, AM, Pe, Me]), (0, Ne.useEffect)((() => {
        if (!QM) return;
        const {
          dK: ee
        } = QM;
        DM(ee, AM, (te ? PM : Pe) || "\n")
      }), [Pe, te, PM, AM, QM]), (0, Ne.useEffect)((() => () => {
        uM.current && (uM.current(), uM.current = null)
      }), []), (0, Ne.useEffect)((() => (BM(((ee, Me) => {
        if (te) return !1;
        const Pe = iM.current,
          Be = dM.current,
          fe = Be ? (0, re.z)(Be.docKey) : null;
        if (!Pe || !Be || mM.current !== Be.clientID || ee !== fe) return !1;
        const Ee = Pe.state.doc.toString();
        return Ee !== Me && Pe.dispatch({
          changes: {
            from: 0,
            to: Ee.length,
            insert: Me
          }
        }), !0
      })), () => {
        iM.current = null, mM.current = null, BM(null)
      })), [BM, te]);
      const oM = Me ? te ? null : null !== se && void 0 !== se ? se : Se.i : RM.b,
        wM = MM(iM, oM);
      fM(iM, de), (0, De.h)("FormatCode", (() => {
        if (!QM || !iM.current || te) return;
        const {
          dK: ee,
          fsMap: Pe
        } = QM, Be = ee.getSourceFile(AM).getFullText();
        let fe = 0;
        if (Me && je)
          for (const [Me, Qe] of Object.entries(je)) Me !== (null !== se && void 0 !== se ? se : Se.i) && (fe += Qe.length);
        const Ee = function(ee, Me, Pe, Be, fe) {
          const Ee = ee.languageService.getFormattingEditsForDocument(Be, qM);
          if (!Ee.length) return ve.e.error("Code is already formatted.");
          Ee.sort(((ee, Me) => Me.span.start - ee.span.start));
          let Ne = ee.getSourceFile(Be).getFullText();
          for (const Qe of Ee) Ne = Ne.slice(0, Qe.span.start) + Qe.yN + Ne.slice(Qe.span.start + Qe.span.length);
          return Ne !== (Pe ? (0, Ie.m)(Ne, fe) : (0, Ie.j)(Ne)) ? ve.e.error("Formatting the code will go beyond the character limit.") : ve.e.value(Ne)
        }(ee, 0, Me, AM, fe);
        if (Ee.isError()) return void de({
          message: Ee.asError().message,
          type: "warning"
        });
        const Ne = Ee.getValue();
        Ne && (iM.current.dispatch({
          changes: {
            from: 0,
            to: Be.length,
            insert: Ne
          },
          selection: {
            anchor: Ne.length
          }
        }), DM(ee, AM, Ne), Qe(Ne))
      }));
      const JM = (0, Ne.useMemo)((() => {
        if (!QM) return [];
        const {
          dK: ee,
          fsMap: Pe
        } = QM;
        ! function(ee, Me, Pe, Be) {
          if (ee.getSourceFile(Pe)) return;
          const fe = Be || "\n";
          Me.set(Pe, fe), ee.createFile(Pe, fe)
        }(ee, Pe, AM, (te ? bM.current : rM.current) || "\n");
        const Ne = Me && WM(te ? null !== eM && void 0 !== eM ? eM : "index.ts" : se),
          Qe = [(0, fe.d)({
            jsx: !1,
            typescript: Ne
          }), Ee.g.highest(Ee.c.domEventHandlers({
            keydown: ee => "Escape" === ee.key ? (SM.current(), ee.stopPropagation(), !0) : (ee.stopPropagation(), !1)
          })), (0, Be.c)({
            override: [vM(ee, AM)],
            addToOptions: [nM]
          }), ae.q.fromClass(class {
            constructor(ee) {
              this.view = ee, this.timeout = null, this.scheduleParse()
            }
            update(ee) {
              (ee.docChanged || ee.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const ee = this.view.viewport.to;
                (0, ye.hb)(this.view.state, ee) || (0, ye.M)(this.view, ee, Le) || this.scheduleParse()
              }), Ce))
            }
          }), ...he, Ee.c.lineWrapping, Ee.l.define({
            create: xM(ee, He, AM),
            update(Me, Pe) {
              const Be = Pe.effects.some((ee => ee.is(zM)));
              return Pe.docChanged || Pe.selection || Be ? (DM(ee, AM, Pe.state.doc.toString()), xM(ee, He, AM)(Pe.state)) : Me
            },
            provide: ee => Ee.y.computeN([ee], (Me => Me.field(ee)))
          }), (0, Ee.u)(HM(ee, AM)), (0, Re.e)(YM(Me, ee, AM)), Ee.p.fromClass(class {
            constructor(ee) {
              this.view = ee, this.searchPanel = null
            }
            update(ee) {
              const Me = ee.view.dom.querySelector(".cm-search");
              if (Me !== this.searchPanel) {
                if (this.searchPanel = Me, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ee => {
                  "Escape" === ee.key && (0, Oe.b)(this.view), ee.stopPropagation()
                }))
              }
            }
          })];
        EM && !te && Qe.push(IM(Me ? null !== se && void 0 !== se ? se : Se.i : RM.b, NM));
        const Fe = dM.current;
        if (Fe && !te) {
          Qe.push(... function(ee, Me, Pe, Be, fe) {
            let Ee = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Ne = (0, re.z)(Pe),
              Qe = ae.q.fromClass(class {
                constructor(ee) {
                  this.view = ee, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = Je.i.subscribe("codeCollab", (ee => {
                    ee.docKey === Ne && ee.type === re.h.Updates && (ee.updates ? this.applyUpdates(ee.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(ee) {
                  const Me = JSON.parse(ee).map((ee => ({
                    clientID: ee.clientID,
                    changes: Ae.ChangeSet.fromJSON(ee.changes)
                  })));
                  Me.length > 0 && (this.view.dispatch((0, ne.i)(this.view.state, Me)), fe && fe(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ee) {
                  Ee && (ee.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ee = (0, ne.m)(this.view.state);
                  if (this.pushing || !ee.length) return;
                  const Me = Date.now() - this.lastPushTime;
                  if (Me < Ve) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Ve - Me)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), le);
                  const Pe = (0, ne.f)(this.view.state),
                    fe = ee.map((ee => ({
                      clientID: ee.clientID,
                      changes: ee.changes.toJSON()
                    }))),
                    Ee = JSON.stringify(fe);
                  Ee.length <= re.l ? oe.gameBridge.send("sendCodeCollab", {
                    EE: re.e.Push,
                    NE: Ne,
                    QE: Pe,
                    UE: Ee
                  }) : (0, Xe.postJsonWithMetricsCookiesAndJsonResponse)(`${Be.gsUrl}/code/collab-push`, we.q["collab-push"].toBuffer({
                    gameNameWithVariation: Be.gameNameWithVariation,
                    lobbyName: Be.lobbyName,
                    docKey: Ne,
                    version: Pe,
                    updates: Ee
                  }), {
                    retries: 0
                  }).catch((ee => {
                    console.error("[CodeCollab] HTTP push failed", ee)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const ee = (0, ne.f)(this.view.state);
                  (0, Xe.postJsonWithMetricsCookiesAndJsonResponse)(`${Be.gsUrl}/code/collab-pull`, we.q["collab-pull"].toBuffer({
                    gameNameWithVariation: Be.gameNameWithVariation,
                    lobbyName: Be.lobbyName,
                    docKey: Ne,
                    fromVersion: ee
                  }), {
                    retries: 1
                  }).then((ee => {
                    this.destroyed || (ee.fullDoc ? Je.i.cU("codeCollabRejoin", {
                      docKey: Ne,
                      doc: ee.fullDoc,
                      version: ee.version
                    }) : this.applyUpdates(ee.updates))
                  })).catch((ee => {
                    console.error("[CodeCollab] Pull failed", ee)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const ee = Date.now();
                  if (ee - this.lastCursorSent < Ge) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Ge)));
                  this.lastCursorSent = ee;
                  const Me = this.view.state.selection.main;
                  oe.gameBridge.send("sendCodeCollab", {
                    EE: re.e.Cursor,
                    NE: Ne,
                    dE: Me.anchor,
                    mE: Me.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Je.i.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, ne.b)({
              startVersion: ee,
              clientID: Me
            }), Qe]
          }(gM, UM, Fe.docKey, Fe.httpConfig, (ee => {
            var Me;
            null === (Me = kM.current) || void 0 === Me || Me.call(kM, ee)
          }), ke));
          const ee = function(ee, Me) {
            const Pe = (0, re.z)(ee);
            return {
              extensions: [ze],
              connect(ee) {
                if (Me) {
                  const Pe = Me.map((ee => Ye.of({
                    playerId: ee.playerId,
                    playerName: ee.playerName,
                    colour: ee.colour,
                    anchor: ee.anchor,
                    head: ee.head,
                    lastMoved: Date.now()
                  })));
                  Pe.length > 0 && ee.dispatch({
                    effects: Pe
                  })
                }
                const Be = Je.i.subscribe("codeCollab", (Me => {
                    if (Me.docKey === Pe)
                      if (Me.type === re.h.RemoteCursor) ee.dispatch({
                        effects: Ye.of({
                          playerId: Me.playerId,
                          playerName: Me.playerName,
                          colour: Me.colour,
                          anchor: Me.anchor,
                          head: Me.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Me.type === re.h.Presence) {
                      const Pe = JSON.parse(Me.peers),
                        Be = new Set(Pe.map((ee => ee.playerId))),
                        fe = ee.state.field(ze),
                        Ee = [];
                      for (const [ee] of fe.cursors) Be.has(ee) || Ee.push(Te.of(ee));
                      Ee.length > 0 && ee.dispatch({
                        effects: Ee
                      })
                    }
                  })),
                  fe = setInterval((() => {
                    ee.dom.isConnected ? ee.dispatch({
                      effects: xe.of(Date.now())
                    }) : clearInterval(fe)
                  }), We);
                return () => {
                  Je.i.unsubscribe(Be), clearInterval(fe)
                }
              }
            }
          }(Fe.docKey, Fe.existingCursors);
          Qe.push(...ee.extensions), ZM.current = ee.connect
        } else ZM.current = null;
        return Qe
      }), [Me, QM, He, gM, UM, AM, se, te, eM, ke, EM, NM]);
      if (!QM || !pe && !te) return (0, aM.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, aM.jsx)(ue.d, {})
      });
      const XM = te ? `plugin-${te}-${null!==eM&&void 0!==eM?eM:"index.ts"}` : pe ? `collab-${pe.clientID}` : `local-${Me}`;
      return (0, aM.jsx)(Ee.q, {
        value: te ? null !== PM && void 0 !== PM ? PM : "" : Pe,
        onChange: Qe,
        extensions: JM,
        className: "CodeEditorContent",
        theme: qe ? OM : "dark",
        editable: ke && !te,
        basicSetup: pM,
        onCreateEditor: ee => {
          var Me;
          iM.current = ee, mM.current = null !== (Me = null === pe || void 0 === pe ? void 0 : pe.clientID) && void 0 !== Me ? Me : null, wM(ee), uM.current && uM.current(), ZM.current && (uM.current = ZM.current(ee))
        }
      }, XM)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);