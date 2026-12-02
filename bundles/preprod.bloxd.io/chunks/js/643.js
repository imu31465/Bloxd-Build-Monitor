export const id = 643;
export const ids = [643];
export const modules = {
  55779: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => co
    });
    var qU = yU(55781),
      RU = yU(55809),
      DU = yU(55817),
      VU = yU(68),
      kU = yU(76),
      MU = yU(55827),
      ZU = yU(55833),
      nU = yU(6261),
      TU = yU(55836),
      hU = yU(2306),
      PU = yU(55842),
      pU = yU(55863),
      mU = yU.n(pU),
      CU = yU(55822),
      wU = yU(55824),
      KU = yU(1812),
      FU = yU(39716),
      eU = yU(1493),
      lU = yU(3756),
      sU = yU(38756),
      rU = yU(1793),
      aU = yU(734),
      OU = yU(1502),
      JU = yU(55916),
      GU = yU(55785),
      YU = yU(55788),
      QU = yU(2335),
      AU = yU(2895),
      HU = yU(28),
      bU = yU(1377);
    const xU = 1e4,
      NU = 250,
      zU = 250;
    var vU = yU(55802);
    const tU = 50,
      gU = 100;
    const LU = 2e3,
      IU = GU.F.define(),
      BU = GU.F.define(),
      jU = GU.F.define();
    class SU extends YU.n {
      constructor(UU, oU, yU) {
        super(), this.colour = UU, this.playerName = oU, this.showName = yU
      }
      toDOM() {
        const UU = document.createElement("span");
        UU.className = "cm-remote-cursor-wrapper", UU.style.borderLeftColor = this.colour;
        const oU = document.createElement("span");
        if (oU.className = "cm-remote-cursor", oU.style.borderLeftColor = this.colour, UU.appendChild(oU), this.showName) {
          const oU = document.createElement("span");
          oU.className = "cm-remote-cursor-name", oU.style.backgroundColor = this.colour, oU.textContent = this.playerName, UU.appendChild(oU)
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

    function dU(UU, oU) {
      const yU = [],
        qU = [];
      for (const [, VU] of UU) {
        const UU = oU - VU.lastMoved < LU;
        if (yU.push({
            pos: VU.head,
            decoration: YU.b.widget({
              widget: new SU(VU.colour, VU.playerName, UU),
              side: 1
            })
          }), VU.anchor !== VU.head) {
          const UU = Math.min(VU.anchor, VU.head),
            oU = Math.max(VU.anchor, VU.head);
          qU.push({
            from: UU,
            to: oU,
            decoration: YU.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${VU.colour}33`
              }
            })
          })
        }
      }
      const RU = new GU.w,
        DU = [];
      for (const VU of yU) DU.push({
        bias: 1,
        deco: VU.decoration,
        from: VU.pos,
        to: VU.pos
      });
      for (const VU of qU) DU.push({
        bias: 0,
        deco: VU.decoration,
        from: VU.from,
        to: VU.to
      });
      DU.sort(((UU, oU) => UU.from - oU.from || UU.deco.startSide - oU.deco.startSide || UU.bias - oU.bias));
      for (const VU of DU) RU.add(VU.from, VU.to, VU.deco);
      return RU.finish()
    }
    const uU = GU.G.define({
      create: () => ({
        cursors: new Map,
        bo: YU.b.none
      }),
      update(UU, oU) {
        let yU = UU.cursors,
          qU = !1;
        if (oU.docChanged) {
          const UU = new Map;
          for (const [qU, RU] of yU) UU.set(qU, {
            ...RU,
            anchor: oU.changes.mapPos(RU.anchor, 1),
            head: oU.changes.mapPos(RU.head, 1)
          });
          yU = UU, qU = !0
        }
        for (const RU of oU.effects)
          if (RU.is(IU)) {
            if (!Number.isInteger(RU.value.anchor) || !Number.isInteger(RU.value.head)) {
              console.warn(`Code Editor: ignored player ${RU.value.playerId}'s cursor at ${RU.value.anchor}-${RU.value.head}`);
              continue
            }
            const DU = oU.state.doc.length,
              VU = {
                ...RU.value,
                anchor: Math.min(RU.value.anchor, DU),
                head: Math.min(RU.value.head, DU)
              };
            yU === UU.cursors && (yU = new Map(yU)), yU.set(VU.playerId, VU), qU = !0
          } else RU.is(BU) ? yU.has(RU.value) && (yU === UU.cursors && (yU = new Map(yU)), yU.delete(RU.value), qU = !0) : RU.is(jU) && (qU = !0);
        return qU ? {
          cursors: yU,
          bo: dU(yU, Date.now())
        } : UU
      },
      provide: UU => YU.g.bo.from(UU, (UU => UU.bo))
    });
    const XU = GU.F.define(),
      EU = YU.b.mark({
        class: "CodeInsertFlash"
      }),
      WU = GU.G.define({
        create: () => YU.b.none,
        update(UU, oU) {
          let yU = UU.map(oU.changes);
          for (const qU of oU.effects) qU.is(XU) && (yU = qU.value ? YU.b.set(EU.range(qU.value.from, qU.value.to)) : YU.b.none);
          return yU
        },
        provide: UU => YU.g.bo.from(UU)
      }),
      cU = GU.G.define({
        create: () => !1,
        update: (UU, oU) => UU || void 0 !== oU.annotation(GU.J.userEvent) && !oU.annotation(GU.J.remote)
      }),
      iU = [WU, cU];

    function fU(UU) {
      return UU.field(cU)
    }
    const Uo = 3e4;

    function oo(UU, oU) {
      const yU = (0, VU.useRef)(null);
      (0, VU.useEffect)((() => {
        var UU;
        (null === (UU = yU.current) || void 0 === UU ? void 0 : UU.path) !== oU && (yU.current = null)
      }), [oU]);
      const qU = UU => {
        var qU;
        const RU = yU.current;
        if (null === UU || void 0 === UU || !UU.dom.isConnected || !RU || RU.path !== oU) return;
        yU.current = null;
        const {
          TT: VU
        } = RU;
        if (VU && null !== VU.text && performance.now() - VU.at < Uo) {
          const oU = function(UU, oU) {
            if (UU === oU) return null;
            const yU = Math.min(UU.length, oU.length);
            let qU = 0;
            for (; qU < yU && UU[qU] === oU[qU];) qU++;
            let RU = 0;
            for (; RU < yU - qU && UU[UU.length - 1 - RU] === oU[oU.length - 1 - RU];) RU++;
            return {
              from: qU,
              to: UU.length - RU,
              insert: oU.slice(qU, oU.length - RU)
            }
          }(UU.state.doc.toString(), VU.text);
          null !== oU && UU.dispatch({
            changes: oU,
            userEvent: VU.placed ? "input" : void 0
          })
        }
        const {
          doc: kU
        } = UU.state, MU = kU.line(Math.min(Math.max(RU.line, 1), kU.lines)), ZU = MU.from + Math.min(null !== (qU = RU.column) && void 0 !== qU ? qU : 0, MU.length);
        UU.dispatch({
          selection: {
            anchor: ZU
          },
          effects: DU.b.scrollIntoView(ZU, {
            y: "center"
          }),
          userEvent: null !== VU && void 0 !== VU && VU.placed ? "select" : void 0
        }), !1 !== (null === VU || void 0 === VU ? void 0 : VU.focused) && UU.focus()
      };
      return (0, rU.i)("CodeEditorGoToLine", (oU => {
        yU.current = oU, qU(UU.current)
      })), (0, rU.i)("CodeEditorKeepEdits", (() => {
        const qU = UU.current;
        if (null === qU || !qU.dom.isConnected || null === oU) return;
        const {
          doc: RU,
          selection: DU
        } = qU.state, {
          head: VU
        } = DU.main, kU = RU.lineAt(VU), MU = {
          text: (0, JU.j)(qU.state).length > 0 ? RU.toString() : null,
          at: performance.now(),
          focused: qU.hasFocus,
          placed: fU(qU.state)
        };
        yU.current = {
          path: oU,
          line: kU.number,
          column: VU - kU.from,
          TT: MU
        }
      })), UU => {
        var RU;
        const DU = yU.current;
        !1 === (null === DU || void 0 === DU || null === (RU = DU.TT) || void 0 === RU ? void 0 : RU.focused) && DU.path === oU || UU.focus(), qU(UU)
      }
    }
    var yo = yU(5667),
      qo = yU(1440);

    function Ro(UU, oU) {
      const {
        t: yU
      } = (0, qo.J)();
      (0, rU.i)("CodeEditorInsertText", (qU => {
        let {
          text: RU,
          focus: DU
        } = qU;
        const VU = UU.current,
          kU = null !== VU && void 0 !== VU && VU.dom.isConnected ? function(UU, oU) {
            if (!fU(UU)) return null;
            const {
              from: yU,
              to: qU
            } = UU.selection.main, RU = yU + oU.length;
            return {
              changes: {
                from: yU,
                to: qU,
                insert: oU
              },
              selection: {
                anchor: RU
              },
              effects: [YU.g.scrollIntoView(RU, {
                y: "center"
              }), XU.of({
                from: yU,
                to: RU
              })],
              userEvent: "input"
            }
          }(VU.state, RU) : null;
        null !== VU && null !== kU ? (VU.dispatch(kU), DU && VU.focus(), setTimeout((() => {
          VU.dom.isConnected && VU.dispatch({
            effects: XU.of(null)
          })
        }), 1500)) : (0, yo.b)(RU).then((() => {
          oU({
            message: yU("codeEditorWorld:pickCopied", {
              coords: RU
            }),
            type: "success"
          })
        }), (UU => {
          console.error("Pick could not copy the coordinates", UU), oU({
            message: yU("codeEditorWorld:pickPlaceCursor", {
              coords: RU
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Do = yU(55807);
    const Vo = "#e45649",
      ko = "#383a42",
      Mo = "#696c77",
      Zo = "#986801",
      no = "#e5e5e6",
      To = "#fafafa",
      ho = "#eaeaeb",
      Po = "#526fff",
      po = YU.g.theme({
        "&": {
          color: ko,
          backgroundColor: To
        },
        ".cm-content": {
          caretColor: Po
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Po
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: ko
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
          backgroundColor: To,
          color: Mo,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: no
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: ho
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: ho,
          borderBottomColor: ho
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: no,
            color: ko
          }
        }
      }, {
        dark: !1
      }),
      mo = vU.d.define([{
        tag: Do.i.keyword,
        color: "#a626a4"
      }, {
        tag: [Do.i.name, Do.i.deleted, Do.i.character, Do.i.propertyName, Do.i.macroName],
        color: Vo
      }, {
        tag: [Do.i.function(Do.i.variableName), Do.i.labelName],
        color: "#4078f2"
      }, {
        tag: [Do.i.color, Do.i.constant(Do.i.name), Do.i.standard(Do.i.name)],
        color: Zo
      }, {
        tag: [Do.i.definition(Do.i.name), Do.i.separator],
        color: ko
      }, {
        tag: [Do.i.typeName, Do.i.className, Do.i.number, Do.i.changed, Do.i.annotation, Do.i.modifier, Do.i.self, Do.i.namespace],
        color: "#c18401"
      }, {
        tag: [Do.i.operator, Do.i.operatorKeyword, Do.i.url, Do.i.escape, Do.i.regexp, Do.i.link, Do.i.special(Do.i.string)],
        color: "#0184bc"
      }, {
        tag: [Do.i.meta, Do.i.comment],
        color: Mo
      }, {
        tag: Do.i.strong,
        fontWeight: "bold"
      }, {
        tag: Do.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: Do.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Do.i.link,
        color: Mo,
        textDecoration: "underline"
      }, {
        tag: Do.i.heading,
        fontWeight: "bold",
        color: Vo
      }, {
        tag: [Do.i.atom, Do.i.bool, Do.i.special(Do.i.variableName)],
        color: Zo
      }, {
        tag: [Do.i.processingInstruction, Do.i.string, Do.i.inserted],
        color: "#50a14f"
      }, {
        tag: Do.i.invalid,
        color: "#000000"
      }]),
      Co = [po, (0, vU.cb)(mo)];
    var wo = yU(39818),
      Ko = yU(55921);
    const Fo = DU.g.define(),
      eo = DU.j.define({
        create: () => !1,
        update(UU, oU) {
          for (const yU of oU.effects) yU.is(Fo) && (UU = yU.value);
          return UU
        }
      }),
      so = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function ro(UU, oU) {
      return [eo, DU.n.fromClass(class {
        constructor(UU) {
          this.view = UU, this.onDown = UU => {
            const oU = UU.target instanceof Element && null !== UU.target.closest(".cm-tooltip");
            0 !== UU.button || oU || this.view.state.field(eo) || this.view.dispatch({
              effects: Fo.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(eo) && this.view.dispatch({
              effects: Fo.of(!1)
            })
          }, UU.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), DU.s.compute(["selection", eo], (yU => function(UU, oU, yU) {
        const qU = UU.selection.main;
        return qU.empty || UU.field(eo) || UU.sliceDoc(qU.from, qU.to).trim().length < 2 ? null : {
          pos: qU.from,
          above: !0,
          create: UU => {
            const qU = document.createElement("div");
            qU.className = "CodeSelectionActions", qU.setAttribute("role", "toolbar"), qU.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: RU,
                label: DU
              }
              of so) {
              if (!yU && "explain" !== RU) continue;
              const VU = document.createElement("button");
              VU.type = "button", VU.textContent = DU, "change" !== RU && (VU.title = Ko.c, VU.dataset.asksAi = "true"), VU.addEventListener("mousedown", (UU => {
                UU.preventDefault()
              })), VU.addEventListener("click", (() => {
                const yU = UU.state.selection.main;
                if (yU.empty) return;
                const qU = {
                  action: RU,
                  path: oU,
                  fromLine: UU.state.doc.lineAt(yU.from).number,
                  toLine: UU.state.doc.lineAt(yU.to > yU.from && UU.state.doc.lineAt(yU.to).from === yU.to ? yU.to - 1 : yU.to).number,
                  text: UU.state.sliceDoc(yU.from, yU.to)
                };
                HU.m.MT("WorldCodeAiSelection", qU), UU.dispatch({
                  selection: {
                    anchor: yU.to
                  }
                })
              })), qU.appendChild(VU)
            }
            return {
              dom: qU
            }
          }
        }
      }(yU, UU, oU)))]
    }

    function ao(UU, oU, yU) {
      const qU = yU || "\n",
        RU = UU.getSourceFile(oU);
      (null === RU || void 0 === RU ? void 0 : RU.text) !== qU && (RU && UU.deleteFile(oU), UU.createFile(oU, qU))
    }
    const Oo = new WeakMap;

    function Jo(UU, oU) {
      let yU;
      const qU = new Map;
      return RU => {
        var DU, VU, kU;
        null === (DU = yU) || void 0 === DU || DU.disconnect(), yU = new Yo;
        const MU = yU.whenVisible,
          ZU = UU.languageService.getCompletionsAtPosition(oU, RU.pos, {}),
          nU = UU.getSourceFile(oU);
        if (!ZU) return {
          from: RU.pos,
          options: []
        };
        let TU = null !== (VU = null === (kU = ZU.optionalReplacementSpan) || void 0 === kU ? void 0 : kU.start) && void 0 !== VU ? VU : RU.pos;
        if (!ZU.optionalReplacementSpan) {
          const UU = RU.state.doc.sliceString(0, RU.pos);
          for (; TU > 0 && /[\w$]/.test(UU[TU - 1]);) TU--
        }
        const hU = ZU.entries.filter((UU => UU.kind !== mU().ScriptElementKind.warning));
        return {
          from: TU,
          options: hU.map((yU => {
            var DU, VU, kU, ZU;
            const hU = null !== (DU = null === (VU = yU.replacementSpan) || void 0 === VU ? void 0 : VU.start) && void 0 !== DU ? DU : TU,
              PU = yU.replacementSpan ? yU.replacementSpan.start + yU.replacementSpan.length : RU.pos,
              pU = null !== (kU = yU.insertText) && void 0 !== kU ? kU : yU.name;
            let CU;
            const wU = () => (CU || UU.getSourceFile(oU) !== nU || (CU = UU.languageService.getCompletionEntryDetails(oU, RU.pos, yU.name, {}, yU.source, {}, yU.data)), CU),
              KU = {
                label: yU.name,
                info: () => {
                  var UU;
                  const oU = mU().displayPartsToString(null === (UU = wU()) || void 0 === UU ? void 0 : UU.documentation);
                  return oU ? document.createTextNode(oU) : null
                },
                apply: UU => {
                  UU.dispatch({
                    changes: {
                      from: hU,
                      to: PU,
                      insert: pU
                    },
                    selection: {
                      anchor: hU + pU.length
                    }
                  })
                }
              };
            return Oo.set(KU, {
              details: wU,
              whenVisible: MU,
              knownType: qU,
              typeKey: `${yU.name}\0${null!==(ZU=yU.source)&&void 0!==ZU?ZU:""}`
            }), KU
          }))
        }
      }
    }
    const Go = {
      position: 80,
      render(UU) {
        const oU = Oo.get(UU);
        if (!oU) return null;
        const yU = document.createElement("span");
        return yU.className = "cm-completionDetail", yU.textContent = oU.knownType.get(oU.typeKey) || "\xa0", oU.whenVisible(yU, (() => {
          const UU = oU.details();
          if (UU) {
            const qU = mU().displayPartsToString(UU.displayParts);
            oU.knownType.set(oU.typeKey, qU), yU.textContent = qU || "\xa0"
          }
        })), yU
      }
    };
    class Yo {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((UU => {
          for (const qU of UU) {
            var oU, yU;
            if (qU.isIntersecting) null === (oU = this.observer) || void 0 === oU || oU.unobserve(qU.target), null === (yU = this.callbacks.get(qU.target)) || void 0 === yU || yU()
          }
        })), this.whenVisible = (UU, oU) => {
          this.observer ? (this.callbacks.set(UU, oU), this.observer.observe(UU)) : oU()
        }
      }
      disconnect() {
        var UU;
        null === (UU = this.observer) || void 0 === UU || UU.disconnect()
      }
    }
    var Qo = yU(1548);
    const Ao = new Set(["(", "{", "[", "<"]),
      Ho = new Set([")", "}", "]", ">"]),
      bo = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function xo(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function yU(UU, oU) {
        let yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const qU = [];
        for (const RU of UU) {
          let UU;
          UU = "punctuation" === RU.kind ? bo.text : "parameterName" === RU.kind ? bo.parameterName : oU, qU.push({
            str: RU.text,
            style: {
              color: UU,
              opacity: yU ? .5 : void 0
            }
          })
        }
        return qU
      }
      const qU = [];
      if (qU.push(...yU(UU.prefixDisplayParts, bo.text)), UU.parameters.length > 0) {
        qU.push("\n");
        for (let RU = 0; RU < UU.parameters.length; RU++) {
          const DU = UU.parameters[RU];
          qU.push("\t"), qU.push(...yU(DU.displayParts, bo.parameter, null !== oU && RU !== oU)), qU.push("\n")
        }
      }
      return qU.push(...yU(UU.suffixDisplayParts, bo.suffix)), UU.documentation && (qU.push("\n\n"), qU.push(...yU(UU.documentation, bo.docs))), qU
    }
    var No = function(UU) {
      return UU[UU.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", UU[UU.DuplicateIdentifier = 2300] = "DuplicateIdentifier", UU
    }(No || {});
    const zo = new Set([No.DuplicateIdentifier]),
      vo = new Set([No.VariableDefinedElsewhere]),
      to = new Set([]),
      go = "/index.js";

    function Lo(UU) {
      return "/" + UU
    }

    function Io(UU) {
      return !!UU && ((0, lU.l)(UU) || (0, lU.j)(UU))
    }

    function Bo(UU, oU, yU) {
      return () => {
        let qU = [...oU.languageService.getSemanticDiagnostics(yU), ...oU.languageService.getSyntacticDiagnostics(yU)];
        return qU = qU.filter((UU => !(0, aU.P)(UU.start) && !(0, aU.P)(UU.length) && !zo.has(UU.code))), UU || (qU = qU.filter((UU => !vo.has(UU.code)))), qU.map((UU => ({
          from: UU.start,
          to: UU.start + UU.length,
          message: "string" === typeof UU.messageText ? UU.messageText : UU.messageText.messageText,
          severity: to.has(UU.code) ? "warning" : "error"
        })))
      }
    }

    function jo(UU) {
      return oU => {
        const yU = document.createElement("div");
        yU.className = "CodeEditorTooltip";
        let qU = !1;
        return queueMicrotask((() => {
          qU || (kU.render((0, Qo.jsx)(hU.c, {
            text: UU
          }), yU), oU.requestMeasure())
        })), {
          dom: yU,
          destroy() {
            qU = !0, queueMicrotask((() => {
              kU.unmountComponentAtNode(yU)
            }))
          }
        }
      }
    }

    function So(UU, oU, yU) {
      return qU => {
        var RU;
        if (!oU) return [];
        const DU = null === (RU = qU.selection.JC[0]) || void 0 === RU ? void 0 : RU.head;
        if (void 0 === DU) return [];
        const VU = UU.languageService.getSignatureHelpItems(yU, DU, {});
        if (!VU || !VU.items.length) return [];
        const kU = VU.applicableSpan.start - VU.items[0].prefixDisplayParts.map((UU => UU.text)).join("").length,
          MU = VU.applicableSpan.start,
          ZU = qU.doc.lineAt(DU),
          nU = ZU.from,
          TU = Math.min(ZU.to, DU);
        let hU, PU;
        return kU < nU ? (hU = nU, PU = TU) : (hU = kU, PU = MU), [{
          pos: hU,
          end: PU,
          above: !1,
          create: jo(xo(VU.items[0], VU.argumentIndex))
        }]
      }
    }

    function uo(UU, oU) {
      return (yU, qU, RU) => {
        const DU = UU.languageService.getQuickInfoAtPosition(oU, qU);
        if (!DU) return [];
        const VU = DU.textSpan.start,
          kU = DU.textSpan.start + DU.textSpan.length;
        if (qU < VU || qU >= kU) return [];
        if (DU.kind === mU().ScriptElementKind.memberFunctionElement || DU.kind === mU().ScriptElementKind.variableElement && "declare" === DU.kindModifiers) {
          const UU = DU.displayParts.findIndex((UU => "space" === UU.kind)); - 1 !== UU && (DU.displayParts = DU.displayParts.slice(UU));
          const oU = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            yU = DU.displayParts.findIndex((UU => "punctuation" === UU.kind && "(" === UU.text)); - 1 !== yU && (oU.prefixDisplayParts = DU.displayParts.slice(0, yU + 1), DU.displayParts = DU.displayParts.slice(yU + 1));
          const qU = DU.displayParts.findLastIndex((UU => "punctuation" === UU.kind && ")" === UU.text)); - 1 !== qU && (oU.suffixDisplayParts = DU.displayParts.slice(qU), DU.displayParts = DU.displayParts.slice(0, qU));
          let RU = 0,
            MU = [];
          for (const VU of DU.displayParts)
            if (Ao.has(VU.text) ? RU++ : Ho.has(VU.text) && RU--, "lineBreak" !== VU.kind) {
              if ("space" === VU.kind) {
                if (0 === MU.length) continue;
                MU.push({
                  kind: "space",
                  text: " "
                })
              } else MU.push(VU);
              0 === RU && "," === VU.text && (oU.parameters.push({
                displayParts: MU
              }), MU = [])
            } return MU.length > 0 && oU.parameters.push({
            displayParts: MU
          }), oU.documentation = DU.documentation, [{
            pos: VU,
            end: kU,
            above: !0,
            create: jo(xo(oU))
          }]
        }
        const MU = [];
        for (const UU of DU.displayParts) MU.push({
          str: UU.text,
          style: {
            color: bo.text
          }
        });
        if (DU.documentation) {
          MU.push("\n\n");
          for (const UU of DU.documentation) MU.push({
            str: UU.text,
            style: {
              color: bo.docs
            }
          })
        }
        return [{
          pos: VU,
          end: kU,
          above: !0,
          create: jo(MU)
        }]
      }
    }
    const Xo = {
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
      semicolons: mU().SemicolonPreference.Insert
    };
    const Eo = DU.g.define(),
      Wo = {
        lineNumbers: !0,
        tabSize: 4
      };

    function co(UU) {
      let {
        isLobbyCode: oU,
        code: yU,
        onChange: kU,
        canEditCode: hU,
        setTemporaryMessage: pU,
        close: aU,
        showTooltips: SU,
        lightMode: dU,
        collabState: XU,
        onRemoteDocChange: EU,
        files: WU,
        activePath: cU,
        pluginName: fU,
        pluginFile: Uo,
        pluginSource: yo,
        setActiveDocReplacer: qo,
        showAiHints: Do,
        canAiChangeCode: Vo = hU
      } = UU;
      const [ko, Mo] = (0, VU.useState)(null), Zo = null === XU || void 0 === XU ? void 0 : XU.version, no = null === XU || void 0 === XU ? void 0 : XU.clientID, To = (0, VU.useRef)({
        isLobbyCode: oU,
        files: WU,
        code: yU,
        activePath: cU
      }), ho = (0, VU.useRef)(EU);
      ho.current = EU;
      const Po = (0, VU.useRef)(null),
        po = (0, VU.useRef)(XU);
      po.current = XU;
      const mo = (0, VU.useRef)(null),
        Ko = (0, VU.useRef)(null),
        Fo = (0, VU.useRef)(null),
        eo = (0, VU.useRef)(aU);
      eo.current = aU;
      const so = (0, VU.useRef)(yU);
      so.current = yU;
      const Oo = (0, VU.useRef)(yo);
      Oo.current = yo;
      const Yo = function(UU, oU, yU, qU) {
        return yU ? `/plugin-preview/${yU}/${null!==qU&&void 0!==qU?qU:"index.ts"}` : UU ? Lo(null !== oU && void 0 !== oU ? oU : eU.i) : go
      }(oU, cU, fU, Uo);
      (0, VU.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: UU,
            files: oU,
            code: yU,
            activePath: qU
          } = To.current, RU = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: mU().ModuleKind.ESNext,
            moduleResolution: mU().ModuleResolutionKind.Bundler,
            target: mU().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(FU.e).map((UU => [UU.specifier, [UU.typesVfsPath]])))
            }
          }, DU = new Map, VU = [];
          if (UU) {
            const UU = null !== oU && void 0 !== oU ? oU : {
              [eU.i]: yU || "\n"
            };
            for (const [oU, yU] of Object.entries(UU)) {
              const UU = Lo(oU);
              DU.set(UU, yU || "\n"), VU.push(UU)
            }
            const RU = Lo(null !== qU && void 0 !== qU ? qU : eU.i);
            DU.has(RU) ? DU.set(RU, yU || "\n") : (DU.set(RU, yU || "\n"), VU.push(RU)), DU.set("/node_modules/@bloxd/index.d.ts", nU.default), VU.push("/node_modules/@bloxd/index.d.ts");
            for (const oU of Object.values(FU.e)) {
              DU.set(oU.typesVfsPath, oU.types), VU.push(oU.typesVfsPath);
              for (const [UU, yU] of Object.entries(oU.files)) {
                const qU = `/plugin-preview/${oU.name}/${UU}`;
                DU.set(qU, yU || "\n"), VU.push(qU)
              }
            }
          } else DU.set(go, yU || "\n"), VU.push(go);
          DU.set("/globals.d.ts", UU ? ZU.c : MU.e), DU.set("/lib.d.ts", TU.c), VU.push("/globals.d.ts", "/lib.d.ts");
          const kU = PU.e(DU),
            hU = PU.i(kU, VU, mU(), RU);
          Mo({
            GT: hU,
            fsMap: DU
          })
        }()
      }), []), (0, VU.useEffect)((() => {
        var UU, qU;
        if (!ko || !oU) return;
        const {
          GT: RU,
          fsMap: DU
        } = ko;
        if (function(UU, oU, yU) {
            const qU = new Set;
            for (const [RU, DU] of Object.entries(yU)) {
              const yU = Lo(RU);
              qU.add(yU);
              const VU = DU || "\n";
              oU.get(yU) !== VU && (oU.set(yU, VU), ao(UU, yU, VU))
            }
            for (const RU of [...oU.keys()]) "/globals.d.ts" === RU || "/lib.d.ts" === RU || RU.startsWith("/node_modules/") || RU.startsWith("/plugin-preview/") || qU.has(RU) || (oU.delete(RU), UU.getSourceFile(RU) && UU.deleteFile(RU))
          }(RU, DU, null !== WU && void 0 !== WU ? WU : {
            [eU.i]: yU || "\n"
          }), fU) return void ao(RU, Yo, yo || "\n");
        const VU = null !== (UU = null === (qU = Po.current) || void 0 === qU ? void 0 : qU.state.doc.toString()) && void 0 !== UU ? UU : yU;
        ao(RU, Yo, VU || "\n")
      }), [WU, cU, ko, fU, yo, Yo, yU, oU]), (0, VU.useEffect)((() => {
        if (!ko) return;
        const {
          GT: UU
        } = ko;
        ao(UU, Yo, (fU ? yo : yU) || "\n")
      }), [yU, fU, yo, Yo, ko]), (0, VU.useEffect)((() => () => {
        Ko.current && (Ko.current(), Ko.current = null)
      }), []), (0, VU.useEffect)((() => (qo(((UU, oU) => {
        if (fU) return !1;
        const yU = Po.current,
          qU = po.current,
          RU = qU ? (0, lU.s)(qU.docKey) : null;
        if (!yU || !qU || mo.current !== qU.clientID || UU !== RU) return !1;
        const DU = yU.state.doc.toString();
        return DU !== oU && yU.dispatch({
          changes: {
            from: 0,
            to: DU.length,
            insert: oU
          }
        }), !0
      })), () => {
        Po.current = null, mo.current = null, qo(null)
      })), [qo, fU]);
      const Ao = oU ? fU ? null : null !== cU && void 0 !== cU ? cU : eU.i : wo.c,
        Ho = oo(Po, Ao);
      Ro(Po, pU), (0, rU.i)("FormatCode", (() => {
        if (!ko || !Po.current || fU) return;
        const {
          GT: UU,
          fsMap: yU
        } = ko, qU = UU.getSourceFile(Yo).getFullText();
        let RU = 0;
        if (oU && WU)
          for (const [oU, kU] of Object.entries(WU)) oU !== (null !== cU && void 0 !== cU ? cU : eU.i) && (RU += kU.length);
        const DU = function(UU, oU, yU, qU, RU) {
          const DU = UU.languageService.getFormattingEditsForDocument(qU, Xo);
          if (!DU.length) return OU.d.error("Code is already formatted.");
          DU.sort(((UU, oU) => oU.span.start - UU.span.start));
          let VU = UU.getSourceFile(qU).getFullText();
          for (const kU of DU) VU = VU.slice(0, kU.span.start) + kU.Nn + VU.slice(kU.span.start + kU.span.length);
          return VU !== (yU ? (0, sU.o)(VU, RU) : (0, sU.l)(VU)) ? OU.d.error("Formatting the code will go beyond the character limit.") : OU.d.value(VU)
        }(UU, 0, oU, Yo, RU);
        if (DU.isError()) return void pU({
          message: DU.asError().message,
          type: "warning"
        });
        const VU = DU.getValue();
        VU && (Po.current.dispatch({
          changes: {
            from: 0,
            to: qU.length,
            insert: VU
          },
          selection: {
            anchor: VU.length
          }
        }), ao(UU, Yo, VU), kU(VU))
      }));
      const bo = (0, VU.useMemo)((() => {
        if (!ko) return [];
        const {
          GT: UU,
          fsMap: yU
        } = ko;
        ! function(UU, oU, yU, qU) {
          if (UU.getSourceFile(yU)) return;
          const RU = qU || "\n";
          oU.set(yU, RU), UU.createFile(yU, RU)
        }(UU, yU, Yo, (fU ? Oo.current : so.current) || "\n");
        const VU = oU && Io(fU ? null !== Uo && void 0 !== Uo ? Uo : "index.ts" : cU),
          kU = [(0, RU.b)({
            jsx: !1,
            typescript: VU
          }), DU.c.highest(DU.b.domEventHandlers({
            keydown: UU => "Escape" === UU.key ? (eo.current(), UU.stopPropagation(), !0) : (UU.stopPropagation(), !1)
          })), (0, qU.c)({
            override: [Jo(UU, Yo)],
            addToOptions: [Go]
          }), YU.l.fromClass(class {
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
                (0, vU.db)(this.view.state, UU) || (0, vU.I)(this.view, UU, tU) || this.scheduleParse()
              }), gU))
            }
          }), ...iU, DU.b.lineWrapping, DU.j.define({
            create: So(UU, SU, Yo),
            update(oU, yU) {
              const qU = yU.effects.some((UU => UU.is(Eo)));
              return yU.docChanged || yU.selection || qU ? (ao(UU, Yo, yU.state.doc.toString()), So(UU, SU, Yo)(yU.state)) : oU
            },
            provide: UU => DU.s.computeN([UU], (oU => oU.field(UU)))
          }), (0, DU.r)(uo(UU, Yo)), (0, wU.d)(Bo(oU, UU, Yo)), DU.n.fromClass(class {
            constructor(UU) {
              this.view = UU, this.searchPanel = null
            }
            update(UU) {
              const oU = UU.view.dom.querySelector(".cm-search");
              if (oU !== this.searchPanel) {
                if (this.searchPanel = oU, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (UU => {
                  "Escape" === UU.key && (0, CU.c)(this.view), UU.stopPropagation()
                }))
              }
            }
          })];
        Do && !fU && kU.push(ro(oU ? null !== cU && void 0 !== cU ? cU : eU.i : wo.c, Vo));
        const MU = po.current;
        if (MU && !fU) {
          kU.push(... function(UU, oU, yU, qU, RU) {
            let DU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const VU = (0, lU.s)(yU),
              kU = YU.l.fromClass(class {
                constructor(UU) {
                  this.view = UU, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = HU.m.subscribe("codeCollab", (UU => {
                    UU.docKey === VU && UU.type === lU.f.Updates && (UU.updates ? this.applyUpdates(UU.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(UU) {
                  const oU = JSON.parse(UU).map((UU => ({
                    clientID: UU.clientID,
                    changes: GU.ChangeSet.fromJSON(UU.changes)
                  })));
                  oU.length > 0 && (this.view.dispatch((0, JU.g)(this.view.state, oU)), RU && RU(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(UU) {
                  DU && (UU.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const UU = (0, JU.j)(this.view.state);
                  if (this.pushing || !UU.length) return;
                  const oU = Date.now() - this.lastPushTime;
                  if (oU < zU) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), zU - oU)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), xU);
                  const yU = (0, JU.d)(this.view.state),
                    RU = UU.map((UU => ({
                      clientID: UU.clientID,
                      changes: UU.changes.toJSON()
                    }))),
                    DU = JSON.stringify(RU);
                  DU.length <= lU.h ? QU.gameBridge.send("sendCodeCollab", {
                    JR: lU.d.Push,
                    GR: VU,
                    YR: yU,
                    HR: DU
                  }) : (0, bU.postJsonWithMetricsCookiesAndJsonResponse)(`${qU.gsUrl}/code/collab-push`, AU.l["collab-push"].toBuffer({
                    gameNameWithVariation: qU.gameNameWithVariation,
                    lobbyName: qU.lobbyName,
                    docKey: VU,
                    version: yU,
                    updates: DU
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
                  const UU = (0, JU.d)(this.view.state);
                  (0, bU.postJsonWithMetricsCookiesAndJsonResponse)(`${qU.gsUrl}/code/collab-pull`, AU.l["collab-pull"].toBuffer({
                    gameNameWithVariation: qU.gameNameWithVariation,
                    lobbyName: qU.lobbyName,
                    docKey: VU,
                    fromVersion: UU
                  }), {
                    retries: 1
                  }).then((UU => {
                    this.destroyed || (UU.fullDoc ? HU.m.MT("codeCollabRejoin", {
                      docKey: VU,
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
                  if (UU - this.lastCursorSent < NU) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), NU)));
                  this.lastCursorSent = UU;
                  const oU = this.view.state.selection.main;
                  QU.gameBridge.send("sendCodeCollab", {
                    JR: lU.d.Cursor,
                    GR: VU,
                    zR: oU.anchor,
                    vR: oU.head
                  })
                }
                destroy() {
                  this.destroyed = !0, HU.m.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, JU.c)({
              startVersion: UU,
              clientID: oU
            }), kU]
          }(Zo, no, MU.docKey, MU.httpConfig, (UU => {
            var oU;
            null === (oU = ho.current) || void 0 === oU || oU.call(ho, UU)
          }), hU));
          const UU = function(UU, oU) {
            const yU = (0, lU.s)(UU);
            return {
              extensions: [uU],
              connect(UU) {
                if (oU) {
                  const yU = oU.map((UU => IU.of({
                    playerId: UU.playerId,
                    playerName: UU.playerName,
                    colour: UU.colour,
                    anchor: UU.anchor,
                    head: UU.head,
                    lastMoved: Date.now()
                  })));
                  yU.length > 0 && UU.dispatch({
                    effects: yU
                  })
                }
                const qU = HU.m.subscribe("codeCollab", (oU => {
                    if (oU.docKey === yU)
                      if (oU.type === lU.f.RemoteCursor) UU.dispatch({
                        effects: IU.of({
                          playerId: oU.playerId,
                          playerName: oU.playerName,
                          colour: oU.colour,
                          anchor: oU.anchor,
                          head: oU.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (oU.type === lU.f.Presence) {
                      const yU = JSON.parse(oU.peers),
                        qU = new Set(yU.map((UU => UU.playerId))),
                        RU = UU.state.field(uU),
                        DU = [];
                      for (const [UU] of RU.cursors) qU.has(UU) || DU.push(BU.of(UU));
                      DU.length > 0 && UU.dispatch({
                        effects: DU
                      })
                    }
                  })),
                  RU = setInterval((() => {
                    UU.dom.isConnected ? UU.dispatch({
                      effects: jU.of(Date.now())
                    }) : clearInterval(RU)
                  }), LU);
                return () => {
                  HU.m.unsubscribe(qU), clearInterval(RU)
                }
              }
            }
          }(MU.docKey, MU.existingCursors);
          kU.push(...UU.extensions), Fo.current = UU.connect
        } else Fo.current = null;
        return kU
      }), [oU, ko, SU, Zo, no, Yo, cU, fU, Uo, hU, Do, Vo]);
      if (!ko || !XU && !fU) return (0, Qo.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, Qo.jsx)(KU.b, {})
      });
      const xo = fU ? `plugin-${fU}-${null!==Uo&&void 0!==Uo?Uo:"index.ts"}` : XU ? `collab-${XU.clientID}` : `local-${oU}`;
      return (0, Qo.jsx)(DU.o, {
        value: fU ? null !== yo && void 0 !== yo ? yo : "" : yU,
        onChange: kU,
        extensions: bo,
        className: "CodeEditorContent",
        theme: dU ? Co : "dark",
        editable: hU && !fU,
        basicSetup: Wo,
        onCreateEditor: UU => {
          var oU;
          Po.current = UU, mo.current = null !== (oU = null === XU || void 0 === XU ? void 0 : XU.clientID) && void 0 !== oU ? oU : null, Ho(UU), Ko.current && Ko.current(), Fo.current && (Ko.current = Fo.current(UU))
        }
      }, xo)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);