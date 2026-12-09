export const id = 655;
export const ids = [655];
export const modules = {
  56940: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => EQ
    });
    var le = je(56949),
      Me = je(57e3),
      ae = je(57005),
      Re = je(69),
      ne = je(89),
      Ye = je(57023),
      re = je(57027),
      oe = je(6807),
      Ke = je(57032),
      ie = je(2320),
      Ae = je(57034),
      we = je(57054),
      fe = je.n(we),
      Ne = je(57012),
      Pe = je(57016),
      me = je(1782),
      pe = je(40630),
      ce = je(767),
      ve = je(3881),
      Se = je(39544),
      he = je(1765),
      Ge = je(735),
      Fe = je(1465),
      ge = je(57105),
      te = je(56957),
      Be = je(56960),
      ze = je(2379),
      Le = je(3077),
      Te = je(28),
      Ue = je(1336);
    const qe = 1e4,
      Je = 250,
      We = 250;
    var Ce = je(56977);
    const ye = 50,
      Ie = 100;
    const He = 2e3,
      se = te.K.define(),
      be = te.K.define(),
      de = te.K.define();
    class ke extends Be.w {
      constructor(ee, Qe, je) {
        super(), this.colour = ee, this.playerName = Qe, this.showName = je
      }
      toDOM() {
        const ee = document.createElement("span");
        ee.className = "cm-remote-cursor-wrapper", ee.style.borderLeftColor = this.colour;
        const Qe = document.createElement("span");
        if (Qe.className = "cm-remote-cursor", Qe.style.borderLeftColor = this.colour, ee.appendChild(Qe), this.showName) {
          const Qe = document.createElement("span");
          Qe.className = "cm-remote-cursor-name", Qe.style.backgroundColor = this.colour, Qe.textContent = this.playerName, ee.appendChild(Qe)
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

    function Oe(ee, Qe) {
      const je = [],
        le = [];
      for (const [, Re] of ee) {
        const ee = Qe - Re.lastMoved < He;
        if (je.push({
            pos: Re.head,
            decoration: Be.e.widget({
              widget: new ke(Re.colour, Re.playerName, ee),
              side: 1
            })
          }), Re.anchor !== Re.head) {
          const ee = Math.min(Re.anchor, Re.head),
            Qe = Math.max(Re.anchor, Re.head);
          le.push({
            from: ee,
            to: Qe,
            decoration: Be.e.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Re.colour}33`
              }
            })
          })
        }
      }
      const Me = new te.B,
        ae = [];
      for (const Re of je) ae.push({
        bias: 1,
        deco: Re.decoration,
        from: Re.pos,
        to: Re.pos
      });
      for (const Re of le) ae.push({
        bias: 0,
        deco: Re.decoration,
        from: Re.from,
        to: Re.to
      });
      ae.sort(((ee, Qe) => ee.from - Qe.from || ee.deco.startSide - Qe.deco.startSide || ee.bias - Qe.bias));
      for (const Re of ae) Me.add(Re.from, Re.to, Re.deco);
      return Me.finish()
    }
    const Xe = te.L.define({
      create: () => ({
        cursors: new Map,
        Vl: Be.e.none
      }),
      update(ee, Qe) {
        let je = ee.cursors,
          le = !1;
        if (Qe.docChanged) {
          const ee = new Map;
          for (const [le, Me] of je) ee.set(le, {
            ...Me,
            anchor: Qe.changes.mapPos(Me.anchor, 1),
            head: Qe.changes.mapPos(Me.head, 1)
          });
          je = ee, le = !0
        }
        for (const Me of Qe.effects)
          if (Me.is(se)) {
            if (!Number.isInteger(Me.value.anchor) || !Number.isInteger(Me.value.head)) {
              console.warn(`Code Editor: ignored player ${Me.value.playerId}'s cursor at ${Me.value.anchor}-${Me.value.head}`);
              continue
            }
            const ae = Qe.state.doc.length,
              Re = {
                ...Me.value,
                anchor: Math.min(Me.value.anchor, ae),
                head: Math.min(Me.value.head, ae)
              };
            je === ee.cursors && (je = new Map(je)), je.set(Re.playerId, Re), le = !0
          } else Me.is(be) ? je.has(Me.value) && (je === ee.cursors && (je = new Map(je)), je.delete(Me.value), le = !0) : Me.is(de) && (le = !0);
        return le ? {
          cursors: je,
          Vl: Oe(je, Date.now())
        } : ee
      },
      provide: ee => Be.m.Vl.from(ee, (ee => ee.Vl))
    });
    const xe = te.K.define(),
      Ee = Be.e.mark({
        class: "CodeInsertFlash"
      }),
      Ve = te.L.define({
        create: () => Be.e.none,
        update(ee, Qe) {
          let je = ee.map(Qe.changes);
          for (const le of Qe.effects) le.is(xe) && (je = le.value ? Be.e.set(Ee.range(le.value.from, le.value.to)) : Be.e.none);
          return je
        },
        provide: ee => Be.m.Vl.from(ee)
      }),
      ue = te.L.define({
        create: () => !1,
        update: (ee, Qe) => ee || void 0 !== Qe.annotation(te.O.userEvent) && !Qe.annotation(te.O.remote)
      }),
      Ze = [Ve, ue];

    function De(ee) {
      return ee.field(ue)
    }
    const eQ = 3e4;

    function QQ(ee, Qe) {
      const je = (0, Re.useRef)(null);
      (0, Re.useEffect)((() => {
        var ee;
        (null === (ee = je.current) || void 0 === ee ? void 0 : ee.path) !== Qe && (je.current = null)
      }), [Qe]);
      const le = ee => {
        var le;
        const Me = je.current;
        if (null === ee || void 0 === ee || !ee.dom.isConnected || !Me || Me.path !== Qe) return;
        je.current = null;
        const {
          fK: Re
        } = Me;
        if (Re && null !== Re.text && performance.now() - Re.at < eQ) {
          const Qe = function(ee, Qe) {
            if (ee === Qe) return null;
            const je = Math.min(ee.length, Qe.length);
            let le = 0;
            for (; le < je && ee[le] === Qe[le];) le++;
            let Me = 0;
            for (; Me < je - le && ee[ee.length - 1 - Me] === Qe[Qe.length - 1 - Me];) Me++;
            return {
              from: le,
              to: ee.length - Me,
              insert: Qe.slice(le, Qe.length - Me)
            }
          }(ee.state.doc.toString(), Re.text);
          null !== Qe && ee.dispatch({
            changes: Qe,
            userEvent: Re.placed ? "input" : void 0
          })
        }
        const {
          doc: ne
        } = ee.state, Ye = ne.line(Math.min(Math.max(Me.line, 1), ne.lines)), re = Ye.from + Math.min(null !== (le = Me.column) && void 0 !== le ? le : 0, Ye.length);
        ee.dispatch({
          selection: {
            anchor: re
          },
          effects: ae.c.scrollIntoView(re, {
            y: "center"
          }),
          userEvent: null !== Re && void 0 !== Re && Re.placed ? "select" : void 0
        }), !1 !== (null === Re || void 0 === Re ? void 0 : Re.focused) && ee.focus()
      };
      return (0, he.e)("CodeEditorGoToLine", (Qe => {
        je.current = Qe, le(ee.current)
      })), (0, he.e)("CodeEditorKeepEdits", (() => {
        const le = ee.current;
        if (null === le || !le.dom.isConnected || null === Qe) return;
        const {
          doc: Me,
          selection: ae
        } = le.state, {
          head: Re
        } = ae.main, ne = Me.lineAt(Re), Ye = {
          text: (0, ge.i)(le.state).length > 0 ? Me.toString() : null,
          at: performance.now(),
          focused: le.hasFocus,
          placed: De(le.state)
        };
        je.current = {
          path: Qe,
          line: ne.number,
          column: Re - ne.from,
          fK: Ye
        }
      })), ee => {
        var Me;
        const ae = je.current;
        !1 === (null === ae || void 0 === ae || null === (Me = ae.fK) || void 0 === Me ? void 0 : Me.focused) && ae.path === Qe || ee.focus(), le(ee)
      }
    }
    var jQ = je(5899),
      lQ = je(1412);

    function MQ(ee, Qe) {
      const {
        t: je
      } = (0, lQ.F)();
      (0, he.e)("CodeEditorInsertText", (le => {
        let {
          text: Me,
          focus: ae
        } = le;
        const Re = ee.current,
          ne = null !== Re && void 0 !== Re && Re.dom.isConnected ? function(ee, Qe) {
            if (!De(ee)) return null;
            const {
              from: je,
              to: le
            } = ee.selection.main, Me = je + Qe.length;
            return {
              changes: {
                from: je,
                to: le,
                insert: Qe
              },
              selection: {
                anchor: Me
              },
              effects: [Be.m.scrollIntoView(Me, {
                y: "center"
              }), xe.of({
                from: je,
                to: Me
              })],
              userEvent: "input"
            }
          }(Re.state, Me) : null;
        null !== Re && null !== ne ? (Re.dispatch(ne), ae && Re.focus(), setTimeout((() => {
          Re.dom.isConnected && Re.dispatch({
            effects: xe.of(null)
          })
        }), 1500)) : (0, jQ.d)(Me).then((() => {
          Qe({
            message: je("codeEditorWorld:pickCopied", {
              coords: Me
            }),
            type: "success"
          })
        }), (ee => {
          console.error("Pick could not copy the coordinates", ee), Qe({
            message: je("codeEditorWorld:pickPlaceCursor", {
              coords: Me
            }),
            type: "warning"
          })
        }))
      }))
    }
    var aQ = je(56991);
    const RQ = "#e45649",
      nQ = "#383a42",
      YQ = "#696c77",
      rQ = "#986801",
      oQ = "#e5e5e6",
      KQ = "#fafafa",
      iQ = "#eaeaeb",
      AQ = "#526fff",
      wQ = Be.m.theme({
        "&": {
          color: nQ,
          backgroundColor: KQ
        },
        ".cm-content": {
          caretColor: AQ
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: AQ
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: nQ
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
          backgroundColor: KQ,
          color: YQ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: oQ
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: iQ
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: iQ,
          borderBottomColor: iQ
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: oQ,
            color: nQ
          }
        }
      }, {
        dark: !1
      }),
      fQ = Ce.c.define([{
        tag: aQ.k.keyword,
        color: "#a626a4"
      }, {
        tag: [aQ.k.name, aQ.k.deleted, aQ.k.character, aQ.k.propertyName, aQ.k.macroName],
        color: RQ
      }, {
        tag: [aQ.k.function(aQ.k.variableName), aQ.k.labelName],
        color: "#4078f2"
      }, {
        tag: [aQ.k.color, aQ.k.constant(aQ.k.name), aQ.k.standard(aQ.k.name)],
        color: rQ
      }, {
        tag: [aQ.k.definition(aQ.k.name), aQ.k.separator],
        color: nQ
      }, {
        tag: [aQ.k.typeName, aQ.k.className, aQ.k.number, aQ.k.changed, aQ.k.annotation, aQ.k.modifier, aQ.k.self, aQ.k.namespace],
        color: "#c18401"
      }, {
        tag: [aQ.k.operator, aQ.k.operatorKeyword, aQ.k.url, aQ.k.escape, aQ.k.regexp, aQ.k.link, aQ.k.special(aQ.k.string)],
        color: "#0184bc"
      }, {
        tag: [aQ.k.meta, aQ.k.comment],
        color: YQ
      }, {
        tag: aQ.k.strong,
        fontWeight: "bold"
      }, {
        tag: aQ.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: aQ.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: aQ.k.link,
        color: YQ,
        textDecoration: "underline"
      }, {
        tag: aQ.k.heading,
        fontWeight: "bold",
        color: RQ
      }, {
        tag: [aQ.k.atom, aQ.k.bool, aQ.k.special(aQ.k.variableName)],
        color: rQ
      }, {
        tag: [aQ.k.processingInstruction, aQ.k.string, aQ.k.inserted],
        color: "#50a14f"
      }, {
        tag: aQ.k.invalid,
        color: "#000000"
      }]),
      NQ = [wQ, (0, Ce.bb)(fQ)];
    var PQ = je(40715),
      mQ = je(57113);
    const pQ = ae.j.define(),
      cQ = ae.m.define({
        create: () => !1,
        update(ee, Qe) {
          for (const je of Qe.effects) je.is(pQ) && (ee = je.value);
          return ee
        }
      }),
      vQ = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function SQ(ee, Qe) {
      return [cQ, ae.p.fromClass(class {
        constructor(ee) {
          this.view = ee, this.onDown = ee => {
            const Qe = ee.target instanceof Element && null !== ee.target.closest(".cm-tooltip");
            0 !== ee.button || Qe || this.view.state.field(cQ) || this.view.dispatch({
              effects: pQ.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(cQ) && this.view.dispatch({
              effects: pQ.of(!1)
            })
          }, ee.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), ae.v.compute(["selection", cQ], (je => function(ee, Qe, je) {
        const le = ee.selection.main;
        return le.empty || ee.field(cQ) || ee.sliceDoc(le.from, le.to).trim().length < 2 ? null : {
          pos: le.from,
          above: !0,
          create: ee => {
            const le = document.createElement("div");
            le.className = "CodeSelectionActions", le.setAttribute("role", "toolbar"), le.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: Me,
                label: ae
              }
              of vQ) {
              if (!je && "explain" !== Me) continue;
              const Re = document.createElement("button");
              Re.type = "button", Re.textContent = ae, "change" !== Me && (Re.title = mQ.c, Re.dataset.asksAi = "true"), Re.addEventListener("mousedown", (ee => {
                ee.preventDefault()
              })), Re.addEventListener("click", (() => {
                const je = ee.state.selection.main;
                if (je.empty) return;
                const le = {
                  action: Me,
                  path: Qe,
                  fromLine: ee.state.doc.lineAt(je.from).number,
                  toLine: ee.state.doc.lineAt(je.to > je.from && ee.state.doc.lineAt(je.to).from === je.to ? je.to - 1 : je.to).number,
                  text: ee.state.sliceDoc(je.from, je.to)
                };
                Te.i.iK("WorldCodeAiSelection", le), ee.dispatch({
                  selection: {
                    anchor: je.to
                  }
                })
              })), le.appendChild(Re)
            }
            return {
              dom: le
            }
          }
        }
      }(je, ee, Qe)))]
    }

    function hQ(ee, Qe, je) {
      const le = je || "\n",
        Me = ee.getSourceFile(Qe);
      (null === Me || void 0 === Me ? void 0 : Me.text) !== le && (Me && ee.deleteFile(Qe), ee.createFile(Qe, le))
    }
    const GQ = new WeakMap;

    function FQ(ee, Qe) {
      let je;
      const le = new Map;
      return Me => {
        var ae, Re, ne;
        null === (ae = je) || void 0 === ae || ae.disconnect(), je = new tQ;
        const Ye = je.whenVisible,
          re = ee.languageService.getCompletionsAtPosition(Qe, Me.pos, {}),
          oe = ee.getSourceFile(Qe);
        if (!re) return {
          from: Me.pos,
          options: []
        };
        let Ke = null !== (Re = null === (ne = re.optionalReplacementSpan) || void 0 === ne ? void 0 : ne.start) && void 0 !== Re ? Re : Me.pos;
        if (!re.optionalReplacementSpan) {
          const ee = Me.state.doc.sliceString(0, Me.pos);
          for (; Ke > 0 && /[\w$]/.test(ee[Ke - 1]);) Ke--
        }
        const ie = re.entries.filter((ee => ee.kind !== fe().ScriptElementKind.warning));
        return {
          from: Ke,
          options: ie.map((je => {
            var ae, Re, ne, re;
            const ie = null !== (ae = null === (Re = je.replacementSpan) || void 0 === Re ? void 0 : Re.start) && void 0 !== ae ? ae : Ke,
              Ae = je.replacementSpan ? je.replacementSpan.start + je.replacementSpan.length : Me.pos,
              we = null !== (ne = je.insertText) && void 0 !== ne ? ne : je.name;
            let Ne;
            const Pe = () => (Ne || ee.getSourceFile(Qe) !== oe || (Ne = ee.languageService.getCompletionEntryDetails(Qe, Me.pos, je.name, {}, je.source, {}, je.data)), Ne),
              me = {
                label: je.name,
                info: () => {
                  var ee;
                  const Qe = fe().displayPartsToString(null === (ee = Pe()) || void 0 === ee ? void 0 : ee.documentation);
                  return Qe ? document.createTextNode(Qe) : null
                },
                apply: ee => {
                  ee.dispatch({
                    changes: {
                      from: ie,
                      to: Ae,
                      insert: we
                    },
                    selection: {
                      anchor: ie + we.length
                    }
                  })
                }
              };
            return GQ.set(me, {
              details: Pe,
              whenVisible: Ye,
              knownType: le,
              typeKey: `${je.name}\0${null!==(re=je.source)&&void 0!==re?re:""}`
            }), me
          }))
        }
      }
    }
    const gQ = {
      position: 80,
      render(ee) {
        const Qe = GQ.get(ee);
        if (!Qe) return null;
        const je = document.createElement("span");
        return je.className = "cm-completionDetail", je.textContent = Qe.knownType.get(Qe.typeKey) || "\xa0", Qe.whenVisible(je, (() => {
          const ee = Qe.details();
          if (ee) {
            const le = fe().displayPartsToString(ee.displayParts);
            Qe.knownType.set(Qe.typeKey, le), je.textContent = le || "\xa0"
          }
        })), je
      }
    };
    class tQ {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ee => {
          for (const le of ee) {
            var Qe, je;
            if (le.isIntersecting) null === (Qe = this.observer) || void 0 === Qe || Qe.unobserve(le.target), null === (je = this.callbacks.get(le.target)) || void 0 === je || je()
          }
        })), this.whenVisible = (ee, Qe) => {
          this.observer ? (this.callbacks.set(ee, Qe), this.observer.observe(ee)) : Qe()
        }
      }
      disconnect() {
        var ee;
        null === (ee = this.observer) || void 0 === ee || ee.disconnect()
      }
    }
    var BQ = je(1515);
    const zQ = new Set(["(", "{", "[", "<"]),
      LQ = new Set([")", "}", "]", ">"]),
      TQ = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function UQ(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function je(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const le = [];
        for (const Me of ee) {
          let ee;
          ee = "punctuation" === Me.kind ? TQ.text : "parameterName" === Me.kind ? TQ.parameterName : Qe, le.push({
            str: Me.text,
            style: {
              color: ee,
              opacity: je ? .5 : void 0
            }
          })
        }
        return le
      }
      const le = [];
      if (le.push(...je(ee.prefixDisplayParts, TQ.text)), ee.parameters.length > 0) {
        le.push("\n");
        for (let Me = 0; Me < ee.parameters.length; Me++) {
          const ae = ee.parameters[Me];
          le.push("\t"), le.push(...je(ae.displayParts, TQ.parameter, null !== Qe && Me !== Qe)), le.push("\n")
        }
      }
      return le.push(...je(ee.suffixDisplayParts, TQ.suffix)), ee.documentation && (le.push("\n\n"), le.push(...je(ee.documentation, TQ.docs))), le
    }
    var qQ = function(ee) {
      return ee[ee.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ee[ee.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ee
    }(qQ || {});
    const JQ = new Set([qQ.DuplicateIdentifier]),
      WQ = new Set([qQ.VariableDefinedElsewhere]),
      CQ = new Set([]),
      yQ = "/index.js";

    function IQ(ee) {
      return "/" + ee
    }

    function HQ(ee) {
      return !!ee && ((0, ve.q)(ee) || (0, ve.n)(ee))
    }

    function sQ(ee, Qe, je) {
      return () => {
        let le = [...Qe.languageService.getSemanticDiagnostics(je), ...Qe.languageService.getSyntacticDiagnostics(je)];
        return le = le.filter((ee => !(0, Ge.F)(ee.start) && !(0, Ge.F)(ee.length) && !JQ.has(ee.code))), ee || (le = le.filter((ee => !WQ.has(ee.code)))), le.map((ee => ({
          from: ee.start,
          to: ee.start + ee.length,
          message: "string" === typeof ee.messageText ? ee.messageText : ee.messageText.messageText,
          severity: CQ.has(ee.code) ? "warning" : "error"
        })))
      }
    }

    function bQ(ee) {
      return Qe => {
        const je = document.createElement("div");
        je.className = "CodeEditorTooltip";
        let le = !1;
        return queueMicrotask((() => {
          le || (ne.render((0, BQ.jsx)(ie.e, {
            text: ee
          }), je), Qe.requestMeasure())
        })), {
          dom: je,
          destroy() {
            le = !0, queueMicrotask((() => {
              ne.unmountComponentAtNode(je)
            }))
          }
        }
      }
    }

    function dQ(ee, Qe, je) {
      return le => {
        var Me;
        if (!Qe) return [];
        const ae = null === (Me = le.selection.tN[0]) || void 0 === Me ? void 0 : Me.head;
        if (void 0 === ae) return [];
        const Re = ee.languageService.getSignatureHelpItems(je, ae, {});
        if (!Re || !Re.items.length) return [];
        const ne = Re.applicableSpan.start - Re.items[0].prefixDisplayParts.map((ee => ee.text)).join("").length,
          Ye = Re.applicableSpan.start,
          re = le.doc.lineAt(ae),
          oe = re.from,
          Ke = Math.min(re.to, ae);
        let ie, Ae;
        return ne < oe ? (ie = oe, Ae = Ke) : (ie = ne, Ae = Ye), [{
          pos: ie,
          end: Ae,
          above: !1,
          create: bQ(UQ(Re.items[0], Re.argumentIndex))
        }]
      }
    }

    function kQ(ee, Qe) {
      return (je, le, Me) => {
        const ae = ee.languageService.getQuickInfoAtPosition(Qe, le);
        if (!ae) return [];
        const Re = ae.textSpan.start,
          ne = ae.textSpan.start + ae.textSpan.length;
        if (le < Re || le >= ne) return [];
        if (ae.kind === fe().ScriptElementKind.memberFunctionElement || ae.kind === fe().ScriptElementKind.variableElement && "declare" === ae.kindModifiers) {
          const ee = ae.displayParts.findIndex((ee => "space" === ee.kind)); - 1 !== ee && (ae.displayParts = ae.displayParts.slice(ee));
          const Qe = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            je = ae.displayParts.findIndex((ee => "punctuation" === ee.kind && "(" === ee.text)); - 1 !== je && (Qe.prefixDisplayParts = ae.displayParts.slice(0, je + 1), ae.displayParts = ae.displayParts.slice(je + 1));
          const le = ae.displayParts.findLastIndex((ee => "punctuation" === ee.kind && ")" === ee.text)); - 1 !== le && (Qe.suffixDisplayParts = ae.displayParts.slice(le), ae.displayParts = ae.displayParts.slice(0, le));
          let Me = 0,
            Ye = [];
          for (const Re of ae.displayParts)
            if (zQ.has(Re.text) ? Me++ : LQ.has(Re.text) && Me--, "lineBreak" !== Re.kind) {
              if ("space" === Re.kind) {
                if (0 === Ye.length) continue;
                Ye.push({
                  kind: "space",
                  text: " "
                })
              } else Ye.push(Re);
              0 === Me && "," === Re.text && (Qe.parameters.push({
                displayParts: Ye
              }), Ye = [])
            } return Ye.length > 0 && Qe.parameters.push({
            displayParts: Ye
          }), Qe.documentation = ae.documentation, [{
            pos: Re,
            end: ne,
            above: !0,
            create: bQ(UQ(Qe))
          }]
        }
        const Ye = [];
        for (const ee of ae.displayParts) Ye.push({
          str: ee.text,
          style: {
            color: TQ.text
          }
        });
        if (ae.documentation) {
          Ye.push("\n\n");
          for (const ee of ae.documentation) Ye.push({
            str: ee.text,
            style: {
              color: TQ.docs
            }
          })
        }
        return [{
          pos: Re,
          end: ne,
          above: !0,
          create: bQ(Ye)
        }]
      }
    }
    const OQ = {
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
      semicolons: fe().SemicolonPreference.Insert
    };
    const XQ = ae.j.define(),
      xQ = {
        lineNumbers: !0,
        tabSize: 4
      };

    function EQ(ee) {
      let {
        isLobbyCode: Qe,
        code: je,
        onChange: ne,
        canEditCode: ie,
        setTemporaryMessage: we,
        close: Ge,
        showTooltips: ke,
        lightMode: Oe,
        collabState: xe,
        onRemoteDocChange: Ee,
        files: Ve,
        activePath: ue,
        pluginName: De,
        pluginFile: eQ,
        pluginSource: jQ,
        setActiveDocReplacer: lQ,
        showAiHints: aQ,
        canAiChangeCode: RQ = ie
      } = ee;
      const [nQ, YQ] = (0, Re.useState)(null), rQ = null === xe || void 0 === xe ? void 0 : xe.version, oQ = null === xe || void 0 === xe ? void 0 : xe.clientID, KQ = (0, Re.useRef)({
        isLobbyCode: Qe,
        files: Ve,
        code: je,
        activePath: ue
      }), iQ = (0, Re.useRef)(Ee);
      iQ.current = Ee;
      const AQ = (0, Re.useRef)(null),
        wQ = (0, Re.useRef)(xe);
      wQ.current = xe;
      const fQ = (0, Re.useRef)(null),
        mQ = (0, Re.useRef)(null),
        pQ = (0, Re.useRef)(null),
        cQ = (0, Re.useRef)(Ge);
      cQ.current = Ge;
      const vQ = (0, Re.useRef)(je);
      vQ.current = je;
      const GQ = (0, Re.useRef)(jQ);
      GQ.current = jQ;
      const tQ = function(ee, Qe, je, le) {
        return je ? `/plugin-preview/${je}/${null!==le&&void 0!==le?le:"index.ts"}` : ee ? IQ(null !== Qe && void 0 !== Qe ? Qe : ce.i) : yQ
      }(Qe, ue, De, eQ);
      (0, Re.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ee,
            files: Qe,
            code: je,
            activePath: le
          } = KQ.current, Me = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: fe().ModuleKind.ESNext,
            moduleResolution: fe().ModuleResolutionKind.Bundler,
            target: fe().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(pe.d).map((ee => [ee.specifier, [ee.typesVfsPath]])))
            }
          }, ae = new Map, Re = [];
          if (ee) {
            const ee = null !== Qe && void 0 !== Qe ? Qe : {
              [ce.i]: je || "\n"
            };
            for (const [Qe, je] of Object.entries(ee)) {
              const ee = IQ(Qe);
              ae.set(ee, je || "\n"), Re.push(ee)
            }
            const Me = IQ(null !== le && void 0 !== le ? le : ce.i);
            ae.has(Me) ? ae.set(Me, je || "\n") : (ae.set(Me, je || "\n"), Re.push(Me)), ae.set("/node_modules/@bloxd/index.d.ts", oe.default), Re.push("/node_modules/@bloxd/index.d.ts");
            for (const Qe of Object.values(pe.d)) {
              ae.set(Qe.typesVfsPath, Qe.types), Re.push(Qe.typesVfsPath);
              for (const [ee, je] of Object.entries(Qe.files)) {
                const le = `/plugin-preview/${Qe.name}/${ee}`;
                ae.set(le, je || "\n"), Re.push(le)
              }
            }
          } else ae.set(yQ, je || "\n"), Re.push(yQ);
          ae.set("/globals.d.ts", ee ? re.e : Ye.d), ae.set("/lib.d.ts", Ke.c), Re.push("/globals.d.ts", "/lib.d.ts");
          const ne = Ae.e(ae),
            ie = Ae.f(ne, Re, fe(), Me);
          YQ({
            TK: ie,
            fsMap: ae
          })
        }()
      }), []), (0, Re.useEffect)((() => {
        var ee, le;
        if (!nQ || !Qe) return;
        const {
          TK: Me,
          fsMap: ae
        } = nQ;
        if (function(ee, Qe, je) {
            const le = new Set;
            for (const [Me, ae] of Object.entries(je)) {
              const je = IQ(Me);
              le.add(je);
              const Re = ae || "\n";
              Qe.get(je) !== Re && (Qe.set(je, Re), hQ(ee, je, Re))
            }
            for (const Me of [...Qe.keys()]) "/globals.d.ts" === Me || "/lib.d.ts" === Me || Me.startsWith("/node_modules/") || Me.startsWith("/plugin-preview/") || le.has(Me) || (Qe.delete(Me), ee.getSourceFile(Me) && ee.deleteFile(Me))
          }(Me, ae, null !== Ve && void 0 !== Ve ? Ve : {
            [ce.i]: je || "\n"
          }), De) return void hQ(Me, tQ, jQ || "\n");
        const Re = null !== (ee = null === (le = AQ.current) || void 0 === le ? void 0 : le.state.doc.toString()) && void 0 !== ee ? ee : je;
        hQ(Me, tQ, Re || "\n")
      }), [Ve, ue, nQ, De, jQ, tQ, je, Qe]), (0, Re.useEffect)((() => {
        if (!nQ) return;
        const {
          TK: ee
        } = nQ;
        hQ(ee, tQ, (De ? jQ : je) || "\n")
      }), [je, De, jQ, tQ, nQ]), (0, Re.useEffect)((() => () => {
        mQ.current && (mQ.current(), mQ.current = null)
      }), []), (0, Re.useEffect)((() => (lQ(((ee, Qe) => {
        if (De) return !1;
        const je = AQ.current,
          le = wQ.current,
          Me = le ? (0, ve.x)(le.docKey) : null;
        if (!je || !le || fQ.current !== le.clientID || ee !== Me) return !1;
        const ae = je.state.doc.toString();
        return ae !== Qe && je.dispatch({
          changes: {
            from: 0,
            to: ae.length,
            insert: Qe
          }
        }), !0
      })), () => {
        AQ.current = null, fQ.current = null, lQ(null)
      })), [lQ, De]);
      const zQ = Qe ? De ? null : null !== ue && void 0 !== ue ? ue : ce.i : PQ.d,
        LQ = QQ(AQ, zQ);
      MQ(AQ, we), (0, he.e)("FormatCode", (() => {
        if (!nQ || !AQ.current || De) return;
        const {
          TK: ee,
          fsMap: je
        } = nQ, le = ee.getSourceFile(tQ).getFullText();
        let Me = 0;
        if (Qe && Ve)
          for (const [Qe, ne] of Object.entries(Ve)) Qe !== (null !== ue && void 0 !== ue ? ue : ce.i) && (Me += ne.length);
        const ae = function(ee, Qe, je, le, Me) {
          const ae = ee.languageService.getFormattingEditsForDocument(le, OQ);
          if (!ae.length) return Fe.c.error("Code is already formatted.");
          ae.sort(((ee, Qe) => Qe.span.start - ee.span.start));
          let Re = ee.getSourceFile(le).getFullText();
          for (const ne of ae) Re = Re.slice(0, ne.span.start) + ne.br + Re.slice(ne.span.start + ne.span.length);
          return Re !== (je ? (0, Se.p)(Re, Me) : (0, Se.l)(Re)) ? Fe.c.error("Formatting the code will go beyond the character limit.") : Fe.c.value(Re)
        }(ee, 0, Qe, tQ, Me);
        if (ae.isError()) return void we({
          message: ae.asError().message,
          type: "warning"
        });
        const Re = ae.getValue();
        Re && (AQ.current.dispatch({
          changes: {
            from: 0,
            to: le.length,
            insert: Re
          },
          selection: {
            anchor: Re.length
          }
        }), hQ(ee, tQ, Re), ne(Re))
      }));
      const TQ = (0, Re.useMemo)((() => {
        if (!nQ) return [];
        const {
          TK: ee,
          fsMap: je
        } = nQ;
        ! function(ee, Qe, je, le) {
          if (ee.getSourceFile(je)) return;
          const Me = le || "\n";
          Qe.set(je, Me), ee.createFile(je, Me)
        }(ee, je, tQ, (De ? GQ.current : vQ.current) || "\n");
        const Re = Qe && HQ(De ? null !== eQ && void 0 !== eQ ? eQ : "index.ts" : ue),
          ne = [(0, Me.c)({
            jsx: !1,
            typescript: Re
          }), ae.f.highest(ae.c.domEventHandlers({
            keydown: ee => "Escape" === ee.key ? (cQ.current(), ee.stopPropagation(), !0) : (ee.stopPropagation(), !1)
          })), (0, le.c)({
            override: [FQ(ee, tQ)],
            addToOptions: [gQ]
          }), Be.u.fromClass(class {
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
                (0, Ce.fb)(this.view.state, ee) || (0, Ce.K)(this.view, ee, ye) || this.scheduleParse()
              }), Ie))
            }
          }), ...Ze, ae.c.lineWrapping, ae.m.define({
            create: dQ(ee, ke, tQ),
            update(Qe, je) {
              const le = je.effects.some((ee => ee.is(XQ)));
              return je.docChanged || je.selection || le ? (hQ(ee, tQ, je.state.doc.toString()), dQ(ee, ke, tQ)(je.state)) : Qe
            },
            provide: ee => ae.v.computeN([ee], (Qe => Qe.field(ee)))
          }), (0, ae.u)(kQ(ee, tQ)), (0, Pe.f)(sQ(Qe, ee, tQ)), ae.p.fromClass(class {
            constructor(ee) {
              this.view = ee, this.searchPanel = null
            }
            update(ee) {
              const Qe = ee.view.dom.querySelector(".cm-search");
              if (Qe !== this.searchPanel) {
                if (this.searchPanel = Qe, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ee => {
                  "Escape" === ee.key && (0, Ne.e)(this.view), ee.stopPropagation()
                }))
              }
            }
          })];
        aQ && !De && ne.push(SQ(Qe ? null !== ue && void 0 !== ue ? ue : ce.i : PQ.d, RQ));
        const Ye = wQ.current;
        if (Ye && !De) {
          ne.push(... function(ee, Qe, je, le, Me) {
            let ae = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Re = (0, ve.x)(je),
              ne = Be.u.fromClass(class {
                constructor(ee) {
                  this.view = ee, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = Te.i.subscribe("codeCollab", (ee => {
                    ee.docKey === Re && ee.type === ve.g.Updates && (ee.updates ? this.applyUpdates(ee.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(ee) {
                  const Qe = JSON.parse(ee).map((ee => ({
                    clientID: ee.clientID,
                    changes: te.ChangeSet.fromJSON(ee.changes)
                  })));
                  Qe.length > 0 && (this.view.dispatch((0, ge.g)(this.view.state, Qe)), Me && Me(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ee) {
                  ae && (ee.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ee = (0, ge.i)(this.view.state);
                  if (this.pushing || !ee.length) return;
                  const Qe = Date.now() - this.lastPushTime;
                  if (Qe < We) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), We - Qe)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), qe);
                  const je = (0, ge.e)(this.view.state),
                    Me = ee.map((ee => ({
                      clientID: ee.clientID,
                      changes: ee.changes.toJSON()
                    }))),
                    ae = JSON.stringify(Me);
                  ae.length <= ve.j ? ze.gameBridge.send("sendCodeCollab", {
                    vj: ve.d.Push,
                    Sj: Re,
                    hj: je,
                    gj: ae
                  }) : (0, Ue.postJsonWithMetricsCookiesAndJsonResponse)(`${le.gsUrl}/code/collab-push`, Le.o["collab-push"].toBuffer({
                    gameNameWithVariation: le.gameNameWithVariation,
                    lobbyName: le.lobbyName,
                    docKey: Re,
                    version: je,
                    updates: ae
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
                  const ee = (0, ge.e)(this.view.state);
                  (0, Ue.postJsonWithMetricsCookiesAndJsonResponse)(`${le.gsUrl}/code/collab-pull`, Le.o["collab-pull"].toBuffer({
                    gameNameWithVariation: le.gameNameWithVariation,
                    lobbyName: le.lobbyName,
                    docKey: Re,
                    fromVersion: ee
                  }), {
                    retries: 1
                  }).then((ee => {
                    this.destroyed || (ee.fullDoc ? Te.i.iK("codeCollabRejoin", {
                      docKey: Re,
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
                  if (ee - this.lastCursorSent < Je) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Je)));
                  this.lastCursorSent = ee;
                  const Qe = this.view.state.selection.main;
                  ze.gameBridge.send("sendCodeCollab", {
                    vj: ve.d.Cursor,
                    Sj: Re,
                    Lj: Qe.anchor,
                    Tj: Qe.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Te.i.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, ge.d)({
              startVersion: ee,
              clientID: Qe
            }), ne]
          }(rQ, oQ, Ye.docKey, Ye.httpConfig, (ee => {
            var Qe;
            null === (Qe = iQ.current) || void 0 === Qe || Qe.call(iQ, ee)
          }), ie));
          const ee = function(ee, Qe) {
            const je = (0, ve.x)(ee);
            return {
              extensions: [Xe],
              connect(ee) {
                if (Qe) {
                  const je = Qe.map((ee => se.of({
                    playerId: ee.playerId,
                    playerName: ee.playerName,
                    colour: ee.colour,
                    anchor: ee.anchor,
                    head: ee.head,
                    lastMoved: Date.now()
                  })));
                  je.length > 0 && ee.dispatch({
                    effects: je
                  })
                }
                const le = Te.i.subscribe("codeCollab", (Qe => {
                    if (Qe.docKey === je)
                      if (Qe.type === ve.g.RemoteCursor) ee.dispatch({
                        effects: se.of({
                          playerId: Qe.playerId,
                          playerName: Qe.playerName,
                          colour: Qe.colour,
                          anchor: Qe.anchor,
                          head: Qe.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Qe.type === ve.g.Presence) {
                      const je = JSON.parse(Qe.peers),
                        le = new Set(je.map((ee => ee.playerId))),
                        Me = ee.state.field(Xe),
                        ae = [];
                      for (const [ee] of Me.cursors) le.has(ee) || ae.push(be.of(ee));
                      ae.length > 0 && ee.dispatch({
                        effects: ae
                      })
                    }
                  })),
                  Me = setInterval((() => {
                    ee.dom.isConnected ? ee.dispatch({
                      effects: de.of(Date.now())
                    }) : clearInterval(Me)
                  }), He);
                return () => {
                  Te.i.unsubscribe(le), clearInterval(Me)
                }
              }
            }
          }(Ye.docKey, Ye.existingCursors);
          ne.push(...ee.extensions), pQ.current = ee.connect
        } else pQ.current = null;
        return ne
      }), [Qe, nQ, ke, rQ, oQ, tQ, ue, De, eQ, ie, aQ, RQ]);
      if (!nQ || !xe && !De) return (0, BQ.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, BQ.jsx)(me.d, {})
      });
      const UQ = De ? `plugin-${De}-${null!==eQ&&void 0!==eQ?eQ:"index.ts"}` : xe ? `collab-${xe.clientID}` : `local-${Qe}`;
      return (0, BQ.jsx)(ae.q, {
        value: De ? null !== jQ && void 0 !== jQ ? jQ : "" : je,
        onChange: ne,
        extensions: TQ,
        className: "CodeEditorContent",
        theme: Oe ? NQ : "dark",
        editable: ie && !De,
        basicSetup: xQ,
        onCreateEditor: ee => {
          var Qe;
          AQ.current = ee, fQ.current = null !== (Qe = null === xe || void 0 === xe ? void 0 : xe.clientID) && void 0 !== Qe ? Qe : null, LQ(ee), mQ.current && mQ.current(), pQ.current && (mQ.current = pQ.current(ee))
        }
      }, UQ)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);