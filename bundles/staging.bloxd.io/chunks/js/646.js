export const id = 646;
export const ids = [646];
export const modules = {
  56236: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => mu
    });
    var tU = FU(56242),
      aU = FU(56287),
      gU = FU(56295),
      pU = FU(55),
      nU = FU(76),
      NU = FU(56307),
      dU = FU(56312),
      AU = FU(6402),
      oU = FU(56316),
      WU = FU(2363),
      KU = FU(56320),
      xU = FU(56337),
      LU = FU.n(xU),
      eU = FU(56299),
      bU = FU(56304),
      qU = FU(1811),
      CU = FU(40140),
      vU = FU(1487),
      iU = FU(3884),
      sU = FU(39198),
      GU = FU(1789),
      PU = FU(721),
      hU = FU(1492),
      EU = FU(56387),
      yU = FU(56245),
      cU = FU(56250),
      zU = FU(2400),
      JU = FU(2944),
      SU = FU(25),
      ZU = FU(1345);
    const jU = 1e4,
      QU = 250,
      rU = 250;
    var IU = FU(56272);
    const kU = 50,
      BU = 100;
    const MU = 2e3,
      XU = yU.J.define(),
      RU = yU.J.define(),
      fU = yU.J.define();
    class lU extends cU.p {
      constructor(UU, uU, FU) {
        super(), this.colour = UU, this.playerName = uU, this.showName = FU
      }
      toDOM() {
        const UU = document.createElement("span");
        UU.className = "cm-remote-cursor-wrapper", UU.style.borderLeftColor = this.colour;
        const uU = document.createElement("span");
        if (uU.className = "cm-remote-cursor", uU.style.borderLeftColor = this.colour, UU.appendChild(uU), this.showName) {
          const uU = document.createElement("span");
          uU.className = "cm-remote-cursor-name", uU.style.backgroundColor = this.colour, uU.textContent = this.playerName, UU.appendChild(uU)
        }
        return UU
      }
      eq(UU) {
        return this.colour === UU.colour && this.playerName === UU.playerName && this.showName === UU.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function OU(UU, uU) {
      const FU = [],
        tU = [];
      for (const [, pU] of UU) {
        const UU = uU - pU.lastMoved < MU;
        if (FU.push({
            pos: pU.head,
            decoration: cU.e.widget({
              widget: new lU(pU.colour, pU.playerName, UU),
              side: 1
            })
          }), pU.anchor !== pU.head) {
          const UU = Math.min(pU.anchor, pU.head),
            uU = Math.max(pU.anchor, pU.head);
          tU.push({
            from: UU,
            to: uU,
            decoration: cU.e.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${pU.colour}33`
              }
            })
          })
        }
      }
      const aU = new yU.B,
        gU = [];
      for (const pU of FU) gU.push({
        bias: 1,
        deco: pU.decoration,
        from: pU.pos,
        to: pU.pos
      });
      for (const pU of tU) gU.push({
        bias: 0,
        deco: pU.decoration,
        from: pU.from,
        to: pU.to
      });
      gU.sort(((UU, uU) => UU.from - uU.from || UU.deco.startSide - uU.deco.startSide || UU.bias - uU.bias));
      for (const pU of gU) aU.add(pU.from, pU.to, pU.deco);
      return aU.finish()
    }
    const TU = yU.M.define({
      create: () => ({
        cursors: new Map,
        WF: cU.e.none
      }),
      update(UU, uU) {
        let FU = UU.cursors,
          tU = !1;
        if (uU.docChanged) {
          const UU = new Map;
          for (const [tU, aU] of FU) UU.set(tU, {
            ...aU,
            anchor: uU.changes.mapPos(aU.anchor, 1),
            head: uU.changes.mapPos(aU.head, 1)
          });
          FU = UU, tU = !0
        }
        for (const aU of uU.effects)
          if (aU.is(XU)) {
            if (!Number.isInteger(aU.value.anchor) || !Number.isInteger(aU.value.head)) {
              console.warn(`Code Editor: ignored player ${aU.value.playerId}'s cursor at ${aU.value.anchor}-${aU.value.head}`);
              continue
            }
            const gU = uU.state.doc.length,
              pU = {
                ...aU.value,
                anchor: Math.min(aU.value.anchor, gU),
                head: Math.min(aU.value.head, gU)
              };
            FU === UU.cursors && (FU = new Map(FU)), FU.set(pU.playerId, pU), tU = !0
          } else aU.is(RU) ? FU.has(aU.value) && (FU === UU.cursors && (FU = new Map(FU)), FU.delete(aU.value), tU = !0) : aU.is(fU) && (tU = !0);
        return tU ? {
          cursors: FU,
          WF: OU(FU, Date.now())
        } : UU
      },
      provide: UU => cU.g.WF.from(UU, (UU => UU.WF))
    });
    const HU = yU.J.define(),
      mU = cU.e.mark({
        class: "CodeInsertFlash"
      }),
      wU = yU.M.define({
        create: () => cU.e.none,
        update(UU, uU) {
          let FU = UU.map(uU.changes);
          for (const tU of uU.effects) tU.is(HU) && (FU = tU.value ? cU.e.set(mU.range(tU.value.from, tU.value.to)) : cU.e.none);
          return FU
        },
        provide: UU => cU.g.WF.from(UU)
      }),
      YU = yU.M.define({
        create: () => !1,
        update: (UU, uU) => UU || void 0 !== uU.annotation(yU.T.userEvent) && !uU.annotation(yU.T.remote)
      }),
      VU = [wU, YU];

    function DU(UU) {
      return UU.field(YU)
    }
    const Uu = 3e4;

    function uu(UU, uU) {
      const FU = (0, pU.useRef)(null);
      (0, pU.useEffect)((() => {
        var UU;
        (null === (UU = FU.current) || void 0 === UU ? void 0 : UU.path) !== uU && (FU.current = null)
      }), [uU]);
      const tU = UU => {
        var tU;
        const aU = FU.current;
        if (null === UU || void 0 === UU || !UU.dom.isConnected || !aU || aU.path !== uU) return;
        FU.current = null;
        const {
          oo: pU
        } = aU;
        if (pU && null !== pU.text && performance.now() - pU.at < Uu) {
          const uU = function(UU, uU) {
            if (UU === uU) return null;
            const FU = Math.min(UU.length, uU.length);
            let tU = 0;
            for (; tU < FU && UU[tU] === uU[tU];) tU++;
            let aU = 0;
            for (; aU < FU - tU && UU[UU.length - 1 - aU] === uU[uU.length - 1 - aU];) aU++;
            return {
              from: tU,
              to: UU.length - aU,
              insert: uU.slice(tU, uU.length - aU)
            }
          }(UU.state.doc.toString(), pU.text);
          null !== uU && UU.dispatch({
            changes: uU,
            userEvent: pU.placed ? "input" : void 0
          })
        }
        const {
          doc: nU
        } = UU.state, NU = nU.line(Math.min(Math.max(aU.line, 1), nU.lines)), dU = NU.from + Math.min(null !== (tU = aU.column) && void 0 !== tU ? tU : 0, NU.length);
        UU.dispatch({
          selection: {
            anchor: dU
          },
          effects: gU.e.scrollIntoView(dU, {
            y: "center"
          }),
          userEvent: null !== pU && void 0 !== pU && pU.placed ? "select" : void 0
        }), !1 !== (null === pU || void 0 === pU ? void 0 : pU.focused) && UU.focus()
      };
      return (0, GU.d)("CodeEditorGoToLine", (uU => {
        FU.current = uU, tU(UU.current)
      })), (0, GU.d)("CodeEditorKeepEdits", (() => {
        const tU = UU.current;
        if (null === tU || !tU.dom.isConnected || null === uU) return;
        const {
          doc: aU,
          selection: gU
        } = tU.state, {
          head: pU
        } = gU.main, nU = aU.lineAt(pU), NU = {
          text: (0, EU.n)(tU.state).length > 0 ? aU.toString() : null,
          at: performance.now(),
          focused: tU.hasFocus,
          placed: DU(tU.state)
        };
        FU.current = {
          path: uU,
          line: nU.number,
          column: pU - nU.from,
          oo: NU
        }
      })), UU => {
        var aU;
        const gU = FU.current;
        !1 === (null === gU || void 0 === gU || null === (aU = gU.oo) || void 0 === aU ? void 0 : aU.focused) && gU.path === uU || UU.focus(), tU(UU)
      }
    }
    var Fu = FU(5830),
      tu = FU(1424);

    function au(UU, uU) {
      const {
        t: FU
      } = (0, tu.C)();
      (0, GU.d)("CodeEditorInsertText", (tU => {
        let {
          text: aU,
          focus: gU
        } = tU;
        const pU = UU.current,
          nU = null !== pU && void 0 !== pU && pU.dom.isConnected ? function(UU, uU) {
            if (!DU(UU)) return null;
            const {
              from: FU,
              to: tU
            } = UU.selection.main, aU = FU + uU.length;
            return {
              changes: {
                from: FU,
                to: tU,
                insert: uU
              },
              selection: {
                anchor: aU
              },
              effects: [cU.g.scrollIntoView(aU, {
                y: "center"
              }), HU.of({
                from: FU,
                to: aU
              })],
              userEvent: "input"
            }
          }(pU.state, aU) : null;
        null !== pU && null !== nU ? (pU.dispatch(nU), gU && pU.focus(), setTimeout((() => {
          pU.dom.isConnected && pU.dispatch({
            effects: HU.of(null)
          })
        }), 1500)) : (0, Fu.e)(aU).then((() => {
          uU({
            message: FU("codeEditorWorld:pickCopied", {
              coords: aU
            }),
            type: "success"
          })
        }), (UU => {
          console.error("Pick could not copy the coordinates", UU), uU({
            message: FU("codeEditorWorld:pickPlaceCursor", {
              coords: aU
            }),
            type: "warning"
          })
        }))
      }))
    }
    var gu = FU(56284);
    const pu = "#e45649",
      nu = "#383a42",
      Nu = "#696c77",
      du = "#986801",
      Au = "#e5e5e6",
      ou = "#fafafa",
      Wu = "#eaeaeb",
      Ku = "#526fff",
      xu = cU.g.theme({
        "&": {
          color: nu,
          backgroundColor: ou
        },
        ".cm-content": {
          caretColor: Ku
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Ku
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: nu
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
          backgroundColor: ou,
          color: Nu,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Au
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: Wu
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: Wu,
          borderBottomColor: Wu
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Au,
            color: nu
          }
        }
      }, {
        dark: !1
      }),
      Lu = IU.e.define([{
        tag: gu.i.keyword,
        color: "#a626a4"
      }, {
        tag: [gu.i.name, gu.i.deleted, gu.i.character, gu.i.propertyName, gu.i.macroName],
        color: pu
      }, {
        tag: [gu.i.function(gu.i.variableName), gu.i.labelName],
        color: "#4078f2"
      }, {
        tag: [gu.i.color, gu.i.constant(gu.i.name), gu.i.standard(gu.i.name)],
        color: du
      }, {
        tag: [gu.i.definition(gu.i.name), gu.i.separator],
        color: nu
      }, {
        tag: [gu.i.typeName, gu.i.className, gu.i.number, gu.i.changed, gu.i.annotation, gu.i.modifier, gu.i.self, gu.i.namespace],
        color: "#c18401"
      }, {
        tag: [gu.i.operator, gu.i.operatorKeyword, gu.i.url, gu.i.escape, gu.i.regexp, gu.i.link, gu.i.special(gu.i.string)],
        color: "#0184bc"
      }, {
        tag: [gu.i.meta, gu.i.comment],
        color: Nu
      }, {
        tag: gu.i.strong,
        fontWeight: "bold"
      }, {
        tag: gu.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: gu.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: gu.i.link,
        color: Nu,
        textDecoration: "underline"
      }, {
        tag: gu.i.heading,
        fontWeight: "bold",
        color: pu
      }, {
        tag: [gu.i.atom, gu.i.bool, gu.i.special(gu.i.variableName)],
        color: du
      }, {
        tag: [gu.i.processingInstruction, gu.i.string, gu.i.inserted],
        color: "#50a14f"
      }, {
        tag: gu.i.invalid,
        color: "#000000"
      }]),
      eu = [xu, (0, IU.mb)(Lu)];
    var bu = FU(40221),
      qu = FU(56393);
    const Cu = gU.m.define(),
      vu = gU.p.define({
        create: () => !1,
        update(UU, uU) {
          for (const FU of uU.effects) FU.is(Cu) && (UU = FU.value);
          return UU
        }
      }),
      iu = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function su(UU, uU) {
      return [vu, gU.q.fromClass(class {
        constructor(UU) {
          this.view = UU, this.onDown = UU => {
            const uU = UU.target instanceof Element && null !== UU.target.closest(".cm-tooltip");
            0 !== UU.button || uU || this.view.state.field(vu) || this.view.dispatch({
              effects: Cu.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(vu) && this.view.dispatch({
              effects: Cu.of(!1)
            })
          }, UU.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), gU.y.compute(["selection", vu], (FU => function(UU, uU, FU) {
        const tU = UU.selection.main;
        return tU.empty || UU.field(vu) || UU.sliceDoc(tU.from, tU.to).trim().length < 2 ? null : {
          pos: tU.from,
          above: !0,
          create: UU => {
            const tU = document.createElement("div");
            tU.className = "CodeSelectionActions", tU.setAttribute("role", "toolbar"), tU.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: aU,
                label: gU
              }
              of iu) {
              if (!FU && "explain" !== aU) continue;
              const pU = document.createElement("button");
              pU.type = "button", pU.textContent = gU, "change" !== aU && (pU.title = qu.c, pU.dataset.asksAi = "true"), pU.addEventListener("mousedown", (UU => {
                UU.preventDefault()
              })), pU.addEventListener("click", (() => {
                const FU = UU.state.selection.main;
                if (FU.empty) return;
                const tU = {
                  action: aU,
                  path: uU,
                  fromLine: UU.state.doc.lineAt(FU.from).number,
                  toLine: UU.state.doc.lineAt(FU.to > FU.from && UU.state.doc.lineAt(FU.to).from === FU.to ? FU.to - 1 : FU.to).number,
                  text: UU.state.sliceDoc(FU.from, FU.to)
                };
                SU.h.ao("WorldCodeAiSelection", tU), UU.dispatch({
                  selection: {
                    anchor: FU.to
                  }
                })
              })), tU.appendChild(pU)
            }
            return {
              dom: tU
            }
          }
        }
      }(FU, UU, uU)))]
    }

    function Gu(UU, uU, FU) {
      const tU = FU || "\n",
        aU = UU.getSourceFile(uU);
      (null === aU || void 0 === aU ? void 0 : aU.text) !== tU && (aU && UU.deleteFile(uU), UU.createFile(uU, tU))
    }
    const Pu = new WeakMap;

    function hu(UU, uU) {
      let FU;
      const tU = new Map;
      return aU => {
        var gU, pU, nU;
        null === (gU = FU) || void 0 === gU || gU.disconnect(), FU = new yu;
        const NU = FU.whenVisible,
          dU = UU.languageService.getCompletionsAtPosition(uU, aU.pos, {}),
          AU = UU.getSourceFile(uU);
        if (!dU) return {
          from: aU.pos,
          options: []
        };
        let oU = null !== (pU = null === (nU = dU.optionalReplacementSpan) || void 0 === nU ? void 0 : nU.start) && void 0 !== pU ? pU : aU.pos;
        if (!dU.optionalReplacementSpan) {
          const UU = aU.state.doc.sliceString(0, aU.pos);
          for (; oU > 0 && /[\w$]/.test(UU[oU - 1]);) oU--
        }
        const WU = dU.entries.filter((UU => UU.kind !== LU().ScriptElementKind.warning));
        return {
          from: oU,
          options: WU.map((FU => {
            var gU, pU, nU, dU;
            const WU = null !== (gU = null === (pU = FU.replacementSpan) || void 0 === pU ? void 0 : pU.start) && void 0 !== gU ? gU : oU,
              KU = FU.replacementSpan ? FU.replacementSpan.start + FU.replacementSpan.length : aU.pos,
              xU = null !== (nU = FU.insertText) && void 0 !== nU ? nU : FU.name;
            let eU;
            const bU = () => (eU || UU.getSourceFile(uU) !== AU || (eU = UU.languageService.getCompletionEntryDetails(uU, aU.pos, FU.name, {}, FU.source, {}, FU.data)), eU),
              qU = {
                label: FU.name,
                info: () => {
                  var UU;
                  const uU = LU().displayPartsToString(null === (UU = bU()) || void 0 === UU ? void 0 : UU.documentation);
                  return uU ? document.createTextNode(uU) : null
                },
                apply: UU => {
                  UU.dispatch({
                    changes: {
                      from: WU,
                      to: KU,
                      insert: xU
                    },
                    selection: {
                      anchor: WU + xU.length
                    }
                  })
                }
              };
            return Pu.set(qU, {
              details: bU,
              whenVisible: NU,
              knownType: tU,
              typeKey: `${FU.name}\0${null!==(dU=FU.source)&&void 0!==dU?dU:""}`
            }), qU
          }))
        }
      }
    }
    const Eu = {
      position: 80,
      render(UU) {
        const uU = Pu.get(UU);
        if (!uU) return null;
        const FU = document.createElement("span");
        return FU.className = "cm-completionDetail", FU.textContent = uU.knownType.get(uU.typeKey) || "\xa0", uU.whenVisible(FU, (() => {
          const UU = uU.details();
          if (UU) {
            const tU = LU().displayPartsToString(UU.displayParts);
            uU.knownType.set(uU.typeKey, tU), FU.textContent = tU || "\xa0"
          }
        })), FU
      }
    };
    class yu {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((UU => {
          for (const tU of UU) {
            var uU, FU;
            if (tU.isIntersecting) null === (uU = this.observer) || void 0 === uU || uU.unobserve(tU.target), null === (FU = this.callbacks.get(tU.target)) || void 0 === FU || FU()
          }
        })), this.whenVisible = (UU, uU) => {
          this.observer ? (this.callbacks.set(UU, uU), this.observer.observe(UU)) : uU()
        }
      }
      disconnect() {
        var UU;
        null === (UU = this.observer) || void 0 === UU || UU.disconnect()
      }
    }
    var cu = FU(1548);
    const zu = new Set(["(", "{", "[", "<"]),
      Ju = new Set([")", "}", "]", ">"]),
      Su = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function Zu(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function FU(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tU = [];
        for (const aU of UU) {
          let UU;
          UU = "punctuation" === aU.kind ? Su.text : "parameterName" === aU.kind ? Su.parameterName : uU, tU.push({
            str: aU.text,
            style: {
              color: UU,
              opacity: FU ? .5 : void 0
            }
          })
        }
        return tU
      }
      const tU = [];
      if (tU.push(...FU(UU.prefixDisplayParts, Su.text)), UU.parameters.length > 0) {
        tU.push("\n");
        for (let aU = 0; aU < UU.parameters.length; aU++) {
          const gU = UU.parameters[aU];
          tU.push("\t"), tU.push(...FU(gU.displayParts, Su.parameter, null !== uU && aU !== uU)), tU.push("\n")
        }
      }
      return tU.push(...FU(UU.suffixDisplayParts, Su.suffix)), UU.documentation && (tU.push("\n\n"), tU.push(...FU(UU.documentation, Su.docs))), tU
    }
    var ju = function(UU) {
      return UU[UU.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", UU[UU.DuplicateIdentifier = 2300] = "DuplicateIdentifier", UU
    }(ju || {});
    const Qu = new Set([ju.DuplicateIdentifier]),
      ru = new Set([ju.VariableDefinedElsewhere]),
      Iu = new Set([]),
      ku = "/index.js";

    function Bu(UU) {
      return "/" + UU
    }

    function Mu(UU) {
      return !!UU && ((0, iU.m)(UU) || (0, iU.i)(UU))
    }

    function Xu(UU, uU, FU) {
      return () => {
        let tU = [...uU.languageService.getSemanticDiagnostics(FU), ...uU.languageService.getSyntacticDiagnostics(FU)];
        return tU = tU.filter((UU => !(0, PU.Q)(UU.start) && !(0, PU.Q)(UU.length) && !Qu.has(UU.code))), UU || (tU = tU.filter((UU => !ru.has(UU.code)))), tU.map((UU => ({
          from: UU.start,
          to: UU.start + UU.length,
          message: "string" === typeof UU.messageText ? UU.messageText : UU.messageText.messageText,
          severity: Iu.has(UU.code) ? "warning" : "error"
        })))
      }
    }

    function Ru(UU) {
      return uU => {
        const FU = document.createElement("div");
        FU.className = "CodeEditorTooltip";
        let tU = !1;
        return queueMicrotask((() => {
          tU || (nU.render((0, cu.jsx)(WU.c, {
            text: UU
          }), FU), uU.requestMeasure())
        })), {
          dom: FU,
          destroy() {
            tU = !0, queueMicrotask((() => {
              nU.unmountComponentAtNode(FU)
            }))
          }
        }
      }
    }

    function fu(UU, uU, FU) {
      return tU => {
        var aU;
        if (!uU) return [];
        const gU = null === (aU = tU.selection.Ie[0]) || void 0 === aU ? void 0 : aU.head;
        if (void 0 === gU) return [];
        const pU = UU.languageService.getSignatureHelpItems(FU, gU, {});
        if (!pU || !pU.items.length) return [];
        const nU = pU.applicableSpan.start - pU.items[0].prefixDisplayParts.map((UU => UU.text)).join("").length,
          NU = pU.applicableSpan.start,
          dU = tU.doc.lineAt(gU),
          AU = dU.from,
          oU = Math.min(dU.to, gU);
        let WU, KU;
        return nU < AU ? (WU = AU, KU = oU) : (WU = nU, KU = NU), [{
          pos: WU,
          end: KU,
          above: !1,
          create: Ru(Zu(pU.items[0], pU.argumentIndex))
        }]
      }
    }

    function lu(UU, uU) {
      return (FU, tU, aU) => {
        const gU = UU.languageService.getQuickInfoAtPosition(uU, tU);
        if (!gU) return [];
        const pU = gU.textSpan.start,
          nU = gU.textSpan.start + gU.textSpan.length;
        if (tU < pU || tU >= nU) return [];
        if (gU.kind === LU().ScriptElementKind.memberFunctionElement || gU.kind === LU().ScriptElementKind.variableElement && "declare" === gU.kindModifiers) {
          const UU = gU.displayParts.findIndex((UU => "space" === UU.kind)); - 1 !== UU && (gU.displayParts = gU.displayParts.slice(UU));
          const uU = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            FU = gU.displayParts.findIndex((UU => "punctuation" === UU.kind && "(" === UU.text)); - 1 !== FU && (uU.prefixDisplayParts = gU.displayParts.slice(0, FU + 1), gU.displayParts = gU.displayParts.slice(FU + 1));
          const tU = gU.displayParts.findLastIndex((UU => "punctuation" === UU.kind && ")" === UU.text)); - 1 !== tU && (uU.suffixDisplayParts = gU.displayParts.slice(tU), gU.displayParts = gU.displayParts.slice(0, tU));
          let aU = 0,
            NU = [];
          for (const pU of gU.displayParts)
            if (zu.has(pU.text) ? aU++ : Ju.has(pU.text) && aU--, "lineBreak" !== pU.kind) {
              if ("space" === pU.kind) {
                if (0 === NU.length) continue;
                NU.push({
                  kind: "space",
                  text: " "
                })
              } else NU.push(pU);
              0 === aU && "," === pU.text && (uU.parameters.push({
                displayParts: NU
              }), NU = [])
            } return NU.length > 0 && uU.parameters.push({
            displayParts: NU
          }), uU.documentation = gU.documentation, [{
            pos: pU,
            end: nU,
            above: !0,
            create: Ru(Zu(uU))
          }]
        }
        const NU = [];
        for (const UU of gU.displayParts) NU.push({
          str: UU.text,
          style: {
            color: Su.text
          }
        });
        if (gU.documentation) {
          NU.push("\n\n");
          for (const UU of gU.documentation) NU.push({
            str: UU.text,
            style: {
              color: Su.docs
            }
          })
        }
        return [{
          pos: pU,
          end: nU,
          above: !0,
          create: Ru(NU)
        }]
      }
    }
    const Ou = {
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
      semicolons: LU().SemicolonPreference.Insert
    };
    const Tu = gU.m.define(),
      Hu = {
        lineNumbers: !0,
        tabSize: 4
      };

    function mu(UU) {
      let {
        isLobbyCode: uU,
        code: FU,
        onChange: nU,
        canEditCode: WU,
        setTemporaryMessage: xU,
        close: PU,
        showTooltips: lU,
        lightMode: OU,
        collabState: HU,
        onRemoteDocChange: mU,
        files: wU,
        activePath: YU,
        pluginName: DU,
        pluginFile: Uu,
        pluginSource: Fu,
        setActiveDocReplacer: tu,
        showAiHints: gu,
        canAiChangeCode: pu = WU
      } = UU;
      const [nu, Nu] = (0, pU.useState)(null), du = null === HU || void 0 === HU ? void 0 : HU.version, Au = null === HU || void 0 === HU ? void 0 : HU.clientID, ou = (0, pU.useRef)({
        isLobbyCode: uU,
        files: wU,
        code: FU,
        activePath: YU
      }), Wu = (0, pU.useRef)(mU);
      Wu.current = mU;
      const Ku = (0, pU.useRef)(null),
        xu = (0, pU.useRef)(HU);
      xu.current = HU;
      const Lu = (0, pU.useRef)(null),
        qu = (0, pU.useRef)(null),
        Cu = (0, pU.useRef)(null),
        vu = (0, pU.useRef)(PU);
      vu.current = PU;
      const iu = (0, pU.useRef)(FU);
      iu.current = FU;
      const Pu = (0, pU.useRef)(Fu);
      Pu.current = Fu;
      const yu = function(UU, uU, FU, tU) {
        return FU ? `/plugin-preview/${FU}/${null!==tU&&void 0!==tU?tU:"index.ts"}` : UU ? Bu(null !== uU && void 0 !== uU ? uU : vU.g) : ku
      }(uU, YU, DU, Uu);
      (0, pU.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: UU,
            files: uU,
            code: FU,
            activePath: tU
          } = ou.current, aU = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: LU().ModuleKind.ESNext,
            moduleResolution: LU().ModuleResolutionKind.Bundler,
            target: LU().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(CU.f).map((UU => [UU.specifier, [UU.typesVfsPath]])))
            }
          }, gU = new Map, pU = [];
          if (UU) {
            const UU = null !== uU && void 0 !== uU ? uU : {
              [vU.g]: FU || "\n"
            };
            for (const [uU, FU] of Object.entries(UU)) {
              const UU = Bu(uU);
              gU.set(UU, FU || "\n"), pU.push(UU)
            }
            const aU = Bu(null !== tU && void 0 !== tU ? tU : vU.g);
            gU.has(aU) ? gU.set(aU, FU || "\n") : (gU.set(aU, FU || "\n"), pU.push(aU)), gU.set("/node_modules/@bloxd/index.d.ts", AU.default), pU.push("/node_modules/@bloxd/index.d.ts");
            for (const uU of Object.values(CU.f)) {
              gU.set(uU.typesVfsPath, uU.types), pU.push(uU.typesVfsPath);
              for (const [UU, FU] of Object.entries(uU.files)) {
                const tU = `/plugin-preview/${uU.name}/${UU}`;
                gU.set(tU, FU || "\n"), pU.push(tU)
              }
            }
          } else gU.set(ku, FU || "\n"), pU.push(ku);
          gU.set("/globals.d.ts", UU ? dU.e : NU.e), gU.set("/lib.d.ts", oU.d), pU.push("/globals.d.ts", "/lib.d.ts");
          const nU = KU.e(gU),
            WU = KU.h(nU, pU, LU(), aU);
          Nu({
            Jo: WU,
            fsMap: gU
          })
        }()
      }), []), (0, pU.useEffect)((() => {
        var UU, tU;
        if (!nu || !uU) return;
        const {
          Jo: aU,
          fsMap: gU
        } = nu;
        if (function(UU, uU, FU) {
            const tU = new Set;
            for (const [aU, gU] of Object.entries(FU)) {
              const FU = Bu(aU);
              tU.add(FU);
              const pU = gU || "\n";
              uU.get(FU) !== pU && (uU.set(FU, pU), Gu(UU, FU, pU))
            }
            for (const aU of [...uU.keys()]) "/globals.d.ts" === aU || "/lib.d.ts" === aU || aU.startsWith("/node_modules/") || aU.startsWith("/plugin-preview/") || tU.has(aU) || (uU.delete(aU), UU.getSourceFile(aU) && UU.deleteFile(aU))
          }(aU, gU, null !== wU && void 0 !== wU ? wU : {
            [vU.g]: FU || "\n"
          }), DU) return void Gu(aU, yu, Fu || "\n");
        const pU = null !== (UU = null === (tU = Ku.current) || void 0 === tU ? void 0 : tU.state.doc.toString()) && void 0 !== UU ? UU : FU;
        Gu(aU, yu, pU || "\n")
      }), [wU, YU, nu, DU, Fu, yu, FU, uU]), (0, pU.useEffect)((() => {
        if (!nu) return;
        const {
          Jo: UU
        } = nu;
        Gu(UU, yu, (DU ? Fu : FU) || "\n")
      }), [FU, DU, Fu, yu, nu]), (0, pU.useEffect)((() => () => {
        qu.current && (qu.current(), qu.current = null)
      }), []), (0, pU.useEffect)((() => (tu(((UU, uU) => {
        if (DU) return !1;
        const FU = Ku.current,
          tU = xu.current,
          aU = tU ? (0, iU.t)(tU.docKey) : null;
        if (!FU || !tU || Lu.current !== tU.clientID || UU !== aU) return !1;
        const gU = FU.state.doc.toString();
        return gU !== uU && FU.dispatch({
          changes: {
            from: 0,
            to: gU.length,
            insert: uU
          }
        }), !0
      })), () => {
        Ku.current = null, Lu.current = null, tu(null)
      })), [tu, DU]);
      const zu = uU ? DU ? null : null !== YU && void 0 !== YU ? YU : vU.g : bu.b,
        Ju = uu(Ku, zu);
      au(Ku, xU), (0, GU.d)("FormatCode", (() => {
        if (!nu || !Ku.current || DU) return;
        const {
          Jo: UU,
          fsMap: FU
        } = nu, tU = UU.getSourceFile(yu).getFullText();
        let aU = 0;
        if (uU && wU)
          for (const [uU, nU] of Object.entries(wU)) uU !== (null !== YU && void 0 !== YU ? YU : vU.g) && (aU += nU.length);
        const gU = function(UU, uU, FU, tU, aU) {
          const gU = UU.languageService.getFormattingEditsForDocument(tU, Ou);
          if (!gU.length) return hU.e.error("Code is already formatted.");
          gU.sort(((UU, uU) => uU.span.start - UU.span.start));
          let pU = UU.getSourceFile(tU).getFullText();
          for (const nU of gU) pU = pU.slice(0, nU.span.start) + nU.sp + pU.slice(nU.span.start + nU.span.length);
          return pU !== (FU ? (0, sU.o)(pU, aU) : (0, sU.l)(pU)) ? hU.e.error("Formatting the code will go beyond the character limit.") : hU.e.value(pU)
        }(UU, 0, uU, yu, aU);
        if (gU.isError()) return void xU({
          message: gU.asError().message,
          type: "warning"
        });
        const pU = gU.getValue();
        pU && (Ku.current.dispatch({
          changes: {
            from: 0,
            to: tU.length,
            insert: pU
          },
          selection: {
            anchor: pU.length
          }
        }), Gu(UU, yu, pU), nU(pU))
      }));
      const Su = (0, pU.useMemo)((() => {
        if (!nu) return [];
        const {
          Jo: UU,
          fsMap: FU
        } = nu;
        ! function(UU, uU, FU, tU) {
          if (UU.getSourceFile(FU)) return;
          const aU = tU || "\n";
          uU.set(FU, aU), UU.createFile(FU, aU)
        }(UU, FU, yu, (DU ? Pu.current : iu.current) || "\n");
        const pU = uU && Mu(DU ? null !== Uu && void 0 !== Uu ? Uu : "index.ts" : YU),
          nU = [(0, aU.b)({
            jsx: !1,
            typescript: pU
          }), gU.i.highest(gU.e.domEventHandlers({
            keydown: UU => "Escape" === UU.key ? (vu.current(), UU.stopPropagation(), !0) : (UU.stopPropagation(), !1)
          })), (0, tU.d)({
            override: [hu(UU, yu)],
            addToOptions: [Eu]
          }), cU.l.fromClass(class {
            constructor(UU) {
              this.view = UU, this.timeout = null, this.scheduleParse()
            }
            update(UU) {
              (UU.docChanged || UU.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const UU = this.view.viewport.to;
                (0, IU.qb)(this.view.state, UU) || (0, IU.T)(this.view, UU, kU) || this.scheduleParse()
              }), BU))
            }
          }), ...VU, gU.e.lineWrapping, gU.p.define({
            create: fu(UU, lU, yu),
            update(uU, FU) {
              const tU = FU.effects.some((UU => UU.is(Tu)));
              return FU.docChanged || FU.selection || tU ? (Gu(UU, yu, FU.state.doc.toString()), fu(UU, lU, yu)(FU.state)) : uU
            },
            provide: UU => gU.y.computeN([UU], (uU => uU.field(UU)))
          }), (0, gU.v)(lu(UU, yu)), (0, bU.f)(Xu(uU, UU, yu)), gU.q.fromClass(class {
            constructor(UU) {
              this.view = UU, this.searchPanel = null
            }
            update(UU) {
              const uU = UU.view.dom.querySelector(".cm-search");
              if (uU !== this.searchPanel) {
                if (this.searchPanel = uU, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (UU => {
                  "Escape" === UU.key && (0, eU.b)(this.view), UU.stopPropagation()
                }))
              }
            }
          })];
        gu && !DU && nU.push(su(uU ? null !== YU && void 0 !== YU ? YU : vU.g : bu.b, pu));
        const NU = xu.current;
        if (NU && !DU) {
          nU.push(... function(UU, uU, FU, tU, aU) {
            let gU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const pU = (0, iU.t)(FU),
              nU = cU.l.fromClass(class {
                constructor(UU) {
                  this.view = UU, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = SU.h.subscribe("codeCollab", (UU => {
                    UU.docKey === pU && UU.type === iU.f.Updates && (UU.updates ? this.applyUpdates(UU.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(UU) {
                  const uU = JSON.parse(UU).map((UU => ({
                    clientID: UU.clientID,
                    changes: yU.ChangeSet.fromJSON(UU.changes)
                  })));
                  uU.length > 0 && (this.view.dispatch((0, EU.j)(this.view.state, uU)), aU && aU(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(UU) {
                  gU && (UU.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const UU = (0, EU.n)(this.view.state);
                  if (this.pushing || !UU.length) return;
                  const uU = Date.now() - this.lastPushTime;
                  if (uU < rU) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), rU - uU)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), jU);
                  const FU = (0, EU.g)(this.view.state),
                    aU = UU.map((UU => ({
                      clientID: UU.clientID,
                      changes: UU.changes.toJSON()
                    }))),
                    gU = JSON.stringify(aU);
                  gU.length <= iU.g ? zU.gameBridge.send("sendCodeCollab", {
                    ou: iU.d.Push,
                    Wu: pU,
                    Ku: FU,
                    eu: gU
                  }) : (0, ZU.postJsonWithMetricsCookiesAndJsonResponse)(`${tU.gsUrl}/code/collab-push`, JU.n["collab-push"].toBuffer({
                    gameNameWithVariation: tU.gameNameWithVariation,
                    lobbyName: tU.lobbyName,
                    docKey: pU,
                    version: FU,
                    updates: gU
                  }), {
                    retries: 0
                  }).catch((UU => {
                    console.error("[CodeCollab] HTTP push failed", UU)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const UU = (0, EU.g)(this.view.state);
                  (0, ZU.postJsonWithMetricsCookiesAndJsonResponse)(`${tU.gsUrl}/code/collab-pull`, JU.n["collab-pull"].toBuffer({
                    gameNameWithVariation: tU.gameNameWithVariation,
                    lobbyName: tU.lobbyName,
                    docKey: pU,
                    fromVersion: UU
                  }), {
                    retries: 1
                  }).then((UU => {
                    this.destroyed || (UU.fullDoc ? SU.h.ao("codeCollabRejoin", {
                      docKey: pU,
                      doc: UU.fullDoc,
                      version: UU.version
                    }) : this.applyUpdates(UU.updates))
                  })).catch((UU => {
                    console.error("[CodeCollab] Pull failed", UU)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const UU = Date.now();
                  if (UU - this.lastCursorSent < QU) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), QU)));
                  this.lastCursorSent = UU;
                  const uU = this.view.state.selection.main;
                  zU.gameBridge.send("sendCodeCollab", {
                    ou: iU.d.Cursor,
                    Wu: pU,
                    vu: uU.anchor,
                    iu: uU.head
                  })
                }
                destroy() {
                  this.destroyed = !0, SU.h.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, EU.c)({
              startVersion: UU,
              clientID: uU
            }), nU]
          }(du, Au, NU.docKey, NU.httpConfig, (UU => {
            var uU;
            null === (uU = Wu.current) || void 0 === uU || uU.call(Wu, UU)
          }), WU));
          const UU = function(UU, uU) {
            const FU = (0, iU.t)(UU);
            return {
              extensions: [TU],
              connect(UU) {
                if (uU) {
                  const FU = uU.map((UU => XU.of({
                    playerId: UU.playerId,
                    playerName: UU.playerName,
                    colour: UU.colour,
                    anchor: UU.anchor,
                    head: UU.head,
                    lastMoved: Date.now()
                  })));
                  FU.length > 0 && UU.dispatch({
                    effects: FU
                  })
                }
                const tU = SU.h.subscribe("codeCollab", (uU => {
                    if (uU.docKey === FU)
                      if (uU.type === iU.f.RemoteCursor) UU.dispatch({
                        effects: XU.of({
                          playerId: uU.playerId,
                          playerName: uU.playerName,
                          colour: uU.colour,
                          anchor: uU.anchor,
                          head: uU.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (uU.type === iU.f.Presence) {
                      const FU = JSON.parse(uU.peers),
                        tU = new Set(FU.map((UU => UU.playerId))),
                        aU = UU.state.field(TU),
                        gU = [];
                      for (const [UU] of aU.cursors) tU.has(UU) || gU.push(RU.of(UU));
                      gU.length > 0 && UU.dispatch({
                        effects: gU
                      })
                    }
                  })),
                  aU = setInterval((() => {
                    UU.dom.isConnected ? UU.dispatch({
                      effects: fU.of(Date.now())
                    }) : clearInterval(aU)
                  }), MU);
                return () => {
                  SU.h.unsubscribe(tU), clearInterval(aU)
                }
              }
            }
          }(NU.docKey, NU.existingCursors);
          nU.push(...UU.extensions), Cu.current = UU.connect
        } else Cu.current = null;
        return nU
      }), [uU, nu, lU, du, Au, yu, YU, DU, Uu, WU, gu, pu]);
      if (!nu || !HU && !DU) return (0, cu.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, cu.jsx)(qU.d, {})
      });
      const Zu = DU ? `plugin-${DU}-${null!==Uu&&void 0!==Uu?Uu:"index.ts"}` : HU ? `collab-${HU.clientID}` : `local-${uU}`;
      return (0, cu.jsx)(gU.s, {
        value: DU ? null !== Fu && void 0 !== Fu ? Fu : "" : FU,
        onChange: nU,
        extensions: Su,
        className: "CodeEditorContent",
        theme: OU ? eu : "dark",
        editable: WU && !DU,
        basicSetup: Hu,
        onCreateEditor: UU => {
          var uU;
          Ku.current = UU, Lu.current = null !== (uU = null === HU || void 0 === HU ? void 0 : HU.clientID) && void 0 !== uU ? uU : null, Ju(UU), qu.current && qu.current(), Cu.current && (qu.current = Cu.current(UU))
        }
      }, Zu)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);