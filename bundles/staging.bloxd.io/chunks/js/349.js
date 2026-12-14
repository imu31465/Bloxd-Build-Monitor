export const id = 349;
export const ids = [349];
export const modules = {
  54791: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => TQ
    });
    var lY = bY(54795),
      HY = bY(54834),
      vY = bY(54838),
      qY = bY(64),
      BY = bY(84),
      VY = bY(54855),
      yY = bY(54864),
      pY = bY(7430),
      ZY = bY(54869),
      fY = bY(2503),
      CY = bY(54877),
      oY = bY(54896),
      FY = bY.n(oY),
      xY = bY(54846),
      KY = bY(54848),
      eY = bY(1914),
      DY = bY(41884),
      GY = bY(769),
      AY = bY(4151),
      LY = bY(40946),
      mY = bY(1897),
      PY = bY(739),
      rY = bY(1555),
      jY = bY(54944),
      cY = bY(54799),
      hY = bY(54805),
      wY = bY(2547),
      dY = bY(3302),
      gY = bY(18),
      zY = bY(1447);
    const iY = 1e4,
      uY = 250,
      OY = 250;
    var WY = bY(54822);
    const tY = 50,
      EY = 100;
    const UY = 2e3,
      NY = cY.F.define(),
      IY = cY.F.define(),
      sY = cY.F.define();
    class nY extends hY.r {
      constructor(YY, QY, bY) {
        super(), this.colour = YY, this.playerName = QY, this.showName = bY
      }
      toDOM() {
        const YY = document.createElement("span");
        YY.className = "cm-remote-cursor-wrapper", YY.style.borderLeftColor = this.colour;
        const QY = document.createElement("span");
        if (QY.className = "cm-remote-cursor", QY.style.borderLeftColor = this.colour, YY.appendChild(QY), this.showName) {
          const QY = document.createElement("span");
          QY.className = "cm-remote-cursor-name", QY.style.backgroundColor = this.colour, QY.textContent = this.playerName, YY.appendChild(QY)
        }
        return YY
      }
      eq(YY) {
        return this.colour === YY.colour && this.playerName === YY.playerName && this.showName === YY.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function MY(YY, QY) {
      const bY = [],
        lY = [];
      for (const [, qY] of YY) {
        const YY = QY - qY.lastMoved < UY;
        if (bY.push({
            pos: qY.head,
            decoration: hY.d.widget({
              widget: new nY(qY.colour, qY.playerName, YY),
              side: 1
            })
          }), qY.anchor !== qY.head) {
          const YY = Math.min(qY.anchor, qY.head),
            QY = Math.max(qY.anchor, qY.head);
          lY.push({
            from: YY,
            to: QY,
            decoration: hY.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${qY.colour}33`
              }
            })
          })
        }
      }
      const HY = new cY.y,
        vY = [];
      for (const qY of bY) vY.push({
        bias: 1,
        deco: qY.decoration,
        from: qY.pos,
        to: qY.pos
      });
      for (const qY of lY) vY.push({
        bias: 0,
        deco: qY.decoration,
        from: qY.from,
        to: qY.to
      });
      vY.sort(((YY, QY) => YY.from - QY.from || YY.deco.startSide - QY.deco.startSide || YY.bias - QY.bias));
      for (const qY of vY) HY.add(qY.from, qY.to, qY.deco);
      return HY.finish()
    }
    const aY = cY.G.define({
      create: () => ({
        cursors: new Map,
        cl: hY.d.none
      }),
      update(YY, QY) {
        let bY = YY.cursors,
          lY = !1;
        if (QY.docChanged) {
          const YY = new Map;
          for (const [lY, HY] of bY) YY.set(lY, {
            ...HY,
            anchor: QY.changes.mapPos(HY.anchor, 1),
            head: QY.changes.mapPos(HY.head, 1)
          });
          bY = YY, lY = !0
        }
        for (const HY of QY.effects)
          if (HY.is(NY)) {
            if (!Number.isInteger(HY.value.anchor) || !Number.isInteger(HY.value.head)) {
              console.warn(`Code Editor: ignored player ${HY.value.playerId}'s cursor at ${HY.value.anchor}-${HY.value.head}`);
              continue
            }
            const vY = QY.state.doc.length,
              qY = {
                ...HY.value,
                anchor: Math.min(HY.value.anchor, vY),
                head: Math.min(HY.value.head, vY)
              };
            bY === YY.cursors && (bY = new Map(bY)), bY.set(qY.playerId, qY), lY = !0
          } else HY.is(IY) ? bY.has(HY.value) && (bY === YY.cursors && (bY = new Map(bY)), bY.delete(HY.value), lY = !0) : HY.is(sY) && (lY = !0);
        return lY ? {
          cursors: bY,
          cl: MY(bY, Date.now())
        } : YY
      },
      provide: YY => hY.i.cl.from(YY, (YY => YY.cl))
    });
    const XY = cY.F.define(),
      TY = hY.d.mark({
        class: "CodeInsertFlash"
      }),
      RY = cY.G.define({
        create: () => hY.d.none,
        update(YY, QY) {
          let bY = YY.map(QY.changes);
          for (const lY of QY.effects) lY.is(XY) && (bY = lY.value ? hY.d.set(TY.range(lY.value.from, lY.value.to)) : hY.d.none);
          return bY
        },
        provide: YY => hY.i.cl.from(YY)
      }),
      SY = cY.G.define({
        create: () => !1,
        update: (YY, QY) => YY || void 0 !== QY.annotation(cY.L.userEvent) && !QY.annotation(cY.L.remote)
      }),
      JY = [RY, SY];

    function kY(YY) {
      return YY.field(SY)
    }
    const YQ = 3e4;

    function QQ(YY, QY) {
      const bY = (0, qY.useRef)(null);
      (0, qY.useEffect)((() => {
        var YY;
        (null === (YY = bY.current) || void 0 === YY ? void 0 : YY.path) !== QY && (bY.current = null)
      }), [QY]);
      const lY = YY => {
        var lY;
        const HY = bY.current;
        if (null === YY || void 0 === YY || !YY.dom.isConnected || !HY || HY.path !== QY) return;
        bY.current = null;
        const {
          kp: qY
        } = HY;
        if (qY && null !== qY.text && performance.now() - qY.at < YQ) {
          const QY = function(YY, QY) {
            if (YY === QY) return null;
            const bY = Math.min(YY.length, QY.length);
            let lY = 0;
            for (; lY < bY && YY[lY] === QY[lY];) lY++;
            let HY = 0;
            for (; HY < bY - lY && YY[YY.length - 1 - HY] === QY[QY.length - 1 - HY];) HY++;
            return {
              from: lY,
              to: YY.length - HY,
              insert: QY.slice(lY, QY.length - HY)
            }
          }(YY.state.doc.toString(), qY.text);
          null !== QY && YY.dispatch({
            changes: QY,
            userEvent: qY.placed ? "input" : void 0
          })
        }
        const {
          doc: BY
        } = YY.state, VY = BY.line(Math.min(Math.max(HY.line, 1), BY.lines)), yY = VY.from + Math.min(null !== (lY = HY.column) && void 0 !== lY ? lY : 0, VY.length);
        YY.dispatch({
          selection: {
            anchor: yY
          },
          effects: vY.e.scrollIntoView(yY, {
            y: "center"
          }),
          userEvent: null !== qY && void 0 !== qY && qY.placed ? "select" : void 0
        }), !1 !== (null === qY || void 0 === qY ? void 0 : qY.focused) && YY.focus()
      };
      return (0, mY.e)("CodeEditorGoToLine", (QY => {
        bY.current = QY, lY(YY.current)
      })), (0, mY.e)("CodeEditorKeepEdits", (() => {
        const lY = YY.current;
        if (null === lY || !lY.dom.isConnected || null === QY) return;
        const {
          doc: HY,
          selection: vY
        } = lY.state, {
          head: qY
        } = vY.main, BY = HY.lineAt(qY), VY = {
          text: (0, jY.l)(lY.state).length > 0 ? HY.toString() : null,
          at: performance.now(),
          focused: lY.hasFocus,
          placed: kY(lY.state)
        };
        bY.current = {
          path: QY,
          line: BY.number,
          column: qY - BY.from,
          kp: VY
        }
      })), YY => {
        var HY;
        const vY = bY.current;
        !1 === (null === vY || void 0 === vY || null === (HY = vY.kp) || void 0 === HY ? void 0 : HY.focused) && vY.path === QY || YY.focus(), lY(YY)
      }
    }
    var bQ = bY(5126),
      lQ = bY(1517);

    function HQ(YY, QY) {
      const {
        t: bY
      } = (0, lQ.B)();
      (0, mY.e)("CodeEditorInsertText", (lY => {
        let {
          text: HY,
          focus: vY
        } = lY;
        const qY = YY.current,
          BY = null !== qY && void 0 !== qY && qY.dom.isConnected ? function(YY, QY) {
            if (!kY(YY)) return null;
            const {
              from: bY,
              to: lY
            } = YY.selection.main, HY = bY + QY.length;
            return {
              changes: {
                from: bY,
                to: lY,
                insert: QY
              },
              selection: {
                anchor: HY
              },
              effects: [hY.i.scrollIntoView(HY, {
                y: "center"
              }), XY.of({
                from: bY,
                to: HY
              })],
              userEvent: "input"
            }
          }(qY.state, HY) : null;
        null !== qY && null !== BY ? (qY.dispatch(BY), vY && qY.focus(), setTimeout((() => {
          qY.dom.isConnected && qY.dispatch({
            effects: XY.of(null)
          })
        }), 1500)) : (0, bQ.k)(HY).then((() => {
          QY({
            message: bY("codeEditorWorld:pickCopied", {
              coords: HY
            }),
            type: "success"
          })
        }), (YY => {
          console.error("Pick could not copy the coordinates", YY), QY({
            message: bY("codeEditorWorld:pickPlaceCursor", {
              coords: HY
            }),
            type: "warning"
          })
        }))
      }))
    }
    var vQ = bY(54832);
    const qQ = "#e45649",
      BQ = "#383a42",
      VQ = "#696c77",
      yQ = "#986801",
      pQ = "#e5e5e6",
      ZQ = "#fafafa",
      fQ = "#eaeaeb",
      CQ = "#526fff",
      oQ = hY.i.theme({
        "&": {
          color: BQ,
          backgroundColor: ZQ
        },
        ".cm-content": {
          caretColor: CQ
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: CQ
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: BQ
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
          backgroundColor: ZQ,
          color: VQ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: pQ
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: fQ
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: fQ,
          borderBottomColor: fQ
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: pQ,
            color: BQ
          }
        }
      }, {
        dark: !1
      }),
      FQ = WY.b.define([{
        tag: vQ.g.keyword,
        color: "#a626a4"
      }, {
        tag: [vQ.g.name, vQ.g.deleted, vQ.g.character, vQ.g.propertyName, vQ.g.macroName],
        color: qQ
      }, {
        tag: [vQ.g.function(vQ.g.variableName), vQ.g.labelName],
        color: "#4078f2"
      }, {
        tag: [vQ.g.color, vQ.g.constant(vQ.g.name), vQ.g.standard(vQ.g.name)],
        color: yQ
      }, {
        tag: [vQ.g.definition(vQ.g.name), vQ.g.separator],
        color: BQ
      }, {
        tag: [vQ.g.typeName, vQ.g.className, vQ.g.number, vQ.g.changed, vQ.g.annotation, vQ.g.modifier, vQ.g.self, vQ.g.namespace],
        color: "#c18401"
      }, {
        tag: [vQ.g.operator, vQ.g.operatorKeyword, vQ.g.url, vQ.g.escape, vQ.g.regexp, vQ.g.link, vQ.g.special(vQ.g.string)],
        color: "#0184bc"
      }, {
        tag: [vQ.g.meta, vQ.g.comment],
        color: VQ
      }, {
        tag: vQ.g.strong,
        fontWeight: "bold"
      }, {
        tag: vQ.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: vQ.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: vQ.g.link,
        color: VQ,
        textDecoration: "underline"
      }, {
        tag: vQ.g.heading,
        fontWeight: "bold",
        color: qQ
      }, {
        tag: [vQ.g.atom, vQ.g.bool, vQ.g.special(vQ.g.variableName)],
        color: yQ
      }, {
        tag: [vQ.g.processingInstruction, vQ.g.string, vQ.g.inserted],
        color: "#50a14f"
      }, {
        tag: vQ.g.invalid,
        color: "#000000"
      }]),
      xQ = [oQ, (0, WY.cb)(FQ)];
    var KQ = bY(41966),
      eQ = bY(54948);
    const DQ = vY.j.define(),
      GQ = vY.k.define({
        create: () => !1,
        update(YY, QY) {
          for (const bY of QY.effects) bY.is(DQ) && (YY = bY.value);
          return YY
        }
      }),
      AQ = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function LQ(YY, QY) {
      return [GQ, vY.m.fromClass(class {
        constructor(YY) {
          this.view = YY, this.onDown = YY => {
            const QY = YY.target instanceof Element && null !== YY.target.closest(".cm-tooltip");
            0 !== YY.button || QY || this.view.state.field(GQ) || this.view.dispatch({
              effects: DQ.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(GQ) && this.view.dispatch({
              effects: DQ.of(!1)
            })
          }, YY.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), vY.t.compute(["selection", GQ], (bY => function(YY, QY, bY) {
        const lY = YY.selection.main;
        return lY.empty || YY.field(GQ) || YY.sliceDoc(lY.from, lY.to).trim().length < 2 ? null : {
          pos: lY.from,
          above: !0,
          create: YY => {
            const lY = document.createElement("div");
            lY.className = "CodeSelectionActions", lY.setAttribute("role", "toolbar"), lY.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: HY,
                label: vY
              }
              of AQ) {
              if (!bY && "explain" !== HY) continue;
              const qY = document.createElement("button");
              qY.type = "button", qY.textContent = vY, "change" !== HY && (qY.title = eQ.d, qY.dataset.asksAi = "true"), qY.addEventListener("mousedown", (YY => {
                YY.preventDefault()
              })), qY.addEventListener("click", (() => {
                const bY = YY.state.selection.main;
                if (bY.empty) return;
                const lY = {
                  action: HY,
                  path: QY,
                  fromLine: YY.state.doc.lineAt(bY.from).number,
                  toLine: YY.state.doc.lineAt(bY.to > bY.from && YY.state.doc.lineAt(bY.to).from === bY.to ? bY.to - 1 : bY.to).number,
                  text: YY.state.sliceDoc(bY.from, bY.to)
                };
                gY.n.Rp("WorldCodeAiSelection", lY), YY.dispatch({
                  selection: {
                    anchor: bY.to
                  }
                })
              })), lY.appendChild(qY)
            }
            return {
              dom: lY
            }
          }
        }
      }(bY, YY, QY)))]
    }

    function mQ(YY, QY, bY) {
      const lY = bY || "\n",
        HY = YY.getSourceFile(QY);
      (null === HY || void 0 === HY ? void 0 : HY.text) !== lY && (HY && YY.deleteFile(QY), YY.createFile(QY, lY))
    }
    const PQ = new WeakMap;

    function rQ(YY, QY) {
      let bY;
      const lY = new Map;
      return HY => {
        var vY, qY, BY;
        null === (vY = bY) || void 0 === vY || vY.disconnect(), bY = new cQ;
        const VY = bY.whenVisible,
          yY = YY.languageService.getCompletionsAtPosition(QY, HY.pos, {}),
          pY = YY.getSourceFile(QY);
        if (!yY) return {
          from: HY.pos,
          options: []
        };
        let ZY = null !== (qY = null === (BY = yY.optionalReplacementSpan) || void 0 === BY ? void 0 : BY.start) && void 0 !== qY ? qY : HY.pos;
        if (!yY.optionalReplacementSpan) {
          const YY = HY.state.doc.sliceString(0, HY.pos);
          for (; ZY > 0 && /[\w$]/.test(YY[ZY - 1]);) ZY--
        }
        const fY = yY.entries.filter((YY => YY.kind !== FY().ScriptElementKind.warning));
        return {
          from: ZY,
          options: fY.map((bY => {
            var vY, qY, BY, yY;
            const fY = null !== (vY = null === (qY = bY.replacementSpan) || void 0 === qY ? void 0 : qY.start) && void 0 !== vY ? vY : ZY,
              CY = bY.replacementSpan ? bY.replacementSpan.start + bY.replacementSpan.length : HY.pos,
              oY = null !== (BY = bY.insertText) && void 0 !== BY ? BY : bY.name;
            let xY;
            const KY = () => (xY || YY.getSourceFile(QY) !== pY || (xY = YY.languageService.getCompletionEntryDetails(QY, HY.pos, bY.name, {}, bY.source, {}, bY.data)), xY),
              eY = {
                label: bY.name,
                info: () => {
                  var YY;
                  const QY = FY().displayPartsToString(null === (YY = KY()) || void 0 === YY ? void 0 : YY.documentation);
                  return QY ? document.createTextNode(QY) : null
                },
                apply: YY => {
                  YY.dispatch({
                    changes: {
                      from: fY,
                      to: CY,
                      insert: oY
                    },
                    selection: {
                      anchor: fY + oY.length
                    }
                  })
                }
              };
            return PQ.set(eY, {
              details: KY,
              whenVisible: VY,
              knownType: lY,
              typeKey: `${bY.name}\0${null!==(yY=bY.source)&&void 0!==yY?yY:""}`
            }), eY
          }))
        }
      }
    }
    const jQ = {
      position: 80,
      render(YY) {
        const QY = PQ.get(YY);
        if (!QY) return null;
        const bY = document.createElement("span");
        return bY.className = "cm-completionDetail", bY.textContent = QY.knownType.get(QY.typeKey) || "\xa0", QY.whenVisible(bY, (() => {
          const YY = QY.details();
          if (YY) {
            const lY = FY().displayPartsToString(YY.displayParts);
            QY.knownType.set(QY.typeKey, lY), bY.textContent = lY || "\xa0"
          }
        })), bY
      }
    };
    class cQ {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((YY => {
          for (const lY of YY) {
            var QY, bY;
            if (lY.isIntersecting) null === (QY = this.observer) || void 0 === QY || QY.unobserve(lY.target), null === (bY = this.callbacks.get(lY.target)) || void 0 === bY || bY()
          }
        })), this.whenVisible = (YY, QY) => {
          this.observer ? (this.callbacks.set(YY, QY), this.observer.observe(YY)) : QY()
        }
      }
      disconnect() {
        var YY;
        null === (YY = this.observer) || void 0 === YY || YY.disconnect()
      }
    }
    var hQ = bY(1418);
    const wQ = new Set(["(", "{", "[", "<"]),
      dQ = new Set([")", "}", "]", ">"]),
      gQ = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function zQ(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function bY(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const lY = [];
        for (const HY of YY) {
          let YY;
          YY = "punctuation" === HY.kind ? gQ.text : "parameterName" === HY.kind ? gQ.parameterName : QY, lY.push({
            str: HY.text,
            style: {
              color: YY,
              opacity: bY ? .5 : void 0
            }
          })
        }
        return lY
      }
      const lY = [];
      if (lY.push(...bY(YY.prefixDisplayParts, gQ.text)), YY.parameters.length > 0) {
        lY.push("\n");
        for (let HY = 0; HY < YY.parameters.length; HY++) {
          const vY = YY.parameters[HY];
          lY.push("\t"), lY.push(...bY(vY.displayParts, gQ.parameter, null !== QY && HY !== QY)), lY.push("\n")
        }
      }
      return lY.push(...bY(YY.suffixDisplayParts, gQ.suffix)), YY.documentation && (lY.push("\n\n"), lY.push(...bY(YY.documentation, gQ.docs))), lY
    }
    var iQ = function(YY) {
      return YY[YY.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", YY[YY.DuplicateIdentifier = 2300] = "DuplicateIdentifier", YY
    }(iQ || {});
    const uQ = new Set([iQ.DuplicateIdentifier]),
      OQ = new Set([iQ.VariableDefinedElsewhere]),
      WQ = new Set([]),
      tQ = "/index.js";

    function EQ(YY) {
      return "/" + YY
    }

    function UQ(YY) {
      return !!YY && ((0, AY.m)(YY) || (0, AY.i)(YY))
    }

    function NQ(YY, QY, bY) {
      return () => {
        let lY = [...QY.languageService.getSemanticDiagnostics(bY), ...QY.languageService.getSyntacticDiagnostics(bY)];
        return lY = lY.filter((YY => !(0, PY.E)(YY.start) && !(0, PY.E)(YY.length) && !uQ.has(YY.code))), YY || (lY = lY.filter((YY => !OQ.has(YY.code)))), lY.map((YY => ({
          from: YY.start,
          to: YY.start + YY.length,
          message: "string" === typeof YY.messageText ? YY.messageText : YY.messageText.messageText,
          severity: WQ.has(YY.code) ? "warning" : "error"
        })))
      }
    }

    function IQ(YY) {
      return QY => {
        const bY = document.createElement("div");
        bY.className = "CodeEditorTooltip";
        let lY = !1;
        return queueMicrotask((() => {
          lY || (BY.render((0, hQ.jsx)(fY.b, {
            text: YY
          }), bY), QY.requestMeasure())
        })), {
          dom: bY,
          destroy() {
            lY = !0, queueMicrotask((() => {
              BY.unmountComponentAtNode(bY)
            }))
          }
        }
      }
    }

    function sQ(YY, QY, bY) {
      return lY => {
        var HY;
        if (!QY) return [];
        const vY = null === (HY = lY.selection.TZ[0]) || void 0 === HY ? void 0 : HY.head;
        if (void 0 === vY) return [];
        const qY = YY.languageService.getSignatureHelpItems(bY, vY, {});
        if (!qY || !qY.items.length) return [];
        const BY = qY.applicableSpan.start - qY.items[0].prefixDisplayParts.map((YY => YY.text)).join("").length,
          VY = qY.applicableSpan.start,
          yY = lY.doc.lineAt(vY),
          pY = yY.from,
          ZY = Math.min(yY.to, vY);
        let fY, CY;
        return BY < pY ? (fY = pY, CY = ZY) : (fY = BY, CY = VY), [{
          pos: fY,
          end: CY,
          above: !1,
          create: IQ(zQ(qY.items[0], qY.argumentIndex))
        }]
      }
    }

    function nQ(YY, QY) {
      return (bY, lY, HY) => {
        const vY = YY.languageService.getQuickInfoAtPosition(QY, lY);
        if (!vY) return [];
        const qY = vY.textSpan.start,
          BY = vY.textSpan.start + vY.textSpan.length;
        if (lY < qY || lY >= BY) return [];
        if (vY.kind === FY().ScriptElementKind.memberFunctionElement || vY.kind === FY().ScriptElementKind.variableElement && "declare" === vY.kindModifiers) {
          const YY = vY.displayParts.findIndex((YY => "space" === YY.kind)); - 1 !== YY && (vY.displayParts = vY.displayParts.slice(YY));
          const QY = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            bY = vY.displayParts.findIndex((YY => "punctuation" === YY.kind && "(" === YY.text)); - 1 !== bY && (QY.prefixDisplayParts = vY.displayParts.slice(0, bY + 1), vY.displayParts = vY.displayParts.slice(bY + 1));
          const lY = vY.displayParts.findLastIndex((YY => "punctuation" === YY.kind && ")" === YY.text)); - 1 !== lY && (QY.suffixDisplayParts = vY.displayParts.slice(lY), vY.displayParts = vY.displayParts.slice(0, lY));
          let HY = 0,
            VY = [];
          for (const qY of vY.displayParts)
            if (wQ.has(qY.text) ? HY++ : dQ.has(qY.text) && HY--, "lineBreak" !== qY.kind) {
              if ("space" === qY.kind) {
                if (0 === VY.length) continue;
                VY.push({
                  kind: "space",
                  text: " "
                })
              } else VY.push(qY);
              0 === HY && "," === qY.text && (QY.parameters.push({
                displayParts: VY
              }), VY = [])
            } return VY.length > 0 && QY.parameters.push({
            displayParts: VY
          }), QY.documentation = vY.documentation, [{
            pos: qY,
            end: BY,
            above: !0,
            create: IQ(zQ(QY))
          }]
        }
        const VY = [];
        for (const YY of vY.displayParts) VY.push({
          str: YY.text,
          style: {
            color: gQ.text
          }
        });
        if (vY.documentation) {
          VY.push("\n\n");
          for (const YY of vY.documentation) VY.push({
            str: YY.text,
            style: {
              color: gQ.docs
            }
          })
        }
        return [{
          pos: qY,
          end: BY,
          above: !0,
          create: IQ(VY)
        }]
      }
    }
    const MQ = {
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
      semicolons: FY().SemicolonPreference.Insert
    };
    const aQ = vY.j.define(),
      XQ = {
        lineNumbers: !0,
        tabSize: 4
      };

    function TQ(YY) {
      let {
        isLobbyCode: QY,
        code: bY,
        onChange: BY,
        canEditCode: fY,
        setTemporaryMessage: oY,
        onEscape: PY,
        showTooltips: nY,
        lightMode: MY,
        collabState: XY,
        onRemoteDocChange: TY,
        files: RY,
        activePath: SY,
        pluginName: kY,
        pluginFile: YQ,
        pluginSource: bQ,
        setActiveDocReplacer: lQ,
        showAiHints: vQ,
        canAiChangeCode: qQ = fY
      } = YY;
      const [BQ, VQ] = (0, qY.useState)(null), yQ = null === XY || void 0 === XY ? void 0 : XY.version, pQ = null === XY || void 0 === XY ? void 0 : XY.clientID, ZQ = (0, qY.useRef)({
        isLobbyCode: QY,
        files: RY,
        code: bY,
        activePath: SY
      }), fQ = (0, qY.useRef)(TY);
      fQ.current = TY;
      const CQ = (0, qY.useRef)(null),
        oQ = (0, qY.useRef)(XY);
      oQ.current = XY;
      const FQ = (0, qY.useRef)(null),
        eQ = (0, qY.useRef)(null),
        DQ = (0, qY.useRef)(null),
        GQ = (0, qY.useRef)(PY);
      GQ.current = PY;
      const AQ = (0, qY.useRef)(bY);
      AQ.current = bY;
      const PQ = (0, qY.useRef)(bQ);
      PQ.current = bQ;
      const cQ = function(YY, QY, bY, lY) {
        return bY ? `/plugin-preview/${bY}/${null!==lY&&void 0!==lY?lY:"index.ts"}` : YY ? EQ(null !== QY && void 0 !== QY ? QY : GY.i) : tQ
      }(QY, SY, kY, YQ);
      (0, qY.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: YY,
            files: QY,
            code: bY,
            activePath: lY
          } = ZQ.current, HY = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: FY().ModuleKind.ESNext,
            moduleResolution: FY().ModuleResolutionKind.Bundler,
            target: FY().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(DY.i).map((YY => [YY.specifier, [YY.typesVfsPath]])))
            }
          }, vY = new Map, qY = [];
          if (YY) {
            const YY = null !== QY && void 0 !== QY ? QY : {
              [GY.i]: bY || "\n"
            };
            for (const [QY, bY] of Object.entries(YY)) {
              const YY = EQ(QY);
              vY.set(YY, bY || "\n"), qY.push(YY)
            }
            const HY = EQ(null !== lY && void 0 !== lY ? lY : GY.i);
            vY.has(HY) ? vY.set(HY, bY || "\n") : (vY.set(HY, bY || "\n"), qY.push(HY)), vY.set("/node_modules/@bloxd/index.d.ts", pY.default), qY.push("/node_modules/@bloxd/index.d.ts");
            for (const QY of Object.values(DY.i)) {
              vY.set(QY.typesVfsPath, QY.types), qY.push(QY.typesVfsPath);
              for (const [YY, bY] of Object.entries(QY.files)) {
                const lY = `/plugin-preview/${QY.name}/${YY}`;
                vY.set(lY, bY || "\n"), qY.push(lY)
              }
            }
          } else vY.set(tQ, bY || "\n"), qY.push(tQ);
          vY.set("/globals.d.ts", YY ? yY.b : VY.e), vY.set("/lib.d.ts", ZY.c), qY.push("/globals.d.ts", "/lib.d.ts");
          const BY = CY.d(vY),
            fY = CY.e(BY, qY, FY(), HY);
          VQ({
            oZ: fY,
            fsMap: vY
          })
        }()
      }), []), (0, qY.useEffect)((() => {
        var YY, lY;
        if (!BQ || !QY) return;
        const {
          oZ: HY,
          fsMap: vY
        } = BQ;
        if (function(YY, QY, bY) {
            const lY = new Set;
            for (const [HY, vY] of Object.entries(bY)) {
              const bY = EQ(HY);
              lY.add(bY);
              const qY = vY || "\n";
              QY.get(bY) !== qY && (QY.set(bY, qY), mQ(YY, bY, qY))
            }
            for (const HY of [...QY.keys()]) "/globals.d.ts" === HY || "/lib.d.ts" === HY || HY.startsWith("/node_modules/") || HY.startsWith("/plugin-preview/") || lY.has(HY) || (QY.delete(HY), YY.getSourceFile(HY) && YY.deleteFile(HY))
          }(HY, vY, null !== RY && void 0 !== RY ? RY : {
            [GY.i]: bY || "\n"
          }), kY) return void mQ(HY, cQ, bQ || "\n");
        const qY = null !== (YY = null === (lY = CQ.current) || void 0 === lY ? void 0 : lY.state.doc.toString()) && void 0 !== YY ? YY : bY;
        mQ(HY, cQ, qY || "\n")
      }), [RY, SY, BQ, kY, bQ, cQ, bY, QY]), (0, qY.useEffect)((() => {
        if (!BQ) return;
        const {
          oZ: YY
        } = BQ;
        mQ(YY, cQ, (kY ? bQ : bY) || "\n")
      }), [bY, kY, bQ, cQ, BQ]), (0, qY.useEffect)((() => () => {
        eQ.current && (eQ.current(), eQ.current = null)
      }), []), (0, qY.useEffect)((() => (lQ(((YY, QY) => {
        if (kY) return !1;
        const bY = CQ.current,
          lY = oQ.current,
          HY = lY ? (0, AY.t)(lY.docKey) : null;
        if (!bY || !lY || FQ.current !== lY.clientID || YY !== HY) return !1;
        const vY = bY.state.doc.toString();
        return vY !== QY && bY.dispatch({
          changes: {
            from: 0,
            to: vY.length,
            insert: QY
          }
        }), !0
      })), () => {
        CQ.current = null, FQ.current = null, lQ(null)
      })), [lQ, kY]);
      const wQ = QY ? kY ? null : null !== SY && void 0 !== SY ? SY : GY.i : KQ.b,
        dQ = QQ(CQ, wQ);
      HQ(CQ, oY), (0, mY.e)("FormatCode", (() => {
        if (!BQ || !CQ.current || kY) return;
        const {
          oZ: YY,
          fsMap: bY
        } = BQ, lY = YY.getSourceFile(cQ).getFullText();
        let HY = 0;
        if (QY && RY)
          for (const [QY, BY] of Object.entries(RY)) QY !== (null !== SY && void 0 !== SY ? SY : GY.i) && (HY += BY.length);
        const vY = function(YY, QY, bY, lY, HY) {
          const vY = YY.languageService.getFormattingEditsForDocument(lY, MQ);
          if (!vY.length) return rY.d.error("Code is already formatted.");
          vY.sort(((YY, QY) => QY.span.start - YY.span.start));
          let qY = YY.getSourceFile(lY).getFullText();
          for (const BY of vY) qY = qY.slice(0, BY.span.start) + BY.xB + qY.slice(BY.span.start + BY.span.length);
          return qY !== (bY ? (0, LY.j)(qY, HY) : (0, LY.f)(qY)) ? rY.d.error("Formatting the code will go beyond the character limit.") : rY.d.value(qY)
        }(YY, 0, QY, cQ, HY);
        if (vY.isError()) return void oY({
          message: vY.asError().message,
          type: "warning"
        });
        const qY = vY.getValue();
        qY && (CQ.current.dispatch({
          changes: {
            from: 0,
            to: lY.length,
            insert: qY
          },
          selection: {
            anchor: qY.length
          }
        }), mQ(YY, cQ, qY), BY(qY))
      }));
      const gQ = (0, qY.useMemo)((() => {
        if (!BQ) return [];
        const {
          oZ: YY,
          fsMap: bY
        } = BQ;
        ! function(YY, QY, bY, lY) {
          if (YY.getSourceFile(bY)) return;
          const HY = lY || "\n";
          QY.set(bY, HY), YY.createFile(bY, HY)
        }(YY, bY, cQ, (kY ? PQ.current : AQ.current) || "\n");
        const qY = QY && UQ(kY ? null !== YQ && void 0 !== YQ ? YQ : "index.ts" : SY),
          BY = [(0, HY.b)({
            jsx: !1,
            typescript: qY
          }), vY.f.highest(vY.e.domEventHandlers({
            keydown: YY => (YY.stopPropagation(), !1)
          })), vY.f.lowest(vY.e.domEventHandlers({
            keydown: YY => "Escape" === YY.key && (GQ.current(), !0)
          })), (0, lY.e)({
            override: [rQ(YY, cQ)],
            addToOptions: [jQ]
          }), hY.p.fromClass(class {
            constructor(YY) {
              this.view = YY, this.timeout = null, this.scheduleParse()
            }
            update(YY) {
              (YY.docChanged || YY.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const YY = this.view.viewport.to;
                (0, WY.db)(this.view.state, YY) || (0, WY.E)(this.view, YY, tY) || this.scheduleParse()
              }), EY))
            }
          }), ...JY, vY.e.lineWrapping, vY.k.define({
            create: sQ(YY, nY, cQ),
            update(QY, bY) {
              const lY = bY.effects.some((YY => YY.is(aQ)));
              return bY.docChanged || bY.selection || lY ? (mQ(YY, cQ, bY.state.doc.toString()), sQ(YY, nY, cQ)(bY.state)) : QY
            },
            provide: YY => vY.t.computeN([YY], (QY => QY.field(YY)))
          }), (0, vY.s)(nQ(YY, cQ)), (0, KY.h)(NQ(QY, YY, cQ)), vY.m.fromClass(class {
            constructor(YY) {
              this.view = YY, this.searchPanel = null
            }
            update(YY) {
              const QY = YY.view.dom.querySelector(".cm-search");
              if (QY !== this.searchPanel) {
                if (this.searchPanel = QY, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (YY => {
                  "Escape" === YY.key && (0, xY.d)(this.view), YY.stopPropagation()
                }))
              }
            }
          })];
        vQ && !kY && BY.push(LQ(QY ? null !== SY && void 0 !== SY ? SY : GY.i : KQ.b, qQ));
        const VY = oQ.current;
        if (VY && !kY) {
          BY.push(... function(YY, QY, bY, lY, HY) {
            let vY = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const qY = (0, AY.t)(bY),
              BY = hY.p.fromClass(class {
                constructor(YY) {
                  this.view = YY, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = gY.n.subscribe("codeCollab", (YY => {
                    YY.docKey === qY && YY.type === AY.c.Updates && (YY.updates ? this.applyUpdates(YY.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(YY) {
                  const QY = JSON.parse(YY).map((YY => ({
                    clientID: YY.clientID,
                    changes: cY.ChangeSet.fromJSON(YY.changes)
                  })));
                  QY.length > 0 && (this.view.dispatch((0, jY.j)(this.view.state, QY)), HY && HY(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(YY) {
                  vY && (YY.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const YY = (0, jY.l)(this.view.state);
                  if (this.pushing || !YY.length) return;
                  const QY = Date.now() - this.lastPushTime;
                  if (QY < OY) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), OY - QY)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), iY);
                  const bY = (0, jY.g)(this.view.state),
                    HY = YY.map((YY => ({
                      clientID: YY.clientID,
                      changes: YY.changes.toJSON()
                    }))),
                    vY = JSON.stringify(HY);
                  vY.length <= AY.f ? wY.gameBridge.send("sendCodeCollab", {
                    Vv: AY.b.Push,
                    yv: qY,
                    pv: bY,
                    Cv: vY
                  }) : (0, zY.postJsonWithMetricsCookiesAndJsonResponse)(`${lY.gsUrl}/code/collab-push`, dY.h["collab-push"].toBuffer({
                    gameNameWithVariation: lY.gameNameWithVariation,
                    lobbyName: lY.lobbyName,
                    docKey: qY,
                    version: bY,
                    updates: vY
                  }), {
                    retries: 0
                  }).catch((YY => {
                    console.error("[CodeCollab] HTTP push failed", YY)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const YY = (0, jY.g)(this.view.state);
                  (0, zY.postJsonWithMetricsCookiesAndJsonResponse)(`${lY.gsUrl}/code/collab-pull`, dY.h["collab-pull"].toBuffer({
                    gameNameWithVariation: lY.gameNameWithVariation,
                    lobbyName: lY.lobbyName,
                    docKey: qY,
                    fromVersion: YY
                  }), {
                    retries: 1
                  }).then((YY => {
                    this.destroyed || (YY.fullDoc ? gY.n.Rp("codeCollabRejoin", {
                      docKey: qY,
                      doc: YY.fullDoc,
                      version: YY.version
                    }) : this.applyUpdates(YY.updates))
                  })).catch((YY => {
                    console.error("[CodeCollab] Pull failed", YY)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const YY = Date.now();
                  if (YY - this.lastCursorSent < uY) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), uY)));
                  this.lastCursorSent = YY;
                  const QY = this.view.state.selection.main;
                  wY.gameBridge.send("sendCodeCollab", {
                    Vv: AY.b.Cursor,
                    yv: qY,
                    Kv: QY.anchor,
                    ev: QY.head
                  })
                }
                destroy() {
                  this.destroyed = !0, gY.n.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, jY.d)({
              startVersion: YY,
              clientID: QY
            }), BY]
          }(yQ, pQ, VY.docKey, VY.httpConfig, (YY => {
            var QY;
            null === (QY = fQ.current) || void 0 === QY || QY.call(fQ, YY)
          }), fY));
          const YY = function(YY, QY) {
            const bY = (0, AY.t)(YY);
            return {
              extensions: [aY],
              connect(YY) {
                if (QY) {
                  const bY = QY.map((YY => NY.of({
                    playerId: YY.playerId,
                    playerName: YY.playerName,
                    colour: YY.colour,
                    anchor: YY.anchor,
                    head: YY.head,
                    lastMoved: Date.now()
                  })));
                  bY.length > 0 && YY.dispatch({
                    effects: bY
                  })
                }
                const lY = gY.n.subscribe("codeCollab", (QY => {
                    if (QY.docKey === bY)
                      if (QY.type === AY.c.RemoteCursor) YY.dispatch({
                        effects: NY.of({
                          playerId: QY.playerId,
                          playerName: QY.playerName,
                          colour: QY.colour,
                          anchor: QY.anchor,
                          head: QY.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (QY.type === AY.c.Presence) {
                      const bY = JSON.parse(QY.peers),
                        lY = new Set(bY.map((YY => YY.playerId))),
                        HY = YY.state.field(aY),
                        vY = [];
                      for (const [YY] of HY.cursors) lY.has(YY) || vY.push(IY.of(YY));
                      vY.length > 0 && YY.dispatch({
                        effects: vY
                      })
                    }
                  })),
                  HY = setInterval((() => {
                    YY.dom.isConnected ? YY.dispatch({
                      effects: sY.of(Date.now())
                    }) : clearInterval(HY)
                  }), UY);
                return () => {
                  gY.n.unsubscribe(lY), clearInterval(HY)
                }
              }
            }
          }(VY.docKey, VY.existingCursors);
          BY.push(...YY.extensions), DQ.current = YY.connect
        } else DQ.current = null;
        return BY
      }), [QY, BQ, nY, yQ, pQ, cQ, SY, kY, YQ, fY, vQ, qQ]);
      if (!BQ || !XY && !kY) return (0, hQ.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, hQ.jsx)(eY.d, {})
      });
      const zQ = kY ? `plugin-${kY}-${null!==YQ&&void 0!==YQ?YQ:"index.ts"}` : XY ? `collab-${XY.clientID}` : `local-${QY}`;
      return (0, hQ.jsx)(vY.p, {
        value: kY ? null !== bQ && void 0 !== bQ ? bQ : "" : bY,
        onChange: BY,
        extensions: gQ,
        className: "CodeEditorContent",
        theme: MY ? xQ : "dark",
        editable: fY && !kY,
        basicSetup: XQ,
        onCreateEditor: YY => {
          var QY;
          CQ.current = YY, FQ.current = null !== (QY = null === XY || void 0 === XY ? void 0 : XY.clientID) && void 0 !== QY ? QY : null, dQ(YY), eQ.current && eQ.current(), DQ.current && (eQ.current = DQ.current(YY))
        }
      }, zQ)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);