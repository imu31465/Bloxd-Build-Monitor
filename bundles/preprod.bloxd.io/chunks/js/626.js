export const id = 626;
export const ids = [626];
export const modules = {
  54698: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => uj
    });
    var HF = pF(54707),
      oF = pF(54757),
      vF = pF(54763),
      WF = pF(51),
      tF = pF(68),
      KF = pF(54785),
      zF = pF(54787),
      CF = pF(6037),
      qF = pF(54792),
      gF = pF(2200),
      iF = pF(54800),
      lF = pF(54815),
      sF = pF.n(lF),
      ZF = pF(54769),
      yF = pF(54776),
      JF = pF(1545),
      RF = pF(39148),
      DF = pF(1371),
      hF = pF(3546),
      bF = pF(38399),
      OF = pF(1659),
      YF = pF(654),
      XF = pF(1380),
      QF = pF(54856),
      mF = pF(54709),
      IF = pF(54715),
      MF = pF(2223),
      TF = pF(2614),
      LF = pF(23),
      xF = pF(1252);
    const fF = 1e4,
      aF = 250,
      VF = 250;
    var EF = pF(54734);
    const dF = 50,
      nF = 100;
    const BF = 2e3,
      AF = mF.D.define(),
      UF = mF.D.define(),
      eF = mF.D.define();
    class GF extends IF.t {
      constructor(FF, jF, pF) {
        super(), this.colour = FF, this.playerName = jF, this.showName = pF
      }
      toDOM() {
        const FF = document.createElement("span");
        FF.className = "cm-remote-cursor-wrapper", FF.style.borderLeftColor = this.colour;
        const jF = document.createElement("span");
        if (jF.className = "cm-remote-cursor", jF.style.borderLeftColor = this.colour, FF.appendChild(jF), this.showName) {
          const jF = document.createElement("span");
          jF.className = "cm-remote-cursor-name", jF.style.backgroundColor = this.colour, jF.textContent = this.playerName, FF.appendChild(jF)
        }
        return FF
      }
      eq(FF) {
        return this.colour === FF.colour && this.playerName === FF.playerName && this.showName === FF.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function SF(FF, jF) {
      const pF = [],
        HF = [];
      for (const [, WF] of FF) {
        const FF = jF - WF.lastMoved < BF;
        if (pF.push({
            pos: WF.head,
            decoration: IF.e.widget({
              widget: new GF(WF.colour, WF.playerName, FF),
              side: 1
            })
          }), WF.anchor !== WF.head) {
          const FF = Math.min(WF.anchor, WF.head),
            jF = Math.max(WF.anchor, WF.head);
          HF.push({
            from: FF,
            to: jF,
            decoration: IF.e.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${WF.colour}33`
              }
            })
          })
        }
      }
      const oF = new mF.w,
        vF = [];
      for (const WF of pF) vF.push({
        bias: 1,
        deco: WF.decoration,
        from: WF.pos,
        to: WF.pos
      });
      for (const WF of HF) vF.push({
        bias: 0,
        deco: WF.decoration,
        from: WF.from,
        to: WF.to
      });
      vF.sort(((FF, jF) => FF.from - jF.from || FF.deco.startSide - jF.deco.startSide || FF.bias - jF.bias));
      for (const WF of vF) oF.add(WF.from, WF.to, WF.deco);
      return oF.finish()
    }
    const wF = mF.H.define({
      create: () => ({
        cursors: new Map,
        hj: IF.e.none
      }),
      update(FF, jF) {
        let pF = FF.cursors,
          HF = !1;
        if (jF.docChanged) {
          const FF = new Map;
          for (const [HF, oF] of pF) FF.set(HF, {
            ...oF,
            anchor: jF.changes.mapPos(oF.anchor, 1),
            head: jF.changes.mapPos(oF.head, 1)
          });
          pF = FF, HF = !0
        }
        for (const oF of jF.effects)
          if (oF.is(AF)) {
            if (!Number.isInteger(oF.value.anchor) || !Number.isInteger(oF.value.head)) {
              console.warn(`Code Editor: ignored player ${oF.value.playerId}'s cursor at ${oF.value.anchor}-${oF.value.head}`);
              continue
            }
            const vF = jF.state.doc.length,
              WF = {
                ...oF.value,
                anchor: Math.min(oF.value.anchor, vF),
                head: Math.min(oF.value.head, vF)
              };
            pF === FF.cursors && (pF = new Map(pF)), pF.set(WF.playerId, WF), HF = !0
          } else oF.is(UF) ? pF.has(oF.value) && (pF === FF.cursors && (pF = new Map(pF)), pF.delete(oF.value), HF = !0) : oF.is(eF) && (HF = !0);
        return HF ? {
          cursors: pF,
          hj: SF(pF, Date.now())
        } : FF
      },
      provide: FF => IF.j.hj.from(FF, (FF => FF.hj))
    });
    const cF = mF.D.define(),
      uF = IF.e.mark({
        class: "CodeInsertFlash"
      }),
      rF = mF.H.define({
        create: () => IF.e.none,
        update(FF, jF) {
          let pF = FF.map(jF.changes);
          for (const HF of jF.effects) HF.is(cF) && (pF = HF.value ? IF.e.set(uF.range(HF.value.from, HF.value.to)) : IF.e.none);
          return pF
        },
        provide: FF => IF.j.hj.from(FF)
      }),
      kF = mF.H.define({
        create: () => !1,
        update: (FF, jF) => FF || void 0 !== jF.annotation(mF.N.userEvent) && !jF.annotation(mF.N.remote)
      }),
      PF = [rF, kF];

    function NF(FF) {
      return FF.field(kF)
    }
    const Fj = 3e4;

    function jj(FF, jF) {
      const pF = (0, WF.useRef)(null);
      (0, WF.useEffect)((() => {
        var FF;
        (null === (FF = pF.current) || void 0 === FF ? void 0 : FF.path) !== jF && (pF.current = null)
      }), [jF]);
      const HF = FF => {
        var HF;
        const oF = pF.current;
        if (null === FF || void 0 === FF || !FF.dom.isConnected || !oF || oF.path !== jF) return;
        pF.current = null;
        const {
          Wq: WF
        } = oF;
        if (WF && null !== WF.text && performance.now() - WF.at < Fj) {
          const jF = function(FF, jF) {
            if (FF === jF) return null;
            const pF = Math.min(FF.length, jF.length);
            let HF = 0;
            for (; HF < pF && FF[HF] === jF[HF];) HF++;
            let oF = 0;
            for (; oF < pF - HF && FF[FF.length - 1 - oF] === jF[jF.length - 1 - oF];) oF++;
            return {
              from: HF,
              to: FF.length - oF,
              insert: jF.slice(HF, jF.length - oF)
            }
          }(FF.state.doc.toString(), WF.text);
          null !== jF && FF.dispatch({
            changes: jF,
            userEvent: WF.placed ? "input" : void 0
          })
        }
        const {
          doc: tF
        } = FF.state, KF = tF.line(Math.min(Math.max(oF.line, 1), tF.lines)), zF = KF.from + Math.min(null !== (HF = oF.column) && void 0 !== HF ? HF : 0, KF.length);
        FF.dispatch({
          selection: {
            anchor: zF
          },
          effects: vF.d.scrollIntoView(zF, {
            y: "center"
          }),
          userEvent: null !== WF && void 0 !== WF && WF.placed ? "select" : void 0
        }), !1 !== (null === WF || void 0 === WF ? void 0 : WF.focused) && FF.focus()
      };
      return (0, OF.h)("CodeEditorGoToLine", (jF => {
        pF.current = jF, HF(FF.current)
      })), (0, OF.h)("CodeEditorKeepEdits", (() => {
        const HF = FF.current;
        if (null === HF || !HF.dom.isConnected || null === jF) return;
        const {
          doc: oF,
          selection: vF
        } = HF.state, {
          head: WF
        } = vF.main, tF = oF.lineAt(WF), KF = {
          text: (0, QF.m)(HF.state).length > 0 ? oF.toString() : null,
          at: performance.now(),
          focused: HF.hasFocus,
          placed: NF(HF.state)
        };
        pF.current = {
          path: jF,
          line: tF.number,
          column: WF - tF.from,
          Wq: KF
        }
      })), FF => {
        var oF;
        const vF = pF.current;
        !1 === (null === vF || void 0 === vF || null === (oF = vF.Wq) || void 0 === oF ? void 0 : oF.focused) && vF.path === jF || FF.focus(), HF(FF)
      }
    }
    var pj = pF(5460),
      Hj = pF(1314);

    function oj(FF, jF) {
      const {
        t: pF
      } = (0, Hj.C)();
      (0, OF.h)("CodeEditorInsertText", (HF => {
        let {
          text: oF,
          focus: vF
        } = HF;
        const WF = FF.current,
          tF = null !== WF && void 0 !== WF && WF.dom.isConnected ? function(FF, jF) {
            if (!NF(FF)) return null;
            const {
              from: pF,
              to: HF
            } = FF.selection.main, oF = pF + jF.length;
            return {
              changes: {
                from: pF,
                to: HF,
                insert: jF
              },
              selection: {
                anchor: oF
              },
              effects: [IF.j.scrollIntoView(oF, {
                y: "center"
              }), cF.of({
                from: pF,
                to: oF
              })],
              userEvent: "input"
            }
          }(WF.state, oF) : null;
        null !== WF && null !== tF ? (WF.dispatch(tF), vF && WF.focus(), setTimeout((() => {
          WF.dom.isConnected && WF.dispatch({
            effects: cF.of(null)
          })
        }), 1500)) : (0, pj.d)(oF).then((() => {
          jF({
            message: pF("codeEditorWorld:pickCopied", {
              coords: oF
            }),
            type: "success"
          })
        }), (FF => {
          console.error("Pick could not copy the coordinates", FF), jF({
            message: pF("codeEditorWorld:pickPlaceCursor", {
              coords: oF
            }),
            type: "warning"
          })
        }))
      }))
    }
    var vj = pF(54748);
    const Wj = "#e45649",
      tj = "#383a42",
      Kj = "#696c77",
      zj = "#986801",
      Cj = "#e5e5e6",
      qj = "#fafafa",
      gj = "#eaeaeb",
      ij = "#526fff",
      lj = IF.j.theme({
        "&": {
          color: tj,
          backgroundColor: qj
        },
        ".cm-content": {
          caretColor: ij
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: ij
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: tj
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
          backgroundColor: qj,
          color: Kj,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Cj
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: gj
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: gj,
          borderBottomColor: gj
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Cj,
            color: tj
          }
        }
      }, {
        dark: !1
      }),
      sj = EF.c.define([{
        tag: vj.l.keyword,
        color: "#a626a4"
      }, {
        tag: [vj.l.name, vj.l.deleted, vj.l.character, vj.l.propertyName, vj.l.macroName],
        color: Wj
      }, {
        tag: [vj.l.function(vj.l.variableName), vj.l.labelName],
        color: "#4078f2"
      }, {
        tag: [vj.l.color, vj.l.constant(vj.l.name), vj.l.standard(vj.l.name)],
        color: zj
      }, {
        tag: [vj.l.definition(vj.l.name), vj.l.separator],
        color: tj
      }, {
        tag: [vj.l.typeName, vj.l.className, vj.l.number, vj.l.changed, vj.l.annotation, vj.l.modifier, vj.l.self, vj.l.namespace],
        color: "#c18401"
      }, {
        tag: [vj.l.operator, vj.l.operatorKeyword, vj.l.url, vj.l.escape, vj.l.regexp, vj.l.link, vj.l.special(vj.l.string)],
        color: "#0184bc"
      }, {
        tag: [vj.l.meta, vj.l.comment],
        color: Kj
      }, {
        tag: vj.l.strong,
        fontWeight: "bold"
      }, {
        tag: vj.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: vj.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: vj.l.link,
        color: Kj,
        textDecoration: "underline"
      }, {
        tag: vj.l.heading,
        fontWeight: "bold",
        color: Wj
      }, {
        tag: [vj.l.atom, vj.l.bool, vj.l.special(vj.l.variableName)],
        color: zj
      }, {
        tag: [vj.l.processingInstruction, vj.l.string, vj.l.inserted],
        color: "#50a14f"
      }, {
        tag: vj.l.invalid,
        color: "#000000"
      }]),
      Zj = [lj, (0, EF.hb)(sj)];
    var yj = pF(39248),
      Jj = pF(54862);
    const Rj = vF.g.define(),
      Dj = vF.k.define({
        create: () => !1,
        update(FF, jF) {
          for (const pF of jF.effects) pF.is(Rj) && (FF = pF.value);
          return FF
        }
      }),
      hj = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function bj(FF, jF) {
      return [Dj, vF.m.fromClass(class {
        constructor(FF) {
          this.view = FF, this.onDown = FF => {
            const jF = FF.target instanceof Element && null !== FF.target.closest(".cm-tooltip");
            0 !== FF.button || jF || this.view.state.field(Dj) || this.view.dispatch({
              effects: Rj.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Dj) && this.view.dispatch({
              effects: Rj.of(!1)
            })
          }, FF.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), vF.s.compute(["selection", Dj], (pF => function(FF, jF, pF) {
        const HF = FF.selection.main;
        return HF.empty || FF.field(Dj) || FF.sliceDoc(HF.from, HF.to).trim().length < 2 ? null : {
          pos: HF.from,
          above: !0,
          create: FF => {
            const HF = document.createElement("div");
            HF.className = "CodeSelectionActions", HF.setAttribute("role", "toolbar"), HF.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: oF,
                label: vF
              }
              of hj) {
              if (!pF && "explain" !== oF) continue;
              const WF = document.createElement("button");
              WF.type = "button", WF.textContent = vF, "change" !== oF && (WF.title = Jj.e, WF.dataset.asksAi = "true"), WF.addEventListener("mousedown", (FF => {
                FF.preventDefault()
              })), WF.addEventListener("click", (() => {
                const pF = FF.state.selection.main;
                if (pF.empty) return;
                const HF = {
                  action: oF,
                  path: jF,
                  fromLine: FF.state.doc.lineAt(pF.from).number,
                  toLine: FF.state.doc.lineAt(pF.to > pF.from && FF.state.doc.lineAt(pF.to).from === pF.to ? pF.to - 1 : pF.to).number,
                  text: FF.state.sliceDoc(pF.from, pF.to)
                };
                LF.l.Hq("WorldCodeAiSelection", HF), FF.dispatch({
                  selection: {
                    anchor: pF.to
                  }
                })
              })), HF.appendChild(WF)
            }
            return {
              dom: HF
            }
          }
        }
      }(pF, FF, jF)))]
    }

    function Oj(FF, jF, pF) {
      const HF = pF || "\n",
        oF = FF.getSourceFile(jF);
      (null === oF || void 0 === oF ? void 0 : oF.text) !== HF && (oF && FF.deleteFile(jF), FF.createFile(jF, HF))
    }
    const Yj = new WeakMap;

    function Xj(FF, jF) {
      let pF;
      const HF = new Map;
      return oF => {
        var vF, WF, tF;
        null === (vF = pF) || void 0 === vF || vF.disconnect(), pF = new mj;
        const KF = pF.whenVisible,
          zF = FF.languageService.getCompletionsAtPosition(jF, oF.pos, {}),
          CF = FF.getSourceFile(jF);
        if (!zF) return {
          from: oF.pos,
          options: []
        };
        let qF = null !== (WF = null === (tF = zF.optionalReplacementSpan) || void 0 === tF ? void 0 : tF.start) && void 0 !== WF ? WF : oF.pos;
        if (!zF.optionalReplacementSpan) {
          const FF = oF.state.doc.sliceString(0, oF.pos);
          for (; qF > 0 && /[\w$]/.test(FF[qF - 1]);) qF--
        }
        const gF = zF.entries.filter((FF => FF.kind !== sF().ScriptElementKind.warning));
        return {
          from: qF,
          options: gF.map((pF => {
            var vF, WF, tF, zF;
            const gF = null !== (vF = null === (WF = pF.replacementSpan) || void 0 === WF ? void 0 : WF.start) && void 0 !== vF ? vF : qF,
              iF = pF.replacementSpan ? pF.replacementSpan.start + pF.replacementSpan.length : oF.pos,
              lF = null !== (tF = pF.insertText) && void 0 !== tF ? tF : pF.name;
            let ZF;
            const yF = () => (ZF || FF.getSourceFile(jF) !== CF || (ZF = FF.languageService.getCompletionEntryDetails(jF, oF.pos, pF.name, {}, pF.source, {}, pF.data)), ZF),
              JF = {
                label: pF.name,
                info: () => {
                  var FF;
                  const jF = sF().displayPartsToString(null === (FF = yF()) || void 0 === FF ? void 0 : FF.documentation);
                  return jF ? document.createTextNode(jF) : null
                },
                apply: FF => {
                  FF.dispatch({
                    changes: {
                      from: gF,
                      to: iF,
                      insert: lF
                    },
                    selection: {
                      anchor: gF + lF.length
                    }
                  })
                }
              };
            return Yj.set(JF, {
              details: yF,
              whenVisible: KF,
              knownType: HF,
              typeKey: `${pF.name}\0${null!==(zF=pF.source)&&void 0!==zF?zF:""}`
            }), JF
          }))
        }
      }
    }
    const Qj = {
      position: 80,
      render(FF) {
        const jF = Yj.get(FF);
        if (!jF) return null;
        const pF = document.createElement("span");
        return pF.className = "cm-completionDetail", pF.textContent = jF.knownType.get(jF.typeKey) || "\xa0", jF.whenVisible(pF, (() => {
          const FF = jF.details();
          if (FF) {
            const HF = sF().displayPartsToString(FF.displayParts);
            jF.knownType.set(jF.typeKey, HF), pF.textContent = HF || "\xa0"
          }
        })), pF
      }
    };
    class mj {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((FF => {
          for (const HF of FF) {
            var jF, pF;
            if (HF.isIntersecting) null === (jF = this.observer) || void 0 === jF || jF.unobserve(HF.target), null === (pF = this.callbacks.get(HF.target)) || void 0 === pF || pF()
          }
        })), this.whenVisible = (FF, jF) => {
          this.observer ? (this.callbacks.set(FF, jF), this.observer.observe(FF)) : jF()
        }
      }
      disconnect() {
        var FF;
        null === (FF = this.observer) || void 0 === FF || FF.disconnect()
      }
    }
    var Ij = pF(1429);
    const Mj = new Set(["(", "{", "[", "<"]),
      Tj = new Set([")", "}", "]", ">"]),
      Lj = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function xj(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function pF(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = [];
        for (const oF of FF) {
          let FF;
          FF = "punctuation" === oF.kind ? Lj.text : "parameterName" === oF.kind ? Lj.parameterName : jF, HF.push({
            str: oF.text,
            style: {
              color: FF,
              opacity: pF ? .5 : void 0
            }
          })
        }
        return HF
      }
      const HF = [];
      if (HF.push(...pF(FF.prefixDisplayParts, Lj.text)), FF.parameters.length > 0) {
        HF.push("\n");
        for (let oF = 0; oF < FF.parameters.length; oF++) {
          const vF = FF.parameters[oF];
          HF.push("\t"), HF.push(...pF(vF.displayParts, Lj.parameter, null !== jF && oF !== jF)), HF.push("\n")
        }
      }
      return HF.push(...pF(FF.suffixDisplayParts, Lj.suffix)), FF.documentation && (HF.push("\n\n"), HF.push(...pF(FF.documentation, Lj.docs))), HF
    }
    var fj = function(FF) {
      return FF[FF.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", FF[FF.DuplicateIdentifier = 2300] = "DuplicateIdentifier", FF
    }(fj || {});
    const aj = new Set([fj.DuplicateIdentifier]),
      Vj = new Set([fj.VariableDefinedElsewhere]),
      Ej = new Set([]),
      dj = "/index.js";

    function nj(FF) {
      return "/" + FF
    }

    function Bj(FF) {
      return !!FF && ((0, hF.r)(FF) || (0, hF.p)(FF))
    }

    function Aj(FF, jF, pF) {
      return () => {
        let HF = [...jF.languageService.getSemanticDiagnostics(pF), ...jF.languageService.getSyntacticDiagnostics(pF)];
        return HF = HF.filter((FF => !(0, YF.P)(FF.start) && !(0, YF.P)(FF.length) && !aj.has(FF.code))), FF || (HF = HF.filter((FF => !Vj.has(FF.code)))), HF.map((FF => ({
          from: FF.start,
          to: FF.start + FF.length,
          message: "string" === typeof FF.messageText ? FF.messageText : FF.messageText.messageText,
          severity: Ej.has(FF.code) ? "warning" : "error"
        })))
      }
    }

    function Uj(FF) {
      return jF => {
        const pF = document.createElement("div");
        pF.className = "CodeEditorTooltip";
        let HF = !1;
        return queueMicrotask((() => {
          HF || (tF.render((0, Ij.jsx)(gF.d, {
            text: FF
          }), pF), jF.requestMeasure())
        })), {
          dom: pF,
          destroy() {
            HF = !0, queueMicrotask((() => {
              tF.unmountComponentAtNode(pF)
            }))
          }
        }
      }
    }

    function ej(FF, jF, pF) {
      return HF => {
        var oF;
        if (!jF) return [];
        const vF = null === (oF = HF.selection.TZ[0]) || void 0 === oF ? void 0 : oF.head;
        if (void 0 === vF) return [];
        const WF = FF.languageService.getSignatureHelpItems(pF, vF, {});
        if (!WF || !WF.items.length) return [];
        const tF = WF.applicableSpan.start - WF.items[0].prefixDisplayParts.map((FF => FF.text)).join("").length,
          KF = WF.applicableSpan.start,
          zF = HF.doc.lineAt(vF),
          CF = zF.from,
          qF = Math.min(zF.to, vF);
        let gF, iF;
        return tF < CF ? (gF = CF, iF = qF) : (gF = tF, iF = KF), [{
          pos: gF,
          end: iF,
          above: !1,
          create: Uj(xj(WF.items[0], WF.argumentIndex))
        }]
      }
    }

    function Gj(FF, jF) {
      return (pF, HF, oF) => {
        const vF = FF.languageService.getQuickInfoAtPosition(jF, HF);
        if (!vF) return [];
        const WF = vF.textSpan.start,
          tF = vF.textSpan.start + vF.textSpan.length;
        if (HF < WF || HF >= tF) return [];
        if (vF.kind === sF().ScriptElementKind.memberFunctionElement || vF.kind === sF().ScriptElementKind.variableElement && "declare" === vF.kindModifiers) {
          const FF = vF.displayParts.findIndex((FF => "space" === FF.kind)); - 1 !== FF && (vF.displayParts = vF.displayParts.slice(FF));
          const jF = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            pF = vF.displayParts.findIndex((FF => "punctuation" === FF.kind && "(" === FF.text)); - 1 !== pF && (jF.prefixDisplayParts = vF.displayParts.slice(0, pF + 1), vF.displayParts = vF.displayParts.slice(pF + 1));
          const HF = vF.displayParts.findLastIndex((FF => "punctuation" === FF.kind && ")" === FF.text)); - 1 !== HF && (jF.suffixDisplayParts = vF.displayParts.slice(HF), vF.displayParts = vF.displayParts.slice(0, HF));
          let oF = 0,
            KF = [];
          for (const WF of vF.displayParts)
            if (Mj.has(WF.text) ? oF++ : Tj.has(WF.text) && oF--, "lineBreak" !== WF.kind) {
              if ("space" === WF.kind) {
                if (0 === KF.length) continue;
                KF.push({
                  kind: "space",
                  text: " "
                })
              } else KF.push(WF);
              0 === oF && "," === WF.text && (jF.parameters.push({
                displayParts: KF
              }), KF = [])
            } return KF.length > 0 && jF.parameters.push({
            displayParts: KF
          }), jF.documentation = vF.documentation, [{
            pos: WF,
            end: tF,
            above: !0,
            create: Uj(xj(jF))
          }]
        }
        const KF = [];
        for (const FF of vF.displayParts) KF.push({
          str: FF.text,
          style: {
            color: Lj.text
          }
        });
        if (vF.documentation) {
          KF.push("\n\n");
          for (const FF of vF.documentation) KF.push({
            str: FF.text,
            style: {
              color: Lj.docs
            }
          })
        }
        return [{
          pos: WF,
          end: tF,
          above: !0,
          create: Uj(KF)
        }]
      }
    }
    const Sj = {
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
      semicolons: sF().SemicolonPreference.Insert
    };
    const wj = vF.g.define(),
      cj = {
        lineNumbers: !0,
        tabSize: 4
      };

    function uj(FF) {
      let {
        isLobbyCode: jF,
        code: pF,
        onChange: tF,
        canEditCode: gF,
        setTemporaryMessage: lF,
        close: YF,
        showTooltips: GF,
        lightMode: SF,
        collabState: cF,
        onRemoteDocChange: uF,
        files: rF,
        activePath: kF,
        pluginName: NF,
        pluginFile: Fj,
        pluginSource: pj,
        setActiveDocReplacer: Hj,
        showAiHints: vj,
        canAiChangeCode: Wj = gF
      } = FF;
      const [tj, Kj] = (0, WF.useState)(null), zj = null === cF || void 0 === cF ? void 0 : cF.version, Cj = null === cF || void 0 === cF ? void 0 : cF.clientID, qj = (0, WF.useRef)({
        isLobbyCode: jF,
        files: rF,
        code: pF,
        activePath: kF
      }), gj = (0, WF.useRef)(uF);
      gj.current = uF;
      const ij = (0, WF.useRef)(null),
        lj = (0, WF.useRef)(cF);
      lj.current = cF;
      const sj = (0, WF.useRef)(null),
        Jj = (0, WF.useRef)(null),
        Rj = (0, WF.useRef)(null),
        Dj = (0, WF.useRef)(YF);
      Dj.current = YF;
      const hj = (0, WF.useRef)(pF);
      hj.current = pF;
      const Yj = (0, WF.useRef)(pj);
      Yj.current = pj;
      const mj = function(FF, jF, pF, HF) {
        return pF ? `/plugin-preview/${pF}/${null!==HF&&void 0!==HF?HF:"index.ts"}` : FF ? nj(null !== jF && void 0 !== jF ? jF : DF.g) : dj
      }(jF, kF, NF, Fj);
      (0, WF.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: FF,
            files: jF,
            code: pF,
            activePath: HF
          } = qj.current, oF = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: sF().ModuleKind.ESNext,
            moduleResolution: sF().ModuleResolutionKind.Bundler,
            target: sF().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(RF.e).map((FF => [FF.specifier, [FF.typesVfsPath]])))
            }
          }, vF = new Map, WF = [];
          if (FF) {
            const FF = null !== jF && void 0 !== jF ? jF : {
              [DF.g]: pF || "\n"
            };
            for (const [jF, pF] of Object.entries(FF)) {
              const FF = nj(jF);
              vF.set(FF, pF || "\n"), WF.push(FF)
            }
            const oF = nj(null !== HF && void 0 !== HF ? HF : DF.g);
            vF.has(oF) ? vF.set(oF, pF || "\n") : (vF.set(oF, pF || "\n"), WF.push(oF)), vF.set("/node_modules/@bloxd/index.d.ts", CF.default), WF.push("/node_modules/@bloxd/index.d.ts");
            for (const jF of Object.values(RF.e)) {
              vF.set(jF.typesVfsPath, jF.types), WF.push(jF.typesVfsPath);
              for (const [FF, pF] of Object.entries(jF.files)) {
                const HF = `/plugin-preview/${jF.name}/${FF}`;
                vF.set(HF, pF || "\n"), WF.push(HF)
              }
            }
          } else vF.set(dj, pF || "\n"), WF.push(dj);
          vF.set("/globals.d.ts", FF ? zF.e : KF.d), vF.set("/lib.d.ts", qF.b), WF.push("/globals.d.ts", "/lib.d.ts");
          const tF = iF.b(vF),
            gF = iF.e(tF, WF, sF(), oF);
          Kj({
            bq: gF,
            fsMap: vF
          })
        }()
      }), []), (0, WF.useEffect)((() => {
        var FF, HF;
        if (!tj || !jF) return;
        const {
          bq: oF,
          fsMap: vF
        } = tj;
        if (function(FF, jF, pF) {
            const HF = new Set;
            for (const [oF, vF] of Object.entries(pF)) {
              const pF = nj(oF);
              HF.add(pF);
              const WF = vF || "\n";
              jF.get(pF) !== WF && (jF.set(pF, WF), Oj(FF, pF, WF))
            }
            for (const oF of [...jF.keys()]) "/globals.d.ts" === oF || "/lib.d.ts" === oF || oF.startsWith("/node_modules/") || oF.startsWith("/plugin-preview/") || HF.has(oF) || (jF.delete(oF), FF.getSourceFile(oF) && FF.deleteFile(oF))
          }(oF, vF, null !== rF && void 0 !== rF ? rF : {
            [DF.g]: pF || "\n"
          }), NF) return void Oj(oF, mj, pj || "\n");
        const WF = null !== (FF = null === (HF = ij.current) || void 0 === HF ? void 0 : HF.state.doc.toString()) && void 0 !== FF ? FF : pF;
        Oj(oF, mj, WF || "\n")
      }), [rF, kF, tj, NF, pj, mj, pF, jF]), (0, WF.useEffect)((() => {
        if (!tj) return;
        const {
          bq: FF
        } = tj;
        Oj(FF, mj, (NF ? pj : pF) || "\n")
      }), [pF, NF, pj, mj, tj]), (0, WF.useEffect)((() => () => {
        Jj.current && (Jj.current(), Jj.current = null)
      }), []), (0, WF.useEffect)((() => (Hj(((FF, jF) => {
        if (NF) return !1;
        const pF = ij.current,
          HF = lj.current,
          oF = HF ? (0, hF.u)(HF.docKey) : null;
        if (!pF || !HF || sj.current !== HF.clientID || FF !== oF) return !1;
        const vF = pF.state.doc.toString();
        return vF !== jF && pF.dispatch({
          changes: {
            from: 0,
            to: vF.length,
            insert: jF
          }
        }), !0
      })), () => {
        ij.current = null, sj.current = null, Hj(null)
      })), [Hj, NF]);
      const Mj = jF ? NF ? null : null !== kF && void 0 !== kF ? kF : DF.g : yj.e,
        Tj = jj(ij, Mj);
      oj(ij, lF), (0, OF.h)("FormatCode", (() => {
        if (!tj || !ij.current || NF) return;
        const {
          bq: FF,
          fsMap: pF
        } = tj, HF = FF.getSourceFile(mj).getFullText();
        let oF = 0;
        if (jF && rF)
          for (const [jF, tF] of Object.entries(rF)) jF !== (null !== kF && void 0 !== kF ? kF : DF.g) && (oF += tF.length);
        const vF = function(FF, jF, pF, HF, oF) {
          const vF = FF.languageService.getFormattingEditsForDocument(HF, Sj);
          if (!vF.length) return XF.e.error("Code is already formatted.");
          vF.sort(((FF, jF) => jF.span.start - FF.span.start));
          let WF = FF.getSourceFile(HF).getFullText();
          for (const tF of vF) WF = WF.slice(0, tF.span.start) + tF.EW + WF.slice(tF.span.start + tF.span.length);
          return WF !== (pF ? (0, bF.o)(WF, oF) : (0, bF.l)(WF)) ? XF.e.error("Formatting the code will go beyond the character limit.") : XF.e.value(WF)
        }(FF, 0, jF, mj, oF);
        if (vF.isError()) return void lF({
          message: vF.asError().message,
          type: "warning"
        });
        const WF = vF.getValue();
        WF && (ij.current.dispatch({
          changes: {
            from: 0,
            to: HF.length,
            insert: WF
          },
          selection: {
            anchor: WF.length
          }
        }), Oj(FF, mj, WF), tF(WF))
      }));
      const Lj = (0, WF.useMemo)((() => {
        if (!tj) return [];
        const {
          bq: FF,
          fsMap: pF
        } = tj;
        ! function(FF, jF, pF, HF) {
          if (FF.getSourceFile(pF)) return;
          const oF = HF || "\n";
          jF.set(pF, oF), FF.createFile(pF, oF)
        }(FF, pF, mj, (NF ? Yj.current : hj.current) || "\n");
        const WF = jF && Bj(NF ? null !== Fj && void 0 !== Fj ? Fj : "index.ts" : kF),
          tF = [(0, oF.c)({
            jsx: !1,
            typescript: WF
          }), vF.e.highest(vF.d.domEventHandlers({
            keydown: FF => "Escape" === FF.key ? (Dj.current(), FF.stopPropagation(), !0) : (FF.stopPropagation(), !1)
          })), (0, HF.d)({
            override: [Xj(FF, mj)],
            addToOptions: [Qj]
          }), IF.q.fromClass(class {
            constructor(FF) {
              this.view = FF, this.timeout = null, this.scheduleParse()
            }
            update(FF) {
              (FF.docChanged || FF.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const FF = this.view.viewport.to;
                (0, EF.ib)(this.view.state, FF) || (0, EF.K)(this.view, FF, dF) || this.scheduleParse()
              }), nF))
            }
          }), ...PF, vF.d.lineWrapping, vF.k.define({
            create: ej(FF, GF, mj),
            update(jF, pF) {
              const HF = pF.effects.some((FF => FF.is(wj)));
              return pF.docChanged || pF.selection || HF ? (Oj(FF, mj, pF.state.doc.toString()), ej(FF, GF, mj)(pF.state)) : jF
            },
            provide: FF => vF.s.computeN([FF], (jF => jF.field(FF)))
          }), (0, vF.r)(Gj(FF, mj)), (0, yF.d)(Aj(jF, FF, mj)), vF.m.fromClass(class {
            constructor(FF) {
              this.view = FF, this.searchPanel = null
            }
            update(FF) {
              const jF = FF.view.dom.querySelector(".cm-search");
              if (jF !== this.searchPanel) {
                if (this.searchPanel = jF, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (FF => {
                  "Escape" === FF.key && (0, ZF.c)(this.view), FF.stopPropagation()
                }))
              }
            }
          })];
        vj && !NF && tF.push(bj(jF ? null !== kF && void 0 !== kF ? kF : DF.g : yj.e, Wj));
        const KF = lj.current;
        if (KF && !NF) {
          tF.push(... function(FF, jF, pF, HF, oF) {
            let vF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const WF = (0, hF.u)(pF),
              tF = IF.q.fromClass(class {
                constructor(FF) {
                  this.view = FF, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = LF.l.subscribe("codeCollab", (FF => {
                    FF.docKey === WF && FF.type === hF.i.Updates && (FF.updates ? this.applyUpdates(FF.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(FF) {
                  const jF = JSON.parse(FF).map((FF => ({
                    clientID: FF.clientID,
                    changes: mF.ChangeSet.fromJSON(FF.changes)
                  })));
                  jF.length > 0 && (this.view.dispatch((0, QF.j)(this.view.state, jF)), oF && oF(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(FF) {
                  vF && (FF.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const FF = (0, QF.m)(this.view.state);
                  if (this.pushing || !FF.length) return;
                  const jF = Date.now() - this.lastPushTime;
                  if (jF < VF) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), VF - jF)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), fF);
                  const pF = (0, QF.f)(this.view.state),
                    oF = FF.map((FF => ({
                      clientID: FF.clientID,
                      changes: FF.changes.toJSON()
                    }))),
                    vF = JSON.stringify(oF);
                  vF.length <= hF.k ? MF.gameBridge.send("sendCodeCollab", {
                    tv: hF.e.Push,
                    Kv: WF,
                    zv: pF,
                    gv: vF
                  }) : (0, xF.postJsonWithMetricsCookiesAndJsonResponse)(`${HF.gsUrl}/code/collab-push`, TF.q["collab-push"].toBuffer({
                    gameNameWithVariation: HF.gameNameWithVariation,
                    lobbyName: HF.lobbyName,
                    docKey: WF,
                    version: pF,
                    updates: vF
                  }), {
                    retries: 0
                  }).catch((FF => {
                    console.error("[CodeCollab] HTTP push failed", FF)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const FF = (0, QF.f)(this.view.state);
                  (0, xF.postJsonWithMetricsCookiesAndJsonResponse)(`${HF.gsUrl}/code/collab-pull`, TF.q["collab-pull"].toBuffer({
                    gameNameWithVariation: HF.gameNameWithVariation,
                    lobbyName: HF.lobbyName,
                    docKey: WF,
                    fromVersion: FF
                  }), {
                    retries: 1
                  }).then((FF => {
                    this.destroyed || (FF.fullDoc ? LF.l.Hq("codeCollabRejoin", {
                      docKey: WF,
                      doc: FF.fullDoc,
                      version: FF.version
                    }) : this.applyUpdates(FF.updates))
                  })).catch((FF => {
                    console.error("[CodeCollab] Pull failed", FF)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const FF = Date.now();
                  if (FF - this.lastCursorSent < aF) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), aF)));
                  this.lastCursorSent = FF;
                  const jF = this.view.state.selection.main;
                  MF.gameBridge.send("sendCodeCollab", {
                    tv: hF.e.Cursor,
                    Kv: WF,
                    Zv: jF.anchor,
                    yv: jF.head
                  })
                }
                destroy() {
                  this.destroyed = !0, LF.l.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, QF.e)({
              startVersion: FF,
              clientID: jF
            }), tF]
          }(zj, Cj, KF.docKey, KF.httpConfig, (FF => {
            var jF;
            null === (jF = gj.current) || void 0 === jF || jF.call(gj, FF)
          }), gF));
          const FF = function(FF, jF) {
            const pF = (0, hF.u)(FF);
            return {
              extensions: [wF],
              connect(FF) {
                if (jF) {
                  const pF = jF.map((FF => AF.of({
                    playerId: FF.playerId,
                    playerName: FF.playerName,
                    colour: FF.colour,
                    anchor: FF.anchor,
                    head: FF.head,
                    lastMoved: Date.now()
                  })));
                  pF.length > 0 && FF.dispatch({
                    effects: pF
                  })
                }
                const HF = LF.l.subscribe("codeCollab", (jF => {
                    if (jF.docKey === pF)
                      if (jF.type === hF.i.RemoteCursor) FF.dispatch({
                        effects: AF.of({
                          playerId: jF.playerId,
                          playerName: jF.playerName,
                          colour: jF.colour,
                          anchor: jF.anchor,
                          head: jF.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (jF.type === hF.i.Presence) {
                      const pF = JSON.parse(jF.peers),
                        HF = new Set(pF.map((FF => FF.playerId))),
                        oF = FF.state.field(wF),
                        vF = [];
                      for (const [FF] of oF.cursors) HF.has(FF) || vF.push(UF.of(FF));
                      vF.length > 0 && FF.dispatch({
                        effects: vF
                      })
                    }
                  })),
                  oF = setInterval((() => {
                    FF.dom.isConnected ? FF.dispatch({
                      effects: eF.of(Date.now())
                    }) : clearInterval(oF)
                  }), BF);
                return () => {
                  LF.l.unsubscribe(HF), clearInterval(oF)
                }
              }
            }
          }(KF.docKey, KF.existingCursors);
          tF.push(...FF.extensions), Rj.current = FF.connect
        } else Rj.current = null;
        return tF
      }), [jF, tj, GF, zj, Cj, mj, kF, NF, Fj, gF, vj, Wj]);
      if (!tj || !cF && !NF) return (0, Ij.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, Ij.jsx)(JF.b, {})
      });
      const xj = NF ? `plugin-${NF}-${null!==Fj&&void 0!==Fj?Fj:"index.ts"}` : cF ? `collab-${cF.clientID}` : `local-${jF}`;
      return (0, Ij.jsx)(vF.o, {
        value: NF ? null !== pj && void 0 !== pj ? pj : "" : pF,
        onChange: tF,
        extensions: Lj,
        className: "CodeEditorContent",
        theme: SF ? Zj : "dark",
        editable: gF && !NF,
        basicSetup: cj,
        onCreateEditor: FF => {
          var jF;
          ij.current = FF, sj.current = null !== (jF = null === cF || void 0 === cF ? void 0 : cF.clientID) && void 0 !== jF ? jF : null, Tj(FF), Jj.current && Jj.current(), Rj.current && (Jj.current = Rj.current(FF))
        }
      }, xj)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);