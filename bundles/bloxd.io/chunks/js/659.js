export const id = 659;
export const ids = [659];
export const modules = {
  57402: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => qn
    });
    var tN = eN(57406),
      ON = eN(57451),
      VN = eN(57457),
      uN = eN(77),
      KN = eN(99),
      HN = eN(57470),
      FN = eN(57474),
      fN = eN(7179),
      rN = eN(57483),
      dN = eN(2386),
      LN = eN(57490),
      BN = eN(57509),
      jN = eN.n(BN),
      TN = eN(57459),
      hN = eN(57461),
      RN = eN(1811),
      XN = eN(40998),
      YN = eN(772),
      gN = eN(3996),
      JN = eN(39877),
      iN = eN(1791),
      wN = eN(742),
      ZN = eN(1478),
      bN = eN(57561),
      GN = eN(57415),
      sN = eN(57419),
      cN = eN(2428),
      oN = eN(3224),
      yN = eN(27),
      CN = eN(1375);
    const MN = 1e4,
      DN = 250,
      pN = 250;
    var vN = eN(57439);
    const IN = 50,
      SN = 100;
    const kN = 2e3,
      UN = GN.L.define(),
      QN = GN.L.define(),
      lN = GN.L.define();
    class xN extends sN.s {
      constructor(NN, nN, eN) {
        super(), this.colour = NN, this.playerName = nN, this.showName = eN
      }
      toDOM() {
        const NN = document.createElement("span");
        NN.className = "cm-remote-cursor-wrapper", NN.style.borderLeftColor = this.colour;
        const nN = document.createElement("span");
        if (nN.className = "cm-remote-cursor", nN.style.borderLeftColor = this.colour, NN.appendChild(nN), this.showName) {
          const nN = document.createElement("span");
          nN.className = "cm-remote-cursor-name", nN.style.backgroundColor = this.colour, nN.textContent = this.playerName, NN.appendChild(nN)
        }
        return NN
      }
      eq(NN) {
        return this.colour === NN.colour && this.playerName === NN.playerName && this.showName === NN.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function aN(NN, nN) {
      const eN = [],
        tN = [];
      for (const [, uN] of NN) {
        const NN = nN - uN.lastMoved < kN;
        if (eN.push({
            pos: uN.head,
            decoration: sN.c.widget({
              widget: new xN(uN.colour, uN.playerName, NN),
              side: 1
            })
          }), uN.anchor !== uN.head) {
          const NN = Math.min(uN.anchor, uN.head),
            nN = Math.max(uN.anchor, uN.head);
          tN.push({
            from: NN,
            to: nN,
            decoration: sN.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${uN.colour}33`
              }
            })
          })
        }
      }
      const ON = new GN.C,
        VN = [];
      for (const uN of eN) VN.push({
        bias: 1,
        deco: uN.decoration,
        from: uN.pos,
        to: uN.pos
      });
      for (const uN of tN) VN.push({
        bias: 0,
        deco: uN.decoration,
        from: uN.from,
        to: uN.to
      });
      VN.sort(((NN, nN) => NN.from - nN.from || NN.deco.startSide - nN.deco.startSide || NN.bias - nN.bias));
      for (const uN of VN) ON.add(uN.from, uN.to, uN.deco);
      return ON.finish()
    }
    const PN = GN.O.define({
      create: () => ({
        cursors: new Map,
        Yn: sN.c.none
      }),
      update(NN, nN) {
        let eN = NN.cursors,
          tN = !1;
        if (nN.docChanged) {
          const NN = new Map;
          for (const [tN, ON] of eN) NN.set(tN, {
            ...ON,
            anchor: nN.changes.mapPos(ON.anchor, 1),
            head: nN.changes.mapPos(ON.head, 1)
          });
          eN = NN, tN = !0
        }
        for (const ON of nN.effects)
          if (ON.is(UN)) {
            if (!Number.isInteger(ON.value.anchor) || !Number.isInteger(ON.value.head)) {
              console.warn(`Code Editor: ignored player ${ON.value.playerId}'s cursor at ${ON.value.anchor}-${ON.value.head}`);
              continue
            }
            const VN = nN.state.doc.length,
              uN = {
                ...ON.value,
                anchor: Math.min(ON.value.anchor, VN),
                head: Math.min(ON.value.head, VN)
              };
            eN === NN.cursors && (eN = new Map(eN)), eN.set(uN.playerId, uN), tN = !0
          } else ON.is(QN) ? eN.has(ON.value) && (eN === NN.cursors && (eN = new Map(eN)), eN.delete(ON.value), tN = !0) : ON.is(lN) && (tN = !0);
        return tN ? {
          cursors: eN,
          Yn: aN(eN, Date.now())
        } : NN
      },
      provide: NN => sN.k.Yn.from(NN, (NN => NN.Yn))
    });
    const EN = GN.L.define(),
      mN = sN.c.mark({
        class: "CodeInsertFlash"
      }),
      WN = GN.O.define({
        create: () => sN.c.none,
        update(NN, nN) {
          let eN = NN.map(nN.changes);
          for (const tN of nN.effects) tN.is(EN) && (eN = tN.value ? sN.c.set(mN.range(tN.value.from, tN.value.to)) : sN.c.none);
          return eN
        },
        provide: NN => sN.k.Yn.from(NN)
      }),
      zN = GN.O.define({
        create: () => !1,
        update: (NN, nN) => NN || void 0 !== nN.annotation(GN.S.userEvent) && !nN.annotation(GN.S.remote)
      }),
      qN = [WN, zN];

    function AN(NN) {
      return NN.field(zN)
    }
    const Nn = 3e4;

    function nn(NN, nN) {
      const eN = (0, uN.useRef)(null);
      (0, uN.useEffect)((() => {
        var NN;
        (null === (NN = eN.current) || void 0 === NN ? void 0 : NN.path) !== nN && (eN.current = null)
      }), [nN]);
      const tN = NN => {
        var tN;
        const ON = eN.current;
        if (null === NN || void 0 === NN || !NN.dom.isConnected || !ON || ON.path !== nN) return;
        eN.current = null;
        const {
          jr: uN
        } = ON;
        if (uN && null !== uN.text && performance.now() - uN.at < Nn) {
          const nN = function(NN, nN) {
            if (NN === nN) return null;
            const eN = Math.min(NN.length, nN.length);
            let tN = 0;
            for (; tN < eN && NN[tN] === nN[tN];) tN++;
            let ON = 0;
            for (; ON < eN - tN && NN[NN.length - 1 - ON] === nN[nN.length - 1 - ON];) ON++;
            return {
              from: tN,
              to: NN.length - ON,
              insert: nN.slice(tN, nN.length - ON)
            }
          }(NN.state.doc.toString(), uN.text);
          null !== nN && NN.dispatch({
            changes: nN,
            userEvent: uN.placed ? "input" : void 0
          })
        }
        const {
          doc: KN
        } = NN.state, HN = KN.line(Math.min(Math.max(ON.line, 1), KN.lines)), FN = HN.from + Math.min(null !== (tN = ON.column) && void 0 !== tN ? tN : 0, HN.length);
        NN.dispatch({
          selection: {
            anchor: FN
          },
          effects: VN.c.scrollIntoView(FN, {
            y: "center"
          }),
          userEvent: null !== uN && void 0 !== uN && uN.placed ? "select" : void 0
        }), !1 !== (null === uN || void 0 === uN ? void 0 : uN.focused) && NN.focus()
      };
      return (0, iN.e)("CodeEditorGoToLine", (nN => {
        eN.current = nN, tN(NN.current)
      })), (0, iN.e)("CodeEditorKeepEdits", (() => {
        const tN = NN.current;
        if (null === tN || !tN.dom.isConnected || null === nN) return;
        const {
          doc: ON,
          selection: VN
        } = tN.state, {
          head: uN
        } = VN.main, KN = ON.lineAt(uN), HN = {
          text: (0, bN.m)(tN.state).length > 0 ? ON.toString() : null,
          at: performance.now(),
          focused: tN.hasFocus,
          placed: AN(tN.state)
        };
        eN.current = {
          path: nN,
          line: KN.number,
          column: uN - KN.from,
          jr: HN
        }
      })), NN => {
        var ON;
        const VN = eN.current;
        !1 === (null === VN || void 0 === VN || null === (ON = VN.jr) || void 0 === ON ? void 0 : ON.focused) && VN.path === nN || NN.focus(), tN(NN)
      }
    }
    var en = eN(4955),
      tn = eN(1441);

    function On(NN, nN) {
      const {
        t: eN
      } = (0, tn.D)();
      (0, iN.e)("CodeEditorInsertText", (tN => {
        let {
          text: ON,
          focus: VN
        } = tN;
        const uN = NN.current,
          KN = null !== uN && void 0 !== uN && uN.dom.isConnected ? function(NN, nN) {
            if (!AN(NN)) return null;
            const {
              from: eN,
              to: tN
            } = NN.selection.main, ON = eN + nN.length;
            return {
              changes: {
                from: eN,
                to: tN,
                insert: nN
              },
              selection: {
                anchor: ON
              },
              effects: [sN.k.scrollIntoView(ON, {
                y: "center"
              }), EN.of({
                from: eN,
                to: ON
              })],
              userEvent: "input"
            }
          }(uN.state, ON) : null;
        null !== uN && null !== KN ? (uN.dispatch(KN), VN && uN.focus(), setTimeout((() => {
          uN.dom.isConnected && uN.dispatch({
            effects: EN.of(null)
          })
        }), 1500)) : (0, en.d)(ON).then((() => {
          nN({
            message: eN("codeEditorWorld:pickCopied", {
              coords: ON
            }),
            type: "success"
          })
        }), (NN => {
          console.error("Pick could not copy the coordinates", NN), nN({
            message: eN("codeEditorWorld:pickPlaceCursor", {
              coords: ON
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Vn = eN(57447);
    const un = "#e45649",
      Kn = "#383a42",
      Hn = "#696c77",
      Fn = "#986801",
      fn = "#e5e5e6",
      rn = "#fafafa",
      dn = "#eaeaeb",
      Ln = "#526fff",
      Bn = sN.k.theme({
        "&": {
          color: Kn,
          backgroundColor: rn
        },
        ".cm-content": {
          caretColor: Ln
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Ln
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: Kn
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
          backgroundColor: rn,
          color: Hn,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: fn
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: dn
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: dn,
          borderBottomColor: dn
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: fn,
            color: Kn
          }
        }
      }, {
        dark: !1
      }),
      jn = vN.d.define([{
        tag: Vn.m.keyword,
        color: "#a626a4"
      }, {
        tag: [Vn.m.name, Vn.m.deleted, Vn.m.character, Vn.m.propertyName, Vn.m.macroName],
        color: un
      }, {
        tag: [Vn.m.function(Vn.m.variableName), Vn.m.labelName],
        color: "#4078f2"
      }, {
        tag: [Vn.m.color, Vn.m.constant(Vn.m.name), Vn.m.standard(Vn.m.name)],
        color: Fn
      }, {
        tag: [Vn.m.definition(Vn.m.name), Vn.m.separator],
        color: Kn
      }, {
        tag: [Vn.m.typeName, Vn.m.className, Vn.m.number, Vn.m.changed, Vn.m.annotation, Vn.m.modifier, Vn.m.self, Vn.m.namespace],
        color: "#c18401"
      }, {
        tag: [Vn.m.operator, Vn.m.operatorKeyword, Vn.m.url, Vn.m.escape, Vn.m.regexp, Vn.m.link, Vn.m.special(Vn.m.string)],
        color: "#0184bc"
      }, {
        tag: [Vn.m.meta, Vn.m.comment],
        color: Hn
      }, {
        tag: Vn.m.strong,
        fontWeight: "bold"
      }, {
        tag: Vn.m.emphasis,
        fontStyle: "italic"
      }, {
        tag: Vn.m.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Vn.m.link,
        color: Hn,
        textDecoration: "underline"
      }, {
        tag: Vn.m.heading,
        fontWeight: "bold",
        color: un
      }, {
        tag: [Vn.m.atom, Vn.m.bool, Vn.m.special(Vn.m.variableName)],
        color: Fn
      }, {
        tag: [Vn.m.processingInstruction, Vn.m.string, Vn.m.inserted],
        color: "#50a14f"
      }, {
        tag: Vn.m.invalid,
        color: "#000000"
      }]),
      Tn = [Bn, (0, vN.ob)(jn)];
    var hn = eN(41076),
      Rn = eN(57567);
    const Xn = VN.g.define(),
      Yn = VN.i.define({
        create: () => !1,
        update(NN, nN) {
          for (const eN of nN.effects) eN.is(Xn) && (NN = eN.value);
          return NN
        }
      }),
      gn = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function Jn(NN, nN) {
      return [Yn, VN.j.fromClass(class {
        constructor(NN) {
          this.view = NN, this.onDown = NN => {
            const nN = NN.target instanceof Element && null !== NN.target.closest(".cm-tooltip");
            0 !== NN.button || nN || this.view.state.field(Yn) || this.view.dispatch({
              effects: Xn.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Yn) && this.view.dispatch({
              effects: Xn.of(!1)
            })
          }, NN.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), VN.q.compute(["selection", Yn], (eN => function(NN, nN, eN) {
        const tN = NN.selection.main;
        return tN.empty || NN.field(Yn) || NN.sliceDoc(tN.from, tN.to).trim().length < 2 ? null : {
          pos: tN.from,
          above: !0,
          create: NN => {
            const tN = document.createElement("div");
            tN.className = "CodeSelectionActions", tN.setAttribute("role", "toolbar"), tN.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: ON,
                label: VN
              }
              of gn) {
              if (!eN && "explain" !== ON) continue;
              const uN = document.createElement("button");
              uN.type = "button", uN.textContent = VN, "change" !== ON && (uN.title = Rn.d, uN.dataset.asksAi = "true"), uN.addEventListener("mousedown", (NN => {
                NN.preventDefault()
              })), uN.addEventListener("click", (() => {
                const eN = NN.state.selection.main;
                if (eN.empty) return;
                const tN = {
                  action: ON,
                  path: nN,
                  fromLine: NN.state.doc.lineAt(eN.from).number,
                  toLine: NN.state.doc.lineAt(eN.to > eN.from && NN.state.doc.lineAt(eN.to).from === eN.to ? eN.to - 1 : eN.to).number,
                  text: NN.state.sliceDoc(eN.from, eN.to)
                };
                yN.k.dr("WorldCodeAiSelection", tN), NN.dispatch({
                  selection: {
                    anchor: eN.to
                  }
                })
              })), tN.appendChild(uN)
            }
            return {
              dom: tN
            }
          }
        }
      }(eN, NN, nN)))]
    }

    function wn(NN, nN, eN) {
      const tN = eN || "\n",
        ON = NN.getSourceFile(nN);
      (null === ON || void 0 === ON ? void 0 : ON.text) !== tN && (ON && NN.deleteFile(nN), NN.createFile(nN, tN))
    }
    const Zn = new WeakMap;

    function bn(NN, nN) {
      let eN;
      const tN = new Map;
      return ON => {
        var VN, uN, KN;
        null === (VN = eN) || void 0 === VN || VN.disconnect(), eN = new sn;
        const HN = eN.whenVisible,
          FN = NN.languageService.getCompletionsAtPosition(nN, ON.pos, {}),
          fN = NN.getSourceFile(nN);
        if (!FN) return {
          from: ON.pos,
          options: []
        };
        let rN = null !== (uN = null === (KN = FN.optionalReplacementSpan) || void 0 === KN ? void 0 : KN.start) && void 0 !== uN ? uN : ON.pos;
        if (!FN.optionalReplacementSpan) {
          const NN = ON.state.doc.sliceString(0, ON.pos);
          for (; rN > 0 && /[\w$]/.test(NN[rN - 1]);) rN--
        }
        const dN = FN.entries.filter((NN => NN.kind !== jN().ScriptElementKind.warning));
        return {
          from: rN,
          options: dN.map((eN => {
            var VN, uN, KN, FN;
            const dN = null !== (VN = null === (uN = eN.replacementSpan) || void 0 === uN ? void 0 : uN.start) && void 0 !== VN ? VN : rN,
              LN = eN.replacementSpan ? eN.replacementSpan.start + eN.replacementSpan.length : ON.pos,
              BN = null !== (KN = eN.insertText) && void 0 !== KN ? KN : eN.name;
            let TN;
            const hN = () => (TN || NN.getSourceFile(nN) !== fN || (TN = NN.languageService.getCompletionEntryDetails(nN, ON.pos, eN.name, {}, eN.source, {}, eN.data)), TN),
              RN = {
                label: eN.name,
                info: () => {
                  var NN;
                  const nN = jN().displayPartsToString(null === (NN = hN()) || void 0 === NN ? void 0 : NN.documentation);
                  return nN ? document.createTextNode(nN) : null
                },
                apply: NN => {
                  NN.dispatch({
                    changes: {
                      from: dN,
                      to: LN,
                      insert: BN
                    },
                    selection: {
                      anchor: dN + BN.length
                    }
                  })
                }
              };
            return Zn.set(RN, {
              details: hN,
              whenVisible: HN,
              knownType: tN,
              typeKey: `${eN.name}\0${null!==(FN=eN.source)&&void 0!==FN?FN:""}`
            }), RN
          }))
        }
      }
    }
    const Gn = {
      position: 80,
      render(NN) {
        const nN = Zn.get(NN);
        if (!nN) return null;
        const eN = document.createElement("span");
        return eN.className = "cm-completionDetail", eN.textContent = nN.knownType.get(nN.typeKey) || "\xa0", nN.whenVisible(eN, (() => {
          const NN = nN.details();
          if (NN) {
            const tN = jN().displayPartsToString(NN.displayParts);
            nN.knownType.set(nN.typeKey, tN), eN.textContent = tN || "\xa0"
          }
        })), eN
      }
    };
    class sn {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((NN => {
          for (const tN of NN) {
            var nN, eN;
            if (tN.isIntersecting) null === (nN = this.observer) || void 0 === nN || nN.unobserve(tN.target), null === (eN = this.callbacks.get(tN.target)) || void 0 === eN || eN()
          }
        })), this.whenVisible = (NN, nN) => {
          this.observer ? (this.callbacks.set(NN, nN), this.observer.observe(NN)) : nN()
        }
      }
      disconnect() {
        var NN;
        null === (NN = this.observer) || void 0 === NN || NN.disconnect()
      }
    }
    var cn = eN(1521);
    const yn = new Set(["(", "{", "[", "<"]),
      Cn = new Set([")", "}", "]", ">"]),
      Mn = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function Dn(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function eN(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = [];
        for (const ON of NN) {
          let NN;
          NN = "punctuation" === ON.kind ? Mn.text : "parameterName" === ON.kind ? Mn.parameterName : nN, tN.push({
            str: ON.text,
            style: {
              color: NN,
              opacity: eN ? .5 : void 0
            }
          })
        }
        return tN
      }
      const tN = [];
      if (tN.push(...eN(NN.prefixDisplayParts, Mn.text)), NN.parameters.length > 0) {
        tN.push("\n");
        for (let ON = 0; ON < NN.parameters.length; ON++) {
          const VN = NN.parameters[ON];
          tN.push("\t"), tN.push(...eN(VN.displayParts, Mn.parameter, null !== nN && ON !== nN)), tN.push("\n")
        }
      }
      return tN.push(...eN(NN.suffixDisplayParts, Mn.suffix)), NN.documentation && (tN.push("\n\n"), tN.push(...eN(NN.documentation, Mn.docs))), tN
    }
    var pn = function(NN) {
      return NN[NN.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", NN[NN.DuplicateIdentifier = 2300] = "DuplicateIdentifier", NN
    }(pn || {});
    const vn = new Set([pn.DuplicateIdentifier]),
      In = new Set([pn.VariableDefinedElsewhere]),
      Sn = new Set([]),
      kn = "/index.js";

    function Un(NN) {
      return "/" + NN
    }

    function Qn(NN) {
      return !!NN && ((0, gN.r)(NN) || (0, gN.p)(NN))
    }

    function xn(NN, nN, eN) {
      return () => {
        let tN = [...nN.languageService.getSemanticDiagnostics(eN), ...nN.languageService.getSyntacticDiagnostics(eN)];
        return tN = tN.filter((NN => !(0, wN.G)(NN.start) && !(0, wN.G)(NN.length) && !vn.has(NN.code))), NN || (tN = tN.filter((NN => !In.has(NN.code)))), tN.map((NN => ({
          from: NN.start,
          to: NN.start + NN.length,
          message: "string" === typeof NN.messageText ? NN.messageText : NN.messageText.messageText,
          severity: Sn.has(NN.code) ? "warning" : "error"
        })))
      }
    }

    function an(NN) {
      return nN => {
        const eN = document.createElement("div");
        eN.className = "CodeEditorTooltip";
        let tN = !1;
        return queueMicrotask((() => {
          tN || (KN.render((0, cn.jsx)(dN.b, {
            text: NN
          }), eN), nN.requestMeasure())
        })), {
          dom: eN,
          destroy() {
            tN = !0, queueMicrotask((() => {
              KN.unmountComponentAtNode(eN)
            }))
          }
        }
      }
    }

    function Pn(NN, nN, eN) {
      return tN => {
        var ON;
        if (!nN) return [];
        const VN = null === (ON = tN.selection.bT[0]) || void 0 === ON ? void 0 : ON.head;
        if (void 0 === VN) return [];
        const uN = NN.languageService.getSignatureHelpItems(eN, VN, {});
        if (!uN || !uN.items.length) return [];
        const KN = uN.applicableSpan.start - uN.items[0].prefixDisplayParts.map((NN => NN.text)).join("").length,
          HN = uN.applicableSpan.start,
          FN = tN.doc.lineAt(VN),
          fN = FN.from,
          rN = Math.min(FN.to, VN);
        let dN, LN;
        return KN < fN ? (dN = fN, LN = rN) : (dN = KN, LN = HN), [{
          pos: dN,
          end: LN,
          above: !1,
          create: an(Dn(uN.items[0], uN.argumentIndex))
        }]
      }
    }

    function En(NN, nN) {
      return (eN, tN, ON) => {
        const VN = NN.languageService.getQuickInfoAtPosition(nN, tN);
        if (!VN) return [];
        const uN = VN.textSpan.start,
          KN = VN.textSpan.start + VN.textSpan.length;
        if (tN < uN || tN >= KN) return [];
        if (VN.kind === jN().ScriptElementKind.memberFunctionElement || VN.kind === jN().ScriptElementKind.variableElement && "declare" === VN.kindModifiers) {
          const NN = VN.displayParts.findIndex((NN => "space" === NN.kind)); - 1 !== NN && (VN.displayParts = VN.displayParts.slice(NN));
          const nN = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            eN = VN.displayParts.findIndex((NN => "punctuation" === NN.kind && "(" === NN.text)); - 1 !== eN && (nN.prefixDisplayParts = VN.displayParts.slice(0, eN + 1), VN.displayParts = VN.displayParts.slice(eN + 1));
          const tN = VN.displayParts.findLastIndex((NN => "punctuation" === NN.kind && ")" === NN.text)); - 1 !== tN && (nN.suffixDisplayParts = VN.displayParts.slice(tN), VN.displayParts = VN.displayParts.slice(0, tN));
          let ON = 0,
            HN = [];
          for (const uN of VN.displayParts)
            if (yn.has(uN.text) ? ON++ : Cn.has(uN.text) && ON--, "lineBreak" !== uN.kind) {
              if ("space" === uN.kind) {
                if (0 === HN.length) continue;
                HN.push({
                  kind: "space",
                  text: " "
                })
              } else HN.push(uN);
              0 === ON && "," === uN.text && (nN.parameters.push({
                displayParts: HN
              }), HN = [])
            } return HN.length > 0 && nN.parameters.push({
            displayParts: HN
          }), nN.documentation = VN.documentation, [{
            pos: uN,
            end: KN,
            above: !0,
            create: an(Dn(nN))
          }]
        }
        const HN = [];
        for (const NN of VN.displayParts) HN.push({
          str: NN.text,
          style: {
            color: Mn.text
          }
        });
        if (VN.documentation) {
          HN.push("\n\n");
          for (const NN of VN.documentation) HN.push({
            str: NN.text,
            style: {
              color: Mn.docs
            }
          })
        }
        return [{
          pos: uN,
          end: KN,
          above: !0,
          create: an(HN)
        }]
      }
    }
    const mn = {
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
      semicolons: jN().SemicolonPreference.Insert
    };
    const Wn = VN.g.define(),
      zn = {
        lineNumbers: !0,
        tabSize: 4
      };

    function qn(NN) {
      let {
        isLobbyCode: nN,
        code: eN,
        onChange: KN,
        canEditCode: dN,
        setTemporaryMessage: BN,
        close: wN,
        showTooltips: xN,
        lightMode: aN,
        collabState: EN,
        onRemoteDocChange: mN,
        files: WN,
        activePath: zN,
        pluginName: AN,
        pluginFile: Nn,
        pluginSource: en,
        setActiveDocReplacer: tn,
        showAiHints: Vn,
        canAiChangeCode: un = dN
      } = NN;
      const [Kn, Hn] = (0, uN.useState)(null), Fn = null === EN || void 0 === EN ? void 0 : EN.version, fn = null === EN || void 0 === EN ? void 0 : EN.clientID, rn = (0, uN.useRef)({
        isLobbyCode: nN,
        files: WN,
        code: eN,
        activePath: zN
      }), dn = (0, uN.useRef)(mN);
      dn.current = mN;
      const Ln = (0, uN.useRef)(null),
        Bn = (0, uN.useRef)(EN);
      Bn.current = EN;
      const jn = (0, uN.useRef)(null),
        Rn = (0, uN.useRef)(null),
        Xn = (0, uN.useRef)(null),
        Yn = (0, uN.useRef)(wN);
      Yn.current = wN;
      const gn = (0, uN.useRef)(eN);
      gn.current = eN;
      const Zn = (0, uN.useRef)(en);
      Zn.current = en;
      const sn = function(NN, nN, eN, tN) {
        return eN ? `/plugin-preview/${eN}/${null!==tN&&void 0!==tN?tN:"index.ts"}` : NN ? Un(null !== nN && void 0 !== nN ? nN : YN.g) : kn
      }(nN, zN, AN, Nn);
      (0, uN.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: NN,
            files: nN,
            code: eN,
            activePath: tN
          } = rn.current, ON = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: jN().ModuleKind.ESNext,
            moduleResolution: jN().ModuleResolutionKind.Bundler,
            target: jN().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(XN.f).map((NN => [NN.specifier, [NN.typesVfsPath]])))
            }
          }, VN = new Map, uN = [];
          if (NN) {
            const NN = null !== nN && void 0 !== nN ? nN : {
              [YN.g]: eN || "\n"
            };
            for (const [nN, eN] of Object.entries(NN)) {
              const NN = Un(nN);
              VN.set(NN, eN || "\n"), uN.push(NN)
            }
            const ON = Un(null !== tN && void 0 !== tN ? tN : YN.g);
            VN.has(ON) ? VN.set(ON, eN || "\n") : (VN.set(ON, eN || "\n"), uN.push(ON)), VN.set("/node_modules/@bloxd/index.d.ts", fN.default), uN.push("/node_modules/@bloxd/index.d.ts");
            for (const nN of Object.values(XN.f)) {
              VN.set(nN.typesVfsPath, nN.types), uN.push(nN.typesVfsPath);
              for (const [NN, eN] of Object.entries(nN.files)) {
                const tN = `/plugin-preview/${nN.name}/${NN}`;
                VN.set(tN, eN || "\n"), uN.push(tN)
              }
            }
          } else VN.set(kn, eN || "\n"), uN.push(kn);
          VN.set("/globals.d.ts", NN ? FN.b : HN.b), VN.set("/lib.d.ts", rN.c), uN.push("/globals.d.ts", "/lib.d.ts");
          const KN = LN.e(VN),
            dN = LN.f(KN, uN, jN(), ON);
          Hn({
            Cr: dN,
            fsMap: VN
          })
        }()
      }), []), (0, uN.useEffect)((() => {
        var NN, tN;
        if (!Kn || !nN) return;
        const {
          Cr: ON,
          fsMap: VN
        } = Kn;
        if (function(NN, nN, eN) {
            const tN = new Set;
            for (const [ON, VN] of Object.entries(eN)) {
              const eN = Un(ON);
              tN.add(eN);
              const uN = VN || "\n";
              nN.get(eN) !== uN && (nN.set(eN, uN), wn(NN, eN, uN))
            }
            for (const ON of [...nN.keys()]) "/globals.d.ts" === ON || "/lib.d.ts" === ON || ON.startsWith("/node_modules/") || ON.startsWith("/plugin-preview/") || tN.has(ON) || (nN.delete(ON), NN.getSourceFile(ON) && NN.deleteFile(ON))
          }(ON, VN, null !== WN && void 0 !== WN ? WN : {
            [YN.g]: eN || "\n"
          }), AN) return void wn(ON, sn, en || "\n");
        const uN = null !== (NN = null === (tN = Ln.current) || void 0 === tN ? void 0 : tN.state.doc.toString()) && void 0 !== NN ? NN : eN;
        wn(ON, sn, uN || "\n")
      }), [WN, zN, Kn, AN, en, sn, eN, nN]), (0, uN.useEffect)((() => {
        if (!Kn) return;
        const {
          Cr: NN
        } = Kn;
        wn(NN, sn, (AN ? en : eN) || "\n")
      }), [eN, AN, en, sn, Kn]), (0, uN.useEffect)((() => () => {
        Rn.current && (Rn.current(), Rn.current = null)
      }), []), (0, uN.useEffect)((() => (tn(((NN, nN) => {
        if (AN) return !1;
        const eN = Ln.current,
          tN = Bn.current,
          ON = tN ? (0, gN.A)(tN.docKey) : null;
        if (!eN || !tN || jn.current !== tN.clientID || NN !== ON) return !1;
        const VN = eN.state.doc.toString();
        return VN !== nN && eN.dispatch({
          changes: {
            from: 0,
            to: VN.length,
            insert: nN
          }
        }), !0
      })), () => {
        Ln.current = null, jn.current = null, tn(null)
      })), [tn, AN]);
      const yn = nN ? AN ? null : null !== zN && void 0 !== zN ? zN : YN.g : hn.b,
        Cn = nn(Ln, yn);
      On(Ln, BN), (0, iN.e)("FormatCode", (() => {
        if (!Kn || !Ln.current || AN) return;
        const {
          Cr: NN,
          fsMap: eN
        } = Kn, tN = NN.getSourceFile(sn).getFullText();
        let ON = 0;
        if (nN && WN)
          for (const [nN, KN] of Object.entries(WN)) nN !== (null !== zN && void 0 !== zN ? zN : YN.g) && (ON += KN.length);
        const VN = function(NN, nN, eN, tN, ON) {
          const VN = NN.languageService.getFormattingEditsForDocument(tN, mn);
          if (!VN.length) return ZN.c.error("Code is already formatted.");
          VN.sort(((NN, nN) => nN.span.start - NN.span.start));
          let uN = NN.getSourceFile(tN).getFullText();
          for (const KN of VN) uN = uN.slice(0, KN.span.start) + KN.iF + uN.slice(KN.span.start + KN.span.length);
          return uN !== (eN ? (0, JN.j)(uN, ON) : (0, JN.i)(uN)) ? ZN.c.error("Formatting the code will go beyond the character limit.") : ZN.c.value(uN)
        }(NN, 0, nN, sn, ON);
        if (VN.isError()) return void BN({
          message: VN.asError().message,
          type: "warning"
        });
        const uN = VN.getValue();
        uN && (Ln.current.dispatch({
          changes: {
            from: 0,
            to: tN.length,
            insert: uN
          },
          selection: {
            anchor: uN.length
          }
        }), wn(NN, sn, uN), KN(uN))
      }));
      const Mn = (0, uN.useMemo)((() => {
        if (!Kn) return [];
        const {
          Cr: NN,
          fsMap: eN
        } = Kn;
        ! function(NN, nN, eN, tN) {
          if (NN.getSourceFile(eN)) return;
          const ON = tN || "\n";
          nN.set(eN, ON), NN.createFile(eN, ON)
        }(NN, eN, sn, (AN ? Zn.current : gn.current) || "\n");
        const uN = nN && Qn(AN ? null !== Nn && void 0 !== Nn ? Nn : "index.ts" : zN),
          KN = [(0, ON.c)({
            jsx: !1,
            typescript: uN
          }), VN.e.highest(VN.c.domEventHandlers({
            keydown: NN => "Escape" === NN.key ? (Yn.current(), NN.stopPropagation(), !0) : (NN.stopPropagation(), !1)
          })), (0, tN.d)({
            override: [bn(NN, sn)],
            addToOptions: [Gn]
          }), sN.p.fromClass(class {
            constructor(NN) {
              this.view = NN, this.timeout = null, this.scheduleParse()
            }
            update(NN) {
              (NN.docChanged || NN.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const NN = this.view.viewport.to;
                (0, vN.pb)(this.view.state, NN) || (0, vN.V)(this.view, NN, IN) || this.scheduleParse()
              }), SN))
            }
          }), ...qN, VN.c.lineWrapping, VN.i.define({
            create: Pn(NN, xN, sn),
            update(nN, eN) {
              const tN = eN.effects.some((NN => NN.is(Wn)));
              return eN.docChanged || eN.selection || tN ? (wn(NN, sn, eN.state.doc.toString()), Pn(NN, xN, sn)(eN.state)) : nN
            },
            provide: NN => VN.q.computeN([NN], (nN => nN.field(NN)))
          }), (0, VN.n)(En(NN, sn)), (0, hN.i)(xn(nN, NN, sn)), VN.j.fromClass(class {
            constructor(NN) {
              this.view = NN, this.searchPanel = null
            }
            update(NN) {
              const nN = NN.view.dom.querySelector(".cm-search");
              if (nN !== this.searchPanel) {
                if (this.searchPanel = nN, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (NN => {
                  "Escape" === NN.key && (0, TN.b)(this.view), NN.stopPropagation()
                }))
              }
            }
          })];
        Vn && !AN && KN.push(Jn(nN ? null !== zN && void 0 !== zN ? zN : YN.g : hn.b, un));
        const HN = Bn.current;
        if (HN && !AN) {
          KN.push(... function(NN, nN, eN, tN, ON) {
            let VN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const uN = (0, gN.A)(eN),
              KN = sN.p.fromClass(class {
                constructor(NN) {
                  this.view = NN, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = yN.k.subscribe("codeCollab", (NN => {
                    NN.docKey === uN && NN.type === gN.f.Updates && (NN.updates ? this.applyUpdates(NN.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(NN) {
                  const nN = JSON.parse(NN).map((NN => ({
                    clientID: NN.clientID,
                    changes: GN.ChangeSet.fromJSON(NN.changes)
                  })));
                  nN.length > 0 && (this.view.dispatch((0, bN.k)(this.view.state, nN)), ON && ON(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(NN) {
                  VN && (NN.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const NN = (0, bN.m)(this.view.state);
                  if (this.pushing || !NN.length) return;
                  const nN = Date.now() - this.lastPushTime;
                  if (nN < pN) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), pN - nN)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), MN);
                  const eN = (0, bN.h)(this.view.state),
                    ON = NN.map((NN => ({
                      clientID: NN.clientID,
                      changes: NN.changes.toJSON()
                    }))),
                    VN = JSON.stringify(ON);
                  VN.length <= gN.j ? cN.gameBridge.send("sendCodeCollab", {
                    RO: gN.c.Push,
                    XO: uN,
                    YO: eN,
                    iO: VN
                  }) : (0, CN.postJsonWithMetricsCookiesAndJsonResponse)(`${tN.gsUrl}/code/collab-push`, oN.m["collab-push"].toBuffer({
                    gameNameWithVariation: tN.gameNameWithVariation,
                    lobbyName: tN.lobbyName,
                    docKey: uN,
                    version: eN,
                    updates: VN
                  }), {
                    retries: 0
                  }).catch((NN => {
                    console.error("[CodeCollab] HTTP push failed", NN)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const NN = (0, bN.h)(this.view.state);
                  (0, CN.postJsonWithMetricsCookiesAndJsonResponse)(`${tN.gsUrl}/code/collab-pull`, oN.m["collab-pull"].toBuffer({
                    gameNameWithVariation: tN.gameNameWithVariation,
                    lobbyName: tN.lobbyName,
                    docKey: uN,
                    fromVersion: NN
                  }), {
                    retries: 1
                  }).then((NN => {
                    this.destroyed || (NN.fullDoc ? yN.k.dr("codeCollabRejoin", {
                      docKey: uN,
                      doc: NN.fullDoc,
                      version: NN.version
                    }) : this.applyUpdates(NN.updates))
                  })).catch((NN => {
                    console.error("[CodeCollab] Pull failed", NN)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const NN = Date.now();
                  if (NN - this.lastCursorSent < DN) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), DN)));
                  this.lastCursorSent = NN;
                  const nN = this.view.state.selection.main;
                  cN.gameBridge.send("sendCodeCollab", {
                    RO: gN.c.Cursor,
                    XO: uN,
                    GO: nN.anchor,
                    sO: nN.head
                  })
                }
                destroy() {
                  this.destroyed = !0, yN.k.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, bN.d)({
              startVersion: NN,
              clientID: nN
            }), KN]
          }(Fn, fn, HN.docKey, HN.httpConfig, (NN => {
            var nN;
            null === (nN = dn.current) || void 0 === nN || nN.call(dn, NN)
          }), dN));
          const NN = function(NN, nN) {
            const eN = (0, gN.A)(NN);
            return {
              extensions: [PN],
              connect(NN) {
                if (nN) {
                  const eN = nN.map((NN => UN.of({
                    playerId: NN.playerId,
                    playerName: NN.playerName,
                    colour: NN.colour,
                    anchor: NN.anchor,
                    head: NN.head,
                    lastMoved: Date.now()
                  })));
                  eN.length > 0 && NN.dispatch({
                    effects: eN
                  })
                }
                const tN = yN.k.subscribe("codeCollab", (nN => {
                    if (nN.docKey === eN)
                      if (nN.type === gN.f.RemoteCursor) NN.dispatch({
                        effects: UN.of({
                          playerId: nN.playerId,
                          playerName: nN.playerName,
                          colour: nN.colour,
                          anchor: nN.anchor,
                          head: nN.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (nN.type === gN.f.Presence) {
                      const eN = JSON.parse(nN.peers),
                        tN = new Set(eN.map((NN => NN.playerId))),
                        ON = NN.state.field(PN),
                        VN = [];
                      for (const [NN] of ON.cursors) tN.has(NN) || VN.push(QN.of(NN));
                      VN.length > 0 && NN.dispatch({
                        effects: VN
                      })
                    }
                  })),
                  ON = setInterval((() => {
                    NN.dom.isConnected ? NN.dispatch({
                      effects: lN.of(Date.now())
                    }) : clearInterval(ON)
                  }), kN);
                return () => {
                  yN.k.unsubscribe(tN), clearInterval(ON)
                }
              }
            }
          }(HN.docKey, HN.existingCursors);
          KN.push(...NN.extensions), Xn.current = NN.connect
        } else Xn.current = null;
        return KN
      }), [nN, Kn, xN, Fn, fn, sn, zN, AN, Nn, dN, Vn, un]);
      if (!Kn || !EN && !AN) return (0, cn.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, cn.jsx)(RN.c, {})
      });
      const Dn = AN ? `plugin-${AN}-${null!==Nn&&void 0!==Nn?Nn:"index.ts"}` : EN ? `collab-${EN.clientID}` : `local-${nN}`;
      return (0, cn.jsx)(VN.l, {
        value: AN ? null !== en && void 0 !== en ? en : "" : eN,
        onChange: KN,
        extensions: Mn,
        className: "CodeEditorContent",
        theme: aN ? Tn : "dark",
        editable: dN && !AN,
        basicSetup: zn,
        onCreateEditor: NN => {
          var nN;
          Ln.current = NN, jn.current = null !== (nN = null === EN || void 0 === EN ? void 0 : EN.clientID) && void 0 !== nN ? nN : null, Cn(NN), Rn.current && Rn.current(), Xn.current && (Rn.current = Xn.current(NN))
        }
      }, Dn)
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);