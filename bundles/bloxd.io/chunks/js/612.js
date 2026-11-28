export const id = 612;
export const ids = [612];
export const modules = {
  53883: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => BZ
    });
    var eJ = cJ(53887),
      sJ = cJ(53933),
      nJ = cJ(53939),
      WJ = cJ(45),
      PJ = cJ(56),
      xJ = cJ(53951),
      FJ = cJ(53960),
      iJ = cJ(5652),
      hJ = cJ(53969),
      SJ = cJ(2046),
      RJ = cJ(53977),
      CJ = cJ(53989),
      tJ = cJ.n(CJ),
      gJ = cJ(53941),
      pJ = cJ(53944),
      qJ = cJ(1400),
      jJ = cJ(38320),
      IJ = cJ(1266),
      wJ = cJ(3479),
      LJ = cJ(37753),
      AJ = cJ(1532),
      bJ = cJ(640),
      EJ = cJ(1273),
      HJ = cJ(54053),
      aJ = cJ(53892),
      vJ = cJ(53896),
      zJ = cJ(2085),
      QJ = cJ(2498),
      VJ = cJ(18),
      GJ = cJ(1140);
    const kJ = 1e4,
      dJ = 250,
      MJ = 250;
    var YJ = cJ(53914);
    const uJ = 50,
      OJ = 100;
    const KJ = 2e3,
      lJ = aJ.C.define(),
      NJ = aJ.C.define(),
      yJ = aJ.C.define();
    class DJ extends vJ.m {
      constructor(JJ, ZJ, cJ) {
        super(), this.colour = JJ, this.playerName = ZJ, this.showName = cJ
      }
      toDOM() {
        const JJ = document.createElement("span");
        JJ.className = "cm-remote-cursor-wrapper", JJ.style.borderLeftColor = this.colour;
        const ZJ = document.createElement("span");
        if (ZJ.className = "cm-remote-cursor", ZJ.style.borderLeftColor = this.colour, JJ.appendChild(ZJ), this.showName) {
          const ZJ = document.createElement("span");
          ZJ.className = "cm-remote-cursor-name", ZJ.style.backgroundColor = this.colour, ZJ.textContent = this.playerName, JJ.appendChild(ZJ)
        }
        return JJ
      }
      eq(JJ) {
        return this.colour === JJ.colour && this.playerName === JJ.playerName && this.showName === JJ.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function BJ(JJ, ZJ) {
      const cJ = [],
        eJ = [];
      for (const [, WJ] of JJ) {
        const JJ = ZJ - WJ.lastMoved < KJ;
        if (cJ.push({
            pos: WJ.head,
            decoration: vJ.e.widget({
              widget: new DJ(WJ.colour, WJ.playerName, JJ),
              side: 1
            })
          }), WJ.anchor !== WJ.head) {
          const JJ = Math.min(WJ.anchor, WJ.head),
            ZJ = Math.max(WJ.anchor, WJ.head);
          eJ.push({
            from: JJ,
            to: ZJ,
            decoration: vJ.e.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${WJ.colour}33`
              }
            })
          })
        }
      }
      const sJ = new aJ.u,
        nJ = [];
      for (const WJ of cJ) nJ.push({
        bias: 1,
        deco: WJ.decoration,
        from: WJ.pos,
        to: WJ.pos
      });
      for (const WJ of eJ) nJ.push({
        bias: 0,
        deco: WJ.decoration,
        from: WJ.from,
        to: WJ.to
      });
      nJ.sort(((JJ, ZJ) => JJ.from - ZJ.from || JJ.deco.startSide - ZJ.deco.startSide || JJ.bias - ZJ.bias));
      for (const WJ of nJ) sJ.add(WJ.from, WJ.to, WJ.deco);
      return sJ.finish()
    }
    const rJ = aJ.E.define({
      create: () => ({
        cursors: new Map,
        qe: vJ.e.none
      }),
      update(JJ, ZJ) {
        let cJ = JJ.cursors,
          eJ = !1;
        if (ZJ.docChanged) {
          const JJ = new Map;
          for (const [eJ, sJ] of cJ) JJ.set(eJ, {
            ...sJ,
            anchor: ZJ.changes.mapPos(sJ.anchor, 1),
            head: ZJ.changes.mapPos(sJ.head, 1)
          });
          cJ = JJ, eJ = !0
        }
        for (const sJ of ZJ.effects)
          if (sJ.is(lJ)) {
            if (!Number.isInteger(sJ.value.anchor) || !Number.isInteger(sJ.value.head)) {
              console.warn(`Code Editor: ignored player ${sJ.value.playerId}'s cursor at ${sJ.value.anchor}-${sJ.value.head}`);
              continue
            }
            const nJ = ZJ.state.doc.length,
              WJ = {
                ...sJ.value,
                anchor: Math.min(sJ.value.anchor, nJ),
                head: Math.min(sJ.value.head, nJ)
              };
            cJ === JJ.cursors && (cJ = new Map(cJ)), cJ.set(WJ.playerId, WJ), eJ = !0
          } else sJ.is(NJ) ? cJ.has(sJ.value) && (cJ === JJ.cursors && (cJ = new Map(cJ)), cJ.delete(sJ.value), eJ = !0) : sJ.is(yJ) && (eJ = !0);
        return eJ ? {
          cursors: cJ,
          qe: BJ(cJ, Date.now())
        } : JJ
      },
      provide: JJ => vJ.h.qe.from(JJ, (JJ => JJ.qe))
    });
    const mJ = aJ.C.define(),
      fJ = vJ.e.mark({
        class: "CodeInsertFlash"
      }),
      XJ = aJ.E.define({
        create: () => vJ.e.none,
        update(JJ, ZJ) {
          let cJ = JJ.map(ZJ.changes);
          for (const eJ of ZJ.effects) eJ.is(mJ) && (cJ = eJ.value ? vJ.e.set(fJ.range(eJ.value.from, eJ.value.to)) : vJ.e.none);
          return cJ
        },
        provide: JJ => vJ.h.qe.from(JJ)
      }),
      UJ = aJ.E.define({
        create: () => !1,
        update: (JJ, ZJ) => JJ || void 0 !== ZJ.annotation(aJ.J.userEvent) && !ZJ.annotation(aJ.J.remote)
      }),
      TJ = [XJ, UJ];

    function oJ(JJ) {
      return JJ.field(UJ)
    }
    const JZ = 3e4;

    function ZZ(JJ, ZJ) {
      const cJ = (0, WJ.useRef)(null);
      (0, WJ.useEffect)((() => {
        var JJ;
        (null === (JJ = cJ.current) || void 0 === JJ ? void 0 : JJ.path) !== ZJ && (cJ.current = null)
      }), [ZJ]);
      const eJ = JJ => {
        var eJ;
        const sJ = cJ.current;
        if (null === JJ || void 0 === JJ || !JJ.dom.isConnected || !sJ || sJ.path !== ZJ) return;
        cJ.current = null;
        const {
          Ih: WJ
        } = sJ;
        if (WJ && null !== WJ.text && performance.now() - WJ.at < JZ) {
          const ZJ = function(JJ, ZJ) {
            if (JJ === ZJ) return null;
            const cJ = Math.min(JJ.length, ZJ.length);
            let eJ = 0;
            for (; eJ < cJ && JJ[eJ] === ZJ[eJ];) eJ++;
            let sJ = 0;
            for (; sJ < cJ - eJ && JJ[JJ.length - 1 - sJ] === ZJ[ZJ.length - 1 - sJ];) sJ++;
            return {
              from: eJ,
              to: JJ.length - sJ,
              insert: ZJ.slice(eJ, ZJ.length - sJ)
            }
          }(JJ.state.doc.toString(), WJ.text);
          null !== ZJ && JJ.dispatch({
            changes: ZJ,
            userEvent: WJ.placed ? "input" : void 0
          })
        }
        const {
          doc: PJ
        } = JJ.state, xJ = PJ.line(Math.min(Math.max(sJ.line, 1), PJ.lines)), FJ = xJ.from + Math.min(null !== (eJ = sJ.column) && void 0 !== eJ ? eJ : 0, xJ.length);
        JJ.dispatch({
          selection: {
            anchor: FJ
          },
          effects: nJ.e.scrollIntoView(FJ, {
            y: "center"
          }),
          userEvent: null !== WJ && void 0 !== WJ && WJ.placed ? "select" : void 0
        }), !1 !== (null === WJ || void 0 === WJ ? void 0 : WJ.focused) && JJ.focus()
      };
      return (0, AJ.f)("CodeEditorGoToLine", (ZJ => {
        cJ.current = ZJ, eJ(JJ.current)
      })), (0, AJ.f)("CodeEditorKeepEdits", (() => {
        const eJ = JJ.current;
        if (null === eJ || !eJ.dom.isConnected || null === ZJ) return;
        const {
          doc: sJ,
          selection: nJ
        } = eJ.state, {
          head: WJ
        } = nJ.main, PJ = sJ.lineAt(WJ), xJ = {
          text: (0, HJ.o)(eJ.state).length > 0 ? sJ.toString() : null,
          at: performance.now(),
          focused: eJ.hasFocus,
          placed: oJ(eJ.state)
        };
        cJ.current = {
          path: ZJ,
          line: PJ.number,
          column: WJ - PJ.from,
          Ih: xJ
        }
      })), JJ => {
        var sJ;
        const nJ = cJ.current;
        !1 === (null === nJ || void 0 === nJ || null === (sJ = nJ.Ih) || void 0 === sJ ? void 0 : sJ.focused) && nJ.path === ZJ || JJ.focus(), eJ(JJ)
      }
    }
    var cZ = cJ(5122),
      eZ = cJ(1201);

    function sZ(JJ, ZJ) {
      const {
        t: cJ
      } = (0, eZ.y)();
      (0, AJ.f)("CodeEditorInsertText", (eJ => {
        let {
          text: sJ,
          focus: nJ
        } = eJ;
        const WJ = JJ.current,
          PJ = null !== WJ && void 0 !== WJ && WJ.dom.isConnected ? function(JJ, ZJ) {
            if (!oJ(JJ)) return null;
            const {
              from: cJ,
              to: eJ
            } = JJ.selection.main, sJ = cJ + ZJ.length;
            return {
              changes: {
                from: cJ,
                to: eJ,
                insert: ZJ
              },
              selection: {
                anchor: sJ
              },
              effects: [vJ.h.scrollIntoView(sJ, {
                y: "center"
              }), mJ.of({
                from: cJ,
                to: sJ
              })],
              userEvent: "input"
            }
          }(WJ.state, sJ) : null;
        null !== WJ && null !== PJ ? (WJ.dispatch(PJ), nJ && WJ.focus(), setTimeout((() => {
          WJ.dom.isConnected && WJ.dispatch({
            effects: mJ.of(null)
          })
        }), 1500)) : (0, cZ.e)(sJ).then((() => {
          ZJ({
            message: cJ("codeEditorWorld:pickCopied", {
              coords: sJ
            }),
            type: "success"
          })
        }), (JJ => {
          console.error("Pick could not copy the coordinates", JJ), ZJ({
            message: cJ("codeEditorWorld:pickPlaceCursor", {
              coords: sJ
            }),
            type: "warning"
          })
        }))
      }))
    }
    var nZ = cJ(53926);
    const WZ = "#e45649",
      PZ = "#383a42",
      xZ = "#696c77",
      FZ = "#986801",
      iZ = "#e5e5e6",
      hZ = "#fafafa",
      SZ = "#eaeaeb",
      RZ = "#526fff",
      CZ = vJ.h.theme({
        "&": {
          color: PZ,
          backgroundColor: hZ
        },
        ".cm-content": {
          caretColor: RZ
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: RZ
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: PZ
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
          backgroundColor: hZ,
          color: xZ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: iZ
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: SZ
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: SZ,
          borderBottomColor: SZ
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: iZ,
            color: PZ
          }
        }
      }, {
        dark: !1
      }),
      tZ = YJ.b.define([{
        tag: nZ.i.keyword,
        color: "#a626a4"
      }, {
        tag: [nZ.i.name, nZ.i.deleted, nZ.i.character, nZ.i.propertyName, nZ.i.macroName],
        color: WZ
      }, {
        tag: [nZ.i.function(nZ.i.variableName), nZ.i.labelName],
        color: "#4078f2"
      }, {
        tag: [nZ.i.color, nZ.i.constant(nZ.i.name), nZ.i.standard(nZ.i.name)],
        color: FZ
      }, {
        tag: [nZ.i.definition(nZ.i.name), nZ.i.separator],
        color: PZ
      }, {
        tag: [nZ.i.typeName, nZ.i.className, nZ.i.number, nZ.i.changed, nZ.i.annotation, nZ.i.modifier, nZ.i.self, nZ.i.namespace],
        color: "#c18401"
      }, {
        tag: [nZ.i.operator, nZ.i.operatorKeyword, nZ.i.url, nZ.i.escape, nZ.i.regexp, nZ.i.link, nZ.i.special(nZ.i.string)],
        color: "#0184bc"
      }, {
        tag: [nZ.i.meta, nZ.i.comment],
        color: xZ
      }, {
        tag: nZ.i.strong,
        fontWeight: "bold"
      }, {
        tag: nZ.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: nZ.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: nZ.i.link,
        color: xZ,
        textDecoration: "underline"
      }, {
        tag: nZ.i.heading,
        fontWeight: "bold",
        color: WZ
      }, {
        tag: [nZ.i.atom, nZ.i.bool, nZ.i.special(nZ.i.variableName)],
        color: FZ
      }, {
        tag: [nZ.i.processingInstruction, nZ.i.string, nZ.i.inserted],
        color: "#50a14f"
      }, {
        tag: nZ.i.invalid,
        color: "#000000"
      }]),
      gZ = [CZ, (0, YJ.lb)(tZ)];
    var pZ = cJ(38390),
      qZ = cJ(54055);
    const jZ = nJ.j.define(),
      IZ = nJ.k.define({
        create: () => !1,
        update(JJ, ZJ) {
          for (const cJ of ZJ.effects) cJ.is(jZ) && (JJ = cJ.value);
          return JJ
        }
      }),
      wZ = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function LZ(JJ, ZJ) {
      return [IZ, nJ.l.fromClass(class {
        constructor(JJ) {
          this.view = JJ, this.onDown = JJ => {
            const ZJ = JJ.target instanceof Element && null !== JJ.target.closest(".cm-tooltip");
            0 !== JJ.button || ZJ || this.view.state.field(IZ) || this.view.dispatch({
              effects: jZ.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(IZ) && this.view.dispatch({
              effects: jZ.of(!1)
            })
          }, JJ.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), nJ.v.compute(["selection", IZ], (cJ => function(JJ, ZJ, cJ) {
        const eJ = JJ.selection.main;
        return eJ.empty || JJ.field(IZ) || JJ.sliceDoc(eJ.from, eJ.to).trim().length < 2 ? null : {
          pos: eJ.from,
          above: !0,
          create: JJ => {
            const eJ = document.createElement("div");
            eJ.className = "CodeSelectionActions", eJ.setAttribute("role", "toolbar"), eJ.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: sJ,
                label: nJ
              }
              of wZ) {
              if (!cJ && "explain" !== sJ) continue;
              const WJ = document.createElement("button");
              WJ.type = "button", WJ.textContent = nJ, "change" !== sJ && (WJ.title = qZ.b, WJ.dataset.asksAi = "true"), WJ.addEventListener("mousedown", (JJ => {
                JJ.preventDefault()
              })), WJ.addEventListener("click", (() => {
                const cJ = JJ.state.selection.main;
                if (cJ.empty) return;
                const eJ = {
                  action: sJ,
                  path: ZJ,
                  fromLine: JJ.state.doc.lineAt(cJ.from).number,
                  toLine: JJ.state.doc.lineAt(cJ.to > cJ.from && JJ.state.doc.lineAt(cJ.to).from === cJ.to ? cJ.to - 1 : cJ.to).number,
                  text: JJ.state.sliceDoc(cJ.from, cJ.to)
                };
                VJ.j.ph("WorldCodeAiSelection", eJ), JJ.dispatch({
                  selection: {
                    anchor: cJ.to
                  }
                })
              })), eJ.appendChild(WJ)
            }
            return {
              dom: eJ
            }
          }
        }
      }(cJ, JJ, ZJ)))]
    }
    var AZ = cJ(1317);
    const bZ = new Set(["(", "{", "[", "<"]),
      EZ = new Set([")", "}", "]", ">"]),
      HZ = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function aZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function cJ(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = [];
        for (const sJ of JJ) {
          let JJ;
          JJ = "punctuation" === sJ.kind ? HZ.text : "parameterName" === sJ.kind ? HZ.parameterName : ZJ, eJ.push({
            str: sJ.text,
            style: {
              color: JJ,
              opacity: cJ ? .5 : void 0
            }
          })
        }
        return eJ
      }
      const eJ = [];
      if (eJ.push(...cJ(JJ.prefixDisplayParts, HZ.text)), JJ.parameters.length > 0) {
        eJ.push("\n");
        for (let sJ = 0; sJ < JJ.parameters.length; sJ++) {
          const nJ = JJ.parameters[sJ];
          eJ.push("\t"), eJ.push(...cJ(nJ.displayParts, HZ.parameter, null !== ZJ && sJ !== ZJ)), eJ.push("\n")
        }
      }
      return eJ.push(...cJ(JJ.suffixDisplayParts, HZ.suffix)), JJ.documentation && (eJ.push("\n\n"), eJ.push(...cJ(JJ.documentation, HZ.docs))), eJ
    }
    var vZ = function(JJ) {
      return JJ[JJ.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", JJ[JJ.DuplicateIdentifier = 2300] = "DuplicateIdentifier", JJ
    }(vZ || {});
    const zZ = new Set([vZ.DuplicateIdentifier]),
      QZ = new Set([vZ.VariableDefinedElsewhere]),
      VZ = new Set([]),
      GZ = "/index.js";

    function kZ(JJ) {
      return "/" + JJ
    }

    function dZ(JJ, ZJ, cJ) {
      JJ.getSourceFile(ZJ) && JJ.deleteFile(ZJ), JJ.createFile(ZJ, cJ)
    }

    function MZ(JJ) {
      return !!JJ && ((0, wJ.p)(JJ) || (0, wJ.l)(JJ))
    }

    function YZ(JJ, ZJ, cJ) {
      return () => {
        let eJ = [...ZJ.languageService.getSemanticDiagnostics(cJ), ...ZJ.languageService.getSyntacticDiagnostics(cJ)];
        return eJ = eJ.filter((JJ => !(0, bJ.G)(JJ.start) && !(0, bJ.G)(JJ.length) && !zZ.has(JJ.code))), JJ || (eJ = eJ.filter((JJ => !QZ.has(JJ.code)))), eJ.map((JJ => ({
          from: JJ.start,
          to: JJ.start + JJ.length,
          message: "string" === typeof JJ.messageText ? JJ.messageText : JJ.messageText.messageText,
          severity: VZ.has(JJ.code) ? "warning" : "error"
        })))
      }
    }

    function uZ(JJ, ZJ) {
      return cJ => {
        var eJ, sJ;
        const nJ = JJ.languageService.getCompletionsAtPosition(ZJ, cJ.pos, {});
        if (!nJ) return {
          from: cJ.pos,
          options: []
        };
        let WJ = null !== (eJ = null === (sJ = nJ.optionalReplacementSpan) || void 0 === sJ ? void 0 : sJ.start) && void 0 !== eJ ? eJ : cJ.pos;
        if (!nJ.optionalReplacementSpan) {
          const JJ = cJ.state.doc.sliceString(0, cJ.pos);
          for (; WJ > 0 && /[\w$]/.test(JJ[WJ - 1]);) WJ--
        }
        return nJ.entries = nJ.entries.filter((JJ => JJ.kind !== tJ().ScriptElementKind.warning)), {
          from: WJ,
          options: nJ.entries.map((eJ => {
            var sJ, nJ, PJ, xJ;
            const FJ = JJ.languageService.getCompletionEntryDetails(ZJ, cJ.pos, eJ.name, {}, eJ.source, {}, eJ.data),
              iJ = null !== (sJ = null === (nJ = eJ.replacementSpan) || void 0 === nJ ? void 0 : nJ.start) && void 0 !== sJ ? sJ : WJ,
              hJ = eJ.replacementSpan ? eJ.replacementSpan.start + eJ.replacementSpan.length : cJ.pos,
              SJ = null !== (PJ = eJ.insertText) && void 0 !== PJ ? PJ : eJ.name;
            return {
              label: eJ.name,
              detail: null === FJ || void 0 === FJ ? void 0 : FJ.displayParts.map((JJ => JJ.text)).join(""),
              info: null === FJ || void 0 === FJ || null === (xJ = FJ.documentation) || void 0 === xJ ? void 0 : xJ.map((JJ => JJ.text)).join(""),
              apply: JJ => {
                JJ.dispatch({
                  changes: {
                    from: iJ,
                    to: hJ,
                    insert: SJ
                  },
                  selection: {
                    anchor: iJ + SJ.length
                  }
                })
              }
            }
          }))
        }
      }
    }

    function OZ(JJ) {
      return ZJ => {
        const cJ = document.createElement("div");
        cJ.className = "CodeEditorTooltip";
        let eJ = !1;
        return queueMicrotask((() => {
          eJ || (PJ.render((0, AZ.jsx)(SJ.b, {
            text: JJ
          }), cJ), ZJ.requestMeasure())
        })), {
          dom: cJ,
          destroy() {
            eJ = !0, queueMicrotask((() => {
              PJ.unmountComponentAtNode(cJ)
            }))
          }
        }
      }
    }

    function KZ(JJ, ZJ, cJ) {
      return eJ => {
        var sJ;
        if (!ZJ) return [];
        const nJ = null === (sJ = eJ.selection.Mg[0]) || void 0 === sJ ? void 0 : sJ.head;
        if (void 0 === nJ) return [];
        const WJ = JJ.languageService.getSignatureHelpItems(cJ, nJ, {});
        if (!WJ || !WJ.items.length) return [];
        const PJ = WJ.applicableSpan.start - WJ.items[0].prefixDisplayParts.map((JJ => JJ.text)).join("").length,
          xJ = WJ.applicableSpan.start,
          FJ = eJ.doc.lineAt(nJ),
          iJ = FJ.from,
          hJ = Math.min(FJ.to, nJ);
        let SJ, RJ;
        return PJ < iJ ? (SJ = iJ, RJ = hJ) : (SJ = PJ, RJ = xJ), [{
          pos: SJ,
          end: RJ,
          above: !1,
          create: OZ(aZ(WJ.items[0], WJ.argumentIndex))
        }]
      }
    }

    function lZ(JJ, ZJ) {
      return (cJ, eJ, sJ) => {
        const nJ = JJ.languageService.getQuickInfoAtPosition(ZJ, eJ);
        if (!nJ) return [];
        const WJ = nJ.textSpan.start,
          PJ = nJ.textSpan.start + nJ.textSpan.length;
        if (eJ < WJ || eJ >= PJ) return [];
        if (nJ.kind === tJ().ScriptElementKind.memberFunctionElement || nJ.kind === tJ().ScriptElementKind.variableElement && "declare" === nJ.kindModifiers) {
          const JJ = nJ.displayParts.findIndex((JJ => "space" === JJ.kind)); - 1 !== JJ && (nJ.displayParts = nJ.displayParts.slice(JJ));
          const ZJ = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            cJ = nJ.displayParts.findIndex((JJ => "punctuation" === JJ.kind && "(" === JJ.text)); - 1 !== cJ && (ZJ.prefixDisplayParts = nJ.displayParts.slice(0, cJ + 1), nJ.displayParts = nJ.displayParts.slice(cJ + 1));
          const eJ = nJ.displayParts.findLastIndex((JJ => "punctuation" === JJ.kind && ")" === JJ.text)); - 1 !== eJ && (ZJ.suffixDisplayParts = nJ.displayParts.slice(eJ), nJ.displayParts = nJ.displayParts.slice(0, eJ));
          let sJ = 0,
            xJ = [];
          for (const WJ of nJ.displayParts)
            if (bZ.has(WJ.text) ? sJ++ : EZ.has(WJ.text) && sJ--, "lineBreak" !== WJ.kind) {
              if ("space" === WJ.kind) {
                if (0 === xJ.length) continue;
                xJ.push({
                  kind: "space",
                  text: " "
                })
              } else xJ.push(WJ);
              0 === sJ && "," === WJ.text && (ZJ.parameters.push({
                displayParts: xJ
              }), xJ = [])
            } return xJ.length > 0 && ZJ.parameters.push({
            displayParts: xJ
          }), ZJ.documentation = nJ.documentation, [{
            pos: WJ,
            end: PJ,
            above: !0,
            create: OZ(aZ(ZJ))
          }]
        }
        const xJ = [];
        for (const JJ of nJ.displayParts) xJ.push({
          str: JJ.text,
          style: {
            color: HZ.text
          }
        });
        if (nJ.documentation) {
          xJ.push("\n\n");
          for (const JJ of nJ.documentation) xJ.push({
            str: JJ.text,
            style: {
              color: HZ.docs
            }
          })
        }
        return [{
          pos: WJ,
          end: PJ,
          above: !0,
          create: OZ(xJ)
        }]
      }
    }
    const NZ = {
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
      semicolons: tJ().SemicolonPreference.Insert
    };
    const yZ = nJ.j.define(),
      DZ = {
        lineNumbers: !0,
        tabSize: 4
      };

    function BZ(JJ) {
      let {
        isLobbyCode: ZJ,
        code: cJ,
        onChange: PJ,
        canEditCode: SJ,
        setTemporaryMessage: CJ,
        close: bJ,
        showTooltips: DJ,
        lightMode: BJ,
        collabState: mJ,
        onRemoteDocChange: fJ,
        files: XJ,
        activePath: UJ,
        pluginName: oJ,
        pluginFile: JZ,
        pluginSource: cZ,
        setActiveDocReplacer: eZ,
        showAiHints: nZ,
        canAiChangeCode: WZ = SJ
      } = JJ;
      const [PZ, xZ] = (0, WJ.useState)(null), FZ = null === mJ || void 0 === mJ ? void 0 : mJ.version, iZ = null === mJ || void 0 === mJ ? void 0 : mJ.clientID, hZ = (0, WJ.useRef)({
        isLobbyCode: ZJ,
        files: XJ,
        code: cJ,
        activePath: UJ
      }), SZ = (0, WJ.useRef)(fJ);
      SZ.current = fJ;
      const RZ = (0, WJ.useRef)(null),
        CZ = (0, WJ.useRef)(mJ);
      CZ.current = mJ;
      const tZ = (0, WJ.useRef)(null),
        qZ = (0, WJ.useRef)(null),
        jZ = (0, WJ.useRef)(null),
        IZ = (0, WJ.useRef)(bJ);
      IZ.current = bJ;
      const wZ = (0, WJ.useRef)(cJ);
      wZ.current = cJ;
      const bZ = (0, WJ.useRef)(cZ);
      bZ.current = cZ;
      const EZ = function(JJ, ZJ, cJ, eJ) {
        return cJ ? `/plugin-preview/${cJ}/${null!==eJ&&void 0!==eJ?eJ:"index.ts"}` : JJ ? kZ(null !== ZJ && void 0 !== ZJ ? ZJ : IJ.h) : GZ
      }(ZJ, UJ, oJ, JZ);
      (0, WJ.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: JJ,
            files: ZJ,
            code: cJ,
            activePath: eJ
          } = hZ.current, sJ = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: tJ().ModuleKind.ESNext,
            moduleResolution: tJ().ModuleResolutionKind.Bundler,
            target: tJ().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(jJ.h).map((JJ => [JJ.specifier, [JJ.typesVfsPath]])))
            }
          }, nJ = new Map, WJ = [];
          if (JJ) {
            const JJ = null !== ZJ && void 0 !== ZJ ? ZJ : {
              [IJ.h]: cJ || "\n"
            };
            for (const [ZJ, cJ] of Object.entries(JJ)) {
              const JJ = kZ(ZJ);
              nJ.set(JJ, cJ || "\n"), WJ.push(JJ)
            }
            const sJ = kZ(null !== eJ && void 0 !== eJ ? eJ : IJ.h);
            nJ.has(sJ) ? nJ.set(sJ, cJ || "\n") : (nJ.set(sJ, cJ || "\n"), WJ.push(sJ)), nJ.set("/node_modules/@bloxd/index.d.ts", iJ.default), WJ.push("/node_modules/@bloxd/index.d.ts");
            for (const ZJ of Object.values(jJ.h)) {
              nJ.set(ZJ.typesVfsPath, ZJ.types), WJ.push(ZJ.typesVfsPath);
              for (const [JJ, cJ] of Object.entries(ZJ.files)) {
                const eJ = `/plugin-preview/${ZJ.name}/${JJ}`;
                nJ.set(eJ, cJ || "\n"), WJ.push(eJ)
              }
            }
          } else nJ.set(GZ, cJ || "\n"), WJ.push(GZ);
          nJ.set("/globals.d.ts", JJ ? FJ.d : xJ.e), nJ.set("/lib.d.ts", hJ.c), WJ.push("/globals.d.ts", "/lib.d.ts");
          const PJ = RJ.d(nJ),
            SJ = RJ.g(PJ, WJ, tJ(), sJ);
          xZ({
            uh: SJ,
            fsMap: nJ
          })
        }()
      }), []), (0, WJ.useEffect)((() => {
        var JJ, eJ;
        if (!PZ || !ZJ) return;
        const {
          uh: sJ,
          fsMap: nJ
        } = PZ;
        if (function(JJ, ZJ, cJ) {
            const eJ = new Set;
            for (const [sJ, nJ] of Object.entries(cJ)) {
              const cJ = kZ(sJ);
              eJ.add(cJ);
              const WJ = nJ || "\n";
              ZJ.get(cJ) !== WJ && (ZJ.set(cJ, WJ), dZ(JJ, cJ, WJ))
            }
            for (const sJ of [...ZJ.keys()]) "/globals.d.ts" === sJ || "/lib.d.ts" === sJ || sJ.startsWith("/node_modules/") || sJ.startsWith("/plugin-preview/") || eJ.has(sJ) || (ZJ.delete(sJ), JJ.getSourceFile(sJ) && JJ.deleteFile(sJ))
          }(sJ, nJ, null !== XJ && void 0 !== XJ ? XJ : {
            [IJ.h]: cJ || "\n"
          }), oJ) return void dZ(sJ, EZ, cZ || "\n");
        const WJ = null !== (JJ = null === (eJ = RZ.current) || void 0 === eJ ? void 0 : eJ.state.doc.toString()) && void 0 !== JJ ? JJ : cJ;
        dZ(sJ, EZ, WJ || "\n")
      }), [XJ, UJ, PZ, oJ, cZ, EZ, cJ, ZJ]), (0, WJ.useEffect)((() => {
        if (!PZ) return;
        const {
          uh: JJ
        } = PZ;
        dZ(JJ, EZ, (oJ ? cZ : cJ) || "\n")
      }), [cJ, oJ, cZ, EZ, PZ]), (0, WJ.useEffect)((() => () => {
        qZ.current && (qZ.current(), qZ.current = null)
      }), []), (0, WJ.useEffect)((() => (eZ(((JJ, ZJ) => {
        if (oJ) return !1;
        const cJ = RZ.current,
          eJ = CZ.current,
          sJ = eJ ? (0, wJ.v)(eJ.docKey) : null;
        if (!cJ || !eJ || tZ.current !== eJ.clientID || JJ !== sJ) return !1;
        const nJ = cJ.state.doc.toString();
        return nJ !== ZJ && cJ.dispatch({
          changes: {
            from: 0,
            to: nJ.length,
            insert: ZJ
          }
        }), !0
      })), () => {
        RZ.current = null, tZ.current = null, eZ(null)
      })), [eZ, oJ]);
      const HZ = ZJ ? oJ ? null : null !== UJ && void 0 !== UJ ? UJ : IJ.h : pZ.d,
        aZ = ZZ(RZ, HZ);
      sZ(RZ, CJ), (0, AJ.f)("FormatCode", (() => {
        if (!PZ || !RZ.current || oJ) return;
        const {
          uh: JJ,
          fsMap: cJ
        } = PZ, eJ = JJ.getSourceFile(EZ).getFullText();
        let sJ = 0;
        if (ZJ && XJ)
          for (const [ZJ, PJ] of Object.entries(XJ)) ZJ !== (null !== UJ && void 0 !== UJ ? UJ : IJ.h) && (sJ += PJ.length);
        const nJ = function(JJ, ZJ, cJ, eJ, sJ) {
          const nJ = JJ.languageService.getFormattingEditsForDocument(eJ, NZ);
          if (!nJ.length) return EJ.b.error("Code is already formatted.");
          nJ.sort(((JJ, ZJ) => ZJ.span.start - JJ.span.start));
          let WJ = JJ.getSourceFile(eJ).getFullText();
          for (const PJ of nJ) WJ = WJ.slice(0, PJ.span.start) + PJ.Ix + WJ.slice(PJ.span.start + PJ.span.length);
          return WJ !== (cJ ? (0, LJ.j)(WJ, sJ) : (0, LJ.i)(WJ)) ? EJ.b.error("Formatting the code will go beyond the character limit.") : EJ.b.value(WJ)
        }(JJ, 0, ZJ, EZ, sJ);
        if (nJ.isError()) return void CJ({
          message: nJ.asError().message,
          type: "warning"
        });
        const WJ = nJ.getValue();
        WJ && (RZ.current.dispatch({
          changes: {
            from: 0,
            to: eJ.length,
            insert: WJ
          },
          selection: {
            anchor: WJ.length
          }
        }), dZ(JJ, EZ, WJ), PJ(WJ))
      }));
      const vZ = (0, WJ.useMemo)((() => {
        if (!PZ) return [];
        const {
          uh: JJ,
          fsMap: cJ
        } = PZ;
        ! function(JJ, ZJ, cJ, eJ) {
          if (JJ.getSourceFile(cJ)) return;
          const sJ = eJ || "\n";
          ZJ.set(cJ, sJ), JJ.createFile(cJ, sJ)
        }(JJ, cJ, EZ, (oJ ? bZ.current : wZ.current) || "\n");
        const WJ = ZJ && MZ(oJ ? null !== JZ && void 0 !== JZ ? JZ : "index.ts" : UJ),
          PJ = [(0, sJ.c)({
            jsx: !1,
            typescript: WJ
          }), nJ.i.highest(nJ.e.domEventHandlers({
            keydown: JJ => "Escape" === JJ.key ? (IZ.current(), JJ.stopPropagation(), !0) : (JJ.stopPropagation(), !1)
          })), (0, eJ.b)({
            override: [uZ(JJ, EZ)]
          }), vJ.k.fromClass(class {
            constructor(JJ) {
              this.view = JJ, this.timeout = null, this.scheduleParse()
            }
            update(JJ) {
              (JJ.docChanged || JJ.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const JJ = this.view.viewport.to;
                (0, YJ.mb)(this.view.state, JJ) || (0, YJ.N)(this.view, JJ, uJ) || this.scheduleParse()
              }), OJ))
            }
          }), ...TJ, nJ.e.lineWrapping, nJ.k.define({
            create: KZ(JJ, DJ, EZ),
            update(ZJ, cJ) {
              const eJ = cJ.effects.some((JJ => JJ.is(yZ)));
              return cJ.docChanged || cJ.selection || eJ ? (dZ(JJ, EZ, cJ.state.doc.toString() || " "), KZ(JJ, DJ, EZ)(cJ.state)) : ZJ
            },
            provide: JJ => nJ.v.computeN([JJ], (ZJ => ZJ.field(JJ)))
          }), (0, nJ.r)(lZ(JJ, EZ)), (0, pJ.i)(YZ(ZJ, JJ, EZ)), nJ.l.fromClass(class {
            constructor(JJ) {
              this.view = JJ, this.searchPanel = null
            }
            update(JJ) {
              const ZJ = JJ.view.dom.querySelector(".cm-search");
              if (ZJ !== this.searchPanel) {
                if (this.searchPanel = ZJ, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (JJ => {
                  "Escape" === JJ.key && (0, gJ.e)(this.view), JJ.stopPropagation()
                }))
              }
            }
          })];
        nZ && !oJ && PJ.push(LZ(ZJ ? null !== UJ && void 0 !== UJ ? UJ : IJ.h : pZ.d, WZ));
        const xJ = CZ.current;
        if (xJ && !oJ) {
          PJ.push(... function(JJ, ZJ, cJ, eJ, sJ) {
            let nJ = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const WJ = (0, wJ.v)(cJ),
              PJ = vJ.k.fromClass(class {
                constructor(JJ) {
                  this.view = JJ, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = VJ.j.subscribe("codeCollab", (JJ => {
                    JJ.docKey === WJ && JJ.type === wJ.d.Updates && (JJ.updates ? this.applyUpdates(JJ.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(JJ) {
                  const ZJ = JSON.parse(JJ).map((JJ => ({
                    clientID: JJ.clientID,
                    changes: aJ.ChangeSet.fromJSON(JJ.changes)
                  })));
                  ZJ.length > 0 && (this.view.dispatch((0, HJ.l)(this.view.state, ZJ)), sJ && sJ(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(JJ) {
                  nJ && (JJ.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const JJ = (0, HJ.o)(this.view.state);
                  if (this.pushing || !JJ.length) return;
                  const ZJ = Date.now() - this.lastPushTime;
                  if (ZJ < MJ) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), MJ - ZJ)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), kJ);
                  const cJ = (0, HJ.h)(this.view.state),
                    sJ = JJ.map((JJ => ({
                      clientID: JJ.clientID,
                      changes: JJ.changes.toJSON()
                    }))),
                    nJ = JSON.stringify(sJ);
                  nJ.length <= wJ.f ? zJ.gameBridge.send("sendCodeCollab", {
                    vc: wJ.c.Push,
                    zc: WJ,
                    Qc: cJ,
                    kc: nJ
                  }) : (0, GJ.postJsonWithMetricsCookiesAndJsonResponse)(`${eJ.gsUrl}/code/collab-push`, QJ.r["collab-push"].toBuffer({
                    gameNameWithVariation: eJ.gameNameWithVariation,
                    lobbyName: eJ.lobbyName,
                    docKey: WJ,
                    version: cJ,
                    updates: nJ
                  }), {
                    retries: 0
                  }).catch((JJ => {
                    console.error("[CodeCollab] HTTP push failed", JJ)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const JJ = (0, HJ.h)(this.view.state);
                  (0, GJ.postJsonWithMetricsCookiesAndJsonResponse)(`${eJ.gsUrl}/code/collab-pull`, QJ.r["collab-pull"].toBuffer({
                    gameNameWithVariation: eJ.gameNameWithVariation,
                    lobbyName: eJ.lobbyName,
                    docKey: WJ,
                    fromVersion: JJ
                  }), {
                    retries: 1
                  }).then((JJ => {
                    this.destroyed || (JJ.fullDoc ? VJ.j.ph("codeCollabRejoin", {
                      docKey: WJ,
                      doc: JJ.fullDoc,
                      version: JJ.version
                    }) : this.applyUpdates(JJ.updates))
                  })).catch((JJ => {
                    console.error("[CodeCollab] Pull failed", JJ)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const JJ = Date.now();
                  if (JJ - this.lastCursorSent < dJ) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), dJ)));
                  this.lastCursorSent = JJ;
                  const ZJ = this.view.state.selection.main;
                  zJ.gameBridge.send("sendCodeCollab", {
                    vc: wJ.c.Cursor,
                    zc: WJ,
                    uc: ZJ.anchor,
                    Oc: ZJ.head
                  })
                }
                destroy() {
                  this.destroyed = !0, VJ.j.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, HJ.e)({
              startVersion: JJ,
              clientID: ZJ
            }), PJ]
          }(FZ, iZ, xJ.docKey, xJ.httpConfig, (JJ => {
            var ZJ;
            null === (ZJ = SZ.current) || void 0 === ZJ || ZJ.call(SZ, JJ)
          }), SJ));
          const JJ = function(JJ, ZJ) {
            const cJ = (0, wJ.v)(JJ);
            return {
              extensions: [rJ],
              connect(JJ) {
                if (ZJ) {
                  const cJ = ZJ.map((JJ => lJ.of({
                    playerId: JJ.playerId,
                    playerName: JJ.playerName,
                    colour: JJ.colour,
                    anchor: JJ.anchor,
                    head: JJ.head,
                    lastMoved: Date.now()
                  })));
                  cJ.length > 0 && JJ.dispatch({
                    effects: cJ
                  })
                }
                const eJ = VJ.j.subscribe("codeCollab", (ZJ => {
                    if (ZJ.docKey === cJ)
                      if (ZJ.type === wJ.d.RemoteCursor) JJ.dispatch({
                        effects: lJ.of({
                          playerId: ZJ.playerId,
                          playerName: ZJ.playerName,
                          colour: ZJ.colour,
                          anchor: ZJ.anchor,
                          head: ZJ.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (ZJ.type === wJ.d.Presence) {
                      const cJ = JSON.parse(ZJ.peers),
                        eJ = new Set(cJ.map((JJ => JJ.playerId))),
                        sJ = JJ.state.field(rJ),
                        nJ = [];
                      for (const [JJ] of sJ.cursors) eJ.has(JJ) || nJ.push(NJ.of(JJ));
                      nJ.length > 0 && JJ.dispatch({
                        effects: nJ
                      })
                    }
                  })),
                  sJ = setInterval((() => {
                    JJ.dom.isConnected ? JJ.dispatch({
                      effects: yJ.of(Date.now())
                    }) : clearInterval(sJ)
                  }), KJ);
                return () => {
                  VJ.j.unsubscribe(eJ), clearInterval(sJ)
                }
              }
            }
          }(xJ.docKey, xJ.existingCursors);
          PJ.push(...JJ.extensions), jZ.current = JJ.connect
        } else jZ.current = null;
        return PJ
      }), [ZJ, PZ, DJ, FZ, iZ, EZ, UJ, oJ, JZ, SJ, nZ, WZ]);
      if (!PZ || !mJ && !oJ) return (0, AZ.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, AZ.jsx)(qJ.d, {})
      });
      const zZ = oJ ? `plugin-${oJ}-${null!==JZ&&void 0!==JZ?JZ:"index.ts"}` : mJ ? `collab-${mJ.clientID}` : `local-${ZJ}`;
      return (0, AZ.jsx)(nJ.p, {
        value: oJ ? null !== cZ && void 0 !== cZ ? cZ : "" : cJ,
        onChange: PJ,
        extensions: vZ,
        className: "CodeEditorContent",
        theme: BJ ? gZ : "dark",
        editable: SJ && !oJ,
        basicSetup: DZ,
        onCreateEditor: JJ => {
          var ZJ;
          RZ.current = JJ, tZ.current = null !== (ZJ = null === mJ || void 0 === mJ ? void 0 : mJ.clientID) && void 0 !== ZJ ? ZJ : null, aZ(JJ), qZ.current && qZ.current(), jZ.current && (qZ.current = jZ.current(JJ))
        }
      }, zZ)
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);