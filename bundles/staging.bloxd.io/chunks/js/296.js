export const id = 296;
export const ids = [296];
export const modules = {
  42614: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => hC,
      e: () => cC,
      f: () => LC,
      j: () => kC,
      m: () => vC,
      o: () => KC,
      p: () => bC
    });
    var oC = lC(40814),
      aC = lC(42619);

    function PC(CC, DC, lC, oC) {
      switch (DC) {
        case 5120: {
          let DC = CC.getInt8(lC);
          return oC && (DC = Math.max(DC / 127, -1)), DC
        }
        case 5121: {
          let DC = CC.getUint8(lC);
          return oC && (DC /= 255), DC
        }
        case 5122: {
          let DC = CC.getInt16(lC, !0);
          return oC && (DC = Math.max(DC / 32767, -1)), DC
        }
        case 5123: {
          let DC = CC.getUint16(lC, !0);
          return oC && (DC /= 65535), DC
        }
        case 5131:
          return (0, aC.d)(CC.getUint16(lC, !0));
        case 5124:
          return CC.getInt32(lC, !0);
        case 5125:
          return CC.getUint32(lC, !0);
        case 5126:
          return CC.getFloat32(lC, !0);
        default:
          throw new Error(`Invalid component type ${DC}`)
      }
    }

    function AC(CC, DC, lC, oC, PC) {
      switch (DC) {
        case 5120:
          oC && (PC = Math.round(127 * PC)), CC.setInt8(lC, PC);
          break;
        case 5121:
          oC && (PC = Math.round(255 * PC)), CC.setUint8(lC, PC);
          break;
        case 5122:
          oC && (PC = Math.round(32767 * PC)), CC.setInt16(lC, PC, !0);
          break;
        case 5123:
          oC && (PC = Math.round(65535 * PC)), CC.setUint16(lC, PC, !0);
          break;
        case 5131:
          CC.setUint16(lC, (0, aC.g)(PC), !0);
          break;
        case 5124:
          CC.setInt32(lC, PC, !0);
          break;
        case 5125:
          CC.setUint32(lC, PC, !0);
          break;
        case 5126:
          CC.setFloat32(lC, PC, !0);
          break;
        default:
          throw new Error(`Invalid component type ${DC}`)
      }
    }

    function KC(CC) {
      switch (CC) {
        case 5120:
        case 5121:
          return 1;
        case 5122:
        case 5123:
        case 5131:
          return 2;
        case 5124:
        case 5125:
        case 5126:
          return 4;
        default:
          throw new Error(`Invalid type '${CC}'`)
      }
    }

    function LC(CC, DC, lC, oC, aC, LC, vC, bC) {
      const cC = new Array(oC),
        hC = new Array(oC);
      if (CC instanceof Array) {
        let aC = DC / 4;
        const PC = lC / 4;
        for (let DC = 0; DC < LC; DC += oC) {
          for (let DC = 0; DC < oC; DC++) cC[DC] = hC[DC] = CC[aC + DC];
          bC(hC, DC);
          for (let DC = 0; DC < oC; DC++) cC[DC] !== hC[DC] && (CC[aC + DC] = hC[DC]);
          aC += PC
        }
      } else {
        const kC = ArrayBuffer.isView(CC) ? new DataView(CC.buffer, CC.byteOffset, CC.byteLength) : new DataView(CC),
          QC = KC(aC);
        for (let CC = 0; CC < LC; CC += oC) {
          for (let CC = 0, lC = DC; CC < oC; CC++, lC += QC) cC[CC] = hC[CC] = PC(kC, aC, lC, vC);
          bC(hC, CC);
          for (let CC = 0, lC = DC; CC < oC; CC++, lC += QC) cC[CC] !== hC[CC] && AC(kC, aC, lC, vC, hC[CC]);
          DC += lC
        }
      }
    }

    function vC(CC, DC, lC, aC, PC, AC, vC, bC) {
      const cC = DC * KC(lC),
        hC = vC * DC;
      if (5126 !== lC || PC !== cC) {
        const oC = new Float32Array(hC);
        return LC(CC, aC, PC, DC, lC, hC, AC, ((CC, lC) => {
          for (let aC = 0; aC < DC; aC++) oC[lC + aC] = CC[aC]
        })), oC
      }
      if (!(CC instanceof Array || CC instanceof Float32Array) || 0 !== aC || CC.length !== hC) {
        if (CC instanceof Array) {
          const DC = aC / 4;
          return CC.slice(DC, DC + hC)
        }
        if (ArrayBuffer.isView(CC)) {
          const DC = CC.byteOffset + aC;
          return 0 !== (3 & DC) && (oC.c.Warn("Float array must be aligned to 4-bytes border"), bC = !0), bC ? new Float32Array(CC.buffer.slice(DC, DC + hC * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(CC.buffer, DC, hC)
        }
        return new Float32Array(CC, aC, hC)
      }
      return bC ? CC.slice() : CC
    }

    function bC(CC, DC, lC, aC, PC, AC, vC) {
      const bC = KC(lC),
        cC = function(CC) {
          switch (CC) {
            case 5120:
              return Int8Array;
            case 5121:
              return Uint8Array;
            case 5122:
              return Int16Array;
            case 5123:
            case 5131:
              return Uint16Array;
            case 5124:
              return Int32Array;
            case 5125:
              return Uint32Array;
            case 5126:
              return Float32Array;
            default:
              throw new Error(`Invalid component type '${CC}'`)
          }
        }(lC),
        hC = AC * DC;
      if (Array.isArray(CC)) {
        if (0 !== (3 & aC) || 0 !== (3 & PC)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const oC = aC / 4,
          KC = PC / 4;
        if (oC + (AC - 1) * KC + DC > CC.length) throw new Error("Last accessed index is out of bounds.");
        if (KC < DC) throw new Error("Data stride cannot be smaller than the component size.");
        if (KC !== DC) {
          const oC = new cC(hC);
          return LC(CC, aC, PC, DC, lC, hC, !1, ((CC, lC) => {
            for (let aC = 0; aC < DC; aC++) oC[lC + aC] = CC[aC]
          })), oC
        }
        return new cC(CC.slice(oC, oC + hC))
      }
      let kC, QC = aC;
      ArrayBuffer.isView(CC) ? (kC = CC.buffer, QC += CC.byteOffset) : kC = CC;
      if (QC + (AC - 1) * PC + DC * bC > kC.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const rC = DC * bC;
      if (PC < rC) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (PC !== rC) {
        const CC = new cC(hC),
          lC = new Uint8Array(kC, QC),
          oC = new Uint8Array(CC.buffer),
          aC = DC * bC;
        for (let DC = 0, KC = 0, LC = 0; DC < AC; DC++, KC += PC, LC += aC) oC.set(lC.subarray(KC, KC + aC), LC);
        return CC
      }
      return 1 !== bC && 0 !== (QC & bC - 1) && (oC.c.Warn("Array must be aligned to border of element size. Data will be copied."), vC = !0), vC ? new cC(kC.slice(QC, QC + hC * bC)) : new cC(kC, QC, hC)
    }

    function cC(CC, DC, lC, aC, PC, AC, vC, bC) {
      const cC = DC * KC(lC),
        hC = vC * DC;
      if (bC.length !== hC) throw new Error("Output length is not valid");
      if (5126 === lC && PC === cC)
        if (CC instanceof Array) {
          const DC = aC / 4;
          bC.set(CC, DC)
        } else if (ArrayBuffer.isView(CC)) {
        const DC = CC.byteOffset + aC;
        if (0 !== (3 & DC)) return oC.c.Warn("Float array must be aligned to 4-bytes border"), void bC.set(new Float32Array(CC.buffer.slice(DC, DC + hC * Float32Array.BYTES_PER_ELEMENT)));
        const lC = new Float32Array(CC.buffer, DC, hC);
        bC.set(lC)
      } else {
        const DC = new Float32Array(CC, aC, hC);
        bC.set(DC)
      } else LC(CC, aC, PC, DC, lC, hC, AC, ((CC, lC) => {
        for (let oC = 0; oC < DC; oC++) bC[lC + oC] = CC[oC]
      }))
    }

    function hC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(CC)) {
        for (let aC = 0; aC < DC; aC++)
          if (CC[lC + aC] - oC > 65535) return !0;
        return !1
      }
      return 4 === CC.BYTES_PER_ELEMENT
    }

    function kC(CC) {
      const DC = CC.buffer;
      if (DC instanceof ArrayBuffer) return CC;
      const lC = new ArrayBuffer(CC.byteLength);
      return new Uint8Array(lC).set(new Uint8Array(DC, CC.byteOffset, CC.byteLength)), lC
    }
  },
  42411: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => uC,
      i: () => nC,
      q: () => wC,
      m: () => TC,
      u: () => dC
    });
    class oC {
      constructor() {
        this.children = []
      }
      isValid(CC) {
        return !0
      }
      process(CC, DC, lC) {
        let oC = "";
        if (this.line) {
          let lC = this.line;
          const aC = DC.processor;
          if (aC) {
            aC.lineProcessor && (lC = aC.lineProcessor(lC, DC.isFragment, DC.processingContext));
            const oC = DC.processor?.attributeKeywordName ?? "attribute",
              PC = DC.isFragment && DC.processor?.varyingFragmentKeywordName ? DC.processor?.varyingFragmentKeywordName : !DC.isFragment && DC.processor?.varyingVertexKeywordName ? DC.processor?.varyingVertexKeywordName : "varying";
            if (!DC.isFragment && aC.attributeProcessor && this.line.startsWith(oC)) lC = aC.attributeProcessor(this.line, CC, DC.processingContext);
            else if (aC.varyingProcessor && (aC.varyingCheck?.(this.line, DC.isFragment) || !aC.varyingCheck && this.line.startsWith(PC))) lC = aC.varyingProcessor(this.line, DC.isFragment, CC, DC.processingContext);
            else if (aC.uniformProcessor && aC.uniformRegexp && aC.uniformRegexp.test(this.line)) DC.lookForClosingBracketForUniformBuffer || (lC = aC.uniformProcessor(this.line, DC.isFragment, CC, DC.processingContext));
            else if (aC.uniformBufferProcessor && aC.uniformBufferRegexp && aC.uniformBufferRegexp.test(this.line)) DC.lookForClosingBracketForUniformBuffer || (lC = aC.uniformBufferProcessor(this.line, DC.isFragment, DC.processingContext), DC.lookForClosingBracketForUniformBuffer = !0);
            else if (aC.textureProcessor && aC.textureRegexp && aC.textureRegexp.test(this.line)) lC = aC.textureProcessor(this.line, DC.isFragment, CC, DC.processingContext);
            else if ((aC.uniformProcessor || aC.uniformBufferProcessor) && this.line.startsWith("uniform") && !DC.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? aC.uniformProcessor && (lC = aC.uniformProcessor(this.line, DC.isFragment, CC, DC.processingContext)) : aC.uniformBufferProcessor && (lC = aC.uniformBufferProcessor(this.line, DC.isFragment, DC.processingContext), DC.lookForClosingBracketForUniformBuffer = !0)
            }
            DC.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (DC.lookForClosingBracketForUniformBuffer = !1, aC.endOfUniformBufferProcessor && (lC = aC.endOfUniformBufferProcessor(this.line, DC.isFragment, DC.processingContext)))
          }
          oC += lC + "\n"
        }
        for (const aC of this.children) oC += aC.process(CC, DC, lC);
        return this.additionalDefineKey && (CC[this.additionalDefineKey] = this.additionalDefineValue || "true", lC[this.additionalDefineKey] = CC[this.additionalDefineKey]), oC
      }
    }
    class aC {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(CC) {
        this._lines.length = 0;
        for (const DC of CC) {
          if (!DC || "\r" === DC) continue;
          if ("#" === DC[0]) {
            this._lines.push(DC);
            continue
          }
          const CC = DC.trim();
          if (!CC) continue;
          if (CC.startsWith("//")) {
            this._lines.push(DC);
            continue
          }
          const lC = CC.indexOf(";");
          if (-1 === lC) this._lines.push(CC);
          else if (lC === CC.length - 1) CC.length > 1 && this._lines.push(CC);
          else {
            const CC = DC.split(";");
            for (let DC = 0; DC < CC.length; DC++) {
              let lC = CC[DC];
              lC && (lC = lC.trim(), lC && this._lines.push(lC + (DC !== CC.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class PC extends oC {
      process(CC, DC, lC) {
        for (let oC = 0; oC < this.children.length; oC++) {
          const aC = this.children[oC];
          if (aC.isValid(CC)) return aC.process(CC, DC, lC)
        }
        return ""
      }
    }
    class AC extends oC {
      isValid(CC) {
        return this.testExpression.isTrue(CC)
      }
    }
    class KC {
      isTrue(CC) {
        return !0
      }
      static postfixToInfix(CC) {
        const DC = [];
        for (const lC of CC)
          if (void 0 === KC._OperatorPriority[lC]) DC.push(lC);
          else {
            const CC = DC[DC.length - 1],
              oC = DC[DC.length - 2];
            DC.length -= 2, DC.push(`(${oC}${lC}${CC})`)
          } return DC[DC.length - 1]
      }
      static infixToPostfix(CC) {
        const DC = KC._InfixToPostfixCache.get(CC);
        if (DC) return DC.accessTime = Date.now(), DC.result;
        if (!CC.includes("&&") && !CC.includes("||") && !CC.includes(")") && !CC.includes("(")) return [CC];
        const lC = [];
        let oC = -1;
        const aC = () => {
            bC = bC.trim(), "" !== bC && (lC.push(bC), bC = "")
          },
          PC = CC => {
            oC < KC._Stack.length - 1 && (KC._Stack[++oC] = CC)
          },
          AC = () => KC._Stack[oC],
          LC = () => -1 === oC ? "!!INVALID EXPRESSION!!" : KC._Stack[oC--];
        let vC = 0,
          bC = "";
        for (; vC < CC.length;) {
          const DC = CC.charAt(vC),
            cC = vC < CC.length - 1 ? CC.substring(vC, 2 + vC) : "";
          if ("(" === DC) bC = "", PC(DC);
          else if (")" === DC) {
            for (aC(); - 1 !== oC && "(" !== AC();) lC.push(LC());
            LC()
          } else if (KC._OperatorPriority[cC] > 1) {
            for (aC(); - 1 !== oC && KC._OperatorPriority[AC()] >= KC._OperatorPriority[cC];) lC.push(LC());
            PC(cC), vC++
          } else bC += DC;
          vC++
        }
        for (aC(); - 1 !== oC;) "(" === AC() ? LC() : lC.push(LC());
        return KC._InfixToPostfixCache.size >= KC.InfixToPostfixCacheLimitSize && KC.ClearCache(), KC._InfixToPostfixCache.set(CC, {
          result: lC,
          accessTime: Date.now()
        }), lC
      }
      static ClearCache() {
        const CC = Array.from(KC._InfixToPostfixCache.entries()).sort(((CC, DC) => CC[1].accessTime - DC[1].accessTime));
        for (let DC = 0; DC < KC.InfixToPostfixCacheCleanupSize; DC++) KC._InfixToPostfixCache.delete(CC[DC][0])
      }
    }
    KC.InfixToPostfixCacheLimitSize = 5e4, KC.InfixToPostfixCacheCleanupSize = 25e3, KC._InfixToPostfixCache = new Map, KC._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, KC._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class LC extends KC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = CC, this.not = DC
      }
      isTrue(CC) {
        let DC = void 0 !== CC[this.define];
        return this.not && (DC = !DC), DC
      }
    }
    class vC extends KC {
      isTrue(CC) {
        return this.leftOperand.isTrue(CC) || this.rightOperand.isTrue(CC)
      }
    }
    class bC extends KC {
      isTrue(CC) {
        return this.leftOperand.isTrue(CC) && this.rightOperand.isTrue(CC)
      }
    }
    class cC extends KC {
      constructor(CC, DC, lC) {
        super(), this.define = CC, this.operand = DC, this.testValue = lC
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(CC) {
        let DC = !1;
        const lC = parseInt(void 0 != CC[this.define] ? CC[this.define] : this.define),
          oC = parseInt(void 0 != CC[this.testValue] ? CC[this.testValue] : this.testValue);
        if (isNaN(lC) || isNaN(oC)) return !1;
        switch (this.operand) {
          case ">":
            DC = lC > oC;
            break;
          case "<":
            DC = lC < oC;
            break;
          case "<=":
            DC = lC <= oC;
            break;
          case ">=":
            DC = lC >= oC;
            break;
          case "==":
            DC = lC === oC;
            break;
          case "!=":
            DC = lC !== oC
        }
        return DC
      }
    }
    var hC = lC(42405),
      kC = lC(42401);
    const QC = /defined\s*?\((.+?)\)/g,
      rC = /defined\s*?\[(.+?)\]/g,
      yC = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      iC = /__decl__/,
      XC = /light\{X\}.(\w*)/g,
      RC = /\{X\}/g,
      EC = [],
      xC = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function nC(CC) {
      CC.processor && CC.processor.initializeShaders && CC.processor.initializeShaders(CC.processingContext)
    }

    function wC(CC, DC, lC, oC) {
      DC.processor?.preProcessShaderCode && (CC = DC.processor.preProcessShaderCode(CC, DC.isFragment)), TC(CC, DC, (CC => {
        DC.processCodeAfterIncludes && (CC = DC.processCodeAfterIncludes(DC.isFragment ? "fragment" : "vertex", CC, DC.defines));
        const aC = function(CC, DC, lC) {
          let oC = function(CC, DC) {
            if (DC.processor?.noPrecision) return CC;
            const lC = DC.shouldUseHighPrecisionShader; - 1 === CC.indexOf("precision highp float") ? CC = lC ? "precision highp float;\n" + CC : "precision mediump float;\n" + CC : lC || (CC = CC.replace("precision highp float", "precision mediump float"));
            return CC
          }(CC, DC);
          if (!DC.processor) return oC;
          if (0 === DC.processor.shaderLanguage && -1 !== oC.indexOf("#version 3") && (oC = oC.replace("#version 300 es", ""), !DC.processor.parseGLES3)) return oC;
          const aC = DC.defines,
            PC = UC(DC, lC);
          DC.processor.preProcessor && (oC = DC.processor.preProcessor(oC, aC, PC, DC.isFragment, DC.processingContext));
          const AC = {};
          oC = ZC(oC, PC, DC, AC), DC.processor.postProcessor && (oC = DC.processor.postProcessor(oC, aC, DC.isFragment, DC.processingContext, lC ? {
            drawBuffersExtensionDisabled: !lC.getCaps().drawBuffersExtension
          } : {}, PC, AC));
          lC?._features.needShaderCodeInlining && (oC = lC.inlineShaderCode(oC));
          return oC
        }(CC, DC, oC);
        lC(aC, CC)
      }))
    }

    function uC(CC, DC, lC) {
      return lC.processor && lC.processor.finalizeShaders ? lC.processor.finalizeShaders(CC, DC, lC.processingContext) : {
        vertexCode: CC,
        fragmentCode: DC
      }
    }

    function jC(CC) {
      const DC = /defined\((.+)\)/.exec(CC);
      if (DC && DC.length) return new LC(DC[1].trim(), "!" === CC[0]);
      const lC = ["==", "!=", ">=", "<=", "<", ">"];
      let oC = "",
        aC = 0;
      for (oC of lC)
        if (aC = CC.indexOf(oC), aC > -1) break;
      if (-1 === aC) return new LC(CC);
      const PC = CC.substring(0, aC).trim(),
        AC = CC.substring(aC + oC.length).trim();
      return new cC(PC, oC, AC)
    }

    function SC(CC, DC) {
      const lC = new AC,
        oC = CC.substring(0, DC);
      let aC = CC.substring(DC);
      return aC = aC.substring(0, (aC.indexOf("//") + 1 || aC.length + 1) - 1).trim(), lC.testExpression = "#ifdef" === oC ? new LC(aC) : "#ifndef" === oC ? new LC(aC, !0) : function(CC) {
        CC = CC.replace(QC, "defined[$1]");
        const DC = KC.infixToPostfix(CC),
          lC = [];
        for (const aC of DC)
          if ("||" !== aC && "&&" !== aC) lC.push(aC);
          else if (lC.length >= 2) {
          let CC = lC[lC.length - 1],
            DC = lC[lC.length - 2];
          lC.length -= 2;
          const oC = "&&" == aC ? new bC : new vC;
          "string" === typeof CC && (CC = CC.replace(rC, "defined($1)")), "string" === typeof DC && (DC = DC.replace(rC, "defined($1)")), oC.leftOperand = "string" === typeof DC ? jC(DC) : DC, oC.rightOperand = "string" === typeof CC ? jC(CC) : CC, lC.push(oC)
        }
        let oC = lC[lC.length - 1];
        return "string" === typeof oC && (oC = oC.replace(rC, "defined($1)")), "string" === typeof oC ? jC(oC) : oC
      }(aC), lC
    }

    function BC(CC, DC, lC, aC) {
      let PC;
      for (; sC(CC, lC, aC);) {
        PC = CC.currentLine;
        const AC = PC.substring(0, 5).toLowerCase();
        if ("#else" === AC) {
          const lC = new oC;
          return DC.children.push(lC), void sC(CC, lC, aC)
        }
        if ("#elif" === AC) {
          const CC = SC(PC, 5);
          DC.children.push(CC), lC = CC
        }
      }
    }

    function sC(CC, DC, lC) {
      for (; CC.canRead;) {
        CC.lineIndex++;
        const aC = CC.currentLine;
        if (aC.indexOf("#") >= 0) {
          const oC = xC.exec(aC);
          if (oC && oC.length) {
            switch (oC[0]) {
              case "#ifdef": {
                const oC = new PC;
                DC.children.push(oC);
                const AC = SC(aC, 6);
                oC.children.push(AC), BC(CC, oC, AC, lC);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const oC = new PC;
                DC.children.push(oC);
                const AC = SC(aC, 7);
                oC.children.push(AC), BC(CC, oC, AC, lC);
                break
              }
              case "#if": {
                const oC = new PC,
                  AC = SC(aC, 3);
                DC.children.push(oC), oC.children.push(AC), BC(CC, oC, AC, lC);
                break
              }
            }
            continue
          }
        }
        const AC = new oC;
        if (AC.line = aC, DC.children.push(AC), "#" === aC[0] && "d" === aC[1]) {
          const CC = aC.replace(";", "").split(" ");
          AC.additionalDefineKey = CC[1], 3 === CC.length && (AC.additionalDefineValue = CC[2])
        }
      }
      return !1
    }

    function ZC(CC, DC, lC, PC) {
      const AC = new oC,
        KC = new aC;
      return KC.lineIndex = -1, KC.lines = CC.split("\n"), sC(KC, AC, PC), AC.process(DC, lC, PC)
    }

    function UC(CC, DC) {
      const lC = CC.defines,
        oC = {};
      for (const aC of lC) {
        const CC = aC.replace("#define", "").replace(";", "").trim().split(" ");
        oC[CC[0]] = CC.length > 1 ? CC[1] : ""
      }
      return 0 === CC.processor?.shaderLanguage && (oC.GL_ES = "true"), oC.__VERSION__ = CC.version, oC[CC.platformName] = "true", (0, kC.l)(oC, DC?.isNDCHalfZRange, DC?.FaC, DC?.useExactSrgbConversions), oC
    }

    function TC(CC, DC, lC) {
      let oC;
      for (EC.length = 0; null !== (oC = yC.exec(CC));) EC.push(oC);
      let aC = [CC],
        PC = !1;
      for (const KC of EC) {
        let CC = KC[1];
        if (-1 !== CC.indexOf("__decl__") && (CC = CC.replace(iC, ""), DC.supportsUniformBuffers && (CC = CC.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), CC += "Declaration"), !DC.includesShadersStore[CC]) {
          const oC = DC.shadersRepository + "ShadersInclude/" + CC + ".fx";
          return void dC.loadFile(oC, (oC => {
            DC.includesShadersStore[CC] = oC, TC(aC.join(""), DC, lC)
          }))
        } {
          let lC = DC.includesShadersStore[CC];
          if (KC[2]) {
            const CC = KC[3].split(",");
            for (let DC = 0; DC < CC.length; DC += 2) {
              const oC = new RegExp(CC[DC], "g"),
                aC = CC[DC + 1];
              lC = lC.replace(oC, aC)
            }
          }
          if (KC[4]) {
            const CC = KC[5];
            if (-1 !== CC.indexOf("..")) {
              const oC = CC.split(".."),
                aC = parseInt(oC[0]);
              let PC = parseInt(oC[1]),
                AC = lC.slice(0);
              lC = "", isNaN(PC) && (PC = DC.indexParameters[oC[1]]);
              for (let CC = aC; CC < PC; CC++) DC.supportsUniformBuffers || (AC = AC.replace(XC, ((CC, DC) => DC + "{X}"))), lC += AC.replace(RC, CC.toString()) + "\n"
            } else DC.supportsUniformBuffers || (lC = lC.replace(XC, ((CC, DC) => DC + "{X}"))), lC = lC.replace(RC, CC)
          }
          const oC = [];
          for (const CC of aC) {
            const DC = CC.split(KC[0]);
            for (let CC = 0; CC < DC.length - 1; CC++) oC.push(DC[CC]), oC.push(lC);
            oC.push(DC[DC.length - 1])
          }
          aC = oC, PC = PC || lC.indexOf("#include<") >= 0 || lC.indexOf("#include <") >= 0
        }
      }
      EC.length = 0;
      const AC = aC.join("");
      PC ? TC(AC.toString(), DC, lC) : lC(AC)
    }
    const dC = {
      loadFile: (CC, DC, lC, oC, aC, PC) => {
        throw (0, hC.l)("FileTools")
      }
    }
  },
  42401: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      i: () => PC,
      l: () => KC,
      n: () => AC,
      p: () => LC
    });
    var oC = lC(42405);
    const aC = {};

    function PC(CC, DC) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (DC ? DC + "\n" : "") + CC
    }

    function AC(CC, DC, lC, PC, AC, KC, LC) {
      const vC = LC || aC.loadFile;
      if (!vC) throw (0, oC.l)("FileTools");
      return vC(CC, DC, lC, PC, AC, KC)
    }

    function KC(CC, DC, lC, oC) {
      if (CC) return DC ? CC.IS_NDC_HALF_ZRANGE = "" : delete CC.IS_NDC_HALF_ZRANGE, lC ? CC.USE_REVERSE_DEPTHBUFFER = "" : delete CC.USE_REVERSE_DEPTHBUFFER, void(oC ? CC.USE_EXACT_SRGB_CONVERSIONS = "" : delete CC.USE_EXACT_SRGB_CONVERSIONS);
      {
        let CC = "";
        return DC && (CC += "#define IS_NDC_HALF_ZRANGE"), lC && (CC && (CC += "\n"), CC += "#define USE_REVERSE_DEPTHBUFFER"), oC && (CC && (CC += "\n"), CC += "#define USE_EXACT_SRGB_CONVERSIONS"), CC
      }
    }

    function LC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        oC = arguments.length > 3 ? arguments[3] : void 0;
      switch (CC) {
        case 3: {
          const CC = new Int8Array(DC);
          return oC && CC.set(new Int8Array(oC)), CC
        }
        case 0: {
          const CC = new Uint8Array(DC);
          return oC && CC.set(new Uint8Array(oC)), CC
        }
        case 4: {
          const CC = "number" !== typeof DC ? new Int16Array(DC) : new Int16Array(lC ? DC / 2 : DC);
          return oC && CC.set(new Int16Array(oC)), CC
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const CC = "number" !== typeof DC ? new Uint16Array(DC) : new Uint16Array(lC ? DC / 2 : DC);
          return oC && CC.set(new Uint16Array(oC)), CC
        }
        case 6: {
          const CC = "number" !== typeof DC ? new Int32Array(DC) : new Int32Array(lC ? DC / 4 : DC);
          return oC && CC.set(new Int32Array(oC)), CC
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const CC = "number" !== typeof DC ? new Uint32Array(DC) : new Uint32Array(lC ? DC / 4 : DC);
          return oC && CC.set(new Uint32Array(oC)), CC
        }
        case 1: {
          const CC = "number" !== typeof DC ? new Float32Array(DC) : new Float32Array(lC ? DC / 4 : DC);
          return oC && CC.set(new Float32Array(oC)), CC
        }
      }
      const aC = new Uint8Array(DC);
      return oC && aC.set(new Uint8Array(oC)), aC
    }
  },
  42405: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => vC,
      h: () => bC,
      i: () => LC,
      l: () => aC
    });
    const oC = {};

    function aC(CC) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !oC[CC]) return oC[CC] = !0, `${CC} needs to be imported before as it contains a side-effect required by your code.`
    }
    const PC = {};
    let AC = !1,
      KC = 0;

    function LC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const oC = function() {
        if ((lC || AC) && 0 === KC) {
          const lC = `${CC}.${DC}`;
          PC[lC] || (PC[lC] = !0, console.warn(`[Babylon.js] ${lC}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return oC.__isSideEffectStub = !0, oC
    }

    function vC(CC) {
      return !!CC && !CC.__isSideEffectStub
    }

    function bC(CC, DC) {
      return {
        get() {},
        set(CC) {
          Object.defineProperty(this, DC, {
            value: CC,
            writable: !0,
            configurable: !0,
            enumerable: !0
          })
        },
        configurable: !0,
        enumerable: !0
      }
    }
  },
  42389: (CC, DC, lC) => {
    function oC() {
      return "undefined" !== typeof window
    }

    function aC() {
      return "undefined" !== typeof navigator
    }

    function PC() {
      return "undefined" !== typeof document
    }

    function AC(CC) {
      let DC = "",
        lC = CC.firstChild;
      for (; lC;) 3 === lC.nodeType && (DC += lC.textContent), lC = lC.nextSibling;
      return DC
    }
    lC.d(DC, {
      b: () => AC,
      f: () => PC,
      i: () => aC,
      l: () => oC
    })
  },
  42601: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC,
      d: () => aC,
      g: () => PC
    });
    class oC extends Error {}
    oC._setPrototypeOf = Object.setPrototypeOf || ((CC, DC) => (CC.__proto__ = DC, CC));
    const aC = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class PC extends oC {
      constructor(CC, DC, lC) {
        super(CC), this.errorCode = DC, this.innerError = lC, this.name = "RuntimeError", oC._setPrototypeOf(this, PC.prototype)
      }
    }
  },
  42585: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => UC,
      e: () => RC,
      i: () => SC,
      j: () => sC,
      k: () => uC,
      n: () => nC,
      o: () => wC,
      q: () => eC,
      r: () => jC,
      v: () => EC
    });
    var oC = lC(42594),
      aC = lC(42389),
      PC = lC(39174);
    class AC {}
    AC.FilesToLoad = {};
    var KC = lC(42601),
      LC = lC(42605),
      vC = lC(39165),
      bC = lC(42401),
      cC = lC(42411),
      hC = lC(40814),
      kC = lC(42417),
      QC = lC(42614);
    const rC = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class yC extends KC.g {
      constructor(CC, DC) {
        super(CC, KC.d.LoadFileError), this.name = "LoadFileError", KC.c._setPrototypeOf(this, yC.prototype), DC instanceof oC.e ? this.request = DC : this.file = DC
      }
    }
    class iC extends KC.g {
      constructor(CC, DC) {
        super(CC, KC.d.RequestFileError), this.request = DC, this.name = "RequestFileError", KC.c._setPrototypeOf(this, iC.prototype)
      }
    }
    class XC extends KC.g {
      constructor(CC, DC) {
        super(CC, KC.d.ReadFileError), this.file = DC, this.name = "ReadFileError", KC.c._setPrototypeOf(this, XC.prototype)
      }
    }
    const RC = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (lC, oC, aC) => 0 !== oC.status || aC >= CC || -1 !== lC.indexOf("file:") ? -1 : Math.pow(2, aC) * DC
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: CC => CC,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: CC => CC,
        CleanUrl: CC => CC = CC.replace(/#/gm, "%23")
      },
      EC = (CC, DC) => {
        if ((!CC || 0 !== CC.indexOf("data:")) && RC.CorsBehavior)
          if ("string" === typeof RC.CorsBehavior || RC.CorsBehavior instanceof String) DC.crossOrigin = RC.CorsBehavior;
          else {
            const lC = RC.CorsBehavior(CC);
            lC && (DC.crossOrigin = lC)
          }
      },
      xC = {
        getRequiredSize: null
      },
      nC = function(CC, DC, lC, aC) {
        let PC, KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          bC = arguments.length > 5 ? arguments[5] : void 0,
          cC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : vC.b.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !cC?._features.forceBitmapOverHTMLImageElement) return lC("LoadImage is only supported in web or BabylonNative environments."), null;
        if (cC?._features.forceBitmapOverHTMLImageElement && "string" !== typeof CC && "undefined" !== typeof Blob) {
          let oC;
          if (CC instanceof Blob) oC = CC;
          else {
            const DC = CC instanceof ArrayBuffer ? CC : (0, QC.j)(CC);
            oC = new Blob([DC], {
              type: KC
            })
          }
          return cC.createImageBitmap(oC, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...bC
          }).then(DC).catch((DC => {
            lC && lC("Error while trying to load image: " + CC, DC)
          })), null
        }
        let hC = !1;
        if (CC instanceof ArrayBuffer || ArrayBuffer.isView(CC))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let DC;
            DC = CC instanceof ArrayBuffer ? CC : (0, QC.j)(CC), PC = URL.createObjectURL(new Blob([DC], {
              type: KC
            })), hC = !0
          } else PC = `data:${KC};base64,` + (0, LC.g)(CC);
        else CC instanceof Blob ? (PC = URL.createObjectURL(CC), hC = !0) : (PC = RC.CleanUrl(CC), PC = RC.PreprocessUrl(PC));
        const kC = DC => {
          if (lC) {
            const oC = PC || CC.toString();
            lC(`Error while trying to load image: ${0===oC.indexOf("http")||oC.length<=128?oC:oC.slice(0,128)+"..."}`, DC)
          }
        };
        if (cC?._features.forceBitmapOverHTMLImageElement) return uC(PC, (oC => {
          cC.createImageBitmap(new Blob([oC], {
            type: KC
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...bC
          }).then((CC => {
            DC(CC), hC && URL.revokeObjectURL(PC)
          })).catch((DC => {
            lC && lC("Error while trying to load image: " + CC, DC)
          }))
        }), void 0, aC || void 0, !0, ((CC, DC) => {
          kC(DC)
        })), null;
        const rC = new Image;
        if (xC.getRequiredSize) {
          const DC = xC.getRequiredSize(CC);
          DC.width && (rC.width = DC.width), DC.height && (rC.height = DC.height)
        }
        EC(PC, rC);
        const yC = [],
          iC = () => {
            for (const CC of yC) CC.target.removeEventListener(CC.name, CC.handler);
            yC.length = 0
          };
        yC.push({
          target: rC,
          name: "load",
          handler: () => {
            iC(), DC(rC), hC && rC.src && URL.revokeObjectURL(rC.src)
          }
        }), yC.push({
          target: rC,
          name: "error",
          handler: CC => {
            iC(), kC(CC), hC && rC.src && URL.revokeObjectURL(rC.src)
          }
        }), yC.push({
          target: document,
          name: "securitypolicyviolation",
          handler: CC => {
            if (CC.blockedURI !== rC.src || "Pc" === CC.disposition) return;
            iC();
            const DC = new Error(`CSP violation of policy ${CC.effectiveDirective} ${CC.blockedURI}. Current policy is ${CC.originalPolicy}`);
            vC.b.UseFallbackTexture = !1, kC(DC), hC && rC.src && URL.revokeObjectURL(rC.src), rC.src = ""
          }
        }), (() => {
          for (const CC of yC) CC.target.addEventListener(CC.name, CC.handler)
        })();
        const XC = "blob:" === PC.substring(0, 5),
          nC = "data:" === PC.substring(0, 5),
          wC = () => {
            XC || nC || !oC.e.IsCustomRequestAvailable ? rC.src = PC : uC(PC, ((CC, DC, lC) => {
              const oC = new Blob([CC], {
                  type: !KC && lC ? lC : KC
                }),
                aC = URL.createObjectURL(oC);
              hC = !0, rC.src = aC
            }), void 0, aC || void 0, !0, ((CC, DC) => {
              kC(DC)
            }))
          },
          jC = () => {
            aC && aC.loadImage(PC, rC)
          };
        if (!XC && !nC && aC && aC.enableTexturesOffline) aC.open(jC, wC);
        else {
          if (-1 !== PC.indexOf("file:")) {
            const CC = decodeURIComponent(PC.substring(5).toLowerCase());
            if (AC.FilesToLoad[CC] && "undefined" !== typeof URL) {
              try {
                let DC;
                try {
                  DC = URL.createObjectURL(AC.FilesToLoad[CC])
                } catch (SC) {
                  DC = URL.createObjectURL(AC.FilesToLoad[CC])
                }
                rC.src = DC, hC = !0
              } catch (BC) {
                rC.src = ""
              }
              return rC
            }
          }
          wC()
        }
        return rC
      },
      wC = (CC, DC, lC, oC, aC) => {
        const AC = new FileReader,
          KC = {
            onCompleteObservable: new PC.c,
            abort: () => AC.abort()
          };
        return AC.onloadend = () => KC.onCompleteObservable.notifyObservers(KC), aC && (AC.onerror = () => {
          aC(new XC(`Unable to read ${CC.name}`, CC))
        }), AC.onload = CC => {
          DC(CC.target.result)
        }, lC && (AC.onprogress = lC), oC ? AC.readAsArrayBuffer(CC) : AC.readAsText(CC), KC
      },
      uC = (CC, DC, lC, oC, aC, LC, vC) => {
        if (CC.name) return wC(CC, DC, lC, aC, LC ? CC => {
          LC(void 0, CC)
        } : void 0);
        const bC = CC;
        if (-1 !== bC.indexOf("file:")) {
          let CC = decodeURIComponent(bC.substring(5).toLowerCase());
          0 === CC.indexOf("./") && (CC = CC.substring(2));
          const oC = AC.FilesToLoad[CC];
          if (oC) return wC(oC, DC, lC, aC, LC ? CC => LC(void 0, new yC(CC.message, CC.file)) : void 0)
        }
        const {
          match: cC,
          type: QC
        } = ZC(bC);
        if (cC) {
          const CC = {
            onCompleteObservable: new PC.c,
            abort: () => () => {}
          };
          try {
            const CC = aC ? UC(bC) : TC(bC);
            DC(CC, void 0, QC)
          } catch (KC) {
            LC ? LC(void 0, KC) : hC.c.Error(KC.message || "Failed to parse the Data URL")
          }
          return kC.d.SetImmediate((() => {
            CC.onCompleteObservable.notifyObservers(CC)
          })), CC
        }
        return jC(bC, ((CC, lC) => {
          DC(CC, lC?.responseURL, lC?.getResponseHeader("content-type"))
        }), lC, oC, aC, LC ? CC => {
          LC(CC.request, new yC(CC.message, CC.request))
        } : void 0, vC)
      },
      jC = (CC, DC, lC, AC, KC, LC, bC) => {
        null !== AC && (AC ?? (AC = vC.b.LastCreatedScene?.offlineProvider)), CC = RC.CleanUrl(CC), CC = RC.PreprocessUrl(CC);
        const cC = RC.BaseUrl + CC;
        let kC = !1;
        const QC = {
            onCompleteObservable: new PC.c,
            abort: () => kC = !0
          },
          rC = () => {
            let CC, PC = new oC.e,
              AC = null;
            const vC = () => {
              PC && (lC && PC.removeEventListener("progress", lC), CC && PC.removeEventListener("readystatechange", CC), PC.removeEventListener("loadend", rC))
            };
            let rC = () => {
              vC(), QC.onCompleteObservable.notifyObservers(QC), QC.onCompleteObservable.clear(), lC = void 0, CC = null, rC = null, LC = void 0, bC = void 0, DC = void 0
            };
            QC.abort = () => {
              kC = !0, rC && rC(), PC && PC.readyState !== (XMLHttpRequest.DONE || 4) && PC.abort(), null !== AC && (clearTimeout(AC), AC = null), PC = null
            };
            const yC = CC => {
                const DC = CC.message || "Unknown error";
                LC && PC ? LC(new iC(DC, PC)) : hC.c.Error(DC)
              },
              XC = hC => {
                if (PC) {
                  if (PC.open("GET", cC), bC) try {
                    bC(PC)
                  } catch (QC) {
                    return void yC(QC)
                  }
                  KC && (PC.responseType = "arraybuffer"), lC && PC.addEventListener("progress", lC), rC && PC.addEventListener("loadend", rC), CC = () => {
                    if (!kC && PC && PC.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (CC && PC.removeEventListener("readystatechange", CC), PC.status >= 200 && PC.status < 300 || 0 === PC.status && (!(0, aC.l)() || BC())) {
                        const CC = KC ? PC.response : PC.responseText;
                        if (null !== CC) {
                          try {
                            DC && DC(CC, PC)
                          } catch (QC) {
                            yC(QC)
                          }
                          return
                        }
                      }
                      const lC = RC.DefaultRetryStrategy;
                      if (lC) {
                        const CC = lC(cC, PC, hC);
                        if (-1 !== CC) return vC(), PC = new oC.e, void(AC = setTimeout((() => XC(hC + 1)), CC))
                      }
                      const bC = new iC("Error status: " + PC.status + " " + PC.statusText + " - Unable to load " + cC, PC);
                      LC && LC(bC)
                    }
                  }, PC.addEventListener("readystatechange", CC), PC.send()
                }
              };
            XC(0)
          };
        if (AC && AC.enableSceneOffline && !CC.startsWith("blob:")) {
          const oC = CC => {
              CC && CC.status > 400 ? LC && LC(CC) : rC()
            },
            aC = () => {
              AC && AC.loadFile(RC.BaseUrl + CC, (CC => {
                !kC && DC && DC(CC), QC.onCompleteObservable.notifyObservers(QC)
              }), lC ? CC => {
                !kC && lC && lC(CC)
              } : void 0, oC, KC)
            };
          AC.open(aC, oC)
        } else rC();
        return QC
      },
      SC = CC => {
        const {
          match: DC,
          type: lC
        } = ZC(CC);
        if (DC) return lC || void 0;
        const oC = CC.lastIndexOf(".");
        switch (CC.substring(oC + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "KV":
            return "model/gltf+json";
          case "jpg":
          case "jpeg":
            return "image/jpeg";
          case "png":
            return "image/png";
          case "webp":
            return "image/webp";
          case "ktx":
            return "image/ktx";
          case "ktx2":
            return "image/ktx2";
          case "avif":
            return "image/avif";
          default:
            return
        }
      },
      BC = () => "undefined" !== typeof location && "file:" === location.protocol,
      sC = CC => rC.test(CC),
      ZC = CC => {
        const DC = rC.exec(CC);
        if (null === DC || 0 === DC.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: DC[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function UC(CC) {
      return (0, LC.e)(CC.split(",")[1])
    }
    const TC = CC => (0, LC.f)(CC.split(",")[1]);
    let dC;
    const MC = (CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) => {
      dC = {
        DecodeBase64UrlToBinary: CC,
        DecodeBase64UrlToString: DC,
        DefaultRetryStrategy: lC.DefaultRetryStrategy,
        BaseUrl: lC.BaseUrl,
        CorsBehavior: lC.CorsBehavior,
        PreprocessUrl: lC.PreprocessUrl,
        IsBase64DataUrl: oC,
        IsFileURL: aC,
        LoadFile: PC,
        LoadImage: AC,
        ReadFile: KC,
        RequestFile: LC,
        SetCorsBehavior: vC
      }, Object.defineProperty(dC, "DefaultRetryStrategy", {
        get: function() {
          return lC.DefaultRetryStrategy
        },
        set: function(CC) {
          lC.DefaultRetryStrategy = CC
        }
      }), Object.defineProperty(dC, "BaseUrl", {
        get: function() {
          return lC.BaseUrl
        },
        set: function(CC) {
          lC.BaseUrl = CC
        }
      }), Object.defineProperty(dC, "PreprocessUrl", {
        get: function() {
          return lC.PreprocessUrl
        },
        set: function(CC) {
          lC.PreprocessUrl = CC
        }
      }), Object.defineProperty(dC, "CorsBehavior", {
        get: function() {
          return lC.CorsBehavior
        },
        set: function(CC) {
          lC.CorsBehavior = CC
        }
      })
    };
    let IC = !1;

    function eC() {
      IC || (IC = !0, MC(UC, TC, RC, sC, BC, uC, nC, wC, jC, EC), bC.e.loadFile = uC, bC.e.loadImage = nC, cC.u.loadFile = uC)
    }
  },
  42619: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      f: () => PC,
      g: () => AC
    });
    let oC = null;

    function aC() {
      if (oC) return oC;
      const CC = new ArrayBuffer(4),
        DC = new Float32Array(CC),
        lC = new Uint32Array(CC),
        aC = new Uint32Array(512),
        PC = new Uint32Array(512);
      for (let oC = 0; oC < 256; ++oC) {
        const CC = oC - 127;
        CC < -24 ? (aC[oC] = 0, aC[256 | oC] = 32768, PC[oC] = 24, PC[256 | oC] = 24) : CC < -14 ? (aC[oC] = 1024 >> -CC - 14, aC[256 | oC] = 1024 >> -CC - 14 | 32768, PC[oC] = -CC - 1, PC[256 | oC] = -CC - 1) : CC <= 15 ? (aC[oC] = CC + 15 << 10, aC[256 | oC] = CC + 15 << 10 | 32768, PC[oC] = 13, PC[256 | oC] = 13) : CC < 128 ? (aC[oC] = 31744, aC[256 | oC] = 64512, PC[oC] = 24, PC[256 | oC] = 24) : (aC[oC] = 31744, aC[256 | oC] = 64512, PC[oC] = 13, PC[256 | oC] = 13)
      }
      const AC = new Uint32Array(2048),
        KC = new Uint32Array(64),
        LC = new Uint32Array(64);
      for (let oC = 1; oC < 1024; ++oC) {
        let CC = oC << 13,
          DC = 0;
        for (; 0 === (8388608 & CC);) CC <<= 1, DC -= 8388608;
        CC &= -8388609, DC += 947912704, AC[oC] = CC | DC
      }
      for (let oC = 1024; oC < 2048; ++oC) AC[oC] = 939524096 + (oC - 1024 << 13);
      for (let oC = 1; oC < 31; ++oC) KC[oC] = oC << 23;
      KC[31] = 1199570944, KC[32] = 2147483648;
      for (let oC = 33; oC < 63; ++oC) KC[oC] = 2147483648 + (oC - 32 << 23);
      KC[63] = 3347054592;
      for (let oC = 1; oC < 64; ++oC) 32 !== oC && (LC[oC] = 1024);
      return oC = {
        floatView: DC,
        uint32View: lC,
        baseTable: aC,
        shiftTable: PC,
        mantissaTable: AC,
        exponentTable: KC,
        offsetTable: LC
      }, oC
    }
    const PC = 65504;

    function AC(CC) {
      const DC = aC();
      DC.floatView[0] = CC;
      const lC = DC.uint32View[0],
        oC = lC >> 23 & 511;
      return DC.baseTable[oC] + ((8388607 & lC) >> DC.shiftTable[oC])
    }

    function KC(CC) {
      const DC = aC();
      return DC.uint32View[0] = DC.mantissaTable[DC.offsetTable[CC >> 10] + (1023 & CC)] + DC.exponentTable[CC >> 10], DC.floatView[0]
    }
  },
  42605: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      f: () => aC,
      g: () => oC
    });
    const oC = CC => {
        const DC = ArrayBuffer.isView(CC) ? new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength) : new Uint8Array(CC);
        return "function" === typeof DC.toBase64 ? DC.toBase64() : function(CC) {
          const DC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let lC, oC, aC, PC, AC, KC, LC, vC = "",
            bC = 0;
          for (; bC < CC.length;) lC = CC[bC++], oC = bC < CC.length ? CC[bC++] : Number.NaN, aC = bC < CC.length ? CC[bC++] : Number.NaN, PC = lC >> 2, AC = (3 & lC) << 4 | oC >> 4, KC = (15 & oC) << 2 | aC >> 6, LC = 63 & aC, isNaN(oC) ? KC = LC = 64 : isNaN(aC) && (LC = 64), vC += DC.charAt(PC) + DC.charAt(AC) + DC.charAt(KC) + DC.charAt(LC);
          return vC
        }(DC)
      },
      aC = CC => atob(CC),
      PC = CC => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(CC).buffer : function(CC) {
        const DC = aC(CC),
          lC = DC.length,
          oC = new Uint8Array(new ArrayBuffer(lC));
        for (let aC = 0; aC < lC; aC++) oC[aC] = DC.charCodeAt(aC);
        return oC.buffer
      }(CC)
  },
  42417: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => aC,
      h: () => AC
    });
    let oC = [];
    class aC {
      static SetImmediate(CC) {
        0 === oC.length && setTimeout((() => {
          const CC = oC;
          oC = [];
          for (const DC of CC) DC()
        }), 1), oC.push(CC)
      }
    }

    function PC(CC, DC, lC) {
      try {
        if (CC()) return DC(), !0
      } catch (oC) {
        return lC?.(oC), !0
      }
      return !1
    }
    const AC = function(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        AC = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && PC(CC, DC, lC)) return null;
      const KC = setInterval((() => {
        PC(CC, DC, lC) ? clearInterval(KC) : (aC -= oC, aC < 0 && (clearInterval(KC), lC?.(new Error("Operation timed out after maximum retries. " + (AC || "")), !0)))
      }), oC);
      return () => clearInterval(KC)
    }
  },
  42594: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => oC
    });
    class oC {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(oC.CustomRequestHeaders).length > 0 || oC.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(CC) {
        return CC = (CC = CC.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(CC) {
        return oC.SkipRequestModificationForBabylonCDN && (CC.includes("preview.babylonjs.com") || CC.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(CC) {
        const DC = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (oC._ShouldSkipRequestModifications(CC)) return {
          url: CC,
          headers: DC
        };
        for (const aC in oC.CustomRequestHeaders) {
          const CC = oC.CustomRequestHeaders[aC];
          CC && (DC[aC] = CC)
        }
        const lC = {
          setRequestHeader: (CC, lC) => {
            DC[CC] = lC
          }
        };
        for (const aC of oC.CustomRequestModifiers) {
          if (oC._ShouldSkipRequestModifications(CC)) break;
          const DC = aC(lC, CC);
          "string" === typeof DC && (CC = DC)
        }
        return {
          url: CC,
          headers: DC
        }
      }
      static async FetchAsync(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const lC = DC.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: aC,
            headers: PC
          } = oC._CollectCustomizations(oC._CleanUrl(CC), DC.headers ?? {});
          return await fetch(aC, {
            method: lC,
            headers: PC,
            body: DC.body ?? void 0
          })
        }
        return await new Promise(((aC, PC) => {
          const AC = new oC;
          AC.responseType = "arraybuffer", AC.addEventListener("readystatechange", (() => {
            if (4 === AC.readyState)
              if (AC.status >= 200 && AC.status < 300) {
                const CC = "undefined" !== typeof Headers ? new Headers : void 0,
                  DC = AC.getResponseHeader("Content-Type");
                DC && CC && CC.set("Content-Type", DC), "undefined" !== typeof Response ? aC(new Response(AC.response, {
                  status: AC.status,
                  statusText: AC.statusText,
                  headers: CC
                })) : aC({
                  ok: !0,
                  status: AC.status,
                  statusText: AC.statusText,
                  headers: {
                    get: CC => AC.getResponseHeader(CC)
                  },
                  arrayBuffer: async () => await Promise.resolve(AC.response)
                })
              } else PC(new Error(`HTTP ${AC.status} loading '${AC.requestURL}': ${AC.statusText}`))
          })), AC.open(lC, CC, DC.headers), AC.send(DC.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(CC) {
        this._xhr.onprogress = CC
      }
      get readyState() {
        return this._xhr.readyState
      }
      get status() {
        return this._xhr.status
      }
      get statusText() {
        return this._xhr.statusText
      }
      get response() {
        return this._xhr.response
      }
      get responseURL() {
        return this._xhr.responseURL
      }
      get responseText() {
        return this._xhr.responseText
      }
      get responseType() {
        return this._xhr.responseType
      }
      set responseType(CC) {
        this._xhr.responseType = CC
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(CC) {
        this._xhr.timeout = CC
      }
      addEventListener(CC, DC, lC) {
        this._xhr.addEventListener(CC, DC, lC)
      }
      removeEventListener(CC, DC, lC) {
        this._xhr.removeEventListener(CC, DC, lC)
      }
      abort() {
        this._xhr.abort()
      }
      send(CC) {
        this._xhr.send(CC)
      }
      open(CC, DC, lC) {
        const {
          url: aC,
          headers: PC
        } = oC._CollectCustomizations(DC, lC);
        this._requestURL = oC._CleanUrl(aC), this._xhr.open(CC, this._requestURL, !0);
        for (const oC in PC) this._xhr.setRequestHeader(oC, PC[oC])
      }
      setRequestHeader(CC, DC) {
        this._xhr.setRequestHeader(CC, DC)
      }
      getResponseHeader(CC) {
        return this._xhr.getResponseHeader(CC)
      }
    }
    oC.CustomRequestHeaders = {}, oC.CustomRequestModifiers = new Array, oC.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);