export const id = 645;
export const ids = [645];
export const modules = {
  55933: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => wc
    });
    var KF = IF(55938),
      sF = IF(55982),
      AF = IF(55988),
      uF = IF(83),
      iF = IF(103),
      bF = IF(56013),
      oF = IF(56022),
      rF = IF(6470),
      GF = IF(56027),
      kF = IF(2249),
      QF = IF(56033),
      YF = IF(56054),
      zF = IF.n(YF),
      BF = IF(55997),
      JF = IF(56004),
      SF = IF(1722),
      VF = IF(39845),
      tF = IF(771),
      RF = IF(3753),
      pF = IF(38905),
      fF = IF(1710),
      MF = IF(741),
      eF = IF(1434),
      DF = IF(56104),
      LF = IF(55946),
      CF = IF(55955),
      xF = IF(2300),
      aF = IF(2811),
      qF = IF(34),
      PF = IF(1322);
    const TF = 1e4,
      dF = 250,
      XF = 250;
    var yF = IF(55967);
    const lF = 50,
      HF = 100;
    const OF = 2e3,
      UF = LF.C.define(),
      hF = LF.C.define(),
      mF = LF.C.define();
    class nF extends CF.t {
      constructor(FF, cF, IF) {
        super(), this.colour = FF, this.playerName = cF, this.showName = IF
      }
      toDOM() {
        const FF = document.createElement("span");
        FF.className = "cm-remote-cursor-wrapper", FF.style.borderLeftColor = this.colour;
        const cF = document.createElement("span");
        if (cF.className = "cm-remote-cursor", cF.style.borderLeftColor = this.colour, FF.appendChild(cF), this.showName) {
          const cF = document.createElement("span");
          cF.className = "cm-remote-cursor-name", cF.style.backgroundColor = this.colour, cF.textContent = this.playerName, FF.appendChild(cF)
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

    function ZF(FF, cF) {
      const IF = [],
        KF = [];
      for (const [, uF] of FF) {
        const FF = cF - uF.lastMoved < OF;
        if (IF.push({
            pos: uF.head,
            decoration: CF.c.widget({
              widget: new nF(uF.colour, uF.playerName, FF),
              side: 1
            })
          }), uF.anchor !== uF.head) {
          const FF = Math.min(uF.anchor, uF.head),
            cF = Math.max(uF.anchor, uF.head);
          KF.push({
            from: FF,
            to: cF,
            decoration: CF.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${uF.colour}33`
              }
            })
          })
        }
      }
      const sF = new LF.t,
        AF = [];
      for (const uF of IF) AF.push({
        bias: 1,
        deco: uF.decoration,
        from: uF.pos,
        to: uF.pos
      });
      for (const uF of KF) AF.push({
        bias: 0,
        deco: uF.decoration,
        from: uF.from,
        to: uF.to
      });
      AF.sort(((FF, cF) => FF.from - cF.from || FF.deco.startSide - cF.deco.startSide || FF.bias - cF.bias));
      for (const uF of AF) sF.add(uF.from, uF.to, uF.deco);
      return sF.finish()
    }
    const jF = LF.D.define({
      create: () => ({
        cursors: new Map,
        dK: CF.c.none
      }),
      update(FF, cF) {
        let IF = FF.cursors,
          KF = !1;
        if (cF.docChanged) {
          const FF = new Map;
          for (const [KF, sF] of IF) FF.set(KF, {
            ...sF,
            anchor: cF.changes.mapPos(sF.anchor, 1),
            head: cF.changes.mapPos(sF.head, 1)
          });
          IF = FF, KF = !0
        }
        for (const sF of cF.effects)
          if (sF.is(UF)) {
            if (!Number.isInteger(sF.value.anchor) || !Number.isInteger(sF.value.head)) {
              console.warn(`Code Editor: ignored player ${sF.value.playerId}'s cursor at ${sF.value.anchor}-${sF.value.head}`);
              continue
            }
            const AF = cF.state.doc.length,
              uF = {
                ...sF.value,
                anchor: Math.min(sF.value.anchor, AF),
                head: Math.min(sF.value.head, AF)
              };
            IF === FF.cursors && (IF = new Map(IF)), IF.set(uF.playerId, uF), KF = !0
          } else sF.is(hF) ? IF.has(sF.value) && (IF === FF.cursors && (IF = new Map(IF)), IF.delete(sF.value), KF = !0) : sF.is(mF) && (KF = !0);
        return KF ? {
          cursors: IF,
          dK: ZF(IF, Date.now())
        } : FF
      },
      provide: FF => CF.j.dK.from(FF, (FF => FF.dK))
    });
    const NF = LF.C.define(),
      wF = CF.c.mark({
        class: "CodeInsertFlash"
      }),
      EF = LF.D.define({
        create: () => CF.c.none,
        update(FF, cF) {
          let IF = FF.map(cF.changes);
          for (const KF of cF.effects) KF.is(NF) && (IF = KF.value ? CF.c.set(wF.range(KF.value.from, KF.value.to)) : CF.c.none);
          return IF
        },
        provide: FF => CF.j.dK.from(FF)
      }),
      gF = LF.D.define({
        create: () => !1,
        update: (FF, cF) => FF || void 0 !== cF.annotation(LF.L.userEvent) && !cF.annotation(LF.L.remote)
      }),
      WF = [EF, gF];

    function vF(FF) {
      return FF.field(gF)
    }
    const Fc = 3e4;

    function cc(FF, cF) {
      const IF = (0, uF.useRef)(null);
      (0, uF.useEffect)((() => {
        var FF;
        (null === (FF = IF.current) || void 0 === FF ? void 0 : FF.path) !== cF && (IF.current = null)
      }), [cF]);
      const KF = FF => {
        var KF;
        const sF = IF.current;
        if (null === FF || void 0 === FF || !FF.dom.isConnected || !sF || sF.path !== cF) return;
        IF.current = null;
        const {
          SG: uF
        } = sF;
        if (uF && null !== uF.text && performance.now() - uF.at < Fc) {
          const cF = function(FF, cF) {
            if (FF === cF) return null;
            const IF = Math.min(FF.length, cF.length);
            let KF = 0;
            for (; KF < IF && FF[KF] === cF[KF];) KF++;
            let sF = 0;
            for (; sF < IF - KF && FF[FF.length - 1 - sF] === cF[cF.length - 1 - sF];) sF++;
            return {
              from: KF,
              to: FF.length - sF,
              insert: cF.slice(KF, cF.length - sF)
            }
          }(FF.state.doc.toString(), uF.text);
          null !== cF && FF.dispatch({
            changes: cF,
            userEvent: uF.placed ? "input" : void 0
          })
        }
        const {
          doc: iF
        } = FF.state, bF = iF.line(Math.min(Math.max(sF.line, 1), iF.lines)), oF = bF.from + Math.min(null !== (KF = sF.column) && void 0 !== KF ? KF : 0, bF.length);
        FF.dispatch({
          selection: {
            anchor: oF
          },
          effects: AF.b.scrollIntoView(oF, {
            y: "center"
          }),
          userEvent: null !== uF && void 0 !== uF && uF.placed ? "select" : void 0
        }), !1 !== (null === uF || void 0 === uF ? void 0 : uF.focused) && FF.focus()
      };
      return (0, fF.e)("CodeEditorGoToLine", (cF => {
        IF.current = cF, KF(FF.current)
      })), (0, fF.e)("CodeEditorKeepEdits", (() => {
        const KF = FF.current;
        if (null === KF || !KF.dom.isConnected || null === cF) return;
        const {
          doc: sF,
          selection: AF
        } = KF.state, {
          head: uF
        } = AF.main, iF = sF.lineAt(uF), bF = {
          text: (0, DF.h)(KF.state).length > 0 ? sF.toString() : null,
          at: performance.now(),
          focused: KF.hasFocus,
          placed: vF(KF.state)
        };
        IF.current = {
          path: cF,
          line: iF.number,
          column: uF - iF.from,
          SG: bF
        }
      })), FF => {
        var sF;
        const AF = IF.current;
        !1 === (null === AF || void 0 === AF || null === (sF = AF.SG) || void 0 === sF ? void 0 : sF.focused) && AF.path === cF || FF.focus(), KF(FF)
      }
    }
    var Ic = IF(5626),
      Kc = IF(1393);

    function sc(FF, cF) {
      const {
        t: IF
      } = (0, Kc.F)();
      (0, fF.e)("CodeEditorInsertText", (KF => {
        let {
          text: sF,
          focus: AF
        } = KF;
        const uF = FF.current,
          iF = null !== uF && void 0 !== uF && uF.dom.isConnected ? function(FF, cF) {
            if (!vF(FF)) return null;
            const {
              from: IF,
              to: KF
            } = FF.selection.main, sF = IF + cF.length;
            return {
              changes: {
                from: IF,
                to: KF,
                insert: cF
              },
              selection: {
                anchor: sF
              },
              effects: [CF.j.scrollIntoView(sF, {
                y: "center"
              }), NF.of({
                from: IF,
                to: sF
              })],
              userEvent: "input"
            }
          }(uF.state, sF) : null;
        null !== uF && null !== iF ? (uF.dispatch(iF), AF && uF.focus(), setTimeout((() => {
          uF.dom.isConnected && uF.dispatch({
            effects: NF.of(null)
          })
        }), 1500)) : (0, Ic.b)(sF).then((() => {
          cF({
            message: IF("codeEditorWorld:pickCopied", {
              coords: sF
            }),
            type: "success"
          })
        }), (FF => {
          console.error("Pick could not copy the coordinates", FF), cF({
            message: IF("codeEditorWorld:pickPlaceCursor", {
              coords: sF
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Ac = IF(55974);
    const uc = "#e45649",
      ic = "#383a42",
      bc = "#696c77",
      oc = "#986801",
      rc = "#e5e5e6",
      Gc = "#fafafa",
      kc = "#eaeaeb",
      Qc = "#526fff",
      Yc = CF.j.theme({
        "&": {
          color: ic,
          backgroundColor: Gc
        },
        ".cm-content": {
          caretColor: Qc
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Qc
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: ic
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
          backgroundColor: Gc,
          color: bc,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: rc
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: kc
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: kc,
          borderBottomColor: kc
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: rc,
            color: ic
          }
        }
      }, {
        dark: !1
      }),
      zc = yF.b.define([{
        tag: Ac.h.keyword,
        color: "#a626a4"
      }, {
        tag: [Ac.h.name, Ac.h.deleted, Ac.h.character, Ac.h.propertyName, Ac.h.macroName],
        color: uc
      }, {
        tag: [Ac.h.function(Ac.h.variableName), Ac.h.labelName],
        color: "#4078f2"
      }, {
        tag: [Ac.h.color, Ac.h.constant(Ac.h.name), Ac.h.standard(Ac.h.name)],
        color: oc
      }, {
        tag: [Ac.h.definition(Ac.h.name), Ac.h.separator],
        color: ic
      }, {
        tag: [Ac.h.typeName, Ac.h.className, Ac.h.number, Ac.h.changed, Ac.h.annotation, Ac.h.modifier, Ac.h.self, Ac.h.namespace],
        color: "#c18401"
      }, {
        tag: [Ac.h.operator, Ac.h.operatorKeyword, Ac.h.url, Ac.h.escape, Ac.h.regexp, Ac.h.link, Ac.h.special(Ac.h.string)],
        color: "#0184bc"
      }, {
        tag: [Ac.h.meta, Ac.h.comment],
        color: bc
      }, {
        tag: Ac.h.strong,
        fontWeight: "bold"
      }, {
        tag: Ac.h.emphasis,
        fontStyle: "italic"
      }, {
        tag: Ac.h.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Ac.h.link,
        color: bc,
        textDecoration: "underline"
      }, {
        tag: Ac.h.heading,
        fontWeight: "bold",
        color: uc
      }, {
        tag: [Ac.h.atom, Ac.h.bool, Ac.h.special(Ac.h.variableName)],
        color: oc
      }, {
        tag: [Ac.h.processingInstruction, Ac.h.string, Ac.h.inserted],
        color: "#50a14f"
      }, {
        tag: Ac.h.invalid,
        color: "#000000"
      }]),
      Bc = [Yc, (0, yF.ob)(zc)];
    var Jc = IF(39909),
      Sc = IF(56112);
    const Vc = AF.j.define(),
      tc = AF.l.define({
        create: () => !1,
        update(FF, cF) {
          for (const IF of cF.effects) IF.is(Vc) && (FF = IF.value);
          return FF
        }
      }),
      Rc = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function pc(FF, cF) {
      return [tc, AF.o.fromClass(class {
        constructor(FF) {
          this.view = FF, this.onDown = FF => {
            const cF = FF.target instanceof Element && null !== FF.target.closest(".cm-tooltip");
            0 !== FF.button || cF || this.view.state.field(tc) || this.view.dispatch({
              effects: Vc.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(tc) && this.view.dispatch({
              effects: Vc.of(!1)
            })
          }, FF.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), AF.u.compute(["selection", tc], (IF => function(FF, cF, IF) {
        const KF = FF.selection.main;
        return KF.empty || FF.field(tc) || FF.sliceDoc(KF.from, KF.to).trim().length < 2 ? null : {
          pos: KF.from,
          above: !0,
          create: FF => {
            const KF = document.createElement("div");
            KF.className = "CodeSelectionActions", KF.setAttribute("role", "toolbar"), KF.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: sF,
                label: AF
              }
              of Rc) {
              if (!IF && "explain" !== sF) continue;
              const uF = document.createElement("button");
              uF.type = "button", uF.textContent = AF, "change" !== sF && (uF.title = Sc.b, uF.dataset.asksAi = "true"), uF.addEventListener("mousedown", (FF => {
                FF.preventDefault()
              })), uF.addEventListener("click", (() => {
                const IF = FF.state.selection.main;
                if (IF.empty) return;
                const KF = {
                  action: sF,
                  path: cF,
                  fromLine: FF.state.doc.lineAt(IF.from).number,
                  toLine: FF.state.doc.lineAt(IF.to > IF.from && FF.state.doc.lineAt(IF.to).from === IF.to ? IF.to - 1 : IF.to).number,
                  text: FF.state.sliceDoc(IF.from, IF.to)
                };
                qF.k.YG("WorldCodeAiSelection", KF), FF.dispatch({
                  selection: {
                    anchor: IF.to
                  }
                })
              })), KF.appendChild(uF)
            }
            return {
              dom: KF
            }
          }
        }
      }(IF, FF, cF)))]
    }

    function fc(FF, cF, IF) {
      const KF = IF || "\n",
        sF = FF.getSourceFile(cF);
      (null === sF || void 0 === sF ? void 0 : sF.text) !== KF && (sF && FF.deleteFile(cF), FF.createFile(cF, KF))
    }
    const Mc = new WeakMap;

    function ec(FF, cF) {
      let IF;
      const KF = new Map;
      return sF => {
        var AF, uF, iF;
        null === (AF = IF) || void 0 === AF || AF.disconnect(), IF = new Lc;
        const bF = IF.whenVisible,
          oF = FF.languageService.getCompletionsAtPosition(cF, sF.pos, {}),
          rF = FF.getSourceFile(cF);
        if (!oF) return {
          from: sF.pos,
          options: []
        };
        let GF = null !== (uF = null === (iF = oF.optionalReplacementSpan) || void 0 === iF ? void 0 : iF.start) && void 0 !== uF ? uF : sF.pos;
        if (!oF.optionalReplacementSpan) {
          const FF = sF.state.doc.sliceString(0, sF.pos);
          for (; GF > 0 && /[\w$]/.test(FF[GF - 1]);) GF--
        }
        const kF = oF.entries.filter((FF => FF.kind !== zF().ScriptElementKind.warning));
        return {
          from: GF,
          options: kF.map((IF => {
            var AF, uF, iF, oF;
            const kF = null !== (AF = null === (uF = IF.replacementSpan) || void 0 === uF ? void 0 : uF.start) && void 0 !== AF ? AF : GF,
              QF = IF.replacementSpan ? IF.replacementSpan.start + IF.replacementSpan.length : sF.pos,
              YF = null !== (iF = IF.insertText) && void 0 !== iF ? iF : IF.name;
            let BF;
            const JF = () => (BF || FF.getSourceFile(cF) !== rF || (BF = FF.languageService.getCompletionEntryDetails(cF, sF.pos, IF.name, {}, IF.source, {}, IF.data)), BF),
              SF = {
                label: IF.name,
                info: () => {
                  var FF;
                  const cF = zF().displayPartsToString(null === (FF = JF()) || void 0 === FF ? void 0 : FF.documentation);
                  return cF ? document.createTextNode(cF) : null
                },
                apply: FF => {
                  FF.dispatch({
                    changes: {
                      from: kF,
                      to: QF,
                      insert: YF
                    },
                    selection: {
                      anchor: kF + YF.length
                    }
                  })
                }
              };
            return Mc.set(SF, {
              details: JF,
              whenVisible: bF,
              knownType: KF,
              typeKey: `${IF.name}\0${null!==(oF=IF.source)&&void 0!==oF?oF:""}`
            }), SF
          }))
        }
      }
    }
    const Dc = {
      position: 80,
      render(FF) {
        const cF = Mc.get(FF);
        if (!cF) return null;
        const IF = document.createElement("span");
        return IF.className = "cm-completionDetail", IF.textContent = cF.knownType.get(cF.typeKey) || "\xa0", cF.whenVisible(IF, (() => {
          const FF = cF.details();
          if (FF) {
            const KF = zF().displayPartsToString(FF.displayParts);
            cF.knownType.set(cF.typeKey, KF), IF.textContent = KF || "\xa0"
          }
        })), IF
      }
    };
    class Lc {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((FF => {
          for (const KF of FF) {
            var cF, IF;
            if (KF.isIntersecting) null === (cF = this.observer) || void 0 === cF || cF.unobserve(KF.target), null === (IF = this.callbacks.get(KF.target)) || void 0 === IF || IF()
          }
        })), this.whenVisible = (FF, cF) => {
          this.observer ? (this.callbacks.set(FF, cF), this.observer.observe(FF)) : cF()
        }
      }
      disconnect() {
        var FF;
        null === (FF = this.observer) || void 0 === FF || FF.disconnect()
      }
    }
    var Cc = IF(1490);
    const xc = new Set(["(", "{", "[", "<"]),
      ac = new Set([")", "}", "]", ">"]),
      qc = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function Pc(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function IF(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = [];
        for (const sF of FF) {
          let FF;
          FF = "punctuation" === sF.kind ? qc.text : "parameterName" === sF.kind ? qc.parameterName : cF, KF.push({
            str: sF.text,
            style: {
              color: FF,
              opacity: IF ? .5 : void 0
            }
          })
        }
        return KF
      }
      const KF = [];
      if (KF.push(...IF(FF.prefixDisplayParts, qc.text)), FF.parameters.length > 0) {
        KF.push("\n");
        for (let sF = 0; sF < FF.parameters.length; sF++) {
          const AF = FF.parameters[sF];
          KF.push("\t"), KF.push(...IF(AF.displayParts, qc.parameter, null !== cF && sF !== cF)), KF.push("\n")
        }
      }
      return KF.push(...IF(FF.suffixDisplayParts, qc.suffix)), FF.documentation && (KF.push("\n\n"), KF.push(...IF(FF.documentation, qc.docs))), KF
    }
    var Tc = function(FF) {
      return FF[FF.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", FF[FF.DuplicateIdentifier = 2300] = "DuplicateIdentifier", FF
    }(Tc || {});
    const dc = new Set([Tc.DuplicateIdentifier]),
      Xc = new Set([Tc.VariableDefinedElsewhere]),
      yc = new Set([]),
      lc = "/index.js";

    function Hc(FF) {
      return "/" + FF
    }

    function Oc(FF) {
      return !!FF && ((0, RF.l)(FF) || (0, RF.k)(FF))
    }

    function Uc(FF, cF, IF) {
      return () => {
        let KF = [...cF.languageService.getSemanticDiagnostics(IF), ...cF.languageService.getSyntacticDiagnostics(IF)];
        return KF = KF.filter((FF => !(0, MF.y)(FF.start) && !(0, MF.y)(FF.length) && !dc.has(FF.code))), FF || (KF = KF.filter((FF => !Xc.has(FF.code)))), KF.map((FF => ({
          from: FF.start,
          to: FF.start + FF.length,
          message: "string" === typeof FF.messageText ? FF.messageText : FF.messageText.messageText,
          severity: yc.has(FF.code) ? "warning" : "error"
        })))
      }
    }

    function hc(FF) {
      return cF => {
        const IF = document.createElement("div");
        IF.className = "CodeEditorTooltip";
        let KF = !1;
        return queueMicrotask((() => {
          KF || (iF.render((0, Cc.jsx)(kF.d, {
            text: FF
          }), IF), cF.requestMeasure())
        })), {
          dom: IF,
          destroy() {
            KF = !0, queueMicrotask((() => {
              iF.unmountComponentAtNode(IF)
            }))
          }
        }
      }
    }

    function mc(FF, cF, IF) {
      return KF => {
        var sF;
        if (!cF) return [];
        const AF = null === (sF = KF.selection.xB[0]) || void 0 === sF ? void 0 : sF.head;
        if (void 0 === AF) return [];
        const uF = FF.languageService.getSignatureHelpItems(IF, AF, {});
        if (!uF || !uF.items.length) return [];
        const iF = uF.applicableSpan.start - uF.items[0].prefixDisplayParts.map((FF => FF.text)).join("").length,
          bF = uF.applicableSpan.start,
          oF = KF.doc.lineAt(AF),
          rF = oF.from,
          GF = Math.min(oF.to, AF);
        let kF, QF;
        return iF < rF ? (kF = rF, QF = GF) : (kF = iF, QF = bF), [{
          pos: kF,
          end: QF,
          above: !1,
          create: hc(Pc(uF.items[0], uF.argumentIndex))
        }]
      }
    }

    function nc(FF, cF) {
      return (IF, KF, sF) => {
        const AF = FF.languageService.getQuickInfoAtPosition(cF, KF);
        if (!AF) return [];
        const uF = AF.textSpan.start,
          iF = AF.textSpan.start + AF.textSpan.length;
        if (KF < uF || KF >= iF) return [];
        if (AF.kind === zF().ScriptElementKind.memberFunctionElement || AF.kind === zF().ScriptElementKind.variableElement && "declare" === AF.kindModifiers) {
          const FF = AF.displayParts.findIndex((FF => "space" === FF.kind)); - 1 !== FF && (AF.displayParts = AF.displayParts.slice(FF));
          const cF = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            IF = AF.displayParts.findIndex((FF => "punctuation" === FF.kind && "(" === FF.text)); - 1 !== IF && (cF.prefixDisplayParts = AF.displayParts.slice(0, IF + 1), AF.displayParts = AF.displayParts.slice(IF + 1));
          const KF = AF.displayParts.findLastIndex((FF => "punctuation" === FF.kind && ")" === FF.text)); - 1 !== KF && (cF.suffixDisplayParts = AF.displayParts.slice(KF), AF.displayParts = AF.displayParts.slice(0, KF));
          let sF = 0,
            bF = [];
          for (const uF of AF.displayParts)
            if (xc.has(uF.text) ? sF++ : ac.has(uF.text) && sF--, "lineBreak" !== uF.kind) {
              if ("space" === uF.kind) {
                if (0 === bF.length) continue;
                bF.push({
                  kind: "space",
                  text: " "
                })
              } else bF.push(uF);
              0 === sF && "," === uF.text && (cF.parameters.push({
                displayParts: bF
              }), bF = [])
            } return bF.length > 0 && cF.parameters.push({
            displayParts: bF
          }), cF.documentation = AF.documentation, [{
            pos: uF,
            end: iF,
            above: !0,
            create: hc(Pc(cF))
          }]
        }
        const bF = [];
        for (const FF of AF.displayParts) bF.push({
          str: FF.text,
          style: {
            color: qc.text
          }
        });
        if (AF.documentation) {
          bF.push("\n\n");
          for (const FF of AF.documentation) bF.push({
            str: FF.text,
            style: {
              color: qc.docs
            }
          })
        }
        return [{
          pos: uF,
          end: iF,
          above: !0,
          create: hc(bF)
        }]
      }
    }
    const Zc = {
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
      semicolons: zF().SemicolonPreference.Insert
    };
    const jc = AF.j.define(),
      Nc = {
        lineNumbers: !0,
        tabSize: 4
      };

    function wc(FF) {
      let {
        isLobbyCode: cF,
        code: IF,
        onChange: iF,
        canEditCode: kF,
        setTemporaryMessage: YF,
        close: MF,
        showTooltips: nF,
        lightMode: ZF,
        collabState: NF,
        onRemoteDocChange: wF,
        files: EF,
        activePath: gF,
        pluginName: vF,
        pluginFile: Fc,
        pluginSource: Ic,
        setActiveDocReplacer: Kc,
        showAiHints: Ac,
        canAiChangeCode: uc = kF
      } = FF;
      const [ic, bc] = (0, uF.useState)(null), oc = null === NF || void 0 === NF ? void 0 : NF.version, rc = null === NF || void 0 === NF ? void 0 : NF.clientID, Gc = (0, uF.useRef)({
        isLobbyCode: cF,
        files: EF,
        code: IF,
        activePath: gF
      }), kc = (0, uF.useRef)(wF);
      kc.current = wF;
      const Qc = (0, uF.useRef)(null),
        Yc = (0, uF.useRef)(NF);
      Yc.current = NF;
      const zc = (0, uF.useRef)(null),
        Sc = (0, uF.useRef)(null),
        Vc = (0, uF.useRef)(null),
        tc = (0, uF.useRef)(MF);
      tc.current = MF;
      const Rc = (0, uF.useRef)(IF);
      Rc.current = IF;
      const Mc = (0, uF.useRef)(Ic);
      Mc.current = Ic;
      const Lc = function(FF, cF, IF, KF) {
        return IF ? `/plugin-preview/${IF}/${null!==KF&&void 0!==KF?KF:"index.ts"}` : FF ? Hc(null !== cF && void 0 !== cF ? cF : tF.j) : lc
      }(cF, gF, vF, Fc);
      (0, uF.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: FF,
            files: cF,
            code: IF,
            activePath: KF
          } = Gc.current, sF = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: zF().ModuleKind.ESNext,
            moduleResolution: zF().ModuleResolutionKind.Bundler,
            target: zF().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(VF.g).map((FF => [FF.specifier, [FF.typesVfsPath]])))
            }
          }, AF = new Map, uF = [];
          if (FF) {
            const FF = null !== cF && void 0 !== cF ? cF : {
              [tF.j]: IF || "\n"
            };
            for (const [cF, IF] of Object.entries(FF)) {
              const FF = Hc(cF);
              AF.set(FF, IF || "\n"), uF.push(FF)
            }
            const sF = Hc(null !== KF && void 0 !== KF ? KF : tF.j);
            AF.has(sF) ? AF.set(sF, IF || "\n") : (AF.set(sF, IF || "\n"), uF.push(sF)), AF.set("/node_modules/@bloxd/index.d.ts", rF.default), uF.push("/node_modules/@bloxd/index.d.ts");
            for (const cF of Object.values(VF.g)) {
              AF.set(cF.typesVfsPath, cF.types), uF.push(cF.typesVfsPath);
              for (const [FF, IF] of Object.entries(cF.files)) {
                const KF = `/plugin-preview/${cF.name}/${FF}`;
                AF.set(KF, IF || "\n"), uF.push(KF)
              }
            }
          } else AF.set(lc, IF || "\n"), uF.push(lc);
          AF.set("/globals.d.ts", FF ? oF.b : bF.b), AF.set("/lib.d.ts", GF.e), uF.push("/globals.d.ts", "/lib.d.ts");
          const iF = QF.b(AF),
            kF = QF.d(iF, uF, zF(), sF);
          bc({
            XG: kF,
            fsMap: AF
          })
        }()
      }), []), (0, uF.useEffect)((() => {
        var FF, KF;
        if (!ic || !cF) return;
        const {
          XG: sF,
          fsMap: AF
        } = ic;
        if (function(FF, cF, IF) {
            const KF = new Set;
            for (const [sF, AF] of Object.entries(IF)) {
              const IF = Hc(sF);
              KF.add(IF);
              const uF = AF || "\n";
              cF.get(IF) !== uF && (cF.set(IF, uF), fc(FF, IF, uF))
            }
            for (const sF of [...cF.keys()]) "/globals.d.ts" === sF || "/lib.d.ts" === sF || sF.startsWith("/node_modules/") || sF.startsWith("/plugin-preview/") || KF.has(sF) || (cF.delete(sF), FF.getSourceFile(sF) && FF.deleteFile(sF))
          }(sF, AF, null !== EF && void 0 !== EF ? EF : {
            [tF.j]: IF || "\n"
          }), vF) return void fc(sF, Lc, Ic || "\n");
        const uF = null !== (FF = null === (KF = Qc.current) || void 0 === KF ? void 0 : KF.state.doc.toString()) && void 0 !== FF ? FF : IF;
        fc(sF, Lc, uF || "\n")
      }), [EF, gF, ic, vF, Ic, Lc, IF, cF]), (0, uF.useEffect)((() => {
        if (!ic) return;
        const {
          XG: FF
        } = ic;
        fc(FF, Lc, (vF ? Ic : IF) || "\n")
      }), [IF, vF, Ic, Lc, ic]), (0, uF.useEffect)((() => () => {
        Sc.current && (Sc.current(), Sc.current = null)
      }), []), (0, uF.useEffect)((() => (Kc(((FF, cF) => {
        if (vF) return !1;
        const IF = Qc.current,
          KF = Yc.current,
          sF = KF ? (0, RF.r)(KF.docKey) : null;
        if (!IF || !KF || zc.current !== KF.clientID || FF !== sF) return !1;
        const AF = IF.state.doc.toString();
        return AF !== cF && IF.dispatch({
          changes: {
            from: 0,
            to: AF.length,
            insert: cF
          }
        }), !0
      })), () => {
        Qc.current = null, zc.current = null, Kc(null)
      })), [Kc, vF]);
      const xc = cF ? vF ? null : null !== gF && void 0 !== gF ? gF : tF.j : Jc.d,
        ac = cc(Qc, xc);
      sc(Qc, YF), (0, fF.e)("FormatCode", (() => {
        if (!ic || !Qc.current || vF) return;
        const {
          XG: FF,
          fsMap: IF
        } = ic, KF = FF.getSourceFile(Lc).getFullText();
        let sF = 0;
        if (cF && EF)
          for (const [cF, iF] of Object.entries(EF)) cF !== (null !== gF && void 0 !== gF ? gF : tF.j) && (sF += iF.length);
        const AF = function(FF, cF, IF, KF, sF) {
          const AF = FF.languageService.getFormattingEditsForDocument(KF, Zc);
          if (!AF.length) return eF.b.error("Code is already formatted.");
          AF.sort(((FF, cF) => cF.span.start - FF.span.start));
          let uF = FF.getSourceFile(KF).getFullText();
          for (const iF of AF) uF = uF.slice(0, iF.span.start) + iF.ji + uF.slice(iF.span.start + iF.span.length);
          return uF !== (IF ? (0, pF.k)(uF, sF) : (0, pF.h)(uF)) ? eF.b.error("Formatting the code will go beyond the character limit.") : eF.b.value(uF)
        }(FF, 0, cF, Lc, sF);
        if (AF.isError()) return void YF({
          message: AF.asError().message,
          type: "warning"
        });
        const uF = AF.getValue();
        uF && (Qc.current.dispatch({
          changes: {
            from: 0,
            to: KF.length,
            insert: uF
          },
          selection: {
            anchor: uF.length
          }
        }), fc(FF, Lc, uF), iF(uF))
      }));
      const qc = (0, uF.useMemo)((() => {
        if (!ic) return [];
        const {
          XG: FF,
          fsMap: IF
        } = ic;
        ! function(FF, cF, IF, KF) {
          if (FF.getSourceFile(IF)) return;
          const sF = KF || "\n";
          cF.set(IF, sF), FF.createFile(IF, sF)
        }(FF, IF, Lc, (vF ? Mc.current : Rc.current) || "\n");
        const uF = cF && Oc(vF ? null !== Fc && void 0 !== Fc ? Fc : "index.ts" : gF),
          iF = [(0, sF.c)({
            jsx: !1,
            typescript: uF
          }), AF.f.highest(AF.b.domEventHandlers({
            keydown: FF => "Escape" === FF.key ? (tc.current(), FF.stopPropagation(), !0) : (FF.stopPropagation(), !1)
          })), (0, KF.e)({
            override: [ec(FF, Lc)],
            addToOptions: [Dc]
          }), CF.r.fromClass(class {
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
                (0, yF.sb)(this.view.state, FF) || (0, yF.U)(this.view, FF, lF) || this.scheduleParse()
              }), HF))
            }
          }), ...WF, AF.b.lineWrapping, AF.l.define({
            create: mc(FF, nF, Lc),
            update(cF, IF) {
              const KF = IF.effects.some((FF => FF.is(jc)));
              return IF.docChanged || IF.selection || KF ? (fc(FF, Lc, IF.state.doc.toString()), mc(FF, nF, Lc)(IF.state)) : cF
            },
            provide: FF => AF.u.computeN([FF], (cF => cF.field(FF)))
          }), (0, AF.s)(nc(FF, Lc)), (0, JF.g)(Uc(cF, FF, Lc)), AF.o.fromClass(class {
            constructor(FF) {
              this.view = FF, this.searchPanel = null
            }
            update(FF) {
              const cF = FF.view.dom.querySelector(".cm-search");
              if (cF !== this.searchPanel) {
                if (this.searchPanel = cF, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (FF => {
                  "Escape" === FF.key && (0, BF.d)(this.view), FF.stopPropagation()
                }))
              }
            }
          })];
        Ac && !vF && iF.push(pc(cF ? null !== gF && void 0 !== gF ? gF : tF.j : Jc.d, uc));
        const bF = Yc.current;
        if (bF && !vF) {
          iF.push(... function(FF, cF, IF, KF, sF) {
            let AF = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const uF = (0, RF.r)(IF),
              iF = CF.r.fromClass(class {
                constructor(FF) {
                  this.view = FF, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = qF.k.subscribe("codeCollab", (FF => {
                    FF.docKey === uF && FF.type === RF.e.Updates && (FF.updates ? this.applyUpdates(FF.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(FF) {
                  const cF = JSON.parse(FF).map((FF => ({
                    clientID: FF.clientID,
                    changes: LF.ChangeSet.fromJSON(FF.changes)
                  })));
                  cF.length > 0 && (this.view.dispatch((0, DF.f)(this.view.state, cF)), sF && sF(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(FF) {
                  AF && (FF.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const FF = (0, DF.h)(this.view.state);
                  if (this.pushing || !FF.length) return;
                  const cF = Date.now() - this.lastPushTime;
                  if (cF < XF) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), XF - cF)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), TF);
                  const IF = (0, DF.e)(this.view.state),
                    sF = FF.map((FF => ({
                      clientID: FF.clientID,
                      changes: FF.changes.toJSON()
                    }))),
                    AF = JSON.stringify(sF);
                  AF.length <= RF.f ? xF.gameBridge.send("sendCodeCollab", {
                    rA: RF.d.Push,
                    GA: uF,
                    kA: IF,
                    zA: AF
                  }) : (0, PF.postJsonWithMetricsCookiesAndJsonResponse)(`${KF.gsUrl}/code/collab-push`, aF.q["collab-push"].toBuffer({
                    gameNameWithVariation: KF.gameNameWithVariation,
                    lobbyName: KF.lobbyName,
                    docKey: uF,
                    version: IF,
                    updates: AF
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
                  const FF = (0, DF.e)(this.view.state);
                  (0, PF.postJsonWithMetricsCookiesAndJsonResponse)(`${KF.gsUrl}/code/collab-pull`, aF.q["collab-pull"].toBuffer({
                    gameNameWithVariation: KF.gameNameWithVariation,
                    lobbyName: KF.lobbyName,
                    docKey: uF,
                    fromVersion: FF
                  }), {
                    retries: 1
                  }).then((FF => {
                    this.destroyed || (FF.fullDoc ? qF.k.YG("codeCollabRejoin", {
                      docKey: uF,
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
                  if (FF - this.lastCursorSent < dF) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), dF)));
                  this.lastCursorSent = FF;
                  const cF = this.view.state.selection.main;
                  xF.gameBridge.send("sendCodeCollab", {
                    rA: RF.d.Cursor,
                    GA: uF,
                    VA: cF.anchor,
                    tA: cF.head
                  })
                }
                destroy() {
                  this.destroyed = !0, qF.k.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, DF.c)({
              startVersion: FF,
              clientID: cF
            }), iF]
          }(oc, rc, bF.docKey, bF.httpConfig, (FF => {
            var cF;
            null === (cF = kc.current) || void 0 === cF || cF.call(kc, FF)
          }), kF));
          const FF = function(FF, cF) {
            const IF = (0, RF.r)(FF);
            return {
              extensions: [jF],
              connect(FF) {
                if (cF) {
                  const IF = cF.map((FF => UF.of({
                    playerId: FF.playerId,
                    playerName: FF.playerName,
                    colour: FF.colour,
                    anchor: FF.anchor,
                    head: FF.head,
                    lastMoved: Date.now()
                  })));
                  IF.length > 0 && FF.dispatch({
                    effects: IF
                  })
                }
                const KF = qF.k.subscribe("codeCollab", (cF => {
                    if (cF.docKey === IF)
                      if (cF.type === RF.e.RemoteCursor) FF.dispatch({
                        effects: UF.of({
                          playerId: cF.playerId,
                          playerName: cF.playerName,
                          colour: cF.colour,
                          anchor: cF.anchor,
                          head: cF.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (cF.type === RF.e.Presence) {
                      const IF = JSON.parse(cF.peers),
                        KF = new Set(IF.map((FF => FF.playerId))),
                        sF = FF.state.field(jF),
                        AF = [];
                      for (const [FF] of sF.cursors) KF.has(FF) || AF.push(hF.of(FF));
                      AF.length > 0 && FF.dispatch({
                        effects: AF
                      })
                    }
                  })),
                  sF = setInterval((() => {
                    FF.dom.isConnected ? FF.dispatch({
                      effects: mF.of(Date.now())
                    }) : clearInterval(sF)
                  }), OF);
                return () => {
                  qF.k.unsubscribe(KF), clearInterval(sF)
                }
              }
            }
          }(bF.docKey, bF.existingCursors);
          iF.push(...FF.extensions), Vc.current = FF.connect
        } else Vc.current = null;
        return iF
      }), [cF, ic, nF, oc, rc, Lc, gF, vF, Fc, kF, Ac, uc]);
      if (!ic || !NF && !vF) return (0, Cc.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, Cc.jsx)(SF.b, {})
      });
      const Pc = vF ? `plugin-${vF}-${null!==Fc&&void 0!==Fc?Fc:"index.ts"}` : NF ? `collab-${NF.clientID}` : `local-${cF}`;
      return (0, Cc.jsx)(AF.q, {
        value: vF ? null !== Ic && void 0 !== Ic ? Ic : "" : IF,
        onChange: iF,
        extensions: qc,
        className: "CodeEditorContent",
        theme: ZF ? Bc : "dark",
        editable: kF && !vF,
        basicSetup: Nc,
        onCreateEditor: FF => {
          var cF;
          Qc.current = FF, zc.current = null !== (cF = null === NF || void 0 === NF ? void 0 : NF.clientID) && void 0 !== cF ? cF : null, ac(FF), Sc.current && Sc.current(), Vc.current && (Sc.current = Vc.current(FF))
        }
      }, Pc)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);