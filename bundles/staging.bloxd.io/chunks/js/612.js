export const id = 612;
export const ids = [612];
export const modules = {
  53717: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => wR
    });
    var fX = CX(53726),
      aX = CX(53770),
      nX = CX(53774),
      AX = CX(58),
      oX = CX(82),
      iX = CX(53788),
      LX = CX(53791),
      cX = CX(5507),
      dX = CX(53797),
      hX = CX(2113),
      PX = CX(53804),
      GX = CX(53821),
      NX = CX.n(GX),
      eX = CX(53782),
      bX = CX(53785),
      QX = CX(1479),
      TX = CX(38309),
      uX = CX(1329),
      jX = CX(3455),
      SX = CX(37719),
      zX = CX(1585),
      WX = CX(685),
      ZX = CX(1332),
      JX = CX(53866),
      pX = CX(53734),
      BX = CX(53743),
      VX = CX(2140),
      MX = CX(2554),
      UX = CX(27),
      FX = CX(1216);
    const xX = 1e4,
      yX = 250,
      kX = 250;
    var mX = CX(53750);
    const vX = 50,
      KX = 100;
    const qX = 2e3,
      lX = pX.I.define(),
      YX = pX.I.define(),
      DX = pX.I.define();
    class IX extends BX.p {
      constructor(XX, RX, CX) {
        super(), this.colour = XX, this.playerName = RX, this.showName = CX
      }
      toDOM() {
        const XX = document.createElement("span");
        XX.className = "cm-remote-cursor-wrapper", XX.style.borderLeftColor = this.colour;
        const RX = document.createElement("span");
        if (RX.className = "cm-remote-cursor", RX.style.borderLeftColor = this.colour, XX.appendChild(RX), this.showName) {
          const RX = document.createElement("span");
          RX.className = "cm-remote-cursor-name", RX.style.backgroundColor = this.colour, RX.textContent = this.playerName, XX.appendChild(RX)
        }
        return XX
      }
      eq(XX) {
        return this.colour === XX.colour && this.playerName === XX.playerName && this.showName === XX.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function wX(XX, RX) {
      const CX = [],
        fX = [];
      for (const [, AX] of XX) {
        const XX = RX - AX.lastMoved < qX;
        if (CX.push({
            pos: AX.head,
            decoration: BX.c.widget({
              widget: new IX(AX.colour, AX.playerName, XX),
              side: 1
            })
          }), AX.anchor !== AX.head) {
          const XX = Math.min(AX.anchor, AX.head),
            RX = Math.max(AX.anchor, AX.head);
          fX.push({
            from: XX,
            to: RX,
            decoration: BX.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${AX.colour}33`
              }
            })
          })
        }
      }
      const aX = new pX.A,
        nX = [];
      for (const AX of CX) nX.push({
        bias: 1,
        deco: AX.decoration,
        from: AX.pos,
        to: AX.pos
      });
      for (const AX of fX) nX.push({
        bias: 0,
        deco: AX.decoration,
        from: AX.from,
        to: AX.to
      });
      nX.sort(((XX, RX) => XX.from - RX.from || XX.deco.startSide - RX.deco.startSide || XX.bias - RX.bias));
      for (const AX of nX) aX.add(AX.from, AX.to, AX.deco);
      return aX.finish()
    }
    const HX = pX.L.define({
      create: () => ({
        cursors: new Map,
        Sf: BX.c.none
      }),
      update(XX, RX) {
        let CX = XX.cursors,
          fX = !1;
        if (RX.docChanged) {
          const XX = new Map;
          for (const [fX, aX] of CX) XX.set(fX, {
            ...aX,
            anchor: RX.changes.mapPos(aX.anchor, 1),
            head: RX.changes.mapPos(aX.head, 1)
          });
          CX = XX, fX = !0
        }
        for (const aX of RX.effects)
          if (aX.is(lX)) {
            if (!Number.isInteger(aX.value.anchor) || !Number.isInteger(aX.value.head)) {
              console.warn(`Code Editor: ignored player ${aX.value.playerId}'s cursor at ${aX.value.anchor}-${aX.value.head}`);
              continue
            }
            const nX = RX.state.doc.length,
              AX = {
                ...aX.value,
                anchor: Math.min(aX.value.anchor, nX),
                head: Math.min(aX.value.head, nX)
              };
            CX === XX.cursors && (CX = new Map(CX)), CX.set(AX.playerId, AX), fX = !0
          } else aX.is(YX) ? CX.has(aX.value) && (CX === XX.cursors && (CX = new Map(CX)), CX.delete(aX.value), fX = !0) : aX.is(DX) && (fX = !0);
        return fX ? {
          cursors: CX,
          Sf: wX(CX, Date.now())
        } : XX
      },
      provide: XX => BX.h.Sf.from(XX, (XX => XX.Sf))
    });
    const sX = pX.I.define(),
      OX = BX.c.mark({
        class: "CodeInsertFlash"
      }),
      gX = pX.L.define({
        create: () => BX.c.none,
        update(XX, RX) {
          let CX = XX.map(RX.changes);
          for (const fX of RX.effects) fX.is(sX) && (CX = fX.value ? BX.c.set(OX.range(fX.value.from, fX.value.to)) : BX.c.none);
          return CX
        },
        provide: XX => BX.h.Sf.from(XX)
      }),
      EX = pX.L.define({
        create: () => !1,
        update: (XX, RX) => XX || void 0 !== RX.annotation(pX.P.userEvent) && !RX.annotation(pX.P.remote)
      }),
      tX = [gX, EX];

    function rX(XX) {
      return XX.field(EX)
    }
    const XR = 3e4;

    function RR(XX, RX) {
      const CX = (0, AX.useRef)(null);
      (0, AX.useEffect)((() => {
        var XX;
        (null === (XX = CX.current) || void 0 === XX ? void 0 : XX.path) !== RX && (CX.current = null)
      }), [RX]);
      const fX = XX => {
        var fX;
        const aX = CX.current;
        if (null === XX || void 0 === XX || !XX.dom.isConnected || !aX || aX.path !== RX) return;
        CX.current = null;
        const {
          Td: AX
        } = aX;
        if (AX && null !== AX.text && performance.now() - AX.at < XR) {
          const RX = function(XX, RX) {
            if (XX === RX) return null;
            const CX = Math.min(XX.length, RX.length);
            let fX = 0;
            for (; fX < CX && XX[fX] === RX[fX];) fX++;
            let aX = 0;
            for (; aX < CX - fX && XX[XX.length - 1 - aX] === RX[RX.length - 1 - aX];) aX++;
            return {
              from: fX,
              to: XX.length - aX,
              insert: RX.slice(fX, RX.length - aX)
            }
          }(XX.state.doc.toString(), AX.text);
          null !== RX && XX.dispatch({
            changes: RX,
            userEvent: AX.placed ? "input" : void 0
          })
        }
        const {
          doc: oX
        } = XX.state, iX = oX.line(Math.min(Math.max(aX.line, 1), oX.lines)), LX = iX.from + Math.min(null !== (fX = aX.column) && void 0 !== fX ? fX : 0, iX.length);
        XX.dispatch({
          selection: {
            anchor: LX
          },
          effects: nX.c.scrollIntoView(LX, {
            y: "center"
          }),
          userEvent: null !== AX && void 0 !== AX && AX.placed ? "select" : void 0
        }), !1 !== (null === AX || void 0 === AX ? void 0 : AX.focused) && XX.focus()
      };
      return (0, zX.c)("CodeEditorGoToLine", (RX => {
        CX.current = RX, fX(XX.current)
      })), (0, zX.c)("CodeEditorKeepEdits", (() => {
        const fX = XX.current;
        if (null === fX || !fX.dom.isConnected || null === RX) return;
        const {
          doc: aX,
          selection: nX
        } = fX.state, {
          head: AX
        } = nX.main, oX = aX.lineAt(AX), iX = {
          text: (0, JX.l)(fX.state).length > 0 ? aX.toString() : null,
          at: performance.now(),
          focused: fX.hasFocus,
          placed: rX(fX.state)
        };
        CX.current = {
          path: RX,
          line: oX.number,
          column: AX - oX.from,
          Td: iX
        }
      })), XX => {
        var aX;
        const nX = CX.current;
        !1 === (null === nX || void 0 === nX || null === (aX = nX.Td) || void 0 === aX ? void 0 : aX.focused) && nX.path === RX || XX.focus(), fX(XX)
      }
    }
    var CR = CX(5018),
      fR = CX(1275);

    function aR(XX, RX) {
      const {
        t: CX
      } = (0, fR.E)();
      (0, zX.c)("CodeEditorInsertText", (fX => {
        let {
          text: aX,
          focus: nX
        } = fX;
        const AX = XX.current,
          oX = null !== AX && void 0 !== AX && AX.dom.isConnected ? function(XX, RX) {
            if (!rX(XX)) return null;
            const {
              from: CX,
              to: fX
            } = XX.selection.main, aX = CX + RX.length;
            return {
              changes: {
                from: CX,
                to: fX,
                insert: RX
              },
              selection: {
                anchor: aX
              },
              effects: [BX.h.scrollIntoView(aX, {
                y: "center"
              }), sX.of({
                from: CX,
                to: aX
              })],
              userEvent: "input"
            }
          }(AX.state, aX) : null;
        null !== AX && null !== oX ? (AX.dispatch(oX), nX && AX.focus(), setTimeout((() => {
          AX.dom.isConnected && AX.dispatch({
            effects: sX.of(null)
          })
        }), 1500)) : (0, CR.e)(aX).then((() => {
          RX({
            message: CX("codeEditorWorld:pickCopied", {
              coords: aX
            }),
            type: "success"
          })
        }), (XX => {
          console.error("Pick could not copy the coordinates", XX), RX({
            message: CX("codeEditorWorld:pickPlaceCursor", {
              coords: aX
            }),
            type: "warning"
          })
        }))
      }))
    }
    var nR = CX(53765);
    const AR = "#e45649",
      oR = "#383a42",
      iR = "#696c77",
      LR = "#986801",
      cR = "#e5e5e6",
      dR = "#fafafa",
      hR = "#eaeaeb",
      PR = "#526fff",
      GR = BX.h.theme({
        "&": {
          color: oR,
          backgroundColor: dR
        },
        ".cm-content": {
          caretColor: PR
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: PR
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: oR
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
          backgroundColor: dR,
          color: iR,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: cR
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: hR
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: hR,
          borderBottomColor: hR
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: cR,
            color: oR
          }
        }
      }, {
        dark: !1
      }),
      NR = mX.b.define([{
        tag: nR.m.keyword,
        color: "#a626a4"
      }, {
        tag: [nR.m.name, nR.m.deleted, nR.m.character, nR.m.propertyName, nR.m.macroName],
        color: AR
      }, {
        tag: [nR.m.function(nR.m.variableName), nR.m.labelName],
        color: "#4078f2"
      }, {
        tag: [nR.m.color, nR.m.constant(nR.m.name), nR.m.standard(nR.m.name)],
        color: LR
      }, {
        tag: [nR.m.definition(nR.m.name), nR.m.separator],
        color: oR
      }, {
        tag: [nR.m.typeName, nR.m.className, nR.m.number, nR.m.changed, nR.m.annotation, nR.m.modifier, nR.m.self, nR.m.namespace],
        color: "#c18401"
      }, {
        tag: [nR.m.operator, nR.m.operatorKeyword, nR.m.url, nR.m.escape, nR.m.regexp, nR.m.link, nR.m.special(nR.m.string)],
        color: "#0184bc"
      }, {
        tag: [nR.m.meta, nR.m.comment],
        color: iR
      }, {
        tag: nR.m.strong,
        fontWeight: "bold"
      }, {
        tag: nR.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: nR.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: nR.m.link,
        color: iR,
        textDecoration: "underline"
      }, {
        tag: nR.m.heading,
        fontWeight: "bold",
        color: AR
      }, {
        tag: [nR.m.atom, nR.m.bool, nR.m.special(nR.m.variableName)],
        color: LR
      }, {
        tag: [nR.m.processingInstruction, nR.m.string, nR.m.inserted],
        color: "#50a14f"
      }, {
        tag: nR.m.invalid,
        color: "#000000"
      }]),
      eR = [GR, (0, mX.kb)(NR)];
    var bR = CX(38362),
      QR = CX(53868);
    const TR = nX.i.define(),
      uR = nX.k.define({
        create: () => !1,
        update(XX, RX) {
          for (const CX of RX.effects) CX.is(TR) && (XX = CX.value);
          return XX
        }
      }),
      jR = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function SR(XX, RX) {
      return [uR, nX.n.fromClass(class {
        constructor(XX) {
          this.view = XX, this.onDown = XX => {
            const RX = XX.target instanceof Element && null !== XX.target.closest(".cm-tooltip");
            0 !== XX.button || RX || this.view.state.field(uR) || this.view.dispatch({
              effects: TR.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(uR) && this.view.dispatch({
              effects: TR.of(!1)
            })
          }, XX.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), nX.u.compute(["selection", uR], (CX => function(XX, RX, CX) {
        const fX = XX.selection.main;
        return fX.empty || XX.field(uR) || XX.sliceDoc(fX.from, fX.to).trim().length < 2 ? null : {
          pos: fX.from,
          above: !0,
          create: XX => {
            const fX = document.createElement("div");
            fX.className = "CodeSelectionActions", fX.setAttribute("role", "toolbar"), fX.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: aX,
                label: nX
              }
              of jR) {
              if (!CX && "explain" !== aX) continue;
              const AX = document.createElement("button");
              AX.type = "button", AX.textContent = nX, "change" !== aX && (AX.title = QR.b, AX.dataset.asksAi = "true"), AX.addEventListener("mousedown", (XX => {
                XX.preventDefault()
              })), AX.addEventListener("click", (() => {
                const CX = XX.state.selection.main;
                if (CX.empty) return;
                const fX = {
                  action: aX,
                  path: RX,
                  fromLine: XX.state.doc.lineAt(CX.from).number,
                  toLine: XX.state.doc.lineAt(CX.to > CX.from && XX.state.doc.lineAt(CX.to).from === CX.to ? CX.to - 1 : CX.to).number,
                  text: XX.state.sliceDoc(CX.from, CX.to)
                };
                UX.j.ed("WorldCodeAiSelection", fX), XX.dispatch({
                  selection: {
                    anchor: CX.to
                  }
                })
              })), fX.appendChild(AX)
            }
            return {
              dom: fX
            }
          }
        }
      }(CX, XX, RX)))]
    }
    var zR = CX(1373);
    const WR = new Set(["(", "{", "[", "<"]),
      ZR = new Set([")", "}", "]", ">"]),
      JR = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function pR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function CX(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = [];
        for (const aX of XX) {
          let XX;
          XX = "punctuation" === aX.kind ? JR.text : "parameterName" === aX.kind ? JR.parameterName : RX, fX.push({
            str: aX.text,
            style: {
              color: XX,
              opacity: CX ? .5 : void 0
            }
          })
        }
        return fX
      }
      const fX = [];
      if (fX.push(...CX(XX.prefixDisplayParts, JR.text)), XX.parameters.length > 0) {
        fX.push("\n");
        for (let aX = 0; aX < XX.parameters.length; aX++) {
          const nX = XX.parameters[aX];
          fX.push("\t"), fX.push(...CX(nX.displayParts, JR.parameter, null !== RX && aX !== RX)), fX.push("\n")
        }
      }
      return fX.push(...CX(XX.suffixDisplayParts, JR.suffix)), XX.documentation && (fX.push("\n\n"), fX.push(...CX(XX.documentation, JR.docs))), fX
    }
    var BR = function(XX) {
      return XX[XX.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", XX[XX.DuplicateIdentifier = 2300] = "DuplicateIdentifier", XX
    }(BR || {});
    const VR = new Set([BR.DuplicateIdentifier]),
      MR = new Set([BR.VariableDefinedElsewhere]),
      UR = new Set([]),
      FR = "/index.js";

    function xR(XX) {
      return "/" + XX
    }

    function yR(XX, RX, CX) {
      XX.getSourceFile(RX) && XX.deleteFile(RX), XX.createFile(RX, CX)
    }

    function kR(XX) {
      return !!XX && ((0, jX.o)(XX) || (0, jX.l)(XX))
    }

    function mR(XX, RX, CX) {
      return () => {
        let fX = [...RX.languageService.getSemanticDiagnostics(CX), ...RX.languageService.getSyntacticDiagnostics(CX)];
        return fX = fX.filter((XX => !(0, WX.E)(XX.start) && !(0, WX.E)(XX.length) && !VR.has(XX.code))), XX || (fX = fX.filter((XX => !MR.has(XX.code)))), fX.map((XX => ({
          from: XX.start,
          to: XX.start + XX.length,
          message: "string" === typeof XX.messageText ? XX.messageText : XX.messageText.messageText,
          severity: UR.has(XX.code) ? "warning" : "error"
        })))
      }
    }

    function vR(XX, RX) {
      return CX => {
        var fX, aX;
        const nX = XX.languageService.getCompletionsAtPosition(RX, CX.pos, {});
        if (!nX) return {
          from: CX.pos,
          options: []
        };
        let AX = null !== (fX = null === (aX = nX.optionalReplacementSpan) || void 0 === aX ? void 0 : aX.start) && void 0 !== fX ? fX : CX.pos;
        if (!nX.optionalReplacementSpan) {
          const XX = CX.state.doc.sliceString(0, CX.pos);
          for (; AX > 0 && /[\w$]/.test(XX[AX - 1]);) AX--
        }
        return nX.entries = nX.entries.filter((XX => XX.kind !== NX().ScriptElementKind.warning)), {
          from: AX,
          options: nX.entries.map((fX => {
            var aX, nX, oX, iX;
            const LX = XX.languageService.getCompletionEntryDetails(RX, CX.pos, fX.name, {}, fX.source, {}, fX.data),
              cX = null !== (aX = null === (nX = fX.replacementSpan) || void 0 === nX ? void 0 : nX.start) && void 0 !== aX ? aX : AX,
              dX = fX.replacementSpan ? fX.replacementSpan.start + fX.replacementSpan.length : CX.pos,
              hX = null !== (oX = fX.insertText) && void 0 !== oX ? oX : fX.name;
            return {
              label: fX.name,
              detail: null === LX || void 0 === LX ? void 0 : LX.displayParts.map((XX => XX.text)).join(""),
              info: null === LX || void 0 === LX || null === (iX = LX.documentation) || void 0 === iX ? void 0 : iX.map((XX => XX.text)).join(""),
              apply: XX => {
                XX.dispatch({
                  changes: {
                    from: cX,
                    to: dX,
                    insert: hX
                  },
                  selection: {
                    anchor: cX + hX.length
                  }
                })
              }
            }
          }))
        }
      }
    }

    function KR(XX) {
      return RX => {
        const CX = document.createElement("div");
        CX.className = "CodeEditorTooltip";
        let fX = !1;
        return queueMicrotask((() => {
          fX || (oX.render((0, zR.jsx)(hX.e, {
            text: XX
          }), CX), RX.requestMeasure())
        })), {
          dom: CX,
          destroy() {
            fX = !0, queueMicrotask((() => {
              oX.unmountComponentAtNode(CX)
            }))
          }
        }
      }
    }

    function qR(XX, RX, CX) {
      return fX => {
        var aX;
        if (!RX) return [];
        const nX = null === (aX = fX.selection.Je[0]) || void 0 === aX ? void 0 : aX.head;
        if (void 0 === nX) return [];
        const AX = XX.languageService.getSignatureHelpItems(CX, nX, {});
        if (!AX || !AX.items.length) return [];
        const oX = AX.applicableSpan.start - AX.items[0].prefixDisplayParts.map((XX => XX.text)).join("").length,
          iX = AX.applicableSpan.start,
          LX = fX.doc.lineAt(nX),
          cX = LX.from,
          dX = Math.min(LX.to, nX);
        let hX, PX;
        return oX < cX ? (hX = cX, PX = dX) : (hX = oX, PX = iX), [{
          pos: hX,
          end: PX,
          above: !1,
          create: KR(pR(AX.items[0], AX.argumentIndex))
        }]
      }
    }

    function lR(XX, RX) {
      return (CX, fX, aX) => {
        const nX = XX.languageService.getQuickInfoAtPosition(RX, fX);
        if (!nX) return [];
        const AX = nX.textSpan.start,
          oX = nX.textSpan.start + nX.textSpan.length;
        if (fX < AX || fX >= oX) return [];
        if (nX.kind === NX().ScriptElementKind.memberFunctionElement || nX.kind === NX().ScriptElementKind.variableElement && "declare" === nX.kindModifiers) {
          const XX = nX.displayParts.findIndex((XX => "space" === XX.kind)); - 1 !== XX && (nX.displayParts = nX.displayParts.slice(XX));
          const RX = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            CX = nX.displayParts.findIndex((XX => "punctuation" === XX.kind && "(" === XX.text)); - 1 !== CX && (RX.prefixDisplayParts = nX.displayParts.slice(0, CX + 1), nX.displayParts = nX.displayParts.slice(CX + 1));
          const fX = nX.displayParts.findLastIndex((XX => "punctuation" === XX.kind && ")" === XX.text)); - 1 !== fX && (RX.suffixDisplayParts = nX.displayParts.slice(fX), nX.displayParts = nX.displayParts.slice(0, fX));
          let aX = 0,
            iX = [];
          for (const AX of nX.displayParts)
            if (WR.has(AX.text) ? aX++ : ZR.has(AX.text) && aX--, "lineBreak" !== AX.kind) {
              if ("space" === AX.kind) {
                if (0 === iX.length) continue;
                iX.push({
                  kind: "space",
                  text: " "
                })
              } else iX.push(AX);
              0 === aX && "," === AX.text && (RX.parameters.push({
                displayParts: iX
              }), iX = [])
            } return iX.length > 0 && RX.parameters.push({
            displayParts: iX
          }), RX.documentation = nX.documentation, [{
            pos: AX,
            end: oX,
            above: !0,
            create: KR(pR(RX))
          }]
        }
        const iX = [];
        for (const XX of nX.displayParts) iX.push({
          str: XX.text,
          style: {
            color: JR.text
          }
        });
        if (nX.documentation) {
          iX.push("\n\n");
          for (const XX of nX.documentation) iX.push({
            str: XX.text,
            style: {
              color: JR.docs
            }
          })
        }
        return [{
          pos: AX,
          end: oX,
          above: !0,
          create: KR(iX)
        }]
      }
    }
    const YR = {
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
      semicolons: NX().SemicolonPreference.Insert
    };
    const DR = nX.i.define(),
      IR = {
        lineNumbers: !0,
        tabSize: 4
      };

    function wR(XX) {
      let {
        isLobbyCode: RX,
        code: CX,
        onChange: oX,
        canEditCode: hX,
        setTemporaryMessage: GX,
        close: WX,
        showTooltips: IX,
        lightMode: wX,
        collabState: sX,
        onRemoteDocChange: OX,
        files: gX,
        activePath: EX,
        pluginName: rX,
        pluginFile: XR,
        pluginSource: CR,
        setActiveDocReplacer: fR,
        showAiHints: nR,
        canAiChangeCode: AR = hX
      } = XX;
      const [oR, iR] = (0, AX.useState)(null), LR = null === sX || void 0 === sX ? void 0 : sX.version, cR = null === sX || void 0 === sX ? void 0 : sX.clientID, dR = (0, AX.useRef)({
        isLobbyCode: RX,
        files: gX,
        code: CX,
        activePath: EX
      }), hR = (0, AX.useRef)(OX);
      hR.current = OX;
      const PR = (0, AX.useRef)(null),
        GR = (0, AX.useRef)(sX);
      GR.current = sX;
      const NR = (0, AX.useRef)(null),
        QR = (0, AX.useRef)(null),
        TR = (0, AX.useRef)(null),
        uR = (0, AX.useRef)(WX);
      uR.current = WX;
      const jR = (0, AX.useRef)(CX);
      jR.current = CX;
      const WR = (0, AX.useRef)(CR);
      WR.current = CR;
      const ZR = function(XX, RX, CX, fX) {
        return CX ? `/plugin-preview/${CX}/${null!==fX&&void 0!==fX?fX:"index.ts"}` : XX ? xR(null !== RX && void 0 !== RX ? RX : uX.h) : FR
      }(RX, EX, rX, XR);
      (0, AX.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: XX,
            files: RX,
            code: CX,
            activePath: fX
          } = dR.current, aX = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: NX().ModuleKind.ESNext,
            moduleResolution: NX().ModuleResolutionKind.Bundler,
            target: NX().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(TX.f).map((XX => [XX.specifier, [XX.typesVfsPath]])))
            }
          }, nX = new Map, AX = [];
          if (XX) {
            const XX = null !== RX && void 0 !== RX ? RX : {
              [uX.h]: CX || "\n"
            };
            for (const [RX, CX] of Object.entries(XX)) {
              const XX = xR(RX);
              nX.set(XX, CX || "\n"), AX.push(XX)
            }
            const aX = xR(null !== fX && void 0 !== fX ? fX : uX.h);
            nX.has(aX) ? nX.set(aX, CX || "\n") : (nX.set(aX, CX || "\n"), AX.push(aX)), nX.set("/node_modules/@bloxd/index.d.ts", cX.default), AX.push("/node_modules/@bloxd/index.d.ts");
            for (const RX of Object.values(TX.f)) {
              nX.set(RX.typesVfsPath, RX.types), AX.push(RX.typesVfsPath);
              for (const [XX, CX] of Object.entries(RX.files)) {
                const fX = `/plugin-preview/${RX.name}/${XX}`;
                nX.set(fX, CX || "\n"), AX.push(fX)
              }
            }
          } else nX.set(FR, CX || "\n"), AX.push(FR);
          nX.set("/globals.d.ts", XX ? LX.b : iX.d), nX.set("/lib.d.ts", dX.b), AX.push("/globals.d.ts", "/lib.d.ts");
          const oX = PX.e(nX),
            hX = PX.i(oX, AX, NX(), aX);
          iR({
            kd: hX,
            fsMap: nX
          })
        }()
      }), []), (0, AX.useEffect)((() => {
        var XX, fX;
        if (!oR || !RX) return;
        const {
          kd: aX,
          fsMap: nX
        } = oR;
        if (function(XX, RX, CX) {
            const fX = new Set;
            for (const [aX, nX] of Object.entries(CX)) {
              const CX = xR(aX);
              fX.add(CX);
              const AX = nX || "\n";
              RX.get(CX) !== AX && (RX.set(CX, AX), yR(XX, CX, AX))
            }
            for (const aX of [...RX.keys()]) "/globals.d.ts" === aX || "/lib.d.ts" === aX || aX.startsWith("/node_modules/") || aX.startsWith("/plugin-preview/") || fX.has(aX) || (RX.delete(aX), XX.getSourceFile(aX) && XX.deleteFile(aX))
          }(aX, nX, null !== gX && void 0 !== gX ? gX : {
            [uX.h]: CX || "\n"
          }), rX) return void yR(aX, ZR, CR || "\n");
        const AX = null !== (XX = null === (fX = PR.current) || void 0 === fX ? void 0 : fX.state.doc.toString()) && void 0 !== XX ? XX : CX;
        yR(aX, ZR, AX || "\n")
      }), [gX, EX, oR, rX, CR, ZR, CX, RX]), (0, AX.useEffect)((() => {
        if (!oR) return;
        const {
          kd: XX
        } = oR;
        yR(XX, ZR, (rX ? CR : CX) || "\n")
      }), [CX, rX, CR, ZR, oR]), (0, AX.useEffect)((() => () => {
        QR.current && (QR.current(), QR.current = null)
      }), []), (0, AX.useEffect)((() => (fR(((XX, RX) => {
        if (rX) return !1;
        const CX = PR.current,
          fX = GR.current,
          aX = fX ? (0, jX.w)(fX.docKey) : null;
        if (!CX || !fX || NR.current !== fX.clientID || XX !== aX) return !1;
        const nX = CX.state.doc.toString();
        return nX !== RX && CX.dispatch({
          changes: {
            from: 0,
            to: nX.length,
            insert: RX
          }
        }), !0
      })), () => {
        PR.current = null, NR.current = null, fR(null)
      })), [fR, rX]);
      const JR = RX ? rX ? null : null !== EX && void 0 !== EX ? EX : uX.h : bR.e,
        pR = RR(PR, JR);
      aR(PR, GX), (0, zX.c)("FormatCode", (() => {
        if (!oR || !PR.current || rX) return;
        const {
          kd: XX,
          fsMap: CX
        } = oR, fX = XX.getSourceFile(ZR).getFullText();
        let aX = 0;
        if (RX && gX)
          for (const [RX, oX] of Object.entries(gX)) RX !== (null !== EX && void 0 !== EX ? EX : uX.h) && (aX += oX.length);
        const nX = function(XX, RX, CX, fX, aX) {
          const nX = XX.languageService.getFormattingEditsForDocument(fX, YR);
          if (!nX.length) return ZX.d.error("Code is already formatted.");
          nX.sort(((XX, RX) => RX.span.start - XX.span.start));
          let AX = XX.getSourceFile(fX).getFullText();
          for (const oX of nX) AX = AX.slice(0, oX.span.start) + oX.Ti + AX.slice(oX.span.start + oX.span.length);
          return AX !== (CX ? (0, SX.l)(AX, aX) : (0, SX.h)(AX)) ? ZX.d.error("Formatting the code will go beyond the character limit.") : ZX.d.value(AX)
        }(XX, 0, RX, ZR, aX);
        if (nX.isError()) return void GX({
          message: nX.asError().message,
          type: "warning"
        });
        const AX = nX.getValue();
        AX && (PR.current.dispatch({
          changes: {
            from: 0,
            to: fX.length,
            insert: AX
          },
          selection: {
            anchor: AX.length
          }
        }), yR(XX, ZR, AX), oX(AX))
      }));
      const BR = (0, AX.useMemo)((() => {
        if (!oR) return [];
        const {
          kd: XX,
          fsMap: CX
        } = oR;
        ! function(XX, RX, CX, fX) {
          if (XX.getSourceFile(CX)) return;
          const aX = fX || "\n";
          RX.set(CX, aX), XX.createFile(CX, aX)
        }(XX, CX, ZR, (rX ? WR.current : jR.current) || "\n");
        const AX = RX && kR(rX ? null !== XR && void 0 !== XR ? XR : "index.ts" : EX),
          oX = [(0, aX.d)({
            jsx: !1,
            typescript: AX
          }), nX.g.highest(nX.c.domEventHandlers({
            keydown: XX => "Escape" === XX.key ? (uR.current(), XX.stopPropagation(), !0) : (XX.stopPropagation(), !1)
          })), (0, fX.d)({
            override: [vR(XX, ZR)]
          }), BX.o.fromClass(class {
            constructor(XX) {
              this.view = XX, this.timeout = null, this.scheduleParse()
            }
            update(XX) {
              (XX.docChanged || XX.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const XX = this.view.viewport.to;
                (0, mX.lb)(this.view.state, XX) || (0, mX.N)(this.view, XX, vX) || this.scheduleParse()
              }), KX))
            }
          }), ...tX, nX.c.lineWrapping, nX.k.define({
            create: qR(XX, IX, ZR),
            update(RX, CX) {
              const fX = CX.effects.some((XX => XX.is(DR)));
              return CX.docChanged || CX.selection || fX ? (yR(XX, ZR, CX.state.doc.toString() || " "), qR(XX, IX, ZR)(CX.state)) : RX
            },
            provide: XX => nX.u.computeN([XX], (RX => RX.field(XX)))
          }), (0, nX.s)(lR(XX, ZR)), (0, bX.c)(mR(RX, XX, ZR)), nX.n.fromClass(class {
            constructor(XX) {
              this.view = XX, this.searchPanel = null
            }
            update(XX) {
              const RX = XX.view.dom.querySelector(".cm-search");
              if (RX !== this.searchPanel) {
                if (this.searchPanel = RX, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (XX => {
                  "Escape" === XX.key && (0, eX.b)(this.view), XX.stopPropagation()
                }))
              }
            }
          })];
        nR && !rX && oX.push(SR(RX ? null !== EX && void 0 !== EX ? EX : uX.h : bR.e, AR));
        const iX = GR.current;
        if (iX && !rX) {
          oX.push(... function(XX, RX, CX, fX, aX) {
            let nX = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const AX = (0, jX.w)(CX),
              oX = BX.o.fromClass(class {
                constructor(XX) {
                  this.view = XX, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = UX.j.subscribe("codeCollab", (XX => {
                    XX.docKey === AX && XX.type === jX.f.Updates && (XX.updates ? this.applyUpdates(XX.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(XX) {
                  const RX = JSON.parse(XX).map((XX => ({
                    clientID: XX.clientID,
                    changes: pX.ChangeSet.fromJSON(XX.changes)
                  })));
                  RX.length > 0 && (this.view.dispatch((0, JX.h)(this.view.state, RX)), aX && aX(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(XX) {
                  nX && (XX.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const XX = (0, JX.l)(this.view.state);
                  if (this.pushing || !XX.length) return;
                  const RX = Date.now() - this.lastPushTime;
                  if (RX < kX) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), kX - RX)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), xX);
                  const CX = (0, JX.d)(this.view.state),
                    aX = XX.map((XX => ({
                      clientID: XX.clientID,
                      changes: XX.changes.toJSON()
                    }))),
                    nX = JSON.stringify(aX);
                  nX.length <= jX.h ? VX.gameBridge.send("sendCodeCollab", {
                    VC: jX.b.Push,
                    MC: AX,
                    UC: CX,
                    yC: nX
                  }) : (0, FX.postJsonWithMetricsCookiesAndJsonResponse)(`${fX.gsUrl}/code/collab-push`, MX.n["collab-push"].toBuffer({
                    gameNameWithVariation: fX.gameNameWithVariation,
                    lobbyName: fX.lobbyName,
                    docKey: AX,
                    version: CX,
                    updates: nX
                  }), {
                    retries: 0
                  }).catch((XX => {
                    console.error("[CodeCollab] HTTP push failed", XX)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const XX = (0, JX.d)(this.view.state);
                  (0, FX.postJsonWithMetricsCookiesAndJsonResponse)(`${fX.gsUrl}/code/collab-pull`, MX.n["collab-pull"].toBuffer({
                    gameNameWithVariation: fX.gameNameWithVariation,
                    lobbyName: fX.lobbyName,
                    docKey: AX,
                    fromVersion: XX
                  }), {
                    retries: 1
                  }).then((XX => {
                    this.destroyed || (XX.fullDoc ? UX.j.ed("codeCollabRejoin", {
                      docKey: AX,
                      doc: XX.fullDoc,
                      version: XX.version
                    }) : this.applyUpdates(XX.updates))
                  })).catch((XX => {
                    console.error("[CodeCollab] Pull failed", XX)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const XX = Date.now();
                  if (XX - this.lastCursorSent < yX) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), yX)));
                  this.lastCursorSent = XX;
                  const RX = this.view.state.selection.main;
                  VX.gameBridge.send("sendCodeCollab", {
                    VC: jX.b.Cursor,
                    MC: AX,
                    KC: RX.anchor,
                    qC: RX.head
                  })
                }
                destroy() {
                  this.destroyed = !0, UX.j.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, JX.c)({
              startVersion: XX,
              clientID: RX
            }), oX]
          }(LR, cR, iX.docKey, iX.httpConfig, (XX => {
            var RX;
            null === (RX = hR.current) || void 0 === RX || RX.call(hR, XX)
          }), hX));
          const XX = function(XX, RX) {
            const CX = (0, jX.w)(XX);
            return {
              extensions: [HX],
              connect(XX) {
                if (RX) {
                  const CX = RX.map((XX => lX.of({
                    playerId: XX.playerId,
                    playerName: XX.playerName,
                    colour: XX.colour,
                    anchor: XX.anchor,
                    head: XX.head,
                    lastMoved: Date.now()
                  })));
                  CX.length > 0 && XX.dispatch({
                    effects: CX
                  })
                }
                const fX = UX.j.subscribe("codeCollab", (RX => {
                    if (RX.docKey === CX)
                      if (RX.type === jX.f.RemoteCursor) XX.dispatch({
                        effects: lX.of({
                          playerId: RX.playerId,
                          playerName: RX.playerName,
                          colour: RX.colour,
                          anchor: RX.anchor,
                          head: RX.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (RX.type === jX.f.Presence) {
                      const CX = JSON.parse(RX.peers),
                        fX = new Set(CX.map((XX => XX.playerId))),
                        aX = XX.state.field(HX),
                        nX = [];
                      for (const [XX] of aX.cursors) fX.has(XX) || nX.push(YX.of(XX));
                      nX.length > 0 && XX.dispatch({
                        effects: nX
                      })
                    }
                  })),
                  aX = setInterval((() => {
                    XX.dom.isConnected ? XX.dispatch({
                      effects: DX.of(Date.now())
                    }) : clearInterval(aX)
                  }), qX);
                return () => {
                  UX.j.unsubscribe(fX), clearInterval(aX)
                }
              }
            }
          }(iX.docKey, iX.existingCursors);
          oX.push(...XX.extensions), TR.current = XX.connect
        } else TR.current = null;
        return oX
      }), [RX, oR, IX, LR, cR, ZR, EX, rX, XR, hX, nR, AR]);
      if (!oR || !sX && !rX) return (0, zR.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, zR.jsx)(QX.c, {})
      });
      const VR = rX ? `plugin-${rX}-${null!==XR&&void 0!==XR?XR:"index.ts"}` : sX ? `collab-${sX.clientID}` : `local-${RX}`;
      return (0, zR.jsx)(nX.q, {
        value: rX ? null !== CR && void 0 !== CR ? CR : "" : CX,
        onChange: oX,
        extensions: BR,
        className: "CodeEditorContent",
        theme: wX ? eR : "dark",
        editable: hX && !rX,
        basicSetup: IR,
        onCreateEditor: XX => {
          var RX;
          PR.current = XX, NR.current = null !== (RX = null === sX || void 0 === sX ? void 0 : sX.clientID) && void 0 !== RX ? RX : null, pR(XX), QR.current && QR.current(), TR.current && (QR.current = TR.current(XX))
        }
      }, VR)
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);