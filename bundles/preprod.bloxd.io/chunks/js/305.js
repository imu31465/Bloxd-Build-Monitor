export const id = 305;
export const ids = [305];
export const modules = {
  43405: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => bV,
      f: () => cV,
      g: () => gV,
      k: () => kV,
      n: () => jV,
      q: () => SV,
      r: () => ZV
    });
    var tV = PV(41666),
      pV = PV(43410);

    function fV(VV, XV, PV, tV) {
      switch (XV) {
        case 5120: {
          let XV = VV.getInt8(PV);
          return tV && (XV = Math.max(XV / 127, -1)), XV
        }
        case 5121: {
          let XV = VV.getUint8(PV);
          return tV && (XV /= 255), XV
        }
        case 5122: {
          let XV = VV.getInt16(PV, !0);
          return tV && (XV = Math.max(XV / 32767, -1)), XV
        }
        case 5123: {
          let XV = VV.getUint16(PV, !0);
          return tV && (XV /= 65535), XV
        }
        case 5131:
          return (0, pV.e)(VV.getUint16(PV, !0));
        case 5124:
          return VV.getInt32(PV, !0);
        case 5125:
          return VV.getUint32(PV, !0);
        case 5126:
          return VV.getFloat32(PV, !0);
        default:
          throw new Error(`Invalid component type ${XV}`)
      }
    }

    function IV(VV, XV, PV, tV, fV) {
      switch (XV) {
        case 5120:
          tV && (fV = Math.round(127 * fV)), VV.setInt8(PV, fV);
          break;
        case 5121:
          tV && (fV = Math.round(255 * fV)), VV.setUint8(PV, fV);
          break;
        case 5122:
          tV && (fV = Math.round(32767 * fV)), VV.setInt16(PV, fV, !0);
          break;
        case 5123:
          tV && (fV = Math.round(65535 * fV)), VV.setUint16(PV, fV, !0);
          break;
        case 5131:
          VV.setUint16(PV, (0, pV.m)(fV), !0);
          break;
        case 5124:
          VV.setInt32(PV, fV, !0);
          break;
        case 5125:
          VV.setUint32(PV, fV, !0);
          break;
        case 5126:
          VV.setFloat32(PV, fV, !0);
          break;
        default:
          throw new Error(`Invalid component type ${XV}`)
      }
    }

    function SV(VV) {
      switch (VV) {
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
          throw new Error(`Invalid type '${VV}'`)
      }
    }

    function gV(VV, XV, PV, tV, pV, gV, jV, ZV) {
      const cV = new Array(tV),
        bV = new Array(tV);
      if (VV instanceof Array) {
        let pV = XV / 4;
        const fV = PV / 4;
        for (let XV = 0; XV < gV; XV += tV) {
          for (let XV = 0; XV < tV; XV++) cV[XV] = bV[XV] = VV[pV + XV];
          ZV(bV, XV);
          for (let XV = 0; XV < tV; XV++) cV[XV] !== bV[XV] && (VV[pV + XV] = bV[XV]);
          pV += fV
        }
      } else {
        const kV = ArrayBuffer.isView(VV) ? new DataView(VV.buffer, VV.byteOffset, VV.byteLength) : new DataView(VV),
          LV = SV(pV);
        for (let VV = 0; VV < gV; VV += tV) {
          for (let VV = 0, PV = XV; VV < tV; VV++, PV += LV) cV[VV] = bV[VV] = fV(kV, pV, PV, jV);
          ZV(bV, VV);
          for (let VV = 0, PV = XV; VV < tV; VV++, PV += LV) cV[VV] !== bV[VV] && IV(kV, pV, PV, jV, bV[VV]);
          XV += PV
        }
      }
    }

    function jV(VV, XV, PV, pV, fV, IV, jV, ZV) {
      const cV = XV * SV(PV),
        bV = jV * XV;
      if (5126 !== PV || fV !== cV) {
        const tV = new Float32Array(bV);
        return gV(VV, pV, fV, XV, PV, bV, IV, ((VV, PV) => {
          for (let pV = 0; pV < XV; pV++) tV[PV + pV] = VV[pV]
        })), tV
      }
      if (!(VV instanceof Array || VV instanceof Float32Array) || 0 !== pV || VV.length !== bV) {
        if (VV instanceof Array) {
          const XV = pV / 4;
          return VV.slice(XV, XV + bV)
        }
        if (ArrayBuffer.isView(VV)) {
          const XV = VV.byteOffset + pV;
          return 0 !== (3 & XV) && (tV.d.Warn("Float array must be aligned to 4-bytes border"), ZV = !0), ZV ? new Float32Array(VV.buffer.slice(XV, XV + bV * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(VV.buffer, XV, bV)
        }
        return new Float32Array(VV, pV, bV)
      }
      return ZV ? VV.slice() : VV
    }

    function ZV(VV, XV, PV, pV, fV, IV, jV) {
      const ZV = SV(PV),
        cV = function(VV) {
          switch (VV) {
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
              throw new Error(`Invalid component type '${VV}'`)
          }
        }(PV),
        bV = IV * XV;
      if (Array.isArray(VV)) {
        if (0 !== (3 & pV) || 0 !== (3 & fV)) throw new Error("byteOffset and byteStride must be a multiple of 4 for number[] data.");
        const tV = pV / 4,
          SV = fV / 4;
        if (tV + (IV - 1) * SV + XV > VV.length) throw new Error("Last accessed index is out of bounds.");
        if (SV < XV) throw new Error("Data stride cannot be smaller than the component size.");
        if (SV !== XV) {
          const tV = new cV(bV);
          return gV(VV, pV, fV, XV, PV, bV, !1, ((VV, PV) => {
            for (let pV = 0; pV < XV; pV++) tV[PV + pV] = VV[pV]
          })), tV
        }
        return new cV(VV.slice(tV, tV + bV))
      }
      let kV, LV = pV;
      ArrayBuffer.isView(VV) ? (kV = VV.buffer, LV += VV.byteOffset) : kV = VV;
      if (LV + (IV - 1) * fV + XV * ZV > kV.byteLength) throw new Error("Last accessed byte is out of bounds.");
      const TV = XV * ZV;
      if (fV < TV) throw new Error("Byte stride cannot be smaller than the component's byte size.");
      if (fV !== TV) {
        const VV = new cV(bV),
          PV = new Uint8Array(kV, LV),
          tV = new Uint8Array(VV.buffer),
          pV = XV * ZV;
        for (let XV = 0, SV = 0, gV = 0; XV < IV; XV++, SV += fV, gV += pV) tV.set(PV.subarray(SV, SV + pV), gV);
        return VV
      }
      return 1 !== ZV && 0 !== (LV & ZV - 1) && (tV.d.Warn("Array must be aligned to border of element size. Data will be copied."), jV = !0), jV ? new cV(kV.slice(LV, LV + bV * ZV)) : new cV(kV, LV, bV)
    }

    function cV(VV, XV, PV, pV, fV, IV, jV, ZV) {
      const cV = XV * SV(PV),
        bV = jV * XV;
      if (ZV.length !== bV) throw new Error("Output length is not valid");
      if (5126 === PV && fV === cV)
        if (VV instanceof Array) {
          const XV = pV / 4;
          ZV.set(VV, XV)
        } else if (ArrayBuffer.isView(VV)) {
        const XV = VV.byteOffset + pV;
        if (0 !== (3 & XV)) return tV.d.Warn("Float array must be aligned to 4-bytes border"), void ZV.set(new Float32Array(VV.buffer.slice(XV, XV + bV * Float32Array.BYTES_PER_ELEMENT)));
        const PV = new Float32Array(VV.buffer, XV, bV);
        ZV.set(PV)
      } else {
        const XV = new Float32Array(VV, pV, bV);
        ZV.set(XV)
      } else gV(VV, pV, fV, XV, PV, bV, IV, ((VV, PV) => {
        for (let tV = 0; tV < XV; tV++) ZV[PV + tV] = VV[tV]
      }))
    }

    function bV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      if (Array.isArray(VV)) {
        for (let pV = 0; pV < XV; pV++)
          if (VV[PV + pV] - tV > 65535) return !0;
        return !1
      }
      return 4 === VV.BYTES_PER_ELEMENT
    }

    function kV(VV) {
      const XV = VV.buffer;
      if (XV instanceof ArrayBuffer) return VV;
      const PV = new ArrayBuffer(VV.byteLength);
      return new Uint8Array(PV).set(new Uint8Array(XV, VV.byteOffset, VV.byteLength)), PV
    }
  },
  43224: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => EV,
      f: () => CV,
      j: () => lV,
      h: () => aV,
      m: () => iV
    });
    class tV {
      constructor() {
        this.children = []
      }
      isValid(VV) {
        return !0
      }
      process(VV, XV, PV) {
        let tV = "";
        if (this.line) {
          let PV = this.line;
          const pV = XV.processor;
          if (pV) {
            pV.lineProcessor && (PV = pV.lineProcessor(PV, XV.isFragment, XV.processingContext));
            const tV = XV.processor?.attributeKeywordName ?? "attribute",
              fV = XV.isFragment && XV.processor?.varyingFragmentKeywordName ? XV.processor?.varyingFragmentKeywordName : !XV.isFragment && XV.processor?.varyingVertexKeywordName ? XV.processor?.varyingVertexKeywordName : "varying";
            if (!XV.isFragment && pV.attributeProcessor && this.line.startsWith(tV)) PV = pV.attributeProcessor(this.line, VV, XV.processingContext);
            else if (pV.varyingProcessor && (pV.varyingCheck?.(this.line, XV.isFragment) || !pV.varyingCheck && this.line.startsWith(fV))) PV = pV.varyingProcessor(this.line, XV.isFragment, VV, XV.processingContext);
            else if (pV.uniformProcessor && pV.uniformRegexp && pV.uniformRegexp.test(this.line)) XV.lookForClosingBracketForUniformBuffer || (PV = pV.uniformProcessor(this.line, XV.isFragment, VV, XV.processingContext));
            else if (pV.uniformBufferProcessor && pV.uniformBufferRegexp && pV.uniformBufferRegexp.test(this.line)) XV.lookForClosingBracketForUniformBuffer || (PV = pV.uniformBufferProcessor(this.line, XV.isFragment, XV.processingContext), XV.lookForClosingBracketForUniformBuffer = !0);
            else if (pV.textureProcessor && pV.textureRegexp && pV.textureRegexp.test(this.line)) PV = pV.textureProcessor(this.line, XV.isFragment, VV, XV.processingContext);
            else if ((pV.uniformProcessor || pV.uniformBufferProcessor) && this.line.startsWith("uniform") && !XV.lookForClosingBracketForUniformBuffer) {
              /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? pV.uniformProcessor && (PV = pV.uniformProcessor(this.line, XV.isFragment, VV, XV.processingContext)) : pV.uniformBufferProcessor && (PV = pV.uniformBufferProcessor(this.line, XV.isFragment, XV.processingContext), XV.lookForClosingBracketForUniformBuffer = !0)
            }
            XV.lookForClosingBracketForUniformBuffer && -1 !== this.line.indexOf("}") && (XV.lookForClosingBracketForUniformBuffer = !1, pV.endOfUniformBufferProcessor && (PV = pV.endOfUniformBufferProcessor(this.line, XV.isFragment, XV.processingContext)))
          }
          tV += PV + "\n"
        }
        for (const pV of this.children) tV += pV.process(VV, XV, PV);
        return this.additionalDefineKey && (VV[this.additionalDefineKey] = this.additionalDefineValue || "true", PV[this.additionalDefineKey] = VV[this.additionalDefineKey]), tV
      }
    }
    class pV {
      constructor() {
        this._lines = []
      }
      get currentLine() {
        return this._lines[this.lineIndex]
      }
      get canRead() {
        return this.lineIndex < this._lines.length - 1
      }
      set lines(VV) {
        this._lines.length = 0;
        for (const XV of VV) {
          if (!XV || "\r" === XV) continue;
          if ("#" === XV[0]) {
            this._lines.push(XV);
            continue
          }
          const VV = XV.trim();
          if (!VV) continue;
          if (VV.startsWith("//")) {
            this._lines.push(XV);
            continue
          }
          const PV = VV.indexOf(";");
          if (-1 === PV) this._lines.push(VV);
          else if (PV === VV.length - 1) VV.length > 1 && this._lines.push(VV);
          else {
            const VV = XV.split(";");
            for (let XV = 0; XV < VV.length; XV++) {
              let PV = VV[XV];
              PV && (PV = PV.trim(), PV && this._lines.push(PV + (XV !== VV.length - 1 ? ";" : "")))
            }
          }
        }
      }
    }
    class fV extends tV {
      process(VV, XV, PV) {
        for (let tV = 0; tV < this.children.length; tV++) {
          const pV = this.children[tV];
          if (pV.isValid(VV)) return pV.process(VV, XV, PV)
        }
        return ""
      }
    }
    class IV extends tV {
      isValid(VV) {
        return this.testExpression.isTrue(VV)
      }
    }
    class SV {
      isTrue(VV) {
        return !0
      }
      static postfixToInfix(VV) {
        const XV = [];
        for (const PV of VV)
          if (void 0 === SV._OperatorPriority[PV]) XV.push(PV);
          else {
            const VV = XV[XV.length - 1],
              tV = XV[XV.length - 2];
            XV.length -= 2, XV.push(`(${tV}${PV}${VV})`)
          } return XV[XV.length - 1]
      }
      static infixToPostfix(VV) {
        const XV = SV._InfixToPostfixCache.get(VV);
        if (XV) return XV.accessTime = Date.now(), XV.result;
        if (!VV.includes("&&") && !VV.includes("||") && !VV.includes(")") && !VV.includes("(")) return [VV];
        const PV = [];
        let tV = -1;
        const pV = () => {
            ZV = ZV.trim(), "" !== ZV && (PV.push(ZV), ZV = "")
          },
          fV = VV => {
            tV < SV._Stack.length - 1 && (SV._Stack[++tV] = VV)
          },
          IV = () => SV._Stack[tV],
          gV = () => -1 === tV ? "!!INVALID EXPRESSION!!" : SV._Stack[tV--];
        let jV = 0,
          ZV = "";
        for (; jV < VV.length;) {
          const XV = VV.charAt(jV),
            cV = jV < VV.length - 1 ? VV.substring(jV, 2 + jV) : "";
          if ("(" === XV) ZV = "", fV(XV);
          else if (")" === XV) {
            for (pV(); - 1 !== tV && "(" !== IV();) PV.push(gV());
            gV()
          } else if (SV._OperatorPriority[cV] > 1) {
            for (pV(); - 1 !== tV && SV._OperatorPriority[IV()] >= SV._OperatorPriority[cV];) PV.push(gV());
            fV(cV), jV++
          } else ZV += XV;
          jV++
        }
        for (pV(); - 1 !== tV;) "(" === IV() ? gV() : PV.push(gV());
        return SV._InfixToPostfixCache.size >= SV.InfixToPostfixCacheLimitSize && SV.ClearCache(), SV._InfixToPostfixCache.set(VV, {
          result: PV,
          accessTime: Date.now()
        }), PV
      }
      static ClearCache() {
        const VV = Array.from(SV._InfixToPostfixCache.entries()).sort(((VV, XV) => VV[1].accessTime - XV[1].accessTime));
        for (let XV = 0; XV < SV.InfixToPostfixCacheCleanupSize; XV++) SV._InfixToPostfixCache.delete(VV[XV][0])
      }
    }
    SV.InfixToPostfixCacheLimitSize = 5e4, SV.InfixToPostfixCacheCleanupSize = 25e3, SV._InfixToPostfixCache = new Map, SV._OperatorPriority = {
      ")": 0,
      "(": 1,
      "||": 2,
      "&&": 3
    }, SV._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
    class gV extends SV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        super(), this.define = VV, this.not = XV
      }
      isTrue(VV) {
        let XV = void 0 !== VV[this.define];
        return this.not && (XV = !XV), XV
      }
    }
    class jV extends SV {
      isTrue(VV) {
        return this.leftOperand.isTrue(VV) || this.rightOperand.isTrue(VV)
      }
    }
    class ZV extends SV {
      isTrue(VV) {
        return this.leftOperand.isTrue(VV) && this.rightOperand.isTrue(VV)
      }
    }
    class cV extends SV {
      constructor(VV, XV, PV) {
        super(), this.define = VV, this.operand = XV, this.testValue = PV
      }
      toString() {
        return `${this.define} ${this.operand} ${this.testValue}`
      }
      isTrue(VV) {
        let XV = !1;
        const PV = parseInt(void 0 != VV[this.define] ? VV[this.define] : this.define),
          tV = parseInt(void 0 != VV[this.testValue] ? VV[this.testValue] : this.testValue);
        if (isNaN(PV) || isNaN(tV)) return !1;
        switch (this.operand) {
          case ">":
            XV = PV > tV;
            break;
          case "<":
            XV = PV < tV;
            break;
          case "<=":
            XV = PV <= tV;
            break;
          case ">=":
            XV = PV >= tV;
            break;
          case "==":
            XV = PV === tV;
            break;
          case "!=":
            XV = PV !== tV
        }
        return XV
      }
    }
    var bV = PV(43221),
      kV = PV(43212);
    const LV = /defined\s*?\((.+?)\)/g,
      TV = /defined\s*?\[(.+?)\]/g,
      wV = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
      nV = /__decl__/,
      eV = /light\{X\}.(\w*)/g,
      sV = /\{X\}/g,
      YV = [],
      UV = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;

    function CV(VV) {
      VV.processor && VV.processor.initializeShaders && VV.processor.initializeShaders(VV.processingContext)
    }

    function lV(VV, XV, PV, tV) {
      XV.processor?.preProcessShaderCode && (VV = XV.processor.preProcessShaderCode(VV, XV.isFragment)), aV(VV, XV, (VV => {
        XV.processCodeAfterIncludes && (VV = XV.processCodeAfterIncludes(XV.isFragment ? "fragment" : "vertex", VV, XV.defines));
        const pV = function(VV, XV, PV) {
          let tV = function(VV, XV) {
            if (XV.processor?.noPrecision) return VV;
            const PV = XV.shouldUseHighPrecisionShader; - 1 === VV.indexOf("precision highp float") ? VV = PV ? "precision highp float;\n" + VV : "precision mediump float;\n" + VV : PV || (VV = VV.replace("precision highp float", "precision mediump float"));
            return VV
          }(VV, XV);
          if (!XV.processor) return tV;
          if (0 === XV.processor.shaderLanguage && -1 !== tV.indexOf("#version 3") && (tV = tV.replace("#version 300 es", ""), !XV.processor.parseGLES3)) return tV;
          const pV = XV.defines,
            fV = dV(XV, PV);
          XV.processor.preProcessor && (tV = XV.processor.preProcessor(tV, pV, fV, XV.isFragment, XV.processingContext));
          const IV = {};
          tV = WV(tV, fV, XV, IV), XV.processor.postProcessor && (tV = XV.processor.postProcessor(tV, pV, XV.isFragment, XV.processingContext, PV ? {
            drawBuffersExtensionDisabled: !PV.getCaps().drawBuffersExtension
          } : {}, fV, IV));
          PV?._features.needShaderCodeInlining && (tV = PV.inlineShaderCode(tV));
          return tV
        }(VV, XV, tV);
        PV(pV, VV)
      }))
    }

    function EV(VV, XV, PV) {
      return PV.processor && PV.processor.finalizeShaders ? PV.processor.finalizeShaders(VV, XV, PV.processingContext) : {
        vertexCode: VV,
        fragmentCode: XV
      }
    }

    function OV(VV) {
      const XV = /defined\((.+)\)/.exec(VV);
      if (XV && XV.length) return new gV(XV[1].trim(), "!" === VV[0]);
      const PV = ["==", "!=", ">=", "<=", "<", ">"];
      let tV = "",
        pV = 0;
      for (tV of PV)
        if (pV = VV.indexOf(tV), pV > -1) break;
      if (-1 === pV) return new gV(VV);
      const fV = VV.substring(0, pV).trim(),
        IV = VV.substring(pV + tV.length).trim();
      return new cV(fV, tV, IV)
    }

    function FV(VV, XV) {
      const PV = new IV,
        tV = VV.substring(0, XV);
      let pV = VV.substring(XV);
      return pV = pV.substring(0, (pV.indexOf("//") + 1 || pV.length + 1) - 1).trim(), PV.testExpression = "#ifdef" === tV ? new gV(pV) : "#ifndef" === tV ? new gV(pV, !0) : function(VV) {
        VV = VV.replace(LV, "defined[$1]");
        const XV = SV.infixToPostfix(VV),
          PV = [];
        for (const pV of XV)
          if ("||" !== pV && "&&" !== pV) PV.push(pV);
          else if (PV.length >= 2) {
          let VV = PV[PV.length - 1],
            XV = PV[PV.length - 2];
          PV.length -= 2;
          const tV = "&&" == pV ? new ZV : new jV;
          "string" === typeof VV && (VV = VV.replace(TV, "defined($1)")), "string" === typeof XV && (XV = XV.replace(TV, "defined($1)")), tV.leftOperand = "string" === typeof XV ? OV(XV) : XV, tV.rightOperand = "string" === typeof VV ? OV(VV) : VV, PV.push(tV)
        }
        let tV = PV[PV.length - 1];
        return "string" === typeof tV && (tV = tV.replace(TV, "defined($1)")), "string" === typeof tV ? OV(tV) : tV
      }(pV), PV
    }

    function KV(VV, XV, PV, pV) {
      let fV;
      for (; rV(VV, PV, pV);) {
        fV = VV.currentLine;
        const IV = fV.substring(0, 5).toLowerCase();
        if ("#else" === IV) {
          const PV = new tV;
          return XV.children.push(PV), void rV(VV, PV, pV)
        }
        if ("#elif" === IV) {
          const VV = FV(fV, 5);
          XV.children.push(VV), PV = VV
        }
      }
    }

    function rV(VV, XV, PV) {
      for (; VV.canRead;) {
        VV.lineIndex++;
        const pV = VV.currentLine;
        if (pV.indexOf("#") >= 0) {
          const tV = UV.exec(pV);
          if (tV && tV.length) {
            switch (tV[0]) {
              case "#ifdef": {
                const tV = new fV;
                XV.children.push(tV);
                const IV = FV(pV, 6);
                tV.children.push(IV), KV(VV, tV, IV, PV);
                break
              }
              case "#else":
              case "#elif":
                return !0;
              case "#endif":
                return !1;
              case "#ifndef": {
                const tV = new fV;
                XV.children.push(tV);
                const IV = FV(pV, 7);
                tV.children.push(IV), KV(VV, tV, IV, PV);
                break
              }
              case "#if": {
                const tV = new fV,
                  IV = FV(pV, 3);
                XV.children.push(tV), tV.children.push(IV), KV(VV, tV, IV, PV);
                break
              }
            }
            continue
          }
        }
        const IV = new tV;
        if (IV.line = pV, XV.children.push(IV), "#" === pV[0] && "d" === pV[1]) {
          const VV = pV.replace(";", "").split(" ");
          IV.additionalDefineKey = VV[1], 3 === VV.length && (IV.additionalDefineValue = VV[2])
        }
      }
      return !1
    }

    function WV(VV, XV, PV, fV) {
      const IV = new tV,
        SV = new pV;
      return SV.lineIndex = -1, SV.lines = VV.split("\n"), rV(SV, IV, fV), IV.process(XV, PV, fV)
    }

    function dV(VV, XV) {
      const PV = VV.defines,
        tV = {};
      for (const pV of PV) {
        const VV = pV.replace("#define", "").replace(";", "").trim().split(" ");
        tV[VV[0]] = VV.length > 1 ? VV[1] : ""
      }
      return 0 === VV.processor?.shaderLanguage && (tV.GL_ES = "true"), tV.__VERSION__ = VV.version, tV[VV.platformName] = "true", (0, kV.f)(tV, XV?.isNDCHalfZRange, XV?.UfV, XV?.useExactSrgbConversions), tV
    }

    function aV(VV, XV, PV) {
      let tV;
      for (YV.length = 0; null !== (tV = wV.exec(VV));) YV.push(tV);
      let pV = [VV],
        fV = !1;
      for (const SV of YV) {
        let VV = SV[1];
        if (-1 !== VV.indexOf("__decl__") && (VV = VV.replace(nV, ""), XV.supportsUniformBuffers && (VV = VV.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), VV += "Declaration"), !XV.includesShadersStore[VV]) {
          const tV = XV.shadersRepository + "ShadersInclude/" + VV + ".fx";
          return void iV.loadFile(tV, (tV => {
            XV.includesShadersStore[VV] = tV, aV(pV.join(""), XV, PV)
          }))
        } {
          let PV = XV.includesShadersStore[VV];
          if (SV[2]) {
            const VV = SV[3].split(",");
            for (let XV = 0; XV < VV.length; XV += 2) {
              const tV = new RegExp(VV[XV], "g"),
                pV = VV[XV + 1];
              PV = PV.replace(tV, pV)
            }
          }
          if (SV[4]) {
            const VV = SV[5];
            if (-1 !== VV.indexOf("..")) {
              const tV = VV.split(".."),
                pV = parseInt(tV[0]);
              let fV = parseInt(tV[1]),
                IV = PV.slice(0);
              PV = "", isNaN(fV) && (fV = XV.indexParameters[tV[1]]);
              for (let VV = pV; VV < fV; VV++) XV.supportsUniformBuffers || (IV = IV.replace(eV, ((VV, XV) => XV + "{X}"))), PV += IV.replace(sV, VV.toString()) + "\n"
            } else XV.supportsUniformBuffers || (PV = PV.replace(eV, ((VV, XV) => XV + "{X}"))), PV = PV.replace(sV, VV)
          }
          const tV = [];
          for (const VV of pV) {
            const XV = VV.split(SV[0]);
            for (let VV = 0; VV < XV.length - 1; VV++) tV.push(XV[VV]), tV.push(PV);
            tV.push(XV[XV.length - 1])
          }
          pV = tV, fV = fV || PV.indexOf("#include<") >= 0 || PV.indexOf("#include <") >= 0
        }
      }
      YV.length = 0;
      const IV = pV.join("");
      fV ? aV(IV.toString(), XV, PV) : PV(IV)
    }
    const iV = {
      loadFile: (VV, XV, PV, tV, pV, fV) => {
        throw (0, bV.l)("FileTools")
      }
    }
  },
  43212: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV,
      e: () => fV,
      f: () => SV,
      j: () => IV,
      m: () => gV
    });
    var tV = PV(43221);
    const pV = {};

    function fV(VV, XV) {
      return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (XV ? XV + "\n" : "") + VV
    }

    function IV(VV, XV, PV, fV, IV, SV, gV) {
      const jV = gV || pV.loadFile;
      if (!jV) throw (0, tV.l)("FileTools");
      return jV(VV, XV, PV, fV, IV, SV)
    }

    function SV(VV, XV, PV, tV) {
      if (VV) return XV ? VV.IS_NDC_HALF_ZRANGE = "" : delete VV.IS_NDC_HALF_ZRANGE, PV ? VV.USE_REVERSE_DEPTHBUFFER = "" : delete VV.USE_REVERSE_DEPTHBUFFER, void(tV ? VV.USE_EXACT_SRGB_CONVERSIONS = "" : delete VV.USE_EXACT_SRGB_CONVERSIONS);
      {
        let VV = "";
        return XV && (VV += "#define IS_NDC_HALF_ZRANGE"), PV && (VV && (VV += "\n"), VV += "#define USE_REVERSE_DEPTHBUFFER"), tV && (VV && (VV += "\n"), VV += "#define USE_EXACT_SRGB_CONVERSIONS"), VV
      }
    }

    function gV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        tV = arguments.length > 3 ? arguments[3] : void 0;
      switch (VV) {
        case 3: {
          const VV = new Int8Array(XV);
          return tV && VV.set(new Int8Array(tV)), VV
        }
        case 0: {
          const VV = new Uint8Array(XV);
          return tV && VV.set(new Uint8Array(tV)), VV
        }
        case 4: {
          const VV = "number" !== typeof XV ? new Int16Array(XV) : new Int16Array(PV ? XV / 2 : XV);
          return tV && VV.set(new Int16Array(tV)), VV
        }
        case 5:
        case 8:
        case 9:
        case 10:
        case 2: {
          const VV = "number" !== typeof XV ? new Uint16Array(XV) : new Uint16Array(PV ? XV / 2 : XV);
          return tV && VV.set(new Uint16Array(tV)), VV
        }
        case 6: {
          const VV = "number" !== typeof XV ? new Int32Array(XV) : new Int32Array(PV ? XV / 4 : XV);
          return tV && VV.set(new Int32Array(tV)), VV
        }
        case 7:
        case 11:
        case 12:
        case 13:
        case 14:
        case 15: {
          const VV = "number" !== typeof XV ? new Uint32Array(XV) : new Uint32Array(PV ? XV / 4 : XV);
          return tV && VV.set(new Uint32Array(tV)), VV
        }
        case 1: {
          const VV = "number" !== typeof XV ? new Float32Array(XV) : new Float32Array(PV ? XV / 4 : XV);
          return tV && VV.set(new Float32Array(tV)), VV
        }
      }
      const pV = new Uint8Array(XV);
      return tV && pV.set(new Uint8Array(tV)), pV
    }
  },
  43221: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      g: () => ZV,
      j: () => gV,
      l: () => pV
    });
    const tV = {};

    function pV(VV) {
      if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !tV[VV]) return tV[VV] = !0, `${VV} needs to be imported before as it contains a side-effect required by your code.`
    }
    const fV = {};
    let IV = !1,
      SV = 0;

    function gV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const tV = function() {
        if ((PV || IV) && 0 === SV) {
          const PV = `${VV}.${XV}`;
          fV[PV] || (fV[PV] = !0, console.warn(`[Babylon.js] ${PV}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
        }
      };
      return tV.__isSideEffectStub = !0, tV
    }

    function jV(VV) {
      return !!VV && !VV.__isSideEffectStub
    }

    function ZV(VV, XV) {
      return {
        get() {},
        set(VV) {
          Object.defineProperty(this, XV, {
            value: VV,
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
  43203: (VV, XV, PV) => {
    function tV() {
      return "undefined" !== typeof window
    }

    function pV() {
      return "undefined" !== typeof navigator
    }

    function fV() {
      return "undefined" !== typeof document
    }

    function IV(VV) {
      let XV = "",
        PV = VV.firstChild;
      for (; PV;) 3 === PV.nodeType && (XV += PV.textContent), PV = PV.nextSibling;
      return XV
    }
    PV.d(XV, {
      d: () => IV,
      f: () => fV,
      h: () => pV,
      k: () => tV
    })
  },
  43391: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV,
      f: () => pV,
      j: () => fV
    });
    class tV extends Error {}
    tV._setPrototypeOf = Object.setPrototypeOf || ((VV, XV) => (VV.__proto__ = XV, VV));
    const pV = {
      MeshInvalidPositionsError: 0,
      UnsupportedTextureError: 1e3,
      GLTFLoaderUnexpectedMagicError: 2e3,
      SceneLoaderError: 3e3,
      LoadFileError: 4e3,
      RequestFileError: 4001,
      ReadFileError: 4002
    };
    class fV extends tV {
      constructor(VV, XV, PV) {
        super(VV), this.errorCode = XV, this.innerError = PV, this.name = "RuntimeError", tV._setPrototypeOf(this, fV.prototype)
      }
    }
  },
  43377: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => dV,
      e: () => sV,
      h: () => FV,
      j: () => rV,
      n: () => EV,
      o: () => CV,
      p: () => lV,
      s: () => vV,
      u: () => OV,
      v: () => YV
    });
    var tV = PV(43386),
      pV = PV(43203),
      fV = PV(39997);
    class IV {}
    IV.FilesToLoad = {};
    var SV = PV(43391),
      gV = PV(43399),
      jV = PV(39991),
      ZV = PV(43212),
      cV = PV(43224),
      bV = PV(41666),
      kV = PV(43232),
      LV = PV(43405);
    const TV = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
    class wV extends SV.j {
      constructor(VV, XV) {
        super(VV, SV.f.LoadFileError), this.name = "LoadFileError", SV.e._setPrototypeOf(this, wV.prototype), XV instanceof tV.e ? this.request = XV : this.file = XV
      }
    }
    class nV extends SV.j {
      constructor(VV, XV) {
        super(VV, SV.f.RequestFileError), this.request = XV, this.name = "RequestFileError", SV.e._setPrototypeOf(this, nV.prototype)
      }
    }
    class eV extends SV.j {
      constructor(VV, XV) {
        super(VV, SV.f.ReadFileError), this.file = XV, this.name = "ReadFileError", SV.e._setPrototypeOf(this, eV.prototype)
      }
    }
    const sV = {
        DefaultRetryStrategy: class {
          static ExponentialBackoff() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
              XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
            return (PV, tV, pV) => 0 !== tV.status || pV >= VV || -1 !== PV.indexOf("file:") ? -1 : Math.pow(2, pV) * XV
          }
        }.ExponentialBackoff(),
        BaseUrl: "",
        CorsBehavior: "anonymous",
        PreprocessUrl: VV => VV,
        ScriptBaseUrl: "",
        ScriptPreprocessUrl: VV => VV,
        CleanUrl: VV => VV = VV.replace(/#/gm, "%23")
      },
      YV = (VV, XV) => {
        if ((!VV || 0 !== VV.indexOf("data:")) && sV.CorsBehavior)
          if ("string" === typeof sV.CorsBehavior || sV.CorsBehavior instanceof String) XV.crossOrigin = sV.CorsBehavior;
          else {
            const PV = sV.CorsBehavior(VV);
            PV && (XV.crossOrigin = PV)
          }
      },
      UV = {
        getRequiredSize: null
      },
      CV = function(VV, XV, PV, pV) {
        let fV, SV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "",
          ZV = arguments.length > 5 ? arguments[5] : void 0,
          cV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : jV.c.LastCreatedEngine;
        if ("undefined" === typeof HTMLImageElement && !cV?._features.forceBitmapOverHTMLImageElement) return PV("LoadImage is only supported in web or BabylonNative environments."), null;
        if (cV?._features.forceBitmapOverHTMLImageElement && "string" !== typeof VV && "undefined" !== typeof Blob) {
          let tV;
          if (VV instanceof Blob) tV = VV;
          else {
            const XV = VV instanceof ArrayBuffer ? VV : (0, LV.k)(VV);
            tV = new Blob([XV], {
              type: SV
            })
          }
          return cV.createImageBitmap(tV, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...ZV
          }).then(XV).catch((XV => {
            PV && PV("Error while trying to load image: " + VV, XV)
          })), null
        }
        let bV = !1;
        if (VV instanceof ArrayBuffer || ArrayBuffer.isView(VV))
          if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
            let XV;
            XV = VV instanceof ArrayBuffer ? VV : (0, LV.k)(VV), fV = URL.createObjectURL(new Blob([XV], {
              type: SV
            })), bV = !0
          } else fV = `data:${SV};base64,` + (0, gV.g)(VV);
        else VV instanceof Blob ? (fV = URL.createObjectURL(VV), bV = !0) : (fV = sV.CleanUrl(VV), fV = sV.PreprocessUrl(fV));
        const kV = XV => {
          if (PV) {
            const tV = fV || VV.toString();
            PV(`Error while trying to load image: ${0===tV.indexOf("http")||tV.length<=128?tV:tV.slice(0,128)+"..."}`, XV)
          }
        };
        if (cV?._features.forceBitmapOverHTMLImageElement) return EV(fV, (tV => {
          cV.createImageBitmap(new Blob([tV], {
            type: SV
          }), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none",
            ...ZV
          }).then((VV => {
            XV(VV), bV && URL.revokeObjectURL(fV)
          })).catch((XV => {
            PV && PV("Error while trying to load image: " + VV, XV)
          }))
        }), void 0, pV || void 0, !0, ((VV, XV) => {
          kV(XV)
        })), null;
        const TV = new Image;
        if (UV.getRequiredSize) {
          const XV = UV.getRequiredSize(VV);
          XV.width && (TV.width = XV.width), XV.height && (TV.height = XV.height)
        }
        YV(fV, TV);
        const wV = [],
          nV = () => {
            for (const VV of wV) VV.target.removeEventListener(VV.name, VV.handler);
            wV.length = 0
          };
        wV.push({
          target: TV,
          name: "load",
          handler: () => {
            nV(), XV(TV), bV && TV.src && URL.revokeObjectURL(TV.src)
          }
        }), wV.push({
          target: TV,
          name: "error",
          handler: VV => {
            nV(), kV(VV), bV && TV.src && URL.revokeObjectURL(TV.src)
          }
        }), wV.push({
          target: document,
          name: "securitypolicyviolation",
          handler: VV => {
            if (VV.blockedURI !== TV.src || "gc" === VV.disposition) return;
            nV();
            const XV = new Error(`CSP violation of policy ${VV.effectiveDirective} ${VV.blockedURI}. Current policy is ${VV.originalPolicy}`);
            jV.c.UseFallbackTexture = !1, kV(XV), bV && TV.src && URL.revokeObjectURL(TV.src), TV.src = ""
          }
        }), (() => {
          for (const VV of wV) VV.target.addEventListener(VV.name, VV.handler)
        })();
        const eV = "blob:" === fV.substring(0, 5),
          CV = "data:" === fV.substring(0, 5),
          lV = () => {
            eV || CV || !tV.e.IsCustomRequestAvailable ? TV.src = fV : EV(fV, ((VV, XV, PV) => {
              const tV = new Blob([VV], {
                  type: !SV && PV ? PV : SV
                }),
                pV = URL.createObjectURL(tV);
              bV = !0, TV.src = pV
            }), void 0, pV || void 0, !0, ((VV, XV) => {
              kV(XV)
            }))
          },
          OV = () => {
            pV && pV.loadImage(fV, TV)
          };
        if (!eV && !CV && pV && pV.enableTexturesOffline) pV.open(OV, lV);
        else {
          if (-1 !== fV.indexOf("file:")) {
            const VV = decodeURIComponent(fV.substring(5).toLowerCase());
            if (IV.FilesToLoad[VV] && "undefined" !== typeof URL) {
              try {
                let XV;
                try {
                  XV = URL.createObjectURL(IV.FilesToLoad[VV])
                } catch (FV) {
                  XV = URL.createObjectURL(IV.FilesToLoad[VV])
                }
                TV.src = XV, bV = !0
              } catch (KV) {
                TV.src = ""
              }
              return TV
            }
          }
          lV()
        }
        return TV
      },
      lV = (VV, XV, PV, tV, pV) => {
        const IV = new FileReader,
          SV = {
            onCompleteObservable: new fV.b,
            abort: () => IV.abort()
          };
        return IV.onloadend = () => SV.onCompleteObservable.notifyObservers(SV), pV && (IV.onerror = () => {
          pV(new eV(`Unable to read ${VV.name}`, VV))
        }), IV.onload = VV => {
          XV(VV.target.result)
        }, PV && (IV.onprogress = PV), tV ? IV.readAsArrayBuffer(VV) : IV.readAsText(VV), SV
      },
      EV = (VV, XV, PV, tV, pV, gV, jV) => {
        if (VV.name) return lV(VV, XV, PV, pV, gV ? VV => {
          gV(void 0, VV)
        } : void 0);
        const ZV = VV;
        if (-1 !== ZV.indexOf("file:")) {
          let VV = decodeURIComponent(ZV.substring(5).toLowerCase());
          0 === VV.indexOf("./") && (VV = VV.substring(2));
          const tV = IV.FilesToLoad[VV];
          if (tV) return lV(tV, XV, PV, pV, gV ? VV => gV(void 0, new wV(VV.message, VV.file)) : void 0)
        }
        const {
          match: cV,
          type: LV
        } = WV(ZV);
        if (cV) {
          const VV = {
            onCompleteObservable: new fV.b,
            abort: () => () => {}
          };
          try {
            const VV = pV ? dV(ZV) : aV(ZV);
            XV(VV, void 0, LV)
          } catch (SV) {
            gV ? gV(void 0, SV) : bV.d.Error(SV.message || "Failed to parse the Data URL")
          }
          return kV.b.SetImmediate((() => {
            VV.onCompleteObservable.notifyObservers(VV)
          })), VV
        }
        return OV(ZV, ((VV, PV) => {
          XV(VV, PV?.responseURL, PV?.getResponseHeader("content-type"))
        }), PV, tV, pV, gV ? VV => {
          gV(VV.request, new wV(VV.message, VV.request))
        } : void 0, jV)
      },
      OV = (VV, XV, PV, IV, SV, gV, ZV) => {
        null !== IV && (IV ?? (IV = jV.c.LastCreatedScene?.offlineProvider)), VV = sV.CleanUrl(VV), VV = sV.PreprocessUrl(VV);
        const cV = sV.BaseUrl + VV;
        let kV = !1;
        const LV = {
            onCompleteObservable: new fV.b,
            abort: () => kV = !0
          },
          TV = () => {
            let VV, fV = new tV.e,
              IV = null;
            const jV = () => {
              fV && (PV && fV.removeEventListener("progress", PV), VV && fV.removeEventListener("readystatechange", VV), fV.removeEventListener("loadend", TV))
            };
            let TV = () => {
              jV(), LV.onCompleteObservable.notifyObservers(LV), LV.onCompleteObservable.clear(), PV = void 0, VV = null, TV = null, gV = void 0, ZV = void 0, XV = void 0
            };
            LV.abort = () => {
              kV = !0, TV && TV(), fV && fV.readyState !== (XMLHttpRequest.DONE || 4) && fV.abort(), null !== IV && (clearTimeout(IV), IV = null), fV = null
            };
            const wV = VV => {
                const XV = VV.message || "Unknown error";
                gV && fV ? gV(new nV(XV, fV)) : bV.d.Error(XV)
              },
              eV = bV => {
                if (fV) {
                  if (fV.open("GET", cV), ZV) try {
                    ZV(fV)
                  } catch (LV) {
                    return void wV(LV)
                  }
                  SV && (fV.responseType = "arraybuffer"), PV && fV.addEventListener("progress", PV), TV && fV.addEventListener("loadend", TV), VV = () => {
                    if (!kV && fV && fV.readyState === (XMLHttpRequest.DONE || 4)) {
                      if (VV && fV.removeEventListener("readystatechange", VV), fV.status >= 200 && fV.status < 300 || 0 === fV.status && (!(0, pV.k)() || KV())) {
                        const VV = SV ? fV.response : fV.responseText;
                        if (null !== VV) {
                          try {
                            XV && XV(VV, fV)
                          } catch (LV) {
                            wV(LV)
                          }
                          return
                        }
                      }
                      const PV = sV.DefaultRetryStrategy;
                      if (PV) {
                        const VV = PV(cV, fV, bV);
                        if (-1 !== VV) return jV(), fV = new tV.e, void(IV = setTimeout((() => eV(bV + 1)), VV))
                      }
                      const ZV = new nV("Error status: " + fV.status + " " + fV.statusText + " - Unable to load " + cV, fV);
                      gV && gV(ZV)
                    }
                  }, fV.addEventListener("readystatechange", VV), fV.send()
                }
              };
            eV(0)
          };
        if (IV && IV.enableSceneOffline && !VV.startsWith("blob:")) {
          const tV = VV => {
              VV && VV.status > 400 ? gV && gV(VV) : TV()
            },
            pV = () => {
              IV && IV.loadFile(sV.BaseUrl + VV, (VV => {
                !kV && XV && XV(VV), LV.onCompleteObservable.notifyObservers(LV)
              }), PV ? VV => {
                !kV && PV && PV(VV)
              } : void 0, tV, SV)
            };
          IV.open(pV, tV)
        } else TV();
        return LV
      },
      FV = VV => {
        const {
          match: XV,
          type: PV
        } = WV(VV);
        if (XV) return PV || void 0;
        const tV = VV.lastIndexOf(".");
        switch (VV.substring(tV + 1).toLowerCase()) {
          case "glb":
            return "model/gltf-binary";
          case "bin":
            return "application/octet-stream";
          case "VJ":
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
      KV = () => "undefined" !== typeof location && "file:" === location.protocol,
      rV = VV => TV.test(VV),
      WV = VV => {
        const XV = TV.exec(VV);
        if (null === XV || 0 === XV.length) return {
          match: !1,
          type: ""
        };
        return {
          match: !0,
          type: XV[0].replace("data:", "").replace(";base64,", "")
        }
      };

    function dV(VV) {
      return (0, gV.b)(VV.split(",")[1])
    }
    const aV = VV => (0, gV.e)(VV.split(",")[1]);
    let iV;
    const zV = (VV, XV, PV, tV, pV, fV, IV, SV, gV, jV) => {
      iV = {
        DecodeBase64UrlToBinary: VV,
        DecodeBase64UrlToString: XV,
        DefaultRetryStrategy: PV.DefaultRetryStrategy,
        BaseUrl: PV.BaseUrl,
        CorsBehavior: PV.CorsBehavior,
        PreprocessUrl: PV.PreprocessUrl,
        IsBase64DataUrl: tV,
        IsFileURL: pV,
        LoadFile: fV,
        LoadImage: IV,
        ReadFile: SV,
        RequestFile: gV,
        SetCorsBehavior: jV
      }, Object.defineProperty(iV, "DefaultRetryStrategy", {
        get: function() {
          return PV.DefaultRetryStrategy
        },
        set: function(VV) {
          PV.DefaultRetryStrategy = VV
        }
      }), Object.defineProperty(iV, "BaseUrl", {
        get: function() {
          return PV.BaseUrl
        },
        set: function(VV) {
          PV.BaseUrl = VV
        }
      }), Object.defineProperty(iV, "PreprocessUrl", {
        get: function() {
          return PV.PreprocessUrl
        },
        set: function(VV) {
          PV.PreprocessUrl = VV
        }
      }), Object.defineProperty(iV, "CorsBehavior", {
        get: function() {
          return PV.CorsBehavior
        },
        set: function(VV) {
          PV.CorsBehavior = VV
        }
      })
    };
    let uV = !1;

    function vV() {
      uV || (uV = !0, zV(dV, aV, sV, rV, KV, EV, CV, lV, OV, YV), ZV.d.loadFile = EV, ZV.d.loadImage = CV, cV.m.loadFile = EV)
    }
  },
  43410: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      i: () => fV,
      m: () => IV
    });
    let tV = null;

    function pV() {
      if (tV) return tV;
      const VV = new ArrayBuffer(4),
        XV = new Float32Array(VV),
        PV = new Uint32Array(VV),
        pV = new Uint32Array(512),
        fV = new Uint32Array(512);
      for (let tV = 0; tV < 256; ++tV) {
        const VV = tV - 127;
        VV < -24 ? (pV[tV] = 0, pV[256 | tV] = 32768, fV[tV] = 24, fV[256 | tV] = 24) : VV < -14 ? (pV[tV] = 1024 >> -VV - 14, pV[256 | tV] = 1024 >> -VV - 14 | 32768, fV[tV] = -VV - 1, fV[256 | tV] = -VV - 1) : VV <= 15 ? (pV[tV] = VV + 15 << 10, pV[256 | tV] = VV + 15 << 10 | 32768, fV[tV] = 13, fV[256 | tV] = 13) : VV < 128 ? (pV[tV] = 31744, pV[256 | tV] = 64512, fV[tV] = 24, fV[256 | tV] = 24) : (pV[tV] = 31744, pV[256 | tV] = 64512, fV[tV] = 13, fV[256 | tV] = 13)
      }
      const IV = new Uint32Array(2048),
        SV = new Uint32Array(64),
        gV = new Uint32Array(64);
      for (let tV = 1; tV < 1024; ++tV) {
        let VV = tV << 13,
          XV = 0;
        for (; 0 === (8388608 & VV);) VV <<= 1, XV -= 8388608;
        VV &= -8388609, XV += 947912704, IV[tV] = VV | XV
      }
      for (let tV = 1024; tV < 2048; ++tV) IV[tV] = 939524096 + (tV - 1024 << 13);
      for (let tV = 1; tV < 31; ++tV) SV[tV] = tV << 23;
      SV[31] = 1199570944, SV[32] = 2147483648;
      for (let tV = 33; tV < 63; ++tV) SV[tV] = 2147483648 + (tV - 32 << 23);
      SV[63] = 3347054592;
      for (let tV = 1; tV < 64; ++tV) 32 !== tV && (gV[tV] = 1024);
      return tV = {
        floatView: XV,
        uint32View: PV,
        baseTable: pV,
        shiftTable: fV,
        mantissaTable: IV,
        exponentTable: SV,
        offsetTable: gV
      }, tV
    }
    const fV = 65504;

    function IV(VV) {
      const XV = pV();
      XV.floatView[0] = VV;
      const PV = XV.uint32View[0],
        tV = PV >> 23 & 511;
      return XV.baseTable[tV] + ((8388607 & PV) >> XV.shiftTable[tV])
    }

    function SV(VV) {
      const XV = pV();
      return XV.uint32View[0] = XV.mantissaTable[XV.offsetTable[VV >> 10] + (1023 & VV)] + XV.exponentTable[VV >> 10], XV.floatView[0]
    }
  },
  43399: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      e: () => pV,
      g: () => tV
    });
    const tV = VV => {
        const XV = ArrayBuffer.isView(VV) ? new Uint8Array(VV.buffer, VV.byteOffset, VV.byteLength) : new Uint8Array(VV);
        return "function" === typeof XV.toBase64 ? XV.toBase64() : function(VV) {
          const XV = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
          let PV, tV, pV, fV, IV, SV, gV, jV = "",
            ZV = 0;
          for (; ZV < VV.length;) PV = VV[ZV++], tV = ZV < VV.length ? VV[ZV++] : Number.NaN, pV = ZV < VV.length ? VV[ZV++] : Number.NaN, fV = PV >> 2, IV = (3 & PV) << 4 | tV >> 4, SV = (15 & tV) << 2 | pV >> 6, gV = 63 & pV, isNaN(tV) ? SV = gV = 64 : isNaN(pV) && (gV = 64), jV += XV.charAt(fV) + XV.charAt(IV) + XV.charAt(SV) + XV.charAt(gV);
          return jV
        }(XV)
      },
      pV = VV => atob(VV),
      fV = VV => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(VV).buffer : function(VV) {
        const XV = pV(VV),
          PV = XV.length,
          tV = new Uint8Array(new ArrayBuffer(PV));
        for (let pV = 0; pV < PV; pV++) tV[pV] = XV.charCodeAt(pV);
        return tV.buffer
      }(VV)
  },
  43232: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV,
      f: () => IV
    });
    let tV = [];
    class pV {
      static SetImmediate(VV) {
        0 === tV.length && setTimeout((() => {
          const VV = tV;
          tV = [];
          for (const XV of VV) XV()
        }), 1), tV.push(VV)
      }
    }

    function fV(VV, XV, PV) {
      try {
        if (VV()) return XV(), !0
      } catch (tV) {
        return PV?.(tV), !0
      }
      return !1
    }
    const IV = function(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
        pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
        IV = arguments.length > 6 ? arguments[6] : void 0;
      if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && fV(VV, XV, PV)) return null;
      const SV = setInterval((() => {
        fV(VV, XV, PV) ? clearInterval(SV) : (pV -= tV, pV < 0 && (clearInterval(SV), PV?.(new Error("Operation timed out after maximum retries. " + (IV || "")), !0)))
      }), tV);
      return () => clearInterval(SV)
    }
  },
  43386: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => tV
    });
    class tV {
      constructor() {
        this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
      }
      static get IsCustomRequestAvailable() {
        return Object.keys(tV.CustomRequestHeaders).length > 0 || tV.CustomRequestModifiers.length > 0
      }
      static _CleanUrl(VV) {
        return VV = (VV = VV.replace("file:http:", "http:")).replace("file:https:", "https:")
      }
      static _ShouldSkipRequestModifications(VV) {
        return tV.SkipRequestModificationForBabylonCDN && (VV.includes("preview.babylonjs.com") || VV.includes("cdn.babylonjs.com"))
      }
      static _CollectCustomizations(VV) {
        const XV = {
          ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
        };
        if (tV._ShouldSkipRequestModifications(VV)) return {
          url: VV,
          headers: XV
        };
        for (const pV in tV.CustomRequestHeaders) {
          const VV = tV.CustomRequestHeaders[pV];
          VV && (XV[pV] = VV)
        }
        const PV = {
          setRequestHeader: (VV, PV) => {
            XV[VV] = PV
          }
        };
        for (const pV of tV.CustomRequestModifiers) {
          if (tV._ShouldSkipRequestModifications(VV)) break;
          const XV = pV(PV, VV);
          "string" === typeof XV && (VV = XV)
        }
        return {
          url: VV,
          headers: XV
        }
      }
      static async FetchAsync(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const PV = XV.method ?? "GET";
        if ("undefined" !== typeof fetch) {
          const {
            url: pV,
            headers: fV
          } = tV._CollectCustomizations(tV._CleanUrl(VV), XV.headers ?? {});
          return await fetch(pV, {
            method: PV,
            headers: fV,
            body: XV.body ?? void 0
          })
        }
        return await new Promise(((pV, fV) => {
          const IV = new tV;
          IV.responseType = "arraybuffer", IV.addEventListener("readystatechange", (() => {
            if (4 === IV.readyState)
              if (IV.status >= 200 && IV.status < 300) {
                const VV = "undefined" !== typeof Headers ? new Headers : void 0,
                  XV = IV.getResponseHeader("Content-Type");
                XV && VV && VV.set("Content-Type", XV), "undefined" !== typeof Response ? pV(new Response(IV.response, {
                  status: IV.status,
                  statusText: IV.statusText,
                  headers: VV
                })) : pV({
                  ok: !0,
                  status: IV.status,
                  statusText: IV.statusText,
                  headers: {
                    get: VV => IV.getResponseHeader(VV)
                  },
                  arrayBuffer: async () => await Promise.resolve(IV.response)
                })
              } else fV(new Error(`HTTP ${IV.status} loading '${IV.requestURL}': ${IV.statusText}`))
          })), IV.open(PV, VV, XV.headers), IV.send(XV.body ?? null)
        }))
      }
      get requestURL() {
        return this._requestURL
      }
      get onprogress() {
        return this._xhr.onprogress
      }
      set onprogress(VV) {
        this._xhr.onprogress = VV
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
      set responseType(VV) {
        this._xhr.responseType = VV
      }
      get timeout() {
        return this._xhr.timeout
      }
      set timeout(VV) {
        this._xhr.timeout = VV
      }
      addEventListener(VV, XV, PV) {
        this._xhr.addEventListener(VV, XV, PV)
      }
      removeEventListener(VV, XV, PV) {
        this._xhr.removeEventListener(VV, XV, PV)
      }
      abort() {
        this._xhr.abort()
      }
      send(VV) {
        this._xhr.send(VV)
      }
      open(VV, XV, PV) {
        const {
          url: pV,
          headers: fV
        } = tV._CollectCustomizations(XV, PV);
        this._requestURL = tV._CleanUrl(pV), this._xhr.open(VV, this._requestURL, !0);
        for (const tV in fV) this._xhr.setRequestHeader(tV, fV[tV])
      }
      setRequestHeader(VV, XV) {
        this._xhr.setRequestHeader(VV, XV)
      }
      getResponseHeader(VV) {
        return this._xhr.getResponseHeader(VV)
      }
    }
    tV.CustomRequestHeaders = {}, tV.CustomRequestModifiers = new Array, tV.SkipRequestModificationForBabylonCDN = !0
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);