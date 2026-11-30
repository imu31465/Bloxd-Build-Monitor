/*! For license information please see u1vbvt.241.54dd4f9b.chunk.js.LICENSE.txt */
export const id = 241;
export const ids = [241];
export const modules = {
  41961: (CC, DC, lC) => {
    function oC() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function aC(CC) {
      return CC instanceof Uint8Array && (!oC() || !Buffer.isBuffer(CC))
    }

    function PC(CC) {
      return CC instanceof ArrayBuffer
    }

    function AC(CC) {
      return !!oC() && Buffer.isBuffer(CC)
    }
    var KC = lC(41968).b,
      LC = lC(41970).b,
      vC = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    DC.e = function(CC) {
      if (!aC(CC) && !PC(CC) && !AC(CC)) throw new TypeError(vC);
      var DC = !1,
        lC = !1;
      aC(CC) ? DC = !0 : PC(CC) && (lC = !0, CC = new Uint8Array(CC));
      var oC, KC, bC, cC = new LC(CC),
        hC = cC.maxCompressedLength();
      if (DC ? (oC = new Uint8Array(hC), bC = cC.compressToBuffer(oC)) : lC ? (oC = new ArrayBuffer(hC), KC = new Uint8Array(oC), bC = cC.compressToBuffer(KC)) : (oC = Buffer.alloc(hC), bC = cC.compressToBuffer(oC)), !oC.slice) {
        var kC = new Uint8Array(Array.prototype.slice.call(oC, 0, bC));
        if (DC) return kC;
        if (lC) return kC.buffer;
        throw new Error("Not implemented")
      }
      return oC.slice(0, bC)
    }
  },
  41970: (CC, DC) => {
    var lC = new Array(15);

    function oC(CC, DC) {
      return 506832829 * CC >>> DC
    }

    function aC(CC, DC) {
      return CC[DC] + (CC[DC + 1] << 8) + (CC[DC + 2] << 16) + (CC[DC + 3] << 24)
    }

    function PC(CC, DC, lC) {
      return CC[DC] === CC[lC] && CC[DC + 1] === CC[lC + 1] && CC[DC + 2] === CC[lC + 2] && CC[DC + 3] === CC[lC + 3]
    }

    function AC(CC, DC, lC, oC, aC) {
      return lC <= 60 ? (oC[aC] = lC - 1 << 2, aC += 1) : lC < 256 ? (oC[aC] = 240, oC[aC + 1] = lC - 1, aC += 2) : (oC[aC] = 244, oC[aC + 1] = lC - 1 & 255, oC[aC + 2] = lC - 1 >>> 8, aC += 3),
        function(CC, DC, lC, oC, aC) {
          var PC;
          for (PC = 0; PC < aC; PC++) lC[oC + PC] = CC[DC + PC]
        }(CC, DC, oC, aC, lC), aC + lC
    }

    function KC(CC, DC, lC, oC) {
      return oC < 12 && lC < 2048 ? (CC[DC] = 1 + (oC - 4 << 2) + (lC >>> 8 << 5), CC[DC + 1] = 255 & lC, DC + 2) : (CC[DC] = 2 + (oC - 1 << 2), CC[DC + 1] = 255 & lC, CC[DC + 2] = lC >>> 8, DC + 3)
    }

    function LC(CC, DC, lC, oC) {
      for (; oC >= 68;) DC = KC(CC, DC, lC, 64), oC -= 64;
      return oC > 64 && (DC = KC(CC, DC, lC, 60), oC -= 60), KC(CC, DC, lC, oC)
    }

    function vC(CC, DC, KC, vC, bC) {
      for (var cC = 1; 1 << cC <= KC && cC <= 14;) cC += 1;
      var hC = 32 - (cC -= 1);
      "undefined" === typeof lC[cC] && (lC[cC] = new Uint16Array(1 << cC));
      var kC, QC = lC[cC];
      for (kC = 0; kC < QC.length; kC++) QC[kC] = 0;
      var rC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC = DC + KC,
        SC = DC,
        BC = DC,
        sC = !0;
      if (KC >= 15)
        for (rC = jC - 15, iC = oC(aC(CC, DC += 1), hC); sC;) {
          EC = 32, XC = DC;
          do {
            if (yC = iC, xC = EC >>> 5, EC += 1, XC = (DC = XC) + xC, DC > rC) {
              sC = !1;
              break
            }
            iC = oC(aC(CC, XC), hC), RC = SC + QC[yC], QC[yC] = DC - SC
          } while (!PC(CC, DC, RC));
          if (!sC) break;
          bC = AC(CC, BC, DC - BC, vC, bC);
          do {
            for (nC = DC, wC = 4; DC + wC < jC && CC[DC + wC] === CC[RC + wC];) wC += 1;
            if (DC += wC, bC = LC(vC, bC, nC - RC, wC), BC = DC, DC >= rC) {
              sC = !1;
              break
            }
            QC[oC(aC(CC, DC - 1), hC)] = DC - 1 - SC, RC = SC + QC[uC = oC(aC(CC, DC), hC)], QC[uC] = DC - SC
          } while (PC(CC, DC, RC));
          if (!sC) break;
          iC = oC(aC(CC, DC += 1), hC)
        }
      return BC < jC && (bC = AC(CC, BC, jC - BC, vC, bC)), bC
    }

    function bC(CC) {
      this.array = CC
    }
    bC.prototype.maxCompressedLength = function() {
      var CC = this.array.length;
      return 32 + CC + Math.floor(CC / 6)
    }, bC.prototype.compressToBuffer = function(CC) {
      var DC, lC = this.array,
        oC = lC.length,
        aC = 0,
        PC = 0;
      for (PC = function(CC, DC, lC) {
          do {
            DC[lC] = 127 & CC, (CC >>>= 7) > 0 && (DC[lC] += 128), lC += 1
          } while (CC > 0);
          return lC
        }(oC, CC, PC); aC < oC;) PC = vC(lC, aC, DC = Math.min(oC - aC, 65536), CC, PC), aC += DC;
      return PC
    }, DC.b = bC
  },
  41968: (CC, DC) => {
    var lC = [0, 255, 65535, 16777215, 4294967295];

    function oC(CC, DC, lC, oC, aC) {
      var PC;
      for (PC = 0; PC < aC; PC++) lC[oC + PC] = CC[DC + PC]
    }

    function aC(CC, DC, lC, oC) {
      var aC;
      for (aC = 0; aC < oC; aC++) CC[DC + aC] = CC[DC - lC + aC]
    }

    function PC(CC) {
      this.array = CC, this.pos = 0
    }
    PC.prototype.readUncompressedLength = function() {
      for (var CC, DC, lC = 0, oC = 0; oC < 32 && this.pos < this.array.length;) {
        if (CC = this.array[this.pos], this.pos += 1, (DC = 127 & CC) << oC >>> oC !== DC) return -1;
        if (lC |= DC << oC, CC < 128) return lC;
        oC += 7
      }
      return -1
    }, PC.prototype.uncompressToBuffer = function(CC) {
      for (var DC, PC, AC, KC, LC = this.array, vC = LC.length, bC = this.pos, cC = 0; bC < LC.length;)
        if (DC = LC[bC], bC += 1, 0 === (3 & DC)) {
          if ((PC = 1 + (DC >>> 2)) > 60) {
            if (bC + 3 >= vC) return !1;
            AC = PC - 60, PC = 1 + ((PC = LC[bC] + (LC[bC + 1] << 8) + (LC[bC + 2] << 16) + (LC[bC + 3] << 24)) & lC[AC]), bC += AC
          }
          if (bC + PC > vC) return !1;
          oC(LC, bC, CC, cC, PC), bC += PC, cC += PC
        } else {
          switch (3 & DC) {
            case 1:
              PC = 4 + (DC >>> 2 & 7), KC = LC[bC] + (DC >>> 5 << 8), bC += 1;
              break;
            case 2:
              if (bC + 1 >= vC) return !1;
              PC = 1 + (DC >>> 2), KC = LC[bC] + (LC[bC + 1] << 8), bC += 2;
              break;
            case 3:
              if (bC + 3 >= vC) return !1;
              PC = 1 + (DC >>> 2), KC = LC[bC] + (LC[bC + 1] << 8) + (LC[bC + 2] << 16) + (LC[bC + 3] << 24), bC += 4
          }
          if (0 === KC || KC > cC) return !1;
          aC(CC, cC, KC, PC), cC += PC
        } return !0
    }, DC.b = PC
  },
  37970: CC => {
    CC.exports = function(CC, DC, lC, oC) {
      var aC = self || window;
      try {
        try {
          var PC;
          try {
            PC = new aC.Blob([CC])
          } catch (vC) {
            (PC = new(aC.BlobBuilder || aC.WebKitBlobBuilder || aC.MozBlobBuilder || aC.MSBlobBuilder)).append(CC), PC = PC.getBlob()
          }
          var AC = aC.URL || aC.webkitURL,
            KC = AC.createObjectURL(PC),
            LC = new aC[DC](KC, lC);
          return AC.revokeObjectURL(KC), LC
        } catch (vC) {
          return new aC[DC]("data:application/javascript,".concat(encodeURIComponent(CC)), lC)
        }
      } catch (vC) {
        if (!oC) throw Error("Inline worker is not supported");
        return new aC[DC](oC, lC)
      }
    }
  },
  42096: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      e: () => aC,
      h: () => vC,
      k: () => kC,
      n: () => AC,
      q: () => QC
    });
    var oC = lC(42098);
    const aC = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      PC = [-1, 1, 2, 3, 4, 5, 6, 8],
      AC = CC => {
        if (!CC || CC.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const DC = new oC.b(CC),
          lC = KC(DC),
          {
            frequencyIndex: aC,
            sampleRate: AC
          } = LC(DC),
          vC = DC.readBits(4);
        let bC = null;
        vC >= 1 && vC <= 7 && (bC = PC[vC]);
        let cC = lC,
          hC = !1,
          kC = AC;
        if (5 === lC || 29 === lC) hC = 29 === lC, kC = LC(DC).sampleRate, cC = KC(DC), 22 === cC && DC.skipBits(4);
        else
          for (; DC.getBitsLeft() > 15;) {
            const CC = DC.pos;
            if (695 === DC.readBits(11)) {
              5 === KC(DC) && DC.readBits(1) && (kC = LC(DC).sampleRate, DC.getBitsLeft() > 11 && 1352 === DC.readBits(11) && (hC = !!DC.readBits(1)));
              break
            }
            DC.pos = CC + 1
          }
        return null !== bC && bC > 1 && (hC = !1), {
          objectType: lC,
          coreObjectType: cC,
          frequencyIndex: aC,
          channelConfiguration: vC,
          outputSampleRate: kC,
          outputNumberOfChannels: hC && 1 === bC ? 2 : bC
        }
      },
      KC = CC => {
        const DC = CC.readBits(5);
        return 31 === DC ? 32 + CC.readBits(6) : DC
      },
      LC = CC => {
        const DC = CC.readBits(4);
        return 15 === DC ? {
          frequencyIndex: DC,
          sampleRate: CC.readBits(24)
        } : {
          frequencyIndex: DC,
          sampleRate: DC < aC.length ? aC[DC] : null
        }
      },
      vC = CC => {
        const DC = 5 === CC.objectType || 29 === CC.objectType,
          lC = 29 === CC.objectType,
          aC = DC ? CC.outputSampleRate / 2 : CC.outputSampleRate,
          AC = lC ? 1 : CC.outputNumberOfChannels,
          KC = PC.indexOf(AC);
        if (-1 === KC) throw new TypeError(`Unsupported number of channels: ${CC.outputNumberOfChannels}`);
        let LC = 16;
        CC.objectType >= 32 && (LC += 6), 15 === hC(aC) && (LC += 24), DC && (LC += 9, 15 === hC(CC.outputSampleRate) && (LC += 24));
        const vC = Math.ceil(LC / 8),
          kC = new Uint8Array(vC),
          QC = new oC.b(kC);
        return bC(QC, CC.objectType), cC(QC, aC), QC.writeBits(4, KC), DC && (cC(QC, CC.outputSampleRate), bC(QC, 2)), QC.writeBits(3, 0), kC
      },
      bC = (CC, DC) => {
        DC < 32 ? CC.writeBits(5, DC) : (CC.writeBits(5, 31), CC.writeBits(6, DC - 32))
      },
      cC = (CC, DC) => {
        const lC = hC(DC);
        CC.writeBits(4, lC), 15 === lC && CC.writeBits(24, DC)
      },
      hC = CC => {
        const DC = aC.indexOf(CC);
        return -1 === DC ? 15 : DC
      },
      kC = CC => {
        const DC = new Uint8Array(7),
          lC = new oC.b(DC),
          {
            coreObjectType: aC,
            frequencyIndex: PC,
            channelConfiguration: AC
          } = CC,
          KC = aC - 1;
        return lC.writeBits(12, 4095), lC.writeBits(1, 0), lC.writeBits(2, 0), lC.writeBits(1, 1), lC.writeBits(2, KC), lC.writeBits(4, PC), lC.writeBits(1, 0), lC.writeBits(3, AC), lC.writeBits(1, 0), lC.writeBits(1, 0), lC.writeBits(1, 0), lC.writeBits(1, 0), lC.skipBits(13), lC.writeBits(11, 2047), lC.writeBits(2, 0), {
          header: DC,
          bitstream: lC
        }
      },
      QC = (CC, DC) => {
        CC.pos = 30, CC.writeBits(13, DC)
      }
  },
  42098: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => oC
    });
    class oC {
      constructor(CC) {
        this.bytes = CC, this.pos = 0
      }
      seekToByte(CC) {
        this.pos = 8 * CC
      }
      readBit() {
        const CC = Math.floor(this.pos / 8),
          DC = this.bytes[CC] ?? 0,
          lC = 7 - (7 & this.pos),
          oC = (DC & 1 << lC) >> lC;
        return this.pos++, oC
      }
      readBits(CC) {
        if (1 === CC) return this.readBit();
        let DC = 0;
        for (let lC = 0; lC < CC; lC++) DC <<= 1, DC |= this.readBit();
        return DC
      }
      writeBits(CC, DC) {
        const lC = this.pos + CC;
        for (let oC = this.pos; oC < lC; oC++) {
          const CC = Math.floor(oC / 8);
          let aC = this.bytes[CC];
          const PC = 7 - (7 & oC);
          aC &= ~(1 << PC), aC |= (DC & 1 << lC - oC - 1) >> lC - oC - 1 << PC, this.bytes[CC] = aC
        }
        this.pos = lC
      }
      copyBits(CC, DC) {
        let lC = 0;
        for (; lC < CC - 7; lC += 8) this.writeBits(8, DC.readBits(8));
        const oC = CC - lC;
        oC > 0 && this.writeBits(oC, DC.readBits(oC))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const CC = this.pos / 8,
          DC = this.bytes[CC] ?? 0;
        return this.pos += 8, DC
      }
      skipBits(CC) {
        this.pos += CC
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const CC = new oC(this.bytes);
        return CC.pos = this.pos, CC
      }
    }
  },
  42115: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => pC,
      g: () => LC,
      i: () => CD,
      m: () => zC,
      q: () => vC,
      s: () => HC,
      u: () => QD,
      x: () => iC,
      y: () => XC,
      C: () => YC,
      E: () => xC,
      F: () => qC,
      H: () => gC,
      J: () => VC,
      I: () => RC,
      N: () => BC,
      P: () => QC,
      T: () => SC,
      X: () => JC,
      $: () => hC,
      db: () => kC,
      eb: () => NC,
      fb: () => cD,
      ib: () => lD,
      mb: () => GC,
      nb: () => WC,
      ob: () => fC,
      sb: () => EC,
      vb: () => eC
    });
    var oC = lC(42106),
      aC = lC(42078),
      PC = lC(42120);
    const AC = [48e3, 44100, 32e3],
      KC = [24e3, 22050, 16e3];
    var LC, vC, bC = lC(42098),
      cC = lC(42125);
    ! function(CC) {
      CC[CC.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", CC[CC.SLICE_DPA = 2] = "SLICE_DPA", CC[CC.SLICE_DPB = 3] = "SLICE_DPB", CC[CC.SLICE_DPC = 4] = "SLICE_DPC", CC[CC.IDR = 5] = "IDR", CC[CC.SEI = 6] = "SEI", CC[CC.SPS = 7] = "SPS", CC[CC.PPS = 8] = "PPS", CC[CC.AUD = 9] = "AUD", CC[CC.SPS_EXT = 13] = "SPS_EXT"
    }(LC || (LC = {})),
    function(CC) {
      CC[CC.RASL_N = 8] = "RASL_N", CC[CC.RASL_R = 9] = "RASL_R", CC[CC.BLA_W_LP = 16] = "BLA_W_LP", CC[CC.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", CC[CC.VPS_NUT = 32] = "VPS_NUT", CC[CC.SPS_NUT = 33] = "SPS_NUT", CC[CC.PPS_NUT = 34] = "PPS_NUT", CC[CC.AUD_NUT = 35] = "AUD_NUT", CC[CC.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", CC[CC.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(vC || (vC = {}));
    const hC = function*(CC) {
        let DC = 0,
          lC = -1;
        for (; DC < CC.length - 2;) {
          const oC = CC.indexOf(0, DC);
          if (-1 === oC || oC >= CC.length - 2) break;
          DC = oC;
          let aC = 0;
          DC + 3 < CC.length && 0 === CC[DC + 1] && 0 === CC[DC + 2] && 1 === CC[DC + 3] ? aC = 4 : 0 === CC[DC + 1] && 1 === CC[DC + 2] && (aC = 3), 0 !== aC ? (-1 !== lC && DC > lC && (yield {
            offset: lC,
            length: DC - lC
          }), lC = DC + aC, DC = lC) : DC++
        } - 1 !== lC && lC < CC.length && (yield {
          offset: lC,
          length: CC.length - lC
        })
      },
      kC = function*(CC, DC) {
        let lC = 0;
        const oC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
        for (; lC + DC <= CC.length;) {
          let CC;
          1 === DC ? CC = oC.getUint8(lC) : 2 === DC ? CC = oC.getUint16(lC, !1) : 3 === DC ? CC = (0, aC.wb)(oC, lC, !1) : ((0, aC.O)(4 === DC), CC = oC.getUint32(lC, !1)), lC += DC, yield {
            offset: lC,
            length: CC
          }, lC += CC
        }
      },
      QC = CC => 31 & CC,
      rC = CC => {
        const DC = [],
          lC = CC.length;
        for (let oC = 0; oC < lC; oC++) oC + 2 < lC && 0 === CC[oC] && 0 === CC[oC + 1] && 3 === CC[oC + 2] ? (DC.push(0, 0), oC += 2) : DC.push(CC[oC]);
        return new Uint8Array(DC)
      },
      yC = new Uint8Array([0, 0, 0, 1]),
      iC = CC => {
        const DC = CC.reduce(((CC, DC) => CC + yC.byteLength + DC.byteLength), 0),
          lC = new Uint8Array(DC);
        let oC = 0;
        for (const aC of CC) lC.set(yC, oC), oC += yC.byteLength, lC.set(aC, oC), oC += aC.byteLength;
        return lC
      },
      XC = (CC, DC) => {
        const lC = CC.reduce(((CC, lC) => CC + DC + lC.byteLength), 0),
          oC = new Uint8Array(lC);
        let PC = 0;
        for (const AC of CC) {
          const CC = new DataView(oC.buffer, oC.byteOffset, oC.byteLength);
          switch (DC) {
            case 1:
              CC.setUint8(PC, AC.byteLength);
              break;
            case 2:
              CC.setUint16(PC, AC.byteLength, !1);
              break;
            case 3:
              (0, aC.cd)(CC, PC, AC.byteLength, !1);
              break;
            case 4:
              CC.setUint32(PC, AC.byteLength, !1)
          }
          PC += DC, oC.set(AC, PC), PC += AC.byteLength
        }
        return oC
      },
      RC = CC => {
        try {
          const DC = [],
            lC = [],
            oC = [];
          for (const aC of hC(CC)) {
            const PC = CC.subarray(aC.offset, aC.offset + aC.length),
              AC = QC(PC[0]);
            AC === LC.SPS ? DC.push(PC) : AC === LC.PPS ? lC.push(PC) : AC === LC.SPS_EXT && oC.push(PC)
          }
          if (0 === DC.length) return null;
          if (0 === lC.length) return null;
          const PC = DC[0],
            AC = wC(PC);
          (0, aC.O)(null !== AC);
          const KC = 100 === AC.profileIdc || 110 === AC.profileIdc || 122 === AC.profileIdc || 144 === AC.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: AC.profileIdc,
            profileCompatibility: AC.constraintFlags,
            avcLevelIndication: AC.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: DC,
            pictureParameterSets: lC,
            chromaFormat: KC ? AC.chromaFormatIdc : null,
            bitDepthLumaMinus8: KC ? AC.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: KC ? AC.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: KC ? oC : null
          }
        } catch (DC) {
          return PC.b._error("Error building AVC Decoder Configuration Record:", DC), null
        }
      },
      EC = CC => {
        const DC = [];
        DC.push(CC.configurationVersion), DC.push(CC.avcProfileIndication), DC.push(CC.profileCompatibility), DC.push(CC.avcLevelIndication), DC.push(252 | 3 & CC.lengthSizeMinusOne), DC.push(224 | 31 & CC.sequenceParameterSets.length);
        for (const lC of CC.sequenceParameterSets) {
          const CC = lC.byteLength;
          DC.push(CC >> 8), DC.push(255 & CC);
          for (let oC = 0; oC < CC; oC++) DC.push(lC[oC])
        }
        DC.push(CC.pictureParameterSets.length);
        for (const lC of CC.pictureParameterSets) {
          const CC = lC.byteLength;
          DC.push(CC >> 8), DC.push(255 & CC);
          for (let oC = 0; oC < CC; oC++) DC.push(lC[oC])
        }
        if ((100 === CC.avcProfileIndication || 110 === CC.avcProfileIndication || 122 === CC.avcProfileIndication || 144 === CC.avcProfileIndication) && null !== CC.chromaFormat) {
          (0, aC.O)(null !== CC.bitDepthLumaMinus8), (0, aC.O)(null !== CC.bitDepthChromaMinus8), (0, aC.O)(null !== CC.sequenceParameterSetExt), DC.push(252 | 3 & CC.chromaFormat), DC.push(248 | 7 & CC.bitDepthLumaMinus8), DC.push(248 | 7 & CC.bitDepthChromaMinus8), DC.push(CC.sequenceParameterSetExt.length);
          for (const lC of CC.sequenceParameterSetExt) {
            const CC = lC.byteLength;
            DC.push(CC >> 8), DC.push(255 & CC);
            for (let oC = 0; oC < CC; oC++) DC.push(lC[oC])
          }
        }
        return new Uint8Array(DC)
      },
      xC = CC => {
        try {
          const DC = (0, aC.qd)(CC);
          let lC = 0;
          const oC = DC.getUint8(lC++),
            PC = DC.getUint8(lC++),
            AC = DC.getUint8(lC++),
            KC = DC.getUint8(lC++),
            LC = 3 & DC.getUint8(lC++),
            vC = 31 & DC.getUint8(lC++),
            bC = [];
          for (let aC = 0; aC < vC; aC++) {
            const oC = DC.getUint16(lC, !1);
            lC += 2, bC.push(CC.subarray(lC, lC + oC)), lC += oC
          }
          const cC = DC.getUint8(lC++),
            hC = [];
          for (let aC = 0; aC < cC; aC++) {
            const oC = DC.getUint16(lC, !1);
            lC += 2, hC.push(CC.subarray(lC, lC + oC)), lC += oC
          }
          const kC = {
            configurationVersion: oC,
            avcProfileIndication: PC,
            profileCompatibility: AC,
            avcLevelIndication: KC,
            lengthSizeMinusOne: LC,
            sequenceParameterSets: bC,
            pictureParameterSets: hC,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === PC || 110 === PC || 122 === PC || 144 === PC) && lC + 4 <= CC.length) {
            const oC = 3 & DC.getUint8(lC++),
              aC = 7 & DC.getUint8(lC++),
              PC = 7 & DC.getUint8(lC++),
              AC = DC.getUint8(lC++);
            kC.chromaFormat = oC, kC.bitDepthLumaMinus8 = aC, kC.bitDepthChromaMinus8 = PC;
            const KC = [];
            for (let LC = 0; LC < AC; LC++) {
              const oC = DC.getUint16(lC, !1);
              lC += 2, KC.push(CC.subarray(lC, lC + oC)), lC += oC
            }
            kC.sequenceParameterSetExt = KC
          }
          return kC
        } catch (DC) {
          return PC.b._error("Error deserializing AVC Decoder Configuration Record:", DC), null
        }
      },
      nC = {
        1: {
          num: 1,
          den: 1
        },
        2: {
          num: 12,
          den: 11
        },
        3: {
          num: 10,
          den: 11
        },
        4: {
          num: 16,
          den: 11
        },
        5: {
          num: 40,
          den: 33
        },
        6: {
          num: 24,
          den: 11
        },
        7: {
          num: 20,
          den: 11
        },
        8: {
          num: 32,
          den: 11
        },
        9: {
          num: 80,
          den: 33
        },
        10: {
          num: 18,
          den: 11
        },
        11: {
          num: 15,
          den: 11
        },
        12: {
          num: 64,
          den: 33
        },
        13: {
          num: 160,
          den: 99
        },
        14: {
          num: 4,
          den: 3
        },
        15: {
          num: 3,
          den: 2
        },
        16: {
          num: 2,
          den: 1
        }
      },
      wC = CC => {
        try {
          const DC = rC(CC),
            lC = new bC.b(DC);
          lC.skipBits(1), lC.skipBits(2);
          if (7 !== lC.readBits(5)) return null;
          const PC = lC.readAlignedByte(),
            AC = lC.readAlignedByte(),
            KC = lC.readAlignedByte();
          (0, aC.Gc)(lC);
          let LC = 1,
            vC = 0,
            cC = 0,
            hC = 0;
          if (100 === PC || 110 === PC || 122 === PC || 244 === PC || 44 === PC || 83 === PC || 86 === PC || 118 === PC || 128 === PC) {
            LC = (0, aC.Gc)(lC), 3 === LC && (hC = lC.readBits(1)), vC = (0, aC.Gc)(lC), cC = (0, aC.Gc)(lC), lC.skipBits(1);
            if (lC.readBits(1))
              for (let CC = 0; CC < (3 !== LC ? 8 : 12); CC++) {
                if (lC.readBits(1)) {
                  const DC = CC < 6 ? 16 : 64;
                  let oC = 8,
                    PC = 8;
                  for (let CC = 0; CC < DC; CC++) {
                    if (0 !== PC) {
                      PC = (oC + (0, aC.Kc)(lC) + 256) % 256
                    }
                    oC = 0 === PC ? oC : PC
                  }
                }
              }
          }(0, aC.Gc)(lC);
          const kC = (0, aC.Gc)(lC);
          if (0 === kC)(0, aC.Gc)(lC);
          else if (1 === kC) {
            lC.skipBits(1), (0, aC.Kc)(lC), (0, aC.Kc)(lC);
            const CC = (0, aC.Gc)(lC);
            for (let DC = 0; DC < CC; DC++)(0, aC.Kc)(lC)
          }(0, aC.Gc)(lC), lC.skipBits(1);
          const QC = (0, aC.Gc)(lC),
            yC = (0, aC.Gc)(lC),
            iC = 16 * (QC + 1),
            XC = 16 * (yC + 1);
          let RC = iC,
            EC = XC;
          const xC = lC.readBits(1);
          xC || lC.skipBits(1), lC.skipBits(1);
          if (lC.readBits(1)) {
            const CC = (0, aC.Gc)(lC),
              DC = (0, aC.Gc)(lC),
              oC = (0, aC.Gc)(lC),
              PC = (0, aC.Gc)(lC);
            let AC, KC;
            if (0 === (0 === hC ? LC : 0)) AC = 1, KC = 2 - xC;
            else {
              AC = 3 === LC ? 1 : 2, KC = (1 === LC ? 2 : 1) * (2 - xC)
            }
            RC -= AC * (CC + DC), EC -= KC * (oC + PC)
          }
          let wC = 2,
            jC = 2,
            SC = 2,
            BC = 0,
            sC = {
              num: 1,
              den: 1
            },
            ZC = null,
            UC = null,
            TC = null,
            dC = null;
          const MC = lC.pos;
          if (lC.readBits(1)) {
            if (lC.readBits(1)) {
              const CC = lC.readBits(8);
              if (255 === CC) sC = {
                num: lC.readBits(16),
                den: lC.readBits(16)
              };
              else {
                const DC = nC[CC];
                DC && (sC = DC)
              }
            }
            lC.readBits(1) && lC.skipBits(1);
            if (lC.readBits(1)) {
              lC.skipBits(3), BC = lC.readBits(1);
              lC.readBits(1) && (wC = lC.readBits(8), jC = lC.readBits(8), SC = lC.readBits(8))
            }
            lC.readBits(1) && ((0, aC.Gc)(lC), (0, aC.Gc)(lC));
            lC.readBits(1) && (lC.skipBits(32), lC.skipBits(32), lC.skipBits(1));
            const CC = lC.readBits(1);
            CC && uC(lC);
            const DC = lC.readBits(1);
            DC && uC(lC), (CC || DC) && lC.skipBits(1), lC.skipBits(1), TC = lC.pos, dC = lC.readBits(1), dC && (lC.skipBits(1), (0, aC.Gc)(lC), (0, aC.Gc)(lC), (0, aC.Gc)(lC), (0, aC.Gc)(lC), ZC = (0, aC.Gc)(lC), UC = (0, aC.Gc)(lC))
          }
          if (null === ZC) {
            (0, aC.O)(null === UC);
            if (44 !== PC && 86 !== PC && 100 !== PC && 110 !== PC && 122 !== PC && 244 !== PC || !(16 & AC)) {
              const CC = QC + 1,
                DC = (2 - xC) * (yC + 1),
                lC = oC.g.find((CC => CC.level >= KC)) ?? (0, aC.lc)(oC.g),
                PC = Math.min(Math.floor(lC.maxDpbMbs / (CC * DC)), 16);
              ZC = PC, UC = PC
            } else ZC = 0, UC = 0
          }
          return (0, aC.O)(null !== UC), {
            emulationUnpreventedBytes: DC,
            profileIdc: PC,
            constraintFlags: AC,
            levelIdc: KC,
            frameMbsOnlyFlag: xC,
            chromaFormatIdc: LC,
            bitDepthLumaMinus8: vC,
            bitDepthChromaMinus8: cC,
            codedWidth: iC,
            codedHeight: XC,
            displayWidth: RC,
            displayHeight: EC,
            pixelAspectRatio: sC,
            colourPrimaries: wC,
            matrixCoefficients: SC,
            transferCharacteristics: jC,
            fullRangeFlag: BC,
            numReorderFrames: ZC,
            maxDecFrameBuffering: UC,
            vuiParametersFlagBitOffset: MC,
            bitstreamRestrictionFlagBitOffset: TC,
            bitstreamRestrictionFlag: dC
          }
        } catch (DC) {
          return PC.b._error("Error parsing AVC SPS:", DC), null
        }
      },
      uC = CC => {
        const DC = (0, aC.Gc)(CC);
        CC.skipBits(4), CC.skipBits(4);
        for (let lC = 0; lC <= DC; lC++)(0, aC.Gc)(CC), (0, aC.Gc)(CC), CC.skipBits(1);
        CC.skipBits(5), CC.skipBits(5), CC.skipBits(5), CC.skipBits(5)
      },
      jC = (CC, DC) => {
        if (DC.description) {
          const lC = 3 & (0, aC.sd)(DC.description)[21];
          return kC(CC, lC + 1)
        }
        return hC(CC)
      },
      SC = CC => CC >> 1 & 63,
      BC = CC => {
        try {
          const DC = [],
            lC = [],
            oC = [],
            AC = [];
          for (const aC of hC(CC)) {
            const PC = CC.subarray(aC.offset, aC.offset + aC.length),
              KC = SC(PC[0]);
            KC === vC.VPS_NUT ? DC.push(PC) : KC === vC.SPS_NUT ? lC.push(PC) : KC === vC.PPS_NUT ? oC.push(PC) : KC !== vC.PREFIX_SEI_NUT && KC !== vC.SUFFIX_SEI_NUT || AC.push(PC)
          }
          if (0 === lC.length || 0 === oC.length) return null;
          const KC = (CC => {
            try {
              const DC = new bC.b(rC(CC));
              DC.skipBits(16), DC.readBits(4);
              const lC = DC.readBits(3),
                oC = DC.readBits(1),
                {
                  general_profile_space: PC,
                  general_tier_flag: AC,
                  general_profile_idc: KC,
                  general_profile_compatibility_flags: LC,
                  general_constraint_indicator_flags: vC,
                  general_level_idc: cC
                } = sC(DC, lC);
              (0, aC.Gc)(DC);
              const hC = (0, aC.Gc)(DC);
              let kC = 0;
              3 === hC && (kC = DC.readBits(1));
              const QC = (0, aC.Gc)(DC),
                yC = (0, aC.Gc)(DC);
              let iC = QC,
                XC = yC;
              if (DC.readBits(1)) {
                const CC = (0, aC.Gc)(DC),
                  lC = (0, aC.Gc)(DC),
                  oC = (0, aC.Gc)(DC),
                  PC = (0, aC.Gc)(DC);
                let AC = 1,
                  KC = 1;
                const LC = 0 === kC ? hC : 0;
                1 === LC ? (AC = 2, KC = 2) : 2 === LC && (AC = 2, KC = 1), iC -= (CC + lC) * AC, XC -= (oC + PC) * KC
              }
              const RC = (0, aC.Gc)(DC),
                EC = (0, aC.Gc)(DC);
              (0, aC.Gc)(DC);
              const xC = DC.readBits(1);
              let nC = 0;
              for (let CC = xC ? 0 : lC; CC <= lC; CC++)(0, aC.Gc)(DC), nC = (0, aC.Gc)(DC), (0, aC.Gc)(DC);
              (0, aC.Gc)(DC), (0, aC.Gc)(DC), (0, aC.Gc)(DC), (0, aC.Gc)(DC), (0, aC.Gc)(DC), (0, aC.Gc)(DC), DC.readBits(1) && DC.readBits(1) && ZC(DC), DC.skipBits(1), DC.skipBits(1), DC.readBits(1) && (DC.skipBits(4), DC.skipBits(4), (0, aC.Gc)(DC), (0, aC.Gc)(DC), DC.skipBits(1));
              const wC = (0, aC.Gc)(DC);
              if (UC(DC, wC), DC.readBits(1)) {
                const CC = (0, aC.Gc)(DC);
                for (let lC = 0; lC < CC; lC++)(0, aC.Gc)(DC), DC.skipBits(1)
              }
              DC.skipBits(1), DC.skipBits(1);
              let uC = 2,
                jC = 2,
                SC = 2,
                BC = 0,
                TC = 0,
                MC = {
                  num: 1,
                  den: 1
                };
              if (DC.readBits(1)) {
                const CC = dC(DC, lC);
                MC = CC.pixelAspectRatio, uC = CC.colourPrimaries, jC = CC.transferCharacteristics, SC = CC.matrixCoefficients, BC = CC.fullRangeFlag, TC = CC.minSpatialSegmentationIdc
              }
              return {
                displayWidth: iC,
                displayHeight: XC,
                pixelAspectRatio: MC,
                colourPrimaries: uC,
                transferCharacteristics: jC,
                matrixCoefficients: SC,
                fullRangeFlag: BC,
                maxDecFrameBuffering: nC + 1,
                spsMaxSubLayersMinus1: lC,
                spsTemporalIdNestingFlag: oC,
                generalProfileSpace: PC,
                generalTierFlag: AC,
                generalProfileIdc: KC,
                generalProfileCompatibilityFlags: LC,
                generalConstraintIndicatorFlags: vC,
                generalLevelIdc: cC,
                chromaFormatIdc: hC,
                bitDepthLumaMinus8: RC,
                bitDepthChromaMinus8: EC,
                minSpatialSegmentationIdc: TC
              }
            } catch (DC) {
              return PC.b._error("Error parsing HEVC SPS:", DC), null
            }
          })(lC[0]);
          if (!KC) return null;
          let LC = 0;
          if (oC.length > 0) {
            const CC = oC[0],
              DC = new bC.b(rC(CC));
            DC.skipBits(16), (0, aC.Gc)(DC), (0, aC.Gc)(DC), DC.skipBits(1), DC.skipBits(1), DC.skipBits(3), DC.skipBits(1), DC.skipBits(1), (0, aC.Gc)(DC), (0, aC.Gc)(DC), (0, aC.Kc)(DC), DC.skipBits(1), DC.skipBits(1), DC.readBits(1) && (0, aC.Gc)(DC), (0, aC.Kc)(DC), (0, aC.Kc)(DC), DC.skipBits(1), DC.skipBits(1), DC.skipBits(1), DC.skipBits(1);
            const lC = DC.readBits(1),
              PC = DC.readBits(1);
            LC = lC || PC ? lC && !PC ? 2 : !lC && PC ? 3 : 0 : 0
          }
          const cC = [...DC.length ? [{
            arrayCompleteness: 1,
            nalUnitType: vC.VPS_NUT,
            nalUnits: DC
          }] : [], ...lC.length ? [{
            arrayCompleteness: 1,
            nalUnitType: vC.SPS_NUT,
            nalUnits: lC
          }] : [], ...oC.length ? [{
            arrayCompleteness: 1,
            nalUnitType: vC.PPS_NUT,
            nalUnits: oC
          }] : [], ...AC.length ? [{
            arrayCompleteness: 1,
            nalUnitType: SC(AC[0][0]),
            nalUnits: AC
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: KC.generalProfileSpace,
            generalTierFlag: KC.generalTierFlag,
            generalProfileIdc: KC.generalProfileIdc,
            generalProfileCompatibilityFlags: KC.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: KC.generalConstraintIndicatorFlags,
            generalLevelIdc: KC.generalLevelIdc,
            minSpatialSegmentationIdc: KC.minSpatialSegmentationIdc,
            parallelismType: LC,
            chromaFormatIdc: KC.chromaFormatIdc,
            bitDepthLumaMinus8: KC.bitDepthLumaMinus8,
            bitDepthChromaMinus8: KC.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: KC.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: KC.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: cC
          }
        } catch (DC) {
          return PC.b._error("Error building HEVC Decoder Configuration Record:", DC), null
        }
      },
      sC = (CC, DC) => {
        const lC = CC.readBits(2),
          oC = CC.readBits(1),
          aC = CC.readBits(5);
        let PC = 0;
        for (let bC = 0; bC < 32; bC++) PC = PC << 1 | CC.readBits(1);
        const AC = new Uint8Array(6);
        for (let bC = 0; bC < 6; bC++) AC[bC] = CC.readBits(8);
        const KC = CC.readBits(8),
          LC = [],
          vC = [];
        for (let bC = 0; bC < DC; bC++) LC.push(CC.readBits(1)), vC.push(CC.readBits(1));
        if (DC > 0)
          for (let bC = DC; bC < 8; bC++) CC.skipBits(2);
        for (let bC = 0; bC < DC; bC++) LC[bC] && CC.skipBits(88), vC[bC] && CC.skipBits(8);
        return {
          general_profile_space: lC,
          general_tier_flag: oC,
          general_profile_idc: aC,
          general_profile_compatibility_flags: PC,
          general_constraint_indicator_flags: AC,
          general_level_idc: KC
        }
      },
      ZC = CC => {
        for (let DC = 0; DC < 4; DC++)
          for (let lC = 0; lC < (3 === DC ? 2 : 6); lC++) {
            if (CC.readBits(1)) {
              const lC = Math.min(64, 1 << 4 + (DC << 1));
              DC > 1 && (0, aC.Kc)(CC);
              for (let DC = 0; DC < lC; DC++)(0, aC.Kc)(CC)
            } else(0, aC.Gc)(CC)
          }
      },
      UC = (CC, DC) => {
        const lC = [];
        for (let oC = 0; oC < DC; oC++) lC[oC] = TC(CC, oC, DC, lC)
      },
      TC = (CC, DC, lC, oC) => {
        let PC = 0,
          AC = 0,
          KC = 0;
        if (0 !== DC && (AC = CC.readBits(1)), AC) {
          if (DC === lC) {
            KC = DC - ((0, aC.Gc)(CC) + 1)
          } else KC = DC - 1;
          CC.readBits(1), (0, aC.Gc)(CC);
          const AC = oC[KC] ?? 0;
          for (let DC = 0; DC <= AC; DC++) {
            CC.readBits(1) || CC.readBits(1)
          }
          PC = oC[KC]
        } else {
          const DC = (0, aC.Gc)(CC),
            lC = (0, aC.Gc)(CC);
          for (let oC = 0; oC < DC; oC++)(0, aC.Gc)(CC), CC.readBits(1);
          for (let oC = 0; oC < lC; oC++)(0, aC.Gc)(CC), CC.readBits(1);
          PC = DC + lC
        }
        return PC
      },
      dC = (CC, DC) => {
        let lC = 2,
          oC = 2,
          PC = 2,
          AC = 0,
          KC = 0,
          LC = {
            num: 1,
            den: 1
          };
        if (CC.readBits(1)) {
          const DC = CC.readBits(8);
          if (255 === DC) LC = {
            num: CC.readBits(16),
            den: CC.readBits(16)
          };
          else {
            const CC = nC[DC];
            CC && (LC = CC)
          }
        }
        return CC.readBits(1) && CC.readBits(1), CC.readBits(1) && (CC.readBits(3), AC = CC.readBits(1), CC.readBits(1) && (lC = CC.readBits(8), oC = CC.readBits(8), PC = CC.readBits(8))), CC.readBits(1) && ((0, aC.Gc)(CC), (0, aC.Gc)(CC)), CC.readBits(1), CC.readBits(1), CC.readBits(1), CC.readBits(1) && ((0, aC.Gc)(CC), (0, aC.Gc)(CC), (0, aC.Gc)(CC), (0, aC.Gc)(CC)), CC.readBits(1) && (CC.readBits(32), CC.readBits(32), CC.readBits(1) && (0, aC.Gc)(CC), CC.readBits(1) && MC(CC, !0, DC)), CC.readBits(1) && (CC.readBits(1), CC.readBits(1), CC.readBits(1), KC = (0, aC.Gc)(CC), (0, aC.Gc)(CC), (0, aC.Gc)(CC), (0, aC.Gc)(CC), (0, aC.Gc)(CC)), {
          pixelAspectRatio: LC,
          colourPrimaries: lC,
          transferCharacteristics: oC,
          matrixCoefficients: PC,
          fullRangeFlag: AC,
          minSpatialSegmentationIdc: KC
        }
      },
      MC = (CC, DC, lC) => {
        let oC = !1,
          PC = !1,
          AC = !1;
        DC && (oC = 1 === CC.readBits(1), PC = 1 === CC.readBits(1), (oC || PC) && (AC = 1 === CC.readBits(1), AC && (CC.readBits(8), CC.readBits(5), CC.readBits(1), CC.readBits(5)), CC.readBits(4), CC.readBits(4), AC && CC.readBits(4), CC.readBits(5), CC.readBits(5), CC.readBits(5)));
        for (let KC = 0; KC <= lC; KC++) {
          let DC = !0;
          1 === CC.readBits(1) || (DC = 1 === CC.readBits(1));
          let lC = !1;
          DC ? (0, aC.Gc)(CC) : lC = 1 === CC.readBits(1);
          let KC = 1;
          if (!lC) {
            KC = (0, aC.Gc)(CC) + 1
          }
          oC && IC(CC, KC, AC), PC && IC(CC, KC, AC)
        }
      },
      IC = (CC, DC, lC) => {
        for (let oC = 0; oC < DC; oC++)(0, aC.Gc)(CC), (0, aC.Gc)(CC), lC && ((0, aC.Gc)(CC), (0, aC.Gc)(CC)), CC.readBits(1)
      },
      eC = CC => {
        const DC = [];
        DC.push(CC.configurationVersion), DC.push((3 & CC.generalProfileSpace) << 6 | (1 & CC.generalTierFlag) << 5 | 31 & CC.generalProfileIdc), DC.push(CC.generalProfileCompatibilityFlags >>> 24 & 255), DC.push(CC.generalProfileCompatibilityFlags >>> 16 & 255), DC.push(CC.generalProfileCompatibilityFlags >>> 8 & 255), DC.push(255 & CC.generalProfileCompatibilityFlags), DC.push(...CC.generalConstraintIndicatorFlags), DC.push(255 & CC.generalLevelIdc), DC.push(240 | CC.minSpatialSegmentationIdc >> 8 & 15), DC.push(255 & CC.minSpatialSegmentationIdc), DC.push(252 | 3 & CC.parallelismType), DC.push(252 | 3 & CC.chromaFormatIdc), DC.push(248 | 7 & CC.bitDepthLumaMinus8), DC.push(248 | 7 & CC.bitDepthChromaMinus8), DC.push(CC.avgFrameRate >> 8 & 255), DC.push(255 & CC.avgFrameRate), DC.push((3 & CC.constantFrameRate) << 6 | (7 & CC.numTemporalLayers) << 3 | (1 & CC.temporalIdNested) << 2 | 3 & CC.lengthSizeMinusOne), DC.push(255 & CC.arrays.length);
        for (const lC of CC.arrays) {
          DC.push((1 & lC.arrayCompleteness) << 7 | 63 & lC.nalUnitType), DC.push(lC.nalUnits.length >> 8 & 255), DC.push(255 & lC.nalUnits.length);
          for (const CC of lC.nalUnits) {
            DC.push(CC.length >> 8 & 255), DC.push(255 & CC.length);
            for (let lC = 0; lC < CC.length; lC++) DC.push(CC[lC])
          }
        }
        return new Uint8Array(DC)
      },
      qC = CC => {
        try {
          const DC = (0, aC.qd)(CC);
          let lC = 0;
          const oC = DC.getUint8(lC++),
            PC = DC.getUint8(lC++),
            AC = PC >> 6 & 3,
            KC = PC >> 5 & 1,
            LC = 31 & PC,
            vC = DC.getUint32(lC, !1);
          lC += 4;
          const bC = CC.subarray(lC, lC + 6);
          lC += 6;
          const cC = DC.getUint8(lC++),
            hC = (15 & DC.getUint8(lC++)) << 8 | DC.getUint8(lC++),
            kC = 3 & DC.getUint8(lC++),
            QC = 3 & DC.getUint8(lC++),
            rC = 7 & DC.getUint8(lC++),
            yC = 7 & DC.getUint8(lC++),
            iC = DC.getUint16(lC, !1);
          lC += 2;
          const XC = DC.getUint8(lC++),
            RC = XC >> 6 & 3,
            EC = XC >> 3 & 7,
            xC = XC >> 2 & 1,
            nC = 3 & XC,
            wC = DC.getUint8(lC++),
            uC = [];
          for (let aC = 0; aC < wC; aC++) {
            const oC = DC.getUint8(lC++),
              aC = oC >> 7 & 1,
              PC = 63 & oC,
              AC = DC.getUint16(lC, !1);
            lC += 2;
            const KC = [];
            for (let LC = 0; LC < AC; LC++) {
              const oC = DC.getUint16(lC, !1);
              lC += 2, KC.push(CC.subarray(lC, lC + oC)), lC += oC
            }
            uC.push({
              arrayCompleteness: aC,
              nalUnitType: PC,
              nalUnits: KC
            })
          }
          return {
            configurationVersion: oC,
            generalProfileSpace: AC,
            generalTierFlag: KC,
            generalProfileIdc: LC,
            generalProfileCompatibilityFlags: vC,
            generalConstraintIndicatorFlags: bC,
            generalLevelIdc: cC,
            minSpatialSegmentationIdc: hC,
            parallelismType: kC,
            chromaFormatIdc: QC,
            bitDepthLumaMinus8: rC,
            bitDepthChromaMinus8: yC,
            avgFrameRate: iC,
            constantFrameRate: RC,
            numTemporalLayers: EC,
            temporalIdNested: xC,
            lengthSizeMinusOne: nC,
            arrays: uC
          }
        } catch (DC) {
          return PC.b._error("Error deserializing HEVC Decoder Configuration Record:", DC), null
        }
      };
    var tC;
    ! function(CC) {
      CC[CC.audAllowed = 0] = "audAllowed", CC[CC.beforeFirstVcl = 1] = "beforeFirstVcl", CC[CC.afterFirstVcl = 2] = "afterFirstVcl", CC[CC.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", CC[CC.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(tC || (tC = {}));
    const FC = {
        1: {
          colourPrimaries: 5,
          transferCharacteristics: 6,
          matrixCoefficients: 5
        },
        2: {
          colourPrimaries: 1,
          transferCharacteristics: 1,
          matrixCoefficients: 1
        },
        3: {
          colourPrimaries: 6,
          transferCharacteristics: 6,
          matrixCoefficients: 6
        },
        4: {
          colourPrimaries: 7,
          transferCharacteristics: 7,
          matrixCoefficients: 7
        },
        5: {
          colourPrimaries: 9,
          transferCharacteristics: 14,
          matrixCoefficients: 9
        },
        7: {
          colourPrimaries: 1,
          transferCharacteristics: 13,
          matrixCoefficients: 0
        }
      },
      JC = CC => {
        const DC = new bC.b(CC);
        if (2 !== DC.readBits(2)) return null;
        const lC = DC.readBits(1),
          PC = (DC.readBits(1) << 1) + lC;
        3 === PC && DC.skipBits(1);
        if (1 === DC.readBits(1)) return null;
        if (0 !== DC.readBits(1)) return null;
        DC.skipBits(2);
        if (4817730 !== DC.readBits(24)) return null;
        let AC = 8;
        if (PC >= 2) {
          AC = DC.readBits(1) ? 12 : 10
        }
        const KC = DC.readBits(3);
        let LC = 0,
          vC = 0;
        if (7 !== KC) {
          if (vC = DC.readBits(1), 1 === PC || 3 === PC) {
            const CC = DC.readBits(1),
              lC = DC.readBits(1);
            LC = CC || lC ? CC && !lC ? 2 : 1 : 3, DC.skipBits(1)
          } else LC = 1
        } else LC = 3, vC = 1;
        const cC = (DC.readBits(16) + 1) * (DC.readBits(16) + 1);
        let hC = (0, aC.lc)(oC.y).level;
        for (const aC of oC.y)
          if (cC <= aC.maxPictureSize) {
            hC = aC.level;
            break
          } const kC = FC[KC];
        return {
          profile: PC,
          level: hC,
          bitDepth: AC,
          chromaSubsampling: LC,
          videoFullRangeFlag: vC,
          colourPrimaries: kC?.colourPrimaries ?? 2,
          transferCharacteristics: kC?.transferCharacteristics ?? 2,
          matrixCoefficients: kC?.matrixCoefficients ?? 2
        }
      },
      OC = function*(CC) {
        const DC = new bC.b(CC),
          lC = () => {
            let CC = 0;
            for (let lC = 0; lC < 8; lC++) {
              const oC = DC.readAlignedByte();
              if (CC += (127 & oC) * 2 ** (7 * lC), !(128 & oC)) break;
              if (7 === lC && 128 & oC) return null
            }
            return CC > 2 ** 32 - 1 ? null : CC
          };
        for (; DC.getBitsLeft() >= 8;) {
          DC.skipBits(1);
          const oC = DC.readBits(4),
            PC = DC.readBits(1),
            AC = DC.readBits(1);
          let KC;
          if (DC.skipBits(1), PC && DC.skipBits(8), AC) {
            const CC = lC();
            if (null === CC) return;
            KC = CC
          } else KC = Math.floor(DC.getBitsLeft() / 8);
          (0, aC.O)(DC.pos % 8 === 0), yield {
            type: oC,
            data: CC.subarray(DC.pos / 8, DC.pos / 8 + KC)
          }, DC.skipBits(8 * KC)
        }
      },
      VC = CC => {
        for (const {
            type: DC,
            data: lC
          }
          of OC(CC)) {
          if (1 !== DC) continue;
          const CC = new bC.b(lC),
            oC = CC.readBits(3),
            aC = (CC.readBits(1), CC.readBits(1));
          let PC = 0,
            AC = 0,
            KC = 0;
          if (aC) PC = CC.readBits(5);
          else {
            let DC = 0;
            if (CC.readBits(1)) {
              CC.skipBits(32), CC.skipBits(32);
              if (CC.readBits(1)) {
                let DC = 0;
                for (; DC < 32 && !CC.readBits(1);) DC++;
                DC < 32 && CC.skipBits(DC)
              }
              DC = CC.readBits(1), DC && (KC = CC.readBits(5), CC.skipBits(32), CC.skipBits(5), CC.skipBits(5))
            }
            const lC = CC.readBits(1),
              oC = CC.readBits(5);
            for (let aC = 0; aC <= oC; aC++) {
              CC.skipBits(12);
              const oC = CC.readBits(5);
              if (0 === aC && (PC = oC), oC > 7) {
                const DC = CC.readBits(1);
                0 === aC && (AC = DC)
              }
              if (DC) {
                if (CC.readBits(1)) {
                  const DC = KC + 1;
                  CC.skipBits(DC), CC.skipBits(DC), CC.skipBits(1)
                }
              }
              if (lC) {
                CC.readBits(1) && CC.skipBits(4)
              }
            }
          }
          const LC = CC.readBits(4),
            vC = CC.readBits(4),
            cC = LC + 1;
          CC.skipBits(cC);
          const hC = vC + 1;
          CC.skipBits(hC);
          let kC = 0;
          if (kC = aC ? 0 : CC.readBits(1), kC && (CC.skipBits(4), CC.skipBits(3)), CC.skipBits(1), CC.skipBits(1), CC.skipBits(1), !aC) {
            CC.skipBits(1), CC.skipBits(1), CC.skipBits(1), CC.skipBits(1);
            const DC = CC.readBits(1);
            DC && (CC.skipBits(1), CC.skipBits(1));
            let lC = 0;
            if (lC = CC.readBits(1) ? 2 : CC.readBits(1), lC > 0) {
              CC.readBits(1) || CC.skipBits(1)
            }
            DC && CC.skipBits(3)
          }
          CC.skipBits(1), CC.skipBits(1), CC.skipBits(1);
          const QC = CC.readBits(1);
          let rC = 8;
          if (2 === oC && QC) {
            rC = CC.readBits(1) ? 12 : 10
          } else oC <= 2 && (rC = QC ? 10 : 8);
          let yC = 0;
          1 !== oC && (yC = CC.readBits(1));
          let iC = 2,
            XC = 2,
            RC = 2;
          CC.readBits(1) && (iC = CC.readBits(8), XC = CC.readBits(8), RC = CC.readBits(8));
          let EC = 0,
            xC = 1,
            nC = 1,
            wC = 0;
          return yC ? EC = CC.readBits(1) : 1 === iC && 13 === XC && 0 === RC ? (EC = 1, xC = 0, nC = 0) : (EC = CC.readBits(1), 0 === oC ? (xC = 1, nC = 1) : 1 === oC ? (xC = 0, nC = 0) : 12 === rC ? (xC = CC.readBits(1), nC = xC ? CC.readBits(1) : 0) : (xC = 1, nC = 0), xC && nC && (wC = CC.readBits(2))), {
            profile: oC,
            level: PC,
            tier: AC,
            bitDepth: rC,
            monochrome: yC,
            chromaSubsamplingX: xC,
            chromaSubsamplingY: nC,
            chromaSamplePosition: wC,
            videoFullRangeFlag: EC,
            colourPrimaries: iC,
            transferCharacteristics: XC,
            matrixCoefficients: RC
          }
        }
        return null
      },
      HC = CC => 2 !== CC.colourPrimaries || 2 !== CC.transferCharacteristics || 2 !== CC.matrixCoefficients,
      WC = CC => {
        const DC = (0, aC.qd)(CC),
          lC = DC.getUint8(9),
          oC = DC.getUint16(10, !0),
          PC = DC.getUint32(12, !0),
          AC = DC.getInt16(16, !0),
          KC = DC.getUint8(18);
        let LC = null;
        return KC && (LC = CC.subarray(19, 21 + lC)), {
          outputChannelCount: lC,
          preSkip: oC,
          inputSampleRate: PC,
          outputGain: AC,
          channelMappingFamily: KC,
          channelMappingTable: LC
        }
      },
      mC = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      fC = CC => {
        const DC = CC[0] >> 3,
          lC = 3 & CC[0];
        let oC;
        return oC = 0 === lC ? 1 : 1 === lC || 2 === lC ? 2 : 63 & CC[1], {
          durationInSamples: mC[DC] * oC
        }
      },
      GC = CC => {
        if (CC.length < 7) throw new Error("Setup header is too short.");
        if (5 !== CC[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...CC.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const DC = CC.length,
          lC = new Uint8Array(DC);
        for (let bC = 0; bC < DC; bC++) lC[bC] = CC[DC - 1 - bC];
        const oC = new bC.b(lC);
        let aC = 0;
        for (; oC.getBitsLeft() > 97;)
          if (1 === oC.readBits(1)) {
            aC = oC.pos;
            break
          } if (0 === aC) throw new Error("Invalid Setup header: framing bit not found.");
        let PC = 0,
          AC = !1,
          KC = 0;
        for (; oC.getBitsLeft() >= 97;) {
          const CC = oC.pos,
            DC = oC.readBits(8),
            lC = oC.readBits(16),
            aC = oC.readBits(16);
          if (DC > 63 || 0 !== lC || 0 !== aC) {
            oC.pos = CC;
            break
          }
          if (oC.skipBits(1), PC++, PC > 64) break;
          oC.clone().readBits(6) + 1 === PC && (AC = !0, KC = PC)
        }
        if (!AC) throw new Error("Invalid Setup header: mode header not found.");
        if (KC > 63) throw new Error(`Unsupported mode count: ${KC}.`);
        const LC = KC;
        oC.pos = 0, oC.skipBits(aC);
        const vC = Array(LC).fill(0);
        for (let bC = LC - 1; bC >= 0; bC--) oC.skipBits(40), vC[bC] = oC.readBits(1);
        return {
          modeBlockflags: vC
        }
      },
      gC = (CC, DC, lC) => {
        switch (CC) {
          case "avc":
            for (const CC of ((CC, DC) => {
                if (DC.description) {
                  const lC = 3 & (0, aC.sd)(DC.description)[4];
                  return kC(CC, lC + 1)
                }
                return hC(CC)
              })(lC, DC)) {
              const DC = lC[CC.offset],
                oC = QC(DC);
              if (oC >= LC.NON_IDR_SLICE && oC <= LC.SLICE_DPC) return "delta";
              if (oC === LC.IDR) return "key";
              if (oC === LC.SEI && !(0, aC.Ib)()) {
                const DC = lC.subarray(CC.offset, CC.offset + CC.length),
                  oC = rC(DC);
                let PC = 1;
                do {
                  let CC = 0;
                  for (;;) {
                    const DC = oC[PC++];
                    if (void 0 === DC) break;
                    if (CC += DC, DC < 255) break
                  }
                  let DC = 0;
                  for (;;) {
                    const CC = oC[PC++];
                    if (void 0 === CC) break;
                    if (DC += CC, CC < 255) break
                  }
                  if (CC === 6) {
                    const CC = new bC.b(oC);
                    CC.pos = 8 * PC;
                    const DC = (0, aC.Gc)(CC),
                      lC = CC.readBits(1);
                    if (0 === DC && 1 === lC) return "key"
                  }
                  PC += DC
                } while (PC < oC.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const CC of jC(lC, DC)) {
              const DC = SC(lC[CC.offset]);
              if (DC < vC.BLA_W_LP) return "delta";
              if (DC <= vC.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & lC[0]) ? "key" : "delta";
          case "vp9": {
            const CC = new bC.b(lC);
            if (2 !== CC.readBits(2)) return null;
            const DC = CC.readBits(1);
            3 === (CC.readBits(1) << 1) + DC && CC.skipBits(1);
            if (CC.readBits(1)) return null;
            return 0 === CC.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let CC = !1;
            for (const {
                type: DC,
                data: oC
              }
              of OC(lC))
              if (1 === DC) {
                const DC = new bC.b(oC);
                DC.skipBits(4), CC = !!DC.readBits(1)
              } else if (3 === DC || 6 === DC || 7 === DC) {
              if (CC) return "key";
              const DC = new bC.b(oC);
              if (DC.readBits(1)) return null;
              return 0 === DC.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, aC.K)(CC), (0, aC.O)(!1)
        }
      };
    var zC;
    ! function(CC) {
      CC[CC.STREAMINFO = 0] = "STREAMINFO", CC[CC.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", CC[CC.PICTURE = 6] = "PICTURE"
    }(zC || (zC = {}));
    const YC = (CC, DC, lC) => {
        const oC = [CC],
          PC = aC.jd.encode(cC.c);
        let AC = new Uint8Array(4 + PC.length),
          KC = new DataView(AC.buffer);
        KC.setUint32(0, PC.length, !0), AC.set(PC, 4), oC.push(AC);
        const LC = [],
          vC = (CC, DC) => {
            const lC = `${CC}=${DC}`,
              PC = aC.jd.encode(lC);
            AC = new Uint8Array(4 + PC.length), KC = new DataView(AC.buffer), KC.setUint32(0, PC.length, !0), AC.set(PC, 4), oC.push(AC), LC.push(CC)
          };
        for (const {
            key: cC,
            value: rC
          }
          of(0, aC.ic)(DC)) switch (cC) {
          case "title":
            vC("TITLE", rC);
            break;
          case "description":
            vC("DESCRIPTION", rC);
            break;
          case "artist":
            vC("ARTIST", rC);
            break;
          case "album":
            vC("ALBUM", rC);
            break;
          case "albumArtist":
            vC("ALBUMARTIST", rC);
            break;
          case "genre":
            vC("GENRE", rC);
            break;
          case "date":
            vC("DATE", rC.toISOString().slice(0, 10));
            break;
          case "comment":
            vC("COMMENT", rC);
            break;
          case "lyrics":
            vC("LYRICS", rC);
            break;
          case "trackNumber":
            vC("TRACKNUMBER", rC.toString());
            break;
          case "tracksTotal":
            vC("TRACKTOTAL", rC.toString());
            break;
          case "discNumber":
            vC("DISCNUMBER", rC.toString());
            break;
          case "discsTotal":
            vC("DISCTOTAL", rC.toString());
            break;
          case "beatsPerMinute":
            vC("BPM", rC.toString());
            break;
          case "images":
            if (!lC) break;
            for (const CC of rC) {
              const DC = "coverFront" === CC.kind ? 3 : "coverBack" === CC.kind ? 4 : 0,
                lC = new Uint8Array(CC.mimeType.length);
              for (let aC = 0; aC < CC.mimeType.length; aC++) lC[aC] = CC.mimeType.charCodeAt(aC);
              const oC = aC.jd.encode(CC.description ?? ""),
                PC = new Uint8Array(8 + lC.length + 4 + oC.length + 16 + 4 + CC.data.length),
                AC = (0, aC.qd)(PC);
              AC.setUint32(0, DC, !1), AC.setUint32(4, lC.length, !1), PC.set(lC, 8), AC.setUint32(8 + lC.length, oC.length, !1), PC.set(oC, 12 + lC.length), AC.setUint32(28 + lC.length + oC.length, CC.data.length, !1), PC.set(CC.data, 32 + lC.length + oC.length);
              vC("METADATA_BLOCK_PICTURE", (0, aC.V)(PC))
            }
            break;
          case "raw":
            break;
          default:
            (0, aC.K)(cC)
        }
        if (DC.raw)
          for (const aC in DC.raw) {
            const CC = DC.raw[aC] ?? DC.raw[aC.toLowerCase()];
            if ("vendor" !== aC && null != CC && !LC.includes(aC))
              if ("string" === typeof CC) vC(aC, CC);
              else if (Array.isArray(CC)) {
              if (CC.every((CC => "string" === typeof CC)))
                for (const DC of CC) vC(aC, DC)
            }
          }
        const bC = new Uint8Array(4);
        (0, aC.qd)(bC).setUint32(0, LC.length, !0), oC.splice(2, 0, bC);
        const hC = oC.reduce(((CC, DC) => CC + DC.length), 0),
          kC = new Uint8Array(hC);
        let QC = 0;
        for (const aC of oC) kC.set(aC, QC), QC += aC.length;
        return kC
      },
      NC = CC => {
        if (CC.length < 7) return null;
        if (11 !== CC[0] || 119 !== CC[1]) return null;
        const DC = new bC.b(CC);
        DC.skipBits(16), DC.skipBits(16);
        const lC = DC.readBits(2);
        if (3 === lC) return null;
        const oC = DC.readBits(6),
          aC = DC.readBits(5);
        if (aC > 8) return null;
        const PC = DC.readBits(3),
          AC = DC.readBits(3);
        0 !== (1 & AC) && 1 !== AC && DC.skipBits(2), 0 !== (4 & AC) && DC.skipBits(2), 2 === AC && DC.skipBits(2);
        return {
          fscod: lC,
          bsid: aC,
          bsmod: PC,
          acmod: AC,
          lfeon: DC.readBits(1),
          bitRateCode: Math.floor(oC / 2)
        }
      },
      pC = new Uint8Array([5, 4, 65, 67, 45, 51]),
      CD = new Uint8Array([5, 4, 69, 65, 67, 51]),
      DD = [1, 2, 3, 6],
      lD = CC => {
        if (CC.length < 6) return null;
        if (11 !== CC[0] || 119 !== CC[1]) return null;
        const DC = new bC.b(CC);
        DC.skipBits(16);
        const lC = DC.readBits(2);
        if (DC.skipBits(3), 0 !== lC && 2 !== lC) return null;
        const oC = DC.readBits(11),
          aC = DC.readBits(2);
        let PC, LC = 0;
        3 === aC ? (LC = DC.readBits(2), PC = 3) : PC = DC.readBits(2);
        const vC = DC.readBits(3),
          cC = DC.readBits(1),
          hC = DC.readBits(5);
        if (hC < 11 || hC > 16) return null;
        const kC = DD[PC];
        let QC;
        QC = aC < 3 ? AC[aC] / 1e3 : KC[LC] / 1e3;
        return {
          dataRate: Math.round((oC + 1) * QC / (16 * kC)),
          substreams: [{
            fscod: aC,
            fscod2: LC,
            bsid: hC,
            bsmod: 0,
            acmod: vC,
            lfeon: cC,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      oD = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      aD = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      PD = [16, 16, 20, 20, 0, 24, 24, 0],
      AD = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      KD = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      LD = [32e3, 44100, 48e3, 0],
      vD = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      bD = [512, 1024, 2048, 4096],
      cD = CC => {
        const DC = hD(CC),
          lC = (0, aC.qd)(CC);
        let oC = DC ? 4 * Math.ceil(DC.frameSize / 4) : 0,
          PC = null;
        for (; oC + 4 <= CC.length && 1683496997 === lC.getUint32(oC);) {
          const DC = kD(CC.subarray(oC));
          if (!DC) break;
          PC ??= DC, oC += DC.frameSize
        }
        if (DC) return {
          frameSize: PC ? oC : DC.frameSize,
          sampleRate: DC.sampleRate,
          numberOfChannels: DC.numberOfChannels,
          sampleCount: DC.sampleCount,
          channelLayout: DC.channelLayout,
          pcmResolution: DC.pcmResolution,
          bitRate: DC.bitRate,
          core: DC,
          hasExtensions: null !== PC
        };
        if (!PC?.asset) return null;
        const {
          asset: AC
        } = PC;
        return {
          frameSize: oC,
          sampleRate: AC.sampleRate,
          numberOfChannels: AC.numberOfChannels,
          sampleCount: AC.sampleCount,
          channelLayout: AC.channelLayout,
          pcmResolution: AC.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      hD = CC => {
        if (CC.length < 18) return null;
        if (127 !== CC[0] || 254 !== CC[1] || 128 !== CC[2] || 1 !== CC[3]) return null;
        const DC = new bC.b(CC);
        if (DC.skipBits(32), DC.skipBits(1), 31 !== DC.readBits(5)) return null;
        const lC = DC.readBits(1),
          oC = DC.readBits(7) + 1;
        if (oC % 8 !== 0) return null;
        const aC = DC.readBits(14) + 1;
        if (aC < 96) return null;
        const PC = DC.readBits(6);
        if (PC >= AD.length) return null;
        const AC = oD[DC.readBits(4)];
        if (0 === AC) return null;
        const KC = aD[DC.readBits(5)];
        if (0 !== DC.readBits(1)) return null;
        DC.skipBits(4), DC.skipBits(5);
        const LC = DC.readBits(2);
        if (3 === LC) return null;
        DC.skipBits(1), lC && DC.skipBits(16), DC.skipBits(7);
        const vC = PD[DC.readBits(3)];
        if (0 === vC) return null;
        const cC = 0 !== LC;
        return {
          frameSize: aC,
          sampleRate: AC,
          numberOfChannels: AD[PC] + (cC ? 1 : 0),
          sampleCount: 32 * oC,
          channelLayout: KD[PC] | (cC ? 8 : 0),
          amode: PC,
          lfePresent: cC,
          bitRate: KC,
          pcmResolution: vC
        }
      },
      kD = CC => {
        if (CC.length < 10) return null;
        if (100 !== CC[0] || 88 !== CC[1] || 32 !== CC[2] || 37 !== CC[3]) return null;
        const DC = new bC.b(CC);
        DC.skipBits(32), DC.skipBits(8);
        const lC = DC.readBits(2),
          oC = DC.readBits(1),
          PC = 8 + 4 * oC,
          AC = 16 + 4 * oC;
        DC.skipBits(PC);
        const KC = DC.readBits(AC) + 1,
          LC = {
            frameSize: KC,
            asset: null
          };
        if (!DC.readBits(1)) return LC;
        const vC = LD[DC.readBits(2)],
          cC = 512 * (DC.readBits(3) + 1);
        DC.readBits(1) && DC.skipBits(36);
        const hC = DC.readBits(3) + 1,
          kC = DC.readBits(3) + 1,
          QC = [];
        for (let aC = 0; aC < hC; aC++) QC.push(DC.readBits(lC + 1));
        for (const bC of QC) DC.skipBits(8 * (0, aC.Ac)(bC));
        if (DC.readBits(1)) {
          DC.skipBits(2);
          const CC = DC.readBits(2) + 1 << 2,
            lC = DC.readBits(2) + 1;
          DC.skipBits(lC * CC)
        }
        for (let aC = 0; aC < kC; aC++) DC.skipBits(AC);
        DC.skipBits(9), DC.skipBits(3), DC.readBits(1) && DC.skipBits(4), DC.readBits(1) && DC.skipBits(24), DC.readBits(1) && DC.skipBits(8 * (DC.readBits(10) + 1));
        const rC = DC.readBits(5) + 1,
          yC = vD[DC.readBits(4)],
          iC = DC.readBits(8) + 1;
        let XC = 0;
        if (DC.readBits(1) && (iC > 2 && DC.skipBits(1), iC > 6 && DC.skipBits(1), DC.readBits(1))) {
          const CC = DC.readBits(2) + 1 << 2;
          XC = DC.readBits(CC)
        }
        return 0 === vC || DC.getBitsLeft() < 0 ? LC : {
          frameSize: KC,
          asset: {
            sampleRate: yC,
            numberOfChannels: iC,
            sampleCount: Math.round(cC * yC / vC),
            channelLayout: XC,
            pcmResolution: rC
          }
        }
      },
      QD = CC => {
        const DC = new Uint8Array(20),
          lC = (0, aC.qd)(DC);
        lC.setUint32(0, CC.sampleRate), lC.setUint32(4, CC.bitRate), lC.setUint32(8, CC.bitRate), DC[12] = CC.pcmResolution;
        const oC = CC.core && !CC.hasExtensions ? 1 : 0,
          PC = new bC.b(DC);
        return PC.seekToByte(13), PC.writeBits(2, Math.max(bD.indexOf(CC.sampleCount), 0)), PC.writeBits(5, oC), PC.writeBits(1, CC.core?.lfePresent ? 1 : 0), PC.writeBits(6, CC.core?.amode ?? 0), PC.writeBits(14, CC.core ? CC.core.frameSize - 1 : 0), PC.writeBits(1, 0), PC.writeBits(3, 0), PC.writeBits(16, CC.channelLayout), PC.writeBits(1, 0), PC.writeBits(1, 0), PC.writeBits(1, 0), PC.writeBits(5, 0), DC
      }
  },
  42106: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => wC,
      D: () => RC,
      H: () => nC,
      I: () => xC,
      L: () => EC,
      P: () => ZC,
      Q: () => sC,
      T: () => BC,
      W: () => SC,
      _: () => tC,
      bb: () => FC,
      c: () => LC,
      db: () => eC,
      g: () => bC,
      h: () => KC,
      l: () => uC,
      p: () => AC,
      r: () => vC,
      u: () => PC,
      y: () => hC
    });
    var oC = lC(42115),
      aC = lC(42078);
    const PC = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      AC = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      KC = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      LC = [...KC, ...AC],
      vC = ["webvtt"],
      bC = [{
        maxMacroblocks: 99,
        maxBitrate: 64e3,
        maxDpbMbs: 396,
        level: 10
      }, {
        maxMacroblocks: 396,
        maxBitrate: 192e3,
        maxDpbMbs: 900,
        level: 11
      }, {
        maxMacroblocks: 396,
        maxBitrate: 384e3,
        maxDpbMbs: 2376,
        level: 12
      }, {
        maxMacroblocks: 396,
        maxBitrate: 768e3,
        maxDpbMbs: 2376,
        level: 13
      }, {
        maxMacroblocks: 396,
        maxBitrate: 2e6,
        maxDpbMbs: 2376,
        level: 20
      }, {
        maxMacroblocks: 792,
        maxBitrate: 4e6,
        maxDpbMbs: 4752,
        level: 21
      }, {
        maxMacroblocks: 1620,
        maxBitrate: 4e6,
        maxDpbMbs: 8100,
        level: 22
      }, {
        maxMacroblocks: 1620,
        maxBitrate: 1e7,
        maxDpbMbs: 8100,
        level: 30
      }, {
        maxMacroblocks: 3600,
        maxBitrate: 14e6,
        maxDpbMbs: 18e3,
        level: 31
      }, {
        maxMacroblocks: 5120,
        maxBitrate: 2e7,
        maxDpbMbs: 20480,
        level: 32
      }, {
        maxMacroblocks: 8192,
        maxBitrate: 2e7,
        maxDpbMbs: 32768,
        level: 40
      }, {
        maxMacroblocks: 8192,
        maxBitrate: 5e7,
        maxDpbMbs: 32768,
        level: 41
      }, {
        maxMacroblocks: 8704,
        maxBitrate: 5e7,
        maxDpbMbs: 34816,
        level: 42
      }, {
        maxMacroblocks: 22080,
        maxBitrate: 135e6,
        maxDpbMbs: 110400,
        level: 50
      }, {
        maxMacroblocks: 36864,
        maxBitrate: 24e7,
        maxDpbMbs: 184320,
        level: 51
      }, {
        maxMacroblocks: 36864,
        maxBitrate: 24e7,
        maxDpbMbs: 184320,
        level: 52
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 24e7,
        maxDpbMbs: 696320,
        level: 60
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 48e7,
        maxDpbMbs: 696320,
        level: 61
      }, {
        maxMacroblocks: 139264,
        maxBitrate: 8e8,
        maxDpbMbs: 696320,
        level: 62
      }],
      cC = [{
        maxPictureSize: 36864,
        maxBitrate: 128e3,
        tier: "L",
        level: 30
      }, {
        maxPictureSize: 122880,
        maxBitrate: 15e5,
        tier: "L",
        level: 60
      }, {
        maxPictureSize: 245760,
        maxBitrate: 3e6,
        tier: "L",
        level: 63
      }, {
        maxPictureSize: 552960,
        maxBitrate: 6e6,
        tier: "L",
        level: 90
      }, {
        maxPictureSize: 983040,
        maxBitrate: 1e7,
        tier: "L",
        level: 93
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 12e6,
        tier: "L",
        level: 120
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 3e7,
        tier: "H",
        level: 120
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 2e7,
        tier: "L",
        level: 123
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 5e7,
        tier: "H",
        level: 123
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 25e6,
        tier: "L",
        level: 150
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 1e8,
        tier: "H",
        level: 150
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 4e7,
        tier: "L",
        level: 153
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 16e7,
        tier: "H",
        level: 153
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        tier: "L",
        level: 156
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 24e7,
        tier: "H",
        level: 156
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "L",
        level: 180
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 180
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 12e7,
        tier: "L",
        level: 183
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        tier: "H",
        level: 183
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "L",
        level: 186
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 186
      }],
      hC = [{
        maxPictureSize: 36864,
        maxBitrate: 2e5,
        level: 10
      }, {
        maxPictureSize: 73728,
        maxBitrate: 8e5,
        level: 11
      }, {
        maxPictureSize: 122880,
        maxBitrate: 18e5,
        level: 20
      }, {
        maxPictureSize: 245760,
        maxBitrate: 36e5,
        level: 21
      }, {
        maxPictureSize: 552960,
        maxBitrate: 72e5,
        level: 30
      }, {
        maxPictureSize: 983040,
        maxBitrate: 12e6,
        level: 31
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 18e6,
        level: 40
      }, {
        maxPictureSize: 2228224,
        maxBitrate: 3e7,
        level: 41
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        level: 50
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 12e7,
        level: 51
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 18e7,
        level: 52
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 18e7,
        level: 60
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        level: 61
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        level: 62
      }],
      kC = [{
        maxPictureSize: 147456,
        maxBitrate: 15e5,
        tier: "M",
        level: 0
      }, {
        maxPictureSize: 278784,
        maxBitrate: 3e6,
        tier: "M",
        level: 1
      }, {
        maxPictureSize: 665856,
        maxBitrate: 6e6,
        tier: "M",
        level: 4
      }, {
        maxPictureSize: 1065024,
        maxBitrate: 1e7,
        tier: "M",
        level: 5
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 12e6,
        tier: "M",
        level: 8
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 3e7,
        tier: "H",
        level: 8
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 2e7,
        tier: "M",
        level: 9
      }, {
        maxPictureSize: 2359296,
        maxBitrate: 5e7,
        tier: "H",
        level: 9
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 3e7,
        tier: "M",
        level: 12
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 1e8,
        tier: "H",
        level: 12
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 4e7,
        tier: "M",
        level: 13
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 16e7,
        tier: "H",
        level: 13
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 6e7,
        tier: "M",
        level: 14
      }, {
        maxPictureSize: 8912896,
        maxBitrate: 24e7,
        tier: "H",
        level: 14
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "M",
        level: 15
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 15
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 6e7,
        tier: "M",
        level: 16
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 24e7,
        tier: "H",
        level: 16
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 1e8,
        tier: "M",
        level: 17
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 48e7,
        tier: "H",
        level: 17
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 16e7,
        tier: "M",
        level: 18
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 18
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 16e7,
        tier: "M",
        level: 19
      }, {
        maxPictureSize: 35651584,
        maxBitrate: 8e8,
        tier: "H",
        level: 19
      }],
      QC = ".01.01.01.01.00",
      rC = ".0.110.01.01.01.0",
      yC = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      iC = ["dtsc", "dtsh", "dtsl", "dtse"],
      XC = [{
        fourCc: "apco",
        bitrate: 45e6,
        alpha: !1
      }, {
        fourCc: "apcs",
        bitrate: 102e6,
        alpha: !1
      }, {
        fourCc: "apcn",
        bitrate: 147e6,
        alpha: !1
      }, {
        fourCc: "apch",
        bitrate: 22e7,
        alpha: !1
      }, {
        fourCc: "ap4h",
        bitrate: 33e7,
        alpha: !0
      }, {
        fourCc: "ap4x",
        bitrate: 5e8,
        alpha: !0
      }],
      RC = (CC, DC, lC, oC, PC) => {
        if ("avc" === CC) {
          const CC = 100,
            PC = Math.ceil(DC / 16) * Math.ceil(lC / 16),
            AC = bC.find((CC => PC <= CC.maxMacroblocks && oC <= CC.maxBitrate)) ?? (0, aC.lc)(bC),
            KC = AC ? AC.level : 0;
          return `avc1.${CC.toString(16).padStart(2,"0")}${"00"}${KC.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === CC) {
          const CC = "",
            PC = 1,
            AC = "6",
            KC = DC * lC,
            LC = cC.find((CC => KC <= CC.maxPictureSize && oC <= CC.maxBitrate)) ?? (0, aC.lc)(cC),
            vC = "B0";
          return `hev1.${CC}${PC}.${AC}.${LC.tier}${LC.level}.${vC}`
        }
        if ("vp8" === CC) return "vp8";
        if ("vp9" === CC) {
          const CC = DC * lC,
            PC = "08";
          return `vp09.${"00"}.${(hC.find((DC=>CC<=DC.maxPictureSize&&oC<=DC.maxBitrate))??(0,aC.lc)(hC)).level.toString().padStart(2,"0")}.${PC}`
        }
        if ("av1" === CC) {
          const CC = 0,
            PC = DC * lC,
            AC = kC.find((CC => PC <= CC.maxPictureSize && oC <= CC.maxBitrate)) ?? (0, aC.lc)(kC),
            KC = "08";
          return `av01.${CC}.${AC.level.toString().padStart(2,"0")}${AC.tier}.${KC}`
        }
        if ("prores" === CC) {
          const CC = 2073600,
            aC = Math.pow(DC * lC / CC, .95),
            AC = XC.filter((CC => CC.alpha === PC));
          let KC = AC[0].fourCc,
            LC = 1 / 0;
          for (const {
              fourCc: DC,
              bitrate: lC
            }
            of AC) {
            const CC = Math.abs(lC * aC - oC);
            CC < LC && (LC = CC, KC = DC)
          }
          return KC
        }
        throw (0, aC.K)(CC), new TypeError(`Unhandled codec '${String(CC)}'.`)
      },
      EC = CC => {
        const DC = CC.split(".");
        return [1, 1, Number(DC[1]), 2, 1, Number(DC[2]), 3, 1, Number(DC[3]), 4, 1, DC[4] ? Number(DC[4]) : 1]
      },
      xC = CC => {
        const DC = CC.split("."),
          lC = Number(DC[1]),
          oC = DC[2],
          aC = (lC << 5) + Number(oC.slice(0, -1)),
          PC = "H" === oC.slice(-1) ? 1 : 0,
          AC = Number(DC[3]);
        return [129, aC, (PC << 7) + ((8 === AC ? 0 : 1) << 6) + ((12 === AC ? 1 : 0) << 5) + ((DC[4] ? Number(DC[4]) : 0) << 4) + ((DC[5] ? Number(DC[5][0]) : 1) << 3) + ((DC[5] ? Number(DC[5][1]) : 1) << 2) + (DC[5] ? Number(DC[5][2]) : 0), 0]
      },
      nC = CC => {
        const {
          codec: DC,
          codecDescription: lC,
          colorSpace: PC,
          avcCodecInfo: AC,
          hevcCodecInfo: KC,
          vp9CodecInfo: LC,
          av1CodecInfo: vC,
          proresFormat: bC
        } = CC;
        if ("avc" === DC) {
          if ((0, aC.O)(null !== CC.avcType), AC) {
            const DC = new Uint8Array([AC.avcProfileIndication, AC.profileCompatibility, AC.avcLevelIndication]);
            return `avc${CC.avcType}.${(0,aC.W)(DC)}`
          }
          if (!lC || lC.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${CC.avcType}.${(0,aC.W)(lC.subarray(1,4))}`
        }
        if ("hevc" === DC) {
          let CC, DC, oC, PC, AC, LC;
          if (KC) CC = KC.generalProfileSpace, DC = KC.generalProfileIdc, oC = (0, aC.Mc)(KC.generalProfileCompatibilityFlags), PC = KC.generalTierFlag, AC = KC.generalLevelIdc, LC = [...KC.generalConstraintIndicatorFlags];
          else {
            if (!lC || lC.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const KC = (0, aC.qd)(lC),
              vC = KC.getUint8(1);
            CC = vC >> 6 & 3, DC = 31 & vC, oC = (0, aC.Mc)(KC.getUint32(2)), PC = vC >> 5 & 1, AC = KC.getUint8(12), LC = [];
            for (let CC = 0; CC < 6; CC++) LC.push(KC.getUint8(6 + CC))
          }
          let vC = "hev1.";
          for (vC += ["", "A", "B", "C"][CC] + DC, vC += ".", vC += oC.toString(16).toUpperCase(), vC += ".", vC += 0 === PC ? "L" : "H", vC += AC; LC.length > 0 && 0 === LC[LC.length - 1];) LC.pop();
          return LC.length > 0 && (vC += ".", vC += LC.map((CC => CC.toString(16).toUpperCase())).join(".")), vC
        }
        if ("vp8" === DC) return "vp8";
        if ("vp9" === DC) {
          if (!LC) {
            const DC = CC.width * CC.height;
            let lC = (0, aC.lc)(hC).level;
            for (const CC of hC)
              if (DC <= CC.maxPictureSize) {
                lC = CC.level;
                break
              } return `vp09.00.${lC.toString().padStart(2,"0")}.08`
          }
          let DC = `vp09.${LC.profile.toString().padStart(2,"0")}.${LC.level.toString().padStart(2,"0")}.${LC.bitDepth.toString().padStart(2,"0")}.${LC.chromaSubsampling.toString().padStart(2,"0")}`;
          return DC += `.${LC.colourPrimaries.toString().padStart(2,"0")}.${LC.transferCharacteristics.toString().padStart(2,"0")}.${LC.matrixCoefficients.toString().padStart(2,"0")}.${LC.videoFullRangeFlag.toString().padStart(2,"0")}`, DC.endsWith(QC) && (DC = DC.slice(0, -15)), DC
        }
        if ("av1" === DC) {
          if (!vC) {
            const DC = CC.width * CC.height;
            let lC = (0, aC.lc)(hC).level;
            for (const CC of hC)
              if (DC <= CC.maxPictureSize) {
                lC = CC.level;
                break
              } return `av01.0.${lC.toString().padStart(2,"0")}M.08`
          }
          const DC = vC.profile,
            lC = vC.level.toString().padStart(2, "0"),
            AC = vC.tier ? "H" : "M",
            KC = vC.bitDepth.toString().padStart(2, "0"),
            LC = vC.monochrome ? "1" : "0",
            bC = 100 * vC.chromaSubsamplingX + 10 * vC.chromaSubsamplingY + 1 * (vC.chromaSubsamplingX && vC.chromaSubsamplingY ? vC.chromaSamplePosition : 0);
          let cC, kC, QC, yC;
          (0, oC.s)(vC) ? (cC = vC.colourPrimaries, kC = vC.transferCharacteristics, QC = vC.matrixCoefficients, yC = vC.videoFullRangeFlag) : (cC = PC?.primaries ? aC.f[PC.primaries] : 1, kC = PC?.transfer ? aC.y[PC.transfer] : 1, QC = PC?.matrix ? aC.r[PC.matrix] : 1, yC = PC?.fullRange ? 1 : 0);
          let iC = `av01.${DC}.${lC}${AC}.${KC}`;
          return iC += `.${LC}.${bC.toString().padStart(3,"0")}`, iC += `.${cC.toString().padStart(2,"0")}`, iC += `.${kC.toString().padStart(2,"0")}`, iC += `.${QC.toString().padStart(2,"0")}`, iC += `.${yC}`, iC.endsWith(rC) && (iC = iC.slice(0, -17)), iC
        }
        if ("prores" === DC) return bC ?? "apch";
        throw null !== DC && (0, aC.K)(DC), new TypeError(`Unhandled codec '${DC}'.`)
      },
      wC = (CC, DC, lC) => {
        if ("aac" === CC) return DC >= 2 && lC <= 24e3 ? "mp4a.40.29" : lC <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === CC) return "mp3";
        if ("opus" === CC) return "opus";
        if ("vorbis" === CC) return "vorbis";
        if ("flac" === CC) return "flac";
        if ("ac3" === CC) return "ac-3";
        if ("eac3" === CC) return "ec-3";
        if ("dts" === CC) return "dtsc";
        if (AC.includes(CC)) return CC;
        throw new TypeError(`Unhandled codec '${CC}'.`)
      },
      uC = 48e3,
      jC = /^pcm-([usf])(\d+)(be)?$/,
      SC = CC => {
        if ((0, aC.O)(AC.includes(CC)), "ulaw" === CC) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === CC) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const DC = jC.exec(CC);
        let lC;
        (0, aC.O)(DC), lC = "u" === DC[1] ? "unsigned" : "s" === DC[1] ? "signed" : "float";
        return {
          dataType: lC,
          sampleSize: Number(DC[2]) / 8,
          littleEndian: "be" !== DC[3],
          silentValue: "pcm-u8" === CC ? 128 : 0
        }
      },
      BC = CC => CC.startsWith("avc1") || CC.startsWith("avc3") ? "avc" : CC.startsWith("hev1") || CC.startsWith("hvc1") ? "hevc" : "vp8" === CC ? "vp8" : CC.startsWith("vp09") ? "vp9" : CC.startsWith("av01") ? "av1" : yC.includes(CC) ? "prores" : "mp3" === CC || "mp4a.69" === CC || "mp4a.6B" === CC || "mp4a.6b" === CC || "mp4a.40.34" === CC ? "mp3" : CC.startsWith("mp4a.40.") || "mp4a.67" === CC ? "aac" : "opus" === CC || "Opus" === CC ? "opus" : "vorbis" === CC ? "vorbis" : "flac" === CC ? "flac" : "ac-3" === CC || "ac3" === CC ? "ac3" : "ec-3" === CC || "eac3" === CC ? "eac3" : iC.includes(CC) ? "dts" : "ulaw" === CC ? "ulaw" : "alaw" === CC ? "alaw" : jC.test(CC) ? CC : "webvtt" === CC ? "webvtt" : null,
      sC = CC => "avc" === CC ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === CC ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      ZC = CC => "aac" === CC ? {
        aac: {
          format: "aac"
        }
      } : "opus" === CC ? {
        opus: {
          format: "opus"
        }
      } : {},
      UC = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...yC],
      TC = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      dC = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      MC = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      IC = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      eC = (CC, DC) => {
        if (!CC) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof CC) throw new TypeError("Video chunk metadata must be an object.");
        if (!CC.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof CC.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof CC.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!UC.some((DC => CC.decoderConfig.codec.startsWith(DC)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(CC.decoderConfig.codedWidth) || CC.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(CC.decoderConfig.codedHeight) || CC.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== CC.decoderConfig.displayAspectWidth && (!Number.isInteger(CC.decoderConfig.displayAspectWidth) || CC.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== CC.decoderConfig.displayAspectHeight && (!Number.isInteger(CC.decoderConfig.displayAspectHeight) || CC.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== CC.decoderConfig.displayAspectWidth !== (void 0 !== CC.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== CC.decoderConfig.description && !(0, aC.Eb)(CC.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== CC.decoderConfig.colorSpace) {
          const {
            colorSpace: DC
          } = CC.decoderConfig;
          if ("object" !== typeof DC) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const lC = Object.keys(aC.f);
          if (null != DC.primaries && !lC.includes(DC.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${lC.join(", ")}.`);
          const oC = Object.keys(aC.y);
          if (null != DC.transfer && !oC.includes(DC.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${oC.join(", ")}.`);
          const PC = Object.keys(aC.r);
          if (null != DC.matrix && !PC.includes(DC.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${PC.join(", ")}.`);
          if (null != DC.fullRange && "boolean" !== typeof DC.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (CC.decoderConfig.codec.startsWith("avc1") || CC.decoderConfig.codec.startsWith("avc3")) {
          if (!TC.test(CC.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (CC.decoderConfig.codec.startsWith("hev1") || CC.decoderConfig.codec.startsWith("hvc1")) {
          if (!dC.test(CC.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (CC.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== CC.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (CC.decoderConfig.codec.startsWith("vp09")) {
          if (!MC.test(CC.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (CC.decoderConfig.codec.startsWith("av01")) {
          if (!IC.test(CC.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (yC.some((DC => CC.decoderConfig.codec.startsWith(DC))) && !yC.some((DC => CC.decoderConfig.codec === DC))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${yC.join(", ")}.`);
        if (null !== DC && BC(CC.decoderConfig.codec) !== DC) throw new TypeError(`Video chunk metadata decoder configuration codec string '${CC.decoderConfig.codec}' does not fit to the track codec '${DC}'.`)
      },
      qC = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      tC = (CC, DC) => {
        if (!CC) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof CC) throw new TypeError("Audio chunk metadata must be an object.");
        if (!CC.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof CC.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof CC.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!qC.some((DC => CC.decoderConfig.codec.startsWith(DC)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(CC.decoderConfig.sampleRate) || CC.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(CC.decoderConfig.numberOfChannels) || CC.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== CC.decoderConfig.description && !(0, aC.Eb)(CC.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (CC.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== CC.decoderConfig.codec && "mp4a.6B" !== CC.decoderConfig.codec && "mp4a.6b" !== CC.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(CC.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (CC.decoderConfig.codec.startsWith("mp3") || CC.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== CC.decoderConfig.codec && "mp4a.69" !== CC.decoderConfig.codec && "mp4a.6B" !== CC.decoderConfig.codec && "mp4a.6b" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (CC.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (CC.decoderConfig.description && CC.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (CC.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!CC.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (CC.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const DC = 42;
          if (!CC.decoderConfig.description || CC.decoderConfig.description.byteLength < DC) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (CC.decoderConfig.codec.startsWith("ac-3") || CC.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (CC.decoderConfig.codec.startsWith("ec-3") || CC.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== CC.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (CC.decoderConfig.codec.startsWith("dts")) {
          if (!iC.includes(CC.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${iC.join(", ")}.`)
        } else if ((CC.decoderConfig.codec.startsWith("pcm") || CC.decoderConfig.codec.startsWith("ulaw") || CC.decoderConfig.codec.startsWith("alaw")) && !AC.includes(CC.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${AC.join(", ")}).`);
        if (null !== DC && BC(CC.decoderConfig.codec) !== DC) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${CC.decoderConfig.codec}' does not fit to the track codec '${DC}'.`)
      },
      FC = CC => {
        if (!CC) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof CC) throw new TypeError("Subtitle metadata must be an object.");
        if (!CC.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof CC.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof CC.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42160: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => hC,
      f: () => cC,
      j: () => iC,
      n: () => LC,
      r: () => XC,
      t: () => vC,
      x: () => AC
    });
    var oC = lC(42106),
      aC = lC(42078),
      PC = lC(42169);
    new Map, new Map;
    const AC = CC => {
        if (!CC || "object" !== typeof CC) throw new TypeError("Encoding config must be an object.");
        if (!oC.u.includes(CC.codec)) throw new TypeError(`Invalid video codec '${CC.codec}'. Must be one of: ${oC.u.join(", ")}.`);
        const DC = CC.bitrate;
        if (void 0 === CC.quality && void 0 === DC) throw new TypeError("config.quality must be provided.");
        if (void 0 !== CC.quality && void 0 !== DC) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== CC.quality && !(CC.quality instanceof hC)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== DC && !(DC instanceof hC) && (!Number.isInteger(DC) || DC <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== CC.keyFrameInterval && (!Number.isFinite(CC.keyFrameInterval) || CC.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== CC.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(CC.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== CC.transform) {
          if ("object" !== typeof CC.transform || !CC.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== CC.transform.width && (!Number.isInteger(CC.transform.width) || CC.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== CC.transform.height && (!Number.isInteger(CC.transform.height) || CC.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== CC.transform.fit && !["fill", "contain", "cover"].includes(CC.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== CC.transform.width && void 0 !== CC.transform.height && void 0 === CC.transform.fit && !["fill", "contain", "cover"].includes(CC.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== CC.transform.fit && ["fill", "contain", "cover"].includes(CC.sizeChangeBehavior) && CC.transform.fit !== CC.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== CC.transform.rotate && ![0, 90, 180, 270].includes(CC.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== CC.transform.flip && "boolean" !== typeof CC.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== CC.transform.crop && (0, PC.m)(CC.transform.crop, "config.transform."), void 0 !== CC.transform.process && "function" !== typeof CC.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== CC.transform.frameRate && (!Number.isFinite(CC.transform.frameRate) || CC.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== CC.transform.force && "boolean" !== typeof CC.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== CC.onEncodedPacket && "function" !== typeof CC.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== CC.onEncoderConfig && "function" !== typeof CC.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== CC.onEncodedSample && "function" !== typeof CC.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        KC(CC.codec, CC)
      },
      KC = (CC, DC) => {
        if (!DC || "object" !== typeof DC) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== DC.alpha && !["discard", "keep"].includes(DC.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const lC = DC.bitrateMode;
        if (void 0 !== lC && !["constant", "variable"].includes(lC)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== DC.latencyMode && !["quality", "realtime"].includes(DC.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== DC.fullCodecString && "string" !== typeof DC.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== DC.fullCodecString && (0, oC.T)(DC.fullCodecString) !== CC) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${CC}).`);
        if (void 0 !== DC.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(DC.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== DC.scalabilityMode && "string" !== typeof DC.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== DC.contentHint && "string" !== typeof DC.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      LC = CC => {
        const DC = CC.bitrateMode,
          lC = CC.quality._toVideoRateControl(CC.codec, CC.width, CC.height, DC),
          PC = (DC, lC, aC) => ({
            codec: CC.fullCodecString ?? (0, oC.D)(CC.codec, CC.width, CC.height, aC, "keep" === CC.alpha),
            width: CC.width,
            height: CC.height,
            displayWidth: CC.squarePixelWidth,
            displayHeight: CC.squarePixelHeight,
            bitrate: DC,
            bitrateMode: lC,
            alpha: CC.alpha ?? "discard",
            framerate: CC.framerate,
            latencyMode: CC.latencyMode,
            hardwareAcceleration: CC.hardwareAcceleration,
            scalabilityMode: CC.scalabilityMode,
            contentHint: CC.contentHint,
            ...(0, oC.Q)(CC.codec)
          }),
          AC = [];
        return null !== lC.quantizer && AC.push({
          config: PC(void 0, "quantizer", lC.bitrate),
          quantizer: lC.quantizer
        }), "quantizer" !== lC.bitrateMode && AC.push({
          config: PC(lC.bitrate, lC.bitrateMode, lC.bitrate),
          quantizer: null
        }), (0, aC.O)(AC.length > 0), AC
      },
      vC = CC => {
        if (!CC || "object" !== typeof CC) throw new TypeError("Encoding config must be an object.");
        if (!oC.c.includes(CC.codec)) throw new TypeError(`Invalid audio codec '${CC.codec}'. Must be one of: ${oC.c.join(", ")}.`);
        const DC = CC.bitrate;
        if (void 0 === CC.quality && void 0 === DC && !oC.p.includes(CC.codec) && "flac" !== CC.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== CC.quality && void 0 !== DC) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== CC.quality && !(CC.quality instanceof hC)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== DC && !(DC instanceof hC) && (!Number.isInteger(DC) || DC <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== CC.transform) {
          if ("object" !== typeof CC.transform || !CC.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== CC.transform.numberOfChannels && (!Number.isInteger(CC.transform.numberOfChannels) || CC.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== CC.transform.sampleRate && (!Number.isInteger(CC.transform.sampleRate) || CC.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== CC.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(CC.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== CC.transform.process && "function" !== typeof CC.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== CC.onEncodedPacket && "function" !== typeof CC.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== CC.onEncoderConfig && "function" !== typeof CC.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== CC.onEncodedSample && "function" !== typeof CC.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        bC(CC.codec, CC)
      },
      bC = (CC, DC) => {
        if (!DC || "object" !== typeof DC) throw new TypeError("Encoding options must be an object.");
        const lC = DC.bitrateMode;
        if (void 0 !== lC && !["constant", "variable"].includes(lC)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== DC.fullCodecString && "string" !== typeof DC.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== DC.fullCodecString && (0, oC.T)(DC.fullCodecString) !== CC) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${CC}).`)
      },
      cC = CC => {
        const DC = CC.bitrateMode;
        return {
          codec: CC.fullCodecString ?? (0, oC.B)(CC.codec, CC.numberOfChannels, CC.sampleRate),
          numberOfChannels: CC.numberOfChannels,
          sampleRate: CC.sampleRate,
          bitrate: CC.quality?._toAudioBitrate(CC.codec),
          bitrateMode: CC.quality?._bitrateMode ?? DC,
          ...(0, oC.P)(CC.codec)
        }
      };
    class hC {
      constructor(CC) {
        if ("number" !== typeof CC && "string" !== typeof CC || (CC = {
            quality: CC
          }), !CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (void 0 !== CC.bitrateMode && !["constant", "variable"].includes(CC.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in CC) {
          if ("string" === typeof CC.quality ? !(CC.quality in kC) : "number" !== typeof CC.quality || Number.isNaN(CC.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== CC.preferBitrate && "boolean" !== typeof CC.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in CC || "quantizer" in CC) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof CC.quality ? kC[CC.quality] : CC.quality, this._preferBitrate = CC.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== CC.bitrate && (!Number.isInteger(CC.bitrate) || CC.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== CC.quantizer && (!Number.isInteger(CC.quantizer) || CC.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === CC.bitrate && void 0 === CC.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in CC) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = CC.bitrate, this._quantizer = CC.quantizer
        }
        this._bitrateMode = CC.bitrateMode
      }
      _toVideoRateControl(CC, DC, lC, oC) {
        const PC = QC[CC];
        let AC, KC = null,
          LC = this._bitrateMode ?? oC ?? "variable";
        if (void 0 !== this._quantizer) {
          if (PC)
            if (this._quantizer < PC.min || this._quantizer > PC.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${CC}'; must be between ${PC.min} and ${PC.max}.`)
            } else KC = this._quantizer, void 0 === this._bitrate && (LC = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${CC}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && PC && !this._preferBitrate && ((0, aC.O)(void 0 !== this._quality), KC = (0, aC.bb)(Math.round((0, aC.mc)(PC.worst, PC.best, this._quality)), PC.min, PC.max));
        if (void 0 !== this._bitrate) AC = this._bitrate;
        else {
          let oC = this._quality;
          void 0 === oC && ((0, aC.O)(null !== KC && PC), oC = (0, aC.bb)((KC - PC.worst) / (PC.best - PC.worst), 0, 1)), AC = yC(CC, DC, lC, rC(oC))
        }
        return {
          quantizer: KC,
          bitrate: AC,
          bitrateMode: LC
        }
      }
      _toVideoBitrate(CC, DC, lC) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, aC.O)(void 0 !== this._quality), yC(CC, DC, lC, rC(this._quality)))
      }
      _toAudioBitrate(CC) {
        if (oC.p.includes(CC) || "flac" === CC) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const DC = rC(this._quality),
          lC = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [CC];
        if (!lC) throw new Error(`Unhandled codec: ${CC}`);
        let aC = lC * DC;
        if ("aac" === CC) {
          aC = [96e3, 128e3, 16e4, 192e3].reduce(((CC, DC) => Math.abs(DC - aC) < Math.abs(CC - aC) ? DC : CC))
        } else if ("opus" === CC || "vorbis" === CC) aC = Math.max(6e3, aC);
        else if ("mp3" === CC) {
          aC = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((CC, DC) => Math.abs(DC - aC) < Math.abs(CC - aC) ? DC : CC))
        }
        return 1e3 * Math.round(aC / 1e3)
      }
    }
    const kC = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      QC = {
        avc: {
          min: 0,
          max: 51,
          worst: 41,
          best: 16
        },
        hevc: {
          min: 0,
          max: 51,
          worst: 41,
          best: 16
        },
        vp9: {
          min: 0,
          max: 63,
          worst: 52,
          best: 20
        },
        av1: {
          min: 0,
          max: 255,
          worst: 208,
          best: 80
        }
      },
      rC = CC => .3 * Math.exp(2.5538 * CC),
      yC = (CC, DC, lC, oC) => {
        const aC = DC * lC,
          PC = 3e6,
          AC = PC * Math.pow(aC / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [CC] * oC;
        return 1e3 * Math.ceil(AC / 1e3)
      },
      iC = (CC, DC) => "avc" === CC ? {
        avc: {
          quantizer: DC
        }
      } : "hevc" === CC ? {
        hevc: {
          quantizer: DC
        }
      } : "vp9" === CC ? {
        vp9: {
          quantizer: DC
        }
      } : "av1" === CC ? {
        av1: {
          quantizer: DC
        }
      } : void(0, aC.O)(!1),
      XC = (CC, DC) => void 0 !== CC ? CC : void 0 !== DC ? DC instanceof hC ? DC : new hC({
        bitrate: DC
      }) : void 0
  },
  42120: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => PC
    });
    var oC, aC = lC(42078);
    ! function(CC) {
      CC[CC.Silent = 0] = "Silent", CC[CC.Errors = 1] = "Errors", CC[CC.Warnings = 2] = "Warnings", CC[CC.Info = 3] = "Info"
    }(oC || (oC = {}));
    class PC {
      constructor() {}
      static get level() {
        return PC._level
      }
      static set level(CC) {
        if (CC !== oC.Silent && CC !== oC.Errors && CC !== oC.Warnings && CC !== oC.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        PC._level = CC
      }
      static get _emitter() {
        return PC._emitterInstance ??= new aC.m
      }
      static on(CC, DC, lC) {
        return PC._emitter.on(CC, DC, lC)
      }
      static _error() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        PC._emitter._emit("error", DC), PC._level >= oC.Errors && console.error(...DC)
      }
      static _warn() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        PC._emitter._emit("warn", DC), PC._level >= oC.Warnings && console.warn(...DC)
      }
      static _info() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        PC._emitter._emit("info", DC), PC._level >= oC.Info && console.info(...DC)
      }
    }
    PC._level = oC.Info, PC._emitterInstance = null
  },
  42178: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => vC,
      e: () => bC,
      i: () => LC,
      k: () => cC,
      l: () => AC
    });
    lC(42096);
    var oC = lC(42106);
    lC(42078), lC(42134);
    var aC = lC(42151);
    lC(42169), lC(42160);
    lC(42115), lC(42120), "function" === typeof SuppressedError && SuppressedError;
    class PC {
      constructor() {
        this._connectedTrack = null, this._closingPromise = null, this._closed = !1, this._nominalBitrate = null
      }
      _ensureValidAdd() {
        if (!this._connectedTrack) throw new Error("Source is not connected to an output track.");
        if ("canceled" === this._connectedTrack.output.state) throw new Error("Output has been canceled.");
        if ("finalizing" === this._connectedTrack.output.state || "finalized" === this._connectedTrack.output.state) throw new Error("Output has been finalized.");
        if ("pending" === this._connectedTrack.output.state) throw new Error("Output has not started.");
        if (this._closed) throw new Error("Source is closed.")
      }
      async _start() {}
      async _flushAndClose(CC) {}
      close() {
        if (this._closingPromise) return;
        const CC = this._connectedTrack;
        if (!CC) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === CC.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== CC.output.state && "finalized" !== CC.output.state && CC.output._muxer.onTrackClose(CC)
        })()
      }
      async _flushOrWaitForOngoingClose(CC) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(CC), this._closed = !0
        })()
      }
    }
    class AC extends PC {
      constructor(CC) {
        if (super(), !oC.u.includes(CC)) throw new TypeError(`Invalid video codec '${CC}'. Must be one of: ${oC.u.join(", ")}.`);
        this._codec = CC
      }
    }
    const KC = (CC, DC) => {
      if (CC.metadata.hasOnlyKeyPackets && "key" !== DC.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class LC extends AC {
      constructor(CC) {
        super(CC)
      }
      add(CC, DC) {
        if (!(CC instanceof aC.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (CC.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== DC && (!DC || "object" !== typeof DC)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), KC(this._connectedTrack, CC), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, CC, DC)
      }
    }
    class vC extends PC {
      constructor(CC) {
        if (super(), !oC.c.includes(CC)) throw new TypeError(`Invalid audio codec '${CC}'. Must be one of: ${oC.c.join(", ")}.`);
        this._codec = CC
      }
    }
    class bC extends vC {
      constructor(CC) {
        super(CC)
      }
      add(CC, DC) {
        if (!(CC instanceof aC.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (CC.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== DC && (!DC || "object" !== typeof DC)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, CC, DC)
      }
    }
    class cC extends PC {
      constructor(CC) {
        if (super(), !oC.r.includes(CC)) throw new TypeError(`Invalid subtitle codec '${CC}'. Must be one of: ${oC.r.join(", ")}.`);
        this._codec = CC
      }
    }
  },
  42083: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      h: () => LC,
      l: () => aC,
      n: () => KC,
      p: () => AC,
      q: () => vC
    });
    var oC = lC(42078);
    class aC {
      constructor(CC, DC) {
        if (this.data = CC, this.mimeType = DC, !(CC instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof DC) throw new TypeError("mimeType must be a string.")
      }
    }
    class PC {
      constructor(CC, DC, lC, oC) {
        if (this.data = CC, this.mimeType = DC, this.name = lC, this.description = oC, !(CC instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== DC && "string" !== typeof DC) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== lC && "string" !== typeof lC) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== oC && "string" !== typeof oC) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const AC = CC => {
        if (!CC || "object" !== typeof CC) throw new TypeError("tags must be an object.");
        if (void 0 !== CC.title && "string" !== typeof CC.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== CC.description && "string" !== typeof CC.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== CC.artist && "string" !== typeof CC.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== CC.album && "string" !== typeof CC.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== CC.albumArtist && "string" !== typeof CC.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== CC.trackNumber && (!Number.isInteger(CC.trackNumber) || CC.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== CC.tracksTotal && (!Number.isInteger(CC.tracksTotal) || CC.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== CC.discNumber && (!Number.isInteger(CC.discNumber) || CC.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== CC.discsTotal && (!Number.isInteger(CC.discsTotal) || CC.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== CC.genre && "string" !== typeof CC.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== CC.date && (!(CC.date instanceof Date) || Number.isNaN(CC.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== CC.beatsPerMinute && (!Number.isInteger(CC.beatsPerMinute) || CC.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== CC.lyrics && "string" !== typeof CC.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== CC.images) {
          if (!Array.isArray(CC.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const DC of CC.images) {
            if (!DC || "object" !== typeof DC) throw new TypeError("Each image in tags.images must be an object.");
            if (!(DC.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof DC.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(DC.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== CC.comment && "string" !== typeof CC.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== CC.raw) {
          if (!CC.raw || "object" !== typeof CC.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const DC of Object.values(CC.raw))
            if (null !== DC && "string" !== typeof DC && (!Array.isArray(DC) || !DC.every((CC => "string" === typeof CC))) && !(DC instanceof Uint8Array) && !(DC instanceof aC) && !(DC instanceof PC) && !(0, oC.Zb)(DC)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      KC = CC => void 0 === CC.title && void 0 === CC.description && void 0 === CC.artist && void 0 === CC.album && void 0 === CC.albumArtist && void 0 === CC.trackNumber && void 0 === CC.tracksTotal && void 0 === CC.discNumber && void 0 === CC.discsTotal && void 0 === CC.genre && void 0 === CC.beatsPerMinute && void 0 === CC.date && void 0 === CC.lyrics && (!CC.images || 0 === CC.images.length) && void 0 === CC.comment && (void 0 === CC.raw || 0 === Object.keys(CC.raw).length),
      LC = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      vC = CC => {
        if (!CC || "object" !== typeof CC) throw new TypeError("disposition must be an object.");
        if (void 0 !== CC.default && "boolean" !== typeof CC.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== CC.primary && "boolean" !== typeof CC.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== CC.forced && "boolean" !== typeof CC.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== CC.original && "boolean" !== typeof CC.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== CC.commentary && "boolean" !== typeof CC.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== CC.hearingImpaired && "boolean" !== typeof CC.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== CC.visuallyImpaired && "boolean" !== typeof CC.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  42078: (CC, DC, lC) => {
    function oC(CC) {
      if (!CC) throw new Error("Assertion failed.")
    }
    lC.d(DC, {
      A: () => jC,
      Ac: () => DD,
      Cb: () => RD,
      D: () => zC,
      E: () => SD,
      Eb: () => MC,
      Ec: () => FC,
      G: () => jD,
      Gc: () => RC,
      Ib: () => hD,
      K: () => OC,
      Kc: () => EC,
      Lb: () => QD,
      Mb: () => bD,
      Mc: () => qC,
      Nb: () => oD,
      O: () => oC,
      Qb: () => sC,
      Qc: () => cC,
      R: () => tC,
      Tb: () => XC,
      Tc: () => NC,
      V: () => ED,
      Vb: () => wD,
      Vc: () => YC,
      W: () => eC,
      Wc: () => kC,
      Z: () => LC,
      Zb: () => VD,
      Zc: () => qD,
      _b: () => yD,
      ad: () => WC,
      b: () => IC,
      bb: () => fC,
      bd: () => mC,
      cc: () => iC,
      cd: () => HC,
      dd: () => BD,
      ec: () => LD,
      f: () => ZC,
      fb: () => tD,
      gc: () => uD,
      hb: () => iD,
      hd: () => SC,
      ib: () => dC,
      ic: () => XD,
      j: () => AD,
      jb: () => rC,
      jd: () => BC,
      lc: () => yC,
      m: () => OD,
      mb: () => PD,
      mc: () => GC,
      md: () => JD,
      o: () => KC,
      ob: () => vC,
      qb: () => JC,
      qc: () => kD,
      qd: () => wC,
      r: () => TC,
      s: () => PC,
      sb: () => pC,
      sd: () => nC,
      tc: () => gC,
      td: () => xD,
      u: () => aD,
      uc: () => QC,
      vd: () => sD,
      wb: () => VC,
      wd: () => FD,
      xc: () => AC,
      y: () => UC,
      yb: () => CD,
      yd: () => xC,
      zc: () => nD
    });
    const aC = Math.PI / 180,
      PC = 180 / Math.PI,
      AC = CC => {
        const DC = (CC % 360 + 360) % 360;
        if (0 === DC || 90 === DC || 180 === DC || 270 === DC) return DC;
        throw new Error(`Invalid rotation ${CC}.`)
      },
      KC = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      LC = (CC, DC, lC) => {
        const [oC, aC, , PC, AC] = CC, KC = Math.abs(oC) * DC + Math.abs(PC) * lC, LC = Math.abs(aC) * DC + Math.abs(AC) * lC;
        return QC(QC(hC(-DC / 2, -lC / 2), CC), hC(KC / 2, LC / 2))
      },
      vC = CC => {
        const [DC, lC] = CC, oC = Math.atan2(lC, bC(CC) ? -DC : DC);
        return AC(YC(oC * PC, 90))
      },
      bC = CC => {
        const [DC, lC, , oC, aC] = CC;
        return DC * aC - lC * oC < 0
      },
      cC = CC => {
        const DC = CC * aC,
          lC = Math.round(Math.cos(DC)),
          oC = Math.round(Math.sin(DC));
        return [lC, oC, 0, -oC, lC, 0, 0, 0, 1]
      },
      hC = (CC, DC) => [1, 0, 0, 0, 1, 0, CC, DC, 1],
      kC = (CC, DC) => [CC, 0, 0, 0, DC, 0, 0, 0, 1],
      QC = (CC, DC) => {
        const lC = new Array(9);
        for (let oC = 0; oC < 3; oC++)
          for (let aC = 0; aC < 3; aC++) lC[3 * oC + aC] = CC[3 * oC] * DC[aC] + CC[3 * oC + 1] * DC[3 + aC] + CC[3 * oC + 2] * DC[6 + aC];
        return lC
      },
      rC = (CC, DC, lC, oC) => ({
        rotation: AC(CC + (DC ? -lC : lC)),
        flip: DC !== oC
      }),
      yC = CC => CC && CC[CC.length - 1],
      iC = CC => CC >= 0 && CC < 2 ** 32,
      XC = CC => CC >= -(2 ** 31) && CC < 2 ** 31,
      RC = CC => {
        let DC = 0;
        for (; 0 === CC.readBits(1) && DC < 32;) DC++;
        if (DC >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << DC) - 1 + CC.readBits(DC)
      },
      EC = CC => {
        const DC = RC(CC);
        return 0 === (1 & DC) ? -(DC >> 1) : DC + 1 >> 1
      },
      xC = (CC, DC, lC, oC) => {
        for (let aC = DC; aC < lC; aC++) {
          const DC = Math.floor(aC / 8);
          let PC = CC[DC];
          const AC = 7 - (7 & aC);
          PC &= ~(1 << AC), PC |= (oC & 1 << lC - aC - 1) >> lC - aC - 1 << AC, CC[DC] = PC
        }
      },
      nC = CC => CC.constructor === Uint8Array ? CC : ArrayBuffer.isView(CC) ? new Uint8Array(CC.buffer, CC.byteOffset, CC.byteLength) : new Uint8Array(CC),
      wC = CC => CC.constructor === DataView ? CC : ArrayBuffer.isView(CC) ? new DataView(CC.buffer, CC.byteOffset, CC.byteLength) : new DataView(CC),
      uC = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const DC = new Uint8Array(3 * CC.length);
          let lC = 0;
          for (let oC = 0; oC < CC.length; oC++) {
            let aC = CC.charCodeAt(oC);
            if (aC < 128) DC[lC++] = aC;
            else if (aC < 2048) DC[lC++] = 192 | aC >> 6, DC[lC++] = 128 | 63 & aC;
            else if (aC < 55296 || aC > 57343) DC[lC++] = 224 | aC >> 12, DC[lC++] = 128 | aC >> 6 & 63, DC[lC++] = 128 | 63 & aC;
            else {
              const PC = oC + 1 < CC.length ? CC.charCodeAt(oC + 1) : 0;
              aC < 56320 && PC >= 56320 && PC <= 57343 ? (aC = 65536 + (aC - 55296 << 10) + (PC - 56320), oC++, DC[lC++] = 240 | aC >> 18, DC[lC++] = 128 | aC >> 12 & 63, DC[lC++] = 128 | aC >> 6 & 63, DC[lC++] = 128 | 63 & aC) : (DC[lC++] = 239, DC[lC++] = 191, DC[lC++] = 189)
            }
          }
          return DC.slice(0, lC)
        }
      },
      jC = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const DC = CC.trim().toLowerCase();
          if ("utf-8" === DC || "utf8" === DC || "unicode-1-1-utf-8" === DC) this.encoding = "utf-8";
          else if ("utf-16le" === DC || "utf-16" === DC) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== DC) throw new RangeError(`The encoding label provided ('${CC}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(CC) {
          const DC = CC ? nC(CC) : new Uint8Array(0),
            lC = [];
          if ("utf-8" === this.encoding) {
            let CC = DC.length >= 3 && 239 === DC[0] && 187 === DC[1] && 191 === DC[2] ? 3 : 0;
            for (; CC < DC.length;) {
              const oC = DC[CC];
              if (oC < 128) {
                lC.push(oC), CC++;
                continue
              }
              let aC, PC;
              if (oC >= 194 && oC < 224) aC = 1, PC = 31 & oC;
              else if (oC >= 224 && oC < 240) aC = 2, PC = 15 & oC;
              else {
                if (!(oC >= 240 && oC < 245)) {
                  lC.push(65533), CC++;
                  continue
                }
                aC = 3, PC = 7 & oC
              }
              let AC = 224 === oC ? 160 : 240 === oC ? 144 : 128,
                KC = 237 === oC ? 159 : 244 === oC ? 143 : 191,
                LC = 1;
              for (; LC <= aC; LC++) {
                const lC = CC + LC < DC.length ? DC[CC + LC] : 0;
                if (lC < AC || lC > KC) break;
                PC = PC << 6 | 63 & lC, AC = 128, KC = 191
              }
              CC += LC, LC <= aC ? lC.push(65533) : PC >= 65536 ? (PC -= 65536, lC.push(55296 | PC >> 10, 56320 | 1023 & PC)) : lC.push(PC)
            }
          } else {
            const CC = "utf-16le" === this.encoding,
              oC = CC ? 255 : 254,
              aC = CC ? 254 : 255;
            let PC = DC.length >= 2 && DC[0] === oC && DC[1] === aC ? 2 : 0;
            for (; PC + 1 < DC.length;) {
              const oC = CC ? DC[PC] | DC[PC + 1] << 8 : DC[PC] << 8 | DC[PC + 1];
              if (PC += 2, oC >= 55296 && oC <= 56319) {
                const aC = PC + 1 < DC.length ? CC ? DC[PC] | DC[PC + 1] << 8 : DC[PC] << 8 | DC[PC + 1] : -1;
                aC >= 56320 && aC <= 57343 ? (lC.push(oC, aC), PC += 2) : lC.push(65533)
              } else oC >= 56320 && oC <= 57343 ? lC.push(65533) : lC.push(oC)
            }
            PC < DC.length && lC.push(65533)
          }
          let oC = "";
          for (let aC = 0; aC < lC.length; aC += 8192) oC += String.fromCharCode(...lC.slice(aC, aC + 8192));
          return oC
        }
      },
      SC = new jC,
      BC = new uC,
      sC = CC => {
        for (let DC = 0; DC < CC.length; DC++) {
          if (CC.charCodeAt(DC) > 255) return !1
        }
        return !0
      },
      ZC = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      UC = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      TC = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      dC = CC => !CC || null == CC.primaries && null == CC.transfer && null == CC.matrix && null == CC.fullRange,
      MC = CC => CC instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && CC instanceof SharedArrayBuffer || ArrayBuffer.isView(CC);
    class IC {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let CC;
        const DC = new Promise((DC => {
            let lC = !1;
            CC = () => {
              lC || (DC(), this.pending--, lC = !0)
            }
          })),
          lC = this.currentPromise;
        return this.currentPromise = DC, this.pending++, await lC, CC
      }
    }
    const eC = CC => [...CC].map((CC => CC.toString(16).padStart(2, "0"))).join(""),
      qC = CC => (CC = (CC = (CC = (CC = (CC = CC >> 1 & 1431655765 | (1431655765 & CC) << 1) >> 2 & 858993459 | (858993459 & CC) << 2) >> 4 & 252645135 | (252645135 & CC) << 4) >> 8 & 16711935 | (16711935 & CC) << 8) >> 16 & 65535 | (65535 & CC) << 16) >>> 0,
      tC = (CC, DC, lC) => {
        let oC = 0,
          aC = CC.length - 1,
          PC = -1;
        for (; oC <= aC;) {
          const AC = oC + (aC - oC + 1) / 2 | 0;
          lC(CC[AC]) <= DC ? (PC = AC, oC = AC + 1) : aC = AC - 1
        }
        return PC
      },
      FC = () => {
        let CC, DC;
        return {
          promise: new Promise(((lC, oC) => {
            CC = lC, DC = oC
          })),
          resolve: CC,
          reject: DC
        }
      },
      JC = (CC, DC) => {
        for (let lC = CC.length - 1; lC >= 0; lC--)
          if (DC(CC[lC])) return lC;
        return -1
      },
      OC = CC => {
        throw new Error(`Unexpected value: ${CC}`)
      },
      VC = (CC, DC, lC) => {
        const oC = CC.getUint8(DC),
          aC = CC.getUint8(DC + 1),
          PC = CC.getUint8(DC + 2);
        return lC ? oC | aC << 8 | PC << 16 : oC << 16 | aC << 8 | PC
      },
      HC = (CC, DC, lC, oC) => {
        lC >>>= 0, lC &= 16777215, oC ? (CC.setUint8(DC, 255 & lC), CC.setUint8(DC + 1, lC >>> 8 & 255), CC.setUint8(DC + 2, lC >>> 16 & 255)) : (CC.setUint8(DC, lC >>> 16 & 255), CC.setUint8(DC + 1, lC >>> 8 & 255), CC.setUint8(DC + 2, 255 & lC))
      },
      WC = (CC, DC, lC, oC) => {
        (lC = fC(lC, -8388608, 8388607)) < 0 && (lC = lC + 16777216 & 16777215), HC(CC, DC, lC, oC)
      },
      mC = (CC, DC, lC, oC) => {
        oC ? (CC.setUint32(DC + 0, lC, !0), CC.setInt32(DC + 4, Math.floor(lC / 2 ** 32), !0)) : (CC.setInt32(DC + 0, Math.floor(lC / 2 ** 32), !0), CC.setUint32(DC + 4, lC, !0))
      },
      fC = (CC, DC, lC) => Math.max(DC, Math.min(lC, CC)),
      GC = (CC, DC, lC) => CC + (DC - CC) * lC,
      gC = (CC, DC) => CC - Math.floor(CC / DC) * DC,
      zC = "und",
      YC = (CC, DC) => Math.round(CC / DC) * DC,
      NC = (CC, DC) => Math.round(CC * DC) / DC,
      pC = (CC, DC) => Math.floor(CC * DC) / DC,
      CD = CC => {
        let DC = 0;
        for (; CC;) DC++, CC >>= 1;
        return DC
      },
      DD = CC => {
        let DC = 0;
        for (; 0 !== CC;) CC &= CC - 1, DC++;
        return DC
      },
      lD = /^[a-z]{3}$/,
      oD = CC => lD.test(CC),
      aD = 1e6 * (1 + Number.EPSILON),
      PD = (CC, DC) => {
        const lC = CC < 0 ? -1 : 1;
        let oC = 0,
          aC = 1,
          PC = 1,
          AC = 0,
          KC = CC = Math.abs(CC);
        for (;;) {
          const CC = Math.floor(KC),
            LC = CC * PC + oC,
            vC = CC * AC + aC;
          if (vC > DC) return {
            num: lC * PC,
            den: AC
          };
          if (oC = PC, aC = AC, PC = LC, AC = vC, KC = 1 / (KC - CC), !isFinite(KC)) break
        }
        return {
          num: lC * PC,
          den: AC
        }
      };
    class AD {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(CC) {
        return this.currentPromise = this.currentPromise.then(CC)
      }
    }
    let KD = null;
    const LD = () => null !== KD ? KD : KD = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let vD = null;
    const bD = () => null !== vD ? vD : vD = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let cD = null;
    const hD = () => null !== cD ? cD : cD = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const kD = CC => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${CC} is not available in this environment.` : `${CC} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      QD = CC => CC instanceof DOMException && "QuotaExceededError" === CC.name && /reclaimed/i.test(CC.message),
      rD = (async () => {})().constructor,
      yD = CC => CC instanceof rD || CC instanceof Promise || "function" === typeof CC?.then,
      iD = (CC, DC) => -1 !== CC ? CC : DC,
      XD = function*(CC) {
        for (const DC in CC) {
          const lC = CC[DC];
          void 0 !== lC && (yield {
            key: DC,
            value: lC
          })
        }
      },
      RD = CC => {
        switch (CC.toLowerCase()) {
          case "image/jpeg":
          case "image/jpg":
            return ".jpg";
          case "image/png":
            return ".png";
          case "image/gif":
            return ".gif";
          case "image/webp":
            return ".webp";
          case "image/bmp":
            return ".bmp";
          case "image/svg+xml":
            return ".svg";
          case "image/tiff":
            return ".tiff";
          case "image/avif":
            return ".avif";
          case "image/x-icon":
          case "image/vnd.microsoft.icon":
            return ".ico";
          default:
            return null
        }
      },
      ED = CC => {
        let DC = "";
        for (let lC = 0; lC < CC.length; lC++) DC += String.fromCharCode(CC[lC]);
        return btoa(DC)
      },
      xD = (CC, DC) => {
        if (CC.length !== DC.length) return !1;
        for (let lC = 0; lC < CC.length; lC++)
          if (CC[lC] !== DC[lC]) return !1;
        return !0
      },
      nD = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      wD = CC => "number" === typeof CC && !Number.isNaN(CC),
      uD = (CC, DC) => {
        if (DC.includes("://")) return DC;
        if (CC.includes("://")) {
          const DC = CC.indexOf("?"); - 1 !== DC && (CC = CC.slice(0, DC))
        }
        let lC;
        if (DC.startsWith("/")) {
          const oC = CC.indexOf("://");
          if (-1 === oC) lC = DC;
          else {
            const aC = CC.indexOf("/", oC + 3);
            lC = -1 === aC ? CC + DC : CC.slice(0, aC) + DC
          }
        } else {
          const oC = CC.lastIndexOf("/");
          lC = -1 === oC ? DC : CC.slice(0, oC + 1) + DC
        }
        let oC = "";
        const aC = lC.indexOf("://");
        if (-1 !== aC) {
          const CC = lC.indexOf("/", aC + 3); - 1 !== CC && (oC = lC.slice(0, CC), lC = lC.slice(CC))
        }
        const PC = lC.split("/"),
          AC = [];
        for (const KC of PC) ".." === KC ? AC.pop() : "." !== KC && AC.push(KC);
        return oC + AC.join("/")
      },
      jD = (CC, DC) => {
        let lC = -1,
          oC = 1 / 0;
        for (let aC = 0; aC < CC.length; aC++) {
          const PC = DC(CC[aC]);
          PC < oC && (oC = PC, lC = aC)
        }
        return lC
      },
      SD = (CC, DC) => {
        let lC = -1,
          oC = -1 / 0;
        for (let aC = 0; aC < CC.length; aC++) {
          const PC = DC(CC[aC]);
          PC > oC && (oC = PC, lC = aC)
        }
        return lC
      },
      BD = CC => {
        oC(Number.isInteger(CC.num)), oC(Number.isInteger(CC.den)), oC(0 !== CC.den);
        let DC = Math.abs(CC.num),
          lC = Math.abs(CC.den);
        for (; 0 !== lC;) {
          const CC = DC % lC;
          DC = lC, lC = CC
        }
        const aC = DC || 1;
        return {
          num: CC.num / aC,
          den: CC.den / aC
        }
      },
      sD = (CC, DC) => {
        if ("object" !== typeof CC || !CC) throw new TypeError(`${DC} must be an object.`);
        if (!Number.isInteger(CC.left) || CC.left < 0) throw new TypeError(`${DC}.left must be a non-negative integer.`);
        if (!Number.isInteger(CC.top) || CC.top < 0) throw new TypeError(`${DC}.top must be a non-negative integer.`);
        if (!Number.isInteger(CC.width) || CC.width < 0) throw new TypeError(`${DC}.width must be a non-negative integer.`);
        if (!Number.isInteger(CC.height) || CC.height < 0) throw new TypeError(`${DC}.height must be a non-negative integer.`)
      };
    let ZD, UD = 1;
    const TD = new Map,
      dD = new Map,
      MD = () => "undefined" === typeof window,
      ID = () => {
        const CC = new Map,
          DC = new Map;
        self.onmessage = lC => {
          const oC = lC.data;
          switch (oC.type) {
            case "set-timeout": {
              const DC = setTimeout((() => {
                CC.delete(oC.timerId), self.postMessage({
                  type: "fire",
                  timerId: oC.timerId
                })
              }), oC.delay);
              CC.set(oC.timerId, DC)
            }
            break;
            case "set-interval": {
              const CC = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: oC.timerId
                })
              }), oC.delay);
              DC.set(oC.timerId, CC)
            }
            break;
            case "clear-timeout": {
              const DC = CC.get(oC.timerId);
              void 0 !== DC && (clearTimeout(DC), CC.delete(oC.timerId))
            }
            break;
            case "clear-interval": {
              const CC = DC.get(oC.timerId);
              void 0 !== CC && (clearInterval(CC), DC.delete(oC.timerId))
            }
          }
        }
      },
      eD = () => {
        if (ZD) return ZD;
        const CC = `(${ID.toString()})();`,
          DC = URL.createObjectURL(new Blob([CC], {
            type: "text/javascript"
          }));
        return ZD = new Worker(DC), URL.revokeObjectURL(DC), ZD.onmessage = CC => {
          const DC = CC.data,
            lC = TD.get(DC.timerId);
          if (lC) return TD.delete(DC.timerId), void lC();
          const oC = dD.get(DC.timerId);
          oC && oC()
        }, ZD
      },
      qD = (CC, DC) => {
        if (MD()) return {
          id: setInterval(CC, DC)
        };
        const lC = UD++;
        return dD.set(lC, (() => {
          CC()
        })), eD().postMessage({
          type: "set-interval",
          timerId: lC,
          delay: DC
        }), {
          id: lC
        }
      },
      tD = CC => {
        MD() ? clearInterval(CC.id) : (oC("number" === typeof CC.id), dD.delete(CC.id), eD().postMessage({
          type: "clear-interval",
          timerId: CC.id
        }))
      },
      FD = CC => new Promise((DC => setTimeout(DC, CC))),
      JD = CC => Array.isArray(CC) ? CC : [CC];
    class OD {
      constructor() {
        this._listeners = new Map
      }
      on(CC, DC, lC) {
        this._listeners.has(CC) || this._listeners.set(CC, new Set);
        const oC = {
          oc: DC,
          once: lC?.once ?? !1
        };
        return this._listeners.get(CC).add(oC), () => {
          this._listeners.get(CC)?.delete(oC)
        }
      }
      _emit() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        const [oC, aC] = DC, PC = this._listeners.get(oC);
        if (PC)
          for (const KC of PC) {
            try {
              KC.oc(aC)
            } catch (AC) {
              console.error(AC)
            }
            KC.once && PC.delete(KC)
          }
      }
    }
    const VD = CC => null !== CC && "object" === typeof CC && Object.getPrototypeOf(CC) === Object.prototype && Object.values(CC).every((CC => "string" === typeof CC))
  },
  42087: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => el,
      h: () => ql,
      i: () => Il,
      l: () => dl,
      m: () => Fl
    });
    var oC = lC(42096),
      aC = lC(42106);
    var PC;
    ! function(CC) {
      CC[CC.FrameCount = 1] = "FrameCount", CC[CC.FileSize = 2] = "FileSize", CC[CC.Toc = 4] = "Toc"
    }(PC || (PC = {}));
    var AC = lC(42120),
      KC = lC(42078);
    class LC {
      constructor(CC, DC, lC, oC, aC) {
        this.bytes = CC, this.view = DC, this.offset = lC, this.start = oC, this.end = aC, this.bufferPos = oC - lC
      }
      static tempFromBytes(CC) {
        return new LC(CC, (0, KC.qd)(CC), 0, 0, CC.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(CC) {
        this.bufferPos = CC - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(CC) {
        this.bufferPos += CC
      }
      slice(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - CC;
        if (CC < this.start || CC + DC > this.end) throw new RangeError("Slicing outside of original slice.");
        return new LC(this.bytes, this.view, this.offset, CC, CC + DC)
      }
    }
    const vC = (CC, DC) => {
        if (CC.filePos < CC.start || CC.filePos + DC > CC.end) throw new RangeError(`Tried reading [${CC.filePos}, ${CC.filePos+DC}), but slice is [${CC.start}, ${CC.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      bC = (CC, DC) => {
        vC(CC, DC);
        const lC = CC.bytes.subarray(CC.bufferPos, CC.bufferPos + DC);
        return CC.bufferPos += DC, lC
      };
    var cC, hC;
    ! function(CC) {
      CC[CC.Unsynchronisation = 128] = "Unsynchronisation", CC[CC.ExtendedHeader = 64] = "ExtendedHeader", CC[CC.ExperimentalIndicator = 32] = "ExperimentalIndicator", CC[CC.Footer = 16] = "Footer"
    }(cC || (cC = {})),
    function(CC) {
      CC[CC.ISO_8859_1 = 0] = "ISO_8859_1", CC[CC.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", CC[CC.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", CC[CC.UTF_8 = 3] = "UTF_8"
    }(hC || (hC = {}));
    var kC = lC(42083);
    class QC {
      constructor(CC) {
        this.mutex = new KC.b, this.trackTimestampInfo = new WeakMap, this.output = CC
      }
      onTrackClose(CC) {}
      validateTimestamp(CC, DC, lC) {
        let oC = this.trackTimestampInfo.get(CC);
        if (oC) {
          if (lC && (oC.maxTimestampBeforeLastKeyPacket = oC.maxTimestamp), null !== oC.maxTimestampBeforeLastKeyPacket && DC < oC.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${DC}s, but largest timestamp is ${oC.maxTimestampBeforeLastKeyPacket}s.`);
          oC.maxTimestamp = Math.max(oC.maxTimestamp, DC)
        } else {
          if (!lC) throw new Error("First packet must be a key packet.");
          oC = {
            maxTimestamp: DC,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(CC, oC)
        }
      }
    }
    var rC = lC(42115),
      yC = lC(42098);
    var iC = lC(42134),
      XC = lC(42125);
    class RC {
      constructor(CC) {
        this.writer = CC, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(CC) {
        this.helperView.setUint32(0, CC, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(CC) {
        this.helperView.setUint32(0, Math.floor(CC / 2 ** 32), !1), this.helperView.setUint32(4, CC, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(CC) {
        for (let DC = 0; DC < CC.length; DC++) this.helperView.setUint8(DC % 8, CC.charCodeAt(DC)), DC % 8 === 7 && this.writer.write(this.helper);
        CC.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, CC.length % 8))
      }
      writeBox(CC) {
        if (this.offsets.set(CC, this.writer.getPos()), CC.contents && !CC.children) this.writeBoxHeader(CC, CC.size ?? CC.contents.byteLength + 8), this.writer.write(CC.contents);
        else {
          const DC = this.writer.getPos();
          if (this.writeBoxHeader(CC, 0), CC.contents && this.writer.write(CC.contents), CC.children)
            for (const aC of CC.children) aC && this.writeBox(aC);
          const lC = this.writer.getPos(),
            oC = CC.size ?? lC - DC;
          this.writer.seek(DC), this.writeBoxHeader(CC, oC), this.writer.seek(lC)
        }
      }
      writeBoxHeader(CC, DC) {
        this.writeU32(CC.largeSize ? 1 : DC), this.writeAscii(CC.type), CC.largeSize && this.writeU64(DC)
      }
      measureBoxHeader(CC) {
        return 8 + (CC.largeSize ? 8 : 0)
      }
      patchBox(CC) {
        const DC = this.offsets.get(CC);
        (0, KC.O)(void 0 !== DC);
        const lC = this.writer.getPos();
        this.writer.seek(DC), this.writeBox(CC), this.writer.seek(lC)
      }
      measureBox(CC) {
        if (CC.contents && !CC.children) {
          return this.measureBoxHeader(CC) + CC.contents.byteLength
        } {
          let DC = this.measureBoxHeader(CC);
          if (CC.contents && (DC += CC.contents.byteLength), CC.children)
            for (const lC of CC.children) lC && (DC += this.measureBox(lC));
          return DC
        }
      }
    }
    const EC = new Uint8Array(8),
      xC = new DataView(EC.buffer),
      nC = CC => [(CC % 256 + 256) % 256],
      wC = CC => (xC.setUint16(0, CC, !1), [EC[0], EC[1]]),
      uC = CC => (xC.setInt16(0, CC, !1), [EC[0], EC[1]]),
      jC = CC => (xC.setUint32(0, CC, !1), [EC[1], EC[2], EC[3]]),
      SC = CC => (xC.setUint32(0, CC, !1), [EC[0], EC[1], EC[2], EC[3]]),
      BC = CC => (xC.setInt32(0, CC, !1), [EC[0], EC[1], EC[2], EC[3]]),
      sC = CC => (xC.setUint32(0, Math.floor(CC / 2 ** 32), !1), xC.setUint32(4, CC, !1), [EC[0], EC[1], EC[2], EC[3], EC[4], EC[5], EC[6], EC[7]]),
      ZC = CC => (xC.setInt32(0, Math.floor(CC / 2 ** 32), !1), xC.setUint32(4, CC, !1), [EC[0], EC[1], EC[2], EC[3], EC[4], EC[5], EC[6], EC[7]]),
      UC = CC => (xC.setInt16(0, 256 * CC, !1), [EC[0], EC[1]]),
      TC = CC => (xC.setInt32(0, 65536 * CC, !1), [EC[0], EC[1], EC[2], EC[3]]),
      dC = CC => (xC.setInt32(0, 2 ** 30 * CC, !1), [EC[0], EC[1], EC[2], EC[3]]),
      MC = (CC, DC) => {
        const lC = [];
        let oC = CC;
        do {
          let CC = 127 & oC;
          oC >>= 7, lC.length > 0 && (CC |= 128), lC.push(CC), void 0 !== DC && DC--
        } while (oC > 0 || DC);
        return lC.reverse()
      },
      IC = function(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = Array(CC.length).fill(null).map(((DC, lC) => CC.charCodeAt(lC)));
        return DC && lC.push(0), lC
      },
      eC = CC => [TC(CC[0]), TC(CC[1]), dC(CC[2]), TC(CC[3]), TC(CC[4]), dC(CC[5]), TC(CC[6]), TC(CC[7]), dC(CC[8])],
      qC = (CC, DC, lC) => ({
        type: CC,
        contents: DC && new Uint8Array(DC.flat(10)),
        children: lC
      }),
      tC = (CC, DC, lC, oC, aC) => qC(CC, [nC(DC), jC(lC), oC ?? []], aC),
      FC = () => qC("styp", [IC("iso5"), SC(0), IC("iso5"), IC("iso6"), IC("mp41"), IC("cmfc"), IC("dash")]),
      JC = (CC, DC) => {
        const lC = Math.max(0, CC.minWrittenTimestamp);
        let oC = Math.max(0, CC.maxWrittenEndTimestamp - lC);
        return Number.isFinite(oC) || (oC = 0), tC("sidx", 1, 0, [SC(1), SC(bl), sC(hl(lC, bl)), sC(0), wC(0), wC(1), SC(2147483647 & DC), SC(hl(oC, bl)), SC(0)])
      },
      OC = CC => ({
        type: "mdat",
        largeSize: CC
      }),
      VC = CC => qC("moov", void 0, [HC(CC.creationTime, CC.trackDatas), ...CC.trackDatas.map((DC => WC(DC, CC.creationTime))), CC.isFragmented ? UD(CC.trackDatas) : null, mD(CC)]),
      HC = (CC, DC) => {
        const lC = Math.max(0, ...DC.map((CC => Math.max(0, hl(kl(CC), bl) + hl(CC.startTimestampOffset ?? 0, bl))))),
          oC = Math.max(0, ...DC.map((CC => CC.track.id))) + 1,
          aC = !(0, KC.cc)(CC) || !(0, KC.cc)(lC),
          PC = aC ? sC : SC;
        return tC("mvhd", +aC, 0, [PC(CC), PC(CC), SC(bl), PC(lC), TC(1), UC(1), Array(10).fill(0), eC(KC.o), Array(24).fill(0), SC(oC)])
      },
      WC = (CC, DC) => {
        const lC = cl(CC),
          oC = null !== CC.startTimestampOffset && 0 !== CC.startTimestampOffset;
        return qC("trak", void 0, [mC(CC, DC), oC ? fC(CC) : null, GC(CC, DC), void 0 !== lC.name ? qC("udta", void 0, [qC("name", [...KC.jd.encode(lC.name)])]) : null])
      },
      mC = (CC, DC) => {
        const lC = Math.max(0, hl(kl(CC), bl) + hl(CC.startTimestampOffset ?? 0, bl)),
          oC = !(0, KC.cc)(DC) || !(0, KC.cc)(lC),
          aC = oC ? sC : SC;
        let PC;
        if ("video" === CC.type && CC.track.metadata.transformationMatrix) PC = CC.track.metadata.transformationMatrix;
        else if ("video" === CC.type) {
          const {
            rotation: DC,
            flip: lC
          } = CC.track.metadata, oC = (0, KC.uc)((0, KC.Qc)(DC ?? 0), (0, KC.Wc)(lC ? -1 : 1, 1));
          PC = (0, KC.Z)(oC, CC.info.width, CC.info.height)
        } else PC = KC.o;
        let AC = 2;
        !1 !== CC.track.metadata.disposition?.default && (AC |= 1);
        const LC = "video" === CC.type ? 0 : "audio" === CC.type ? 1 : "subtitle" === CC.type ? 2 : (0, KC.K)(CC);
        return tC("tkhd", +oC, AC, [aC(DC), aC(DC), SC(CC.track.id), SC(0), aC(lC), Array(8).fill(0), wC(0), wC(LC), UC("audio" === CC.type ? 1 : 0), wC(0), eC(PC), TC("video" === CC.type ? CC.info.width : 0), TC("video" === CC.type ? CC.info.height : 0)])
      },
      fC = CC => {
        const DC = CC.startTimestampOffset;
        if ((0, KC.O)(null !== DC), DC > 0) {
          const lC = hl(DC, bl),
            oC = hl(kl(CC), bl),
            aC = !(0, KC.cc)(lC) || !(0, KC.cc)(oC),
            PC = aC ? sC : SC,
            AC = aC ? ZC : BC;
          return qC("edts", void 0, [tC("elst", aC ? 1 : 0, 0, [SC(2), PC(lC), AC(-1), TC(1), PC(oC), AC(0), TC(1)])])
        } {
          const lC = hl(-DC, CC.timescale),
            oC = Math.max(0, hl(kl(CC), bl) + hl(DC, bl)),
            aC = !(0, KC.Tb)(lC) || !(0, KC.cc)(oC),
            PC = aC ? sC : SC,
            AC = aC ? ZC : BC;
          return qC("edts", void 0, [tC("elst", aC ? 1 : 0, 0, [SC(1), PC(oC), AC(lC), TC(1)])])
        }
      },
      GC = (CC, DC) => qC("mdia", void 0, [gC(CC, DC), NC(!0, zC[CC.type], YC[CC.type]), pC(CC)]),
      gC = (CC, DC) => {
        const lC = hl(kl(CC), CC.timescale),
          oC = !(0, KC.cc)(DC) || !(0, KC.cc)(lC),
          aC = oC ? sC : SC;
        return tC("mdhd", +oC, 0, [aC(DC), aC(DC), SC(CC.timescale), aC(lC), wC(Al(CC.track.metadata.languageCode ?? KC.D)), wC(0)])
      },
      zC = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      YC = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      NC = function(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return tC("hdlr", 0, 0, [CC ? IC("mhlr") : SC(0), IC(DC), IC(oC), SC(0), SC(0), IC(lC, !0)])
      },
      pC = CC => qC("minf", void 0, [CD[CC.type](), DD(), aD(CC)]),
      CD = {
        video: () => tC("vmhd", 0, 1, [wC(0), wC(0), wC(0), wC(0)]),
        audio: () => tC("smhd", 0, 0, [wC(0), wC(0)]),
        subtitle: () => tC("nmhd", 0, 0)
      },
      DD = () => qC("dinf", void 0, [lD()]),
      lD = () => tC("dref", 0, 0, [SC(1)], [oD()]),
      oD = () => tC("url ", 0, 1),
      aD = CC => {
        const DC = CC.compositionTimeOffsetTable.length > 1 || CC.compositionTimeOffsetTable.some((CC => 0 !== CC.sampleCompositionTimeOffset));
        return qC("stbl", void 0, [PD(CC), wD(CC), DC ? sD(CC) : null, DC ? ZD(CC) : null, jD(CC), SD(CC), BD(CC), uD(CC)])
      },
      PD = CC => {
        let DC;
        if ("video" === CC.type) DC = AD(Cl(CC.track.source._codec, CC.info.decoderConfig.codec), CC);
        else if ("audio" === CC.type) {
          const lC = ll(CC.track.source._codec, CC.info.decoderConfig.codec, CC.muxer.isQuickTime);
          (0, KC.O)(lC), DC = cD(lC, CC)
        } else "subtitle" === CC.type && (DC = nD(al[CC.track.source._codec], CC));
        return (0, KC.O)(DC), tC("stsd", 0, 0, [SC(1)], [DC])
      },
      AD = (CC, DC) => qC(CC, [Array(6).fill(0), wC(1), wC(0), wC(0), Array(12).fill(0), wC(DC.info.width), wC(DC.info.height), SC(4718592), SC(4718592), SC(0), wC(1), nC(XC.c.length), IC(XC.c), Array(31 - XC.c.length).fill(0), wC(DC.info.hasAlphaChannel ? 32 : 24), uC(65535)], [Dl[DC.track.source._codec]?.(DC) ?? null, LD(DC), (0, KC.ib)(DC.info.decoderConfig.colorSpace) ? null : vD(DC), KD(DC)]),
      KD = CC => 0 === CC.avgBitrate && 0 === CC.maxBitrate ? null : qC("btrt", [SC(0), SC(CC.maxBitrate), SC(CC.avgBitrate)]),
      LD = CC => CC.info.pixelAspectRatio.num === CC.info.pixelAspectRatio.den ? null : qC("pasp", [SC(CC.info.pixelAspectRatio.num), SC(CC.info.pixelAspectRatio.den)]),
      vD = CC => {
        const DC = CC.info.decoderConfig.colorSpace;
        return qC("colr", [IC(CC.muxer.isQuickTime ? "nclc" : "nclx"), wC(null != DC?.primaries ? KC.f[DC.primaries] : 2), wC(null != DC?.transfer ? KC.y[DC.transfer] : 2), wC(null != DC?.matrix ? KC.r[DC.matrix] : 2), CC.muxer.isQuickTime ? [] : nC((DC?.fullRange ? 1 : 0) << 7)])
      },
      bD = CC => {
        if (!CC.info.decoderConfig) return null;
        const DC = CC.info.decoderConfig,
          lC = DC.codec.split("."),
          oC = Number(lC[1]),
          aC = Number(lC[2]),
          PC = (Number(lC[3]) << 4) + ((lC[4] ? Number(lC[4]) : 1) << 1) + (lC[8] ? Number(lC[8]) : Number(DC.colorSpace?.fullRange ?? 0)),
          AC = lC[5] ? Number(lC[5]) : DC.colorSpace?.primaries ? KC.f[DC.colorSpace.primaries] : 1,
          LC = lC[6] ? Number(lC[6]) : DC.colorSpace?.transfer ? KC.y[DC.colorSpace.transfer] : 1,
          vC = lC[7] ? Number(lC[7]) : DC.colorSpace?.matrix ? KC.r[DC.colorSpace.matrix] : 1;
        return tC("vpcC", 1, 0, [nC(oC), nC(aC), nC(PC), nC(AC), nC(LC), nC(vC), wC(0)])
      },
      cD = (CC, DC) => {
        let lC, oC = 0,
          PC = 16;
        const AC = aC.p.includes(DC.track.source._codec);
        if (AC) {
          const CC = DC.track.source._codec,
            {
              sampleSize: lC
            } = (0, aC.W)(CC);
          PC = 8 * lC, PC > 16 && (oC = 1)
        }
        if (DC.muxer.isQuickTime && (oC = 1), 0 === oC) lC = [Array(6).fill(0), wC(1), wC(oC), wC(0), SC(0), wC(DC.info.numberOfChannels), wC(PC), wC(0), wC(0), wC(DC.info.sampleRate < 65536 ? DC.info.sampleRate : 0), wC(0)];
        else {
          const CC = AC ? 0 : -2;
          lC = [Array(6).fill(0), wC(1), wC(oC), wC(0), SC(0), wC(DC.info.numberOfChannels), wC(Math.min(PC, 16)), uC(CC), wC(0), wC(DC.info.sampleRate < 65536 ? DC.info.sampleRate : 0), wC(0), AC ? [SC(1), SC(PC / 8), SC(DC.info.numberOfChannels * PC / 8)] : [SC(0), SC(0), SC(0)], SC(2)]
        }
        return qC(CC, lC, [ol(DC.track.source._codec, DC.muxer.isQuickTime)?.(DC) ?? null, KD(DC)])
      },
      hD = CC => {
        let DC;
        switch (CC.track.source._codec) {
          case "aac":
            DC = 64;
            break;
          case "mp3":
            DC = 107;
            break;
          case "vorbis":
            DC = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${CC.track.source._codec}`)
        }
        let lC = [...nC(DC), ...nC(21), ...jC(0), ...SC(CC.maxBitrate), ...SC(CC.avgBitrate)];
        if (CC.info.decoderConfig.description) {
          const DC = (0, KC.sd)(CC.info.decoderConfig.description);
          lC = [...lC, ...nC(5), ...MC(DC.byteLength), ...DC]
        }
        return lC = [...wC(1), ...nC(0), ...nC(4), ...MC(lC.length), ...lC, ...nC(6), ...nC(1), ...nC(2)], lC = [...nC(3), ...MC(lC.length), ...lC], tC("esds", 0, 0, lC)
      },
      kD = CC => qC("wave", void 0, [QD(CC), rD(CC), qC("\0\0\0\0")]),
      QD = CC => qC("frma", [IC(ll(CC.track.source._codec, CC.info.decoderConfig.codec, CC.muxer.isQuickTime))]),
      rD = CC => {
        const {
          littleEndian: DC
        } = (0, aC.W)(CC.track.source._codec);
        return qC("enda", [wC(+DC)])
      },
      yD = CC => {
        let DC = CC.info.numberOfChannels,
          lC = 3840,
          oC = CC.info.sampleRate,
          aC = 0,
          PC = 0,
          AC = new Uint8Array(0);
        const LC = CC.info.decoderConfig?.description;
        if (LC) {
          (0, KC.O)(LC.byteLength >= 18);
          const CC = (0, KC.sd)(LC),
            vC = (0, rC.nb)(CC);
          DC = vC.outputChannelCount, lC = vC.preSkip, oC = vC.inputSampleRate, aC = vC.outputGain, PC = vC.channelMappingFamily, vC.channelMappingTable && (AC = vC.channelMappingTable)
        }
        return qC("dOps", [nC(0), nC(DC), wC(lC), SC(oC), uC(aC), nC(PC), ...AC])
      },
      iD = CC => {
        const DC = CC.info.decoderConfig?.description;
        (0, KC.O)(DC);
        const lC = (0, KC.sd)(DC);
        return tC("dfLa", 0, 0, [...lC.subarray(4)])
      },
      XD = CC => {
        const {
          littleEndian: DC,
          sampleSize: lC
        } = (0, aC.W)(CC.track.source._codec);
        return tC("pcmC", 0, 0, [nC(+DC), nC(8 * lC)])
      },
      RD = CC => {
        (0, KC.O)(CC.info.primingPacket);
        const DC = (0, rC.eb)(CC.info.primingPacket.data);
        if (!DC) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const lC = new Uint8Array(3),
          oC = new yC.b(lC);
        return oC.writeBits(2, DC.fscod), oC.writeBits(5, DC.bsid), oC.writeBits(3, DC.bsmod), oC.writeBits(3, DC.acmod), oC.writeBits(1, DC.lfeon), oC.writeBits(5, DC.bitRateCode), oC.writeBits(5, 0), qC("dac3", [...lC])
      },
      ED = CC => {
        (0, KC.O)(CC.info.primingPacket);
        const DC = (0, rC.ib)(CC.info.primingPacket.data);
        if (!DC) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let lC = 16;
        for (const AC of DC.substreams) lC += 23, AC.numDepSub > 0 ? lC += 9 : lC += 1;
        const oC = Math.ceil(lC / 8),
          aC = new Uint8Array(oC),
          PC = new yC.b(aC);
        PC.writeBits(13, DC.dataRate), PC.writeBits(3, DC.substreams.length - 1);
        for (const AC of DC.substreams) PC.writeBits(2, AC.fscod), PC.writeBits(5, AC.bsid), PC.writeBits(1, 0), PC.writeBits(1, 0), PC.writeBits(3, AC.bsmod), PC.writeBits(3, AC.acmod), PC.writeBits(1, AC.lfeon), PC.writeBits(3, 0), PC.writeBits(4, AC.numDepSub), AC.numDepSub > 0 ? PC.writeBits(9, AC.chanLoc) : PC.writeBits(1, 0);
        return qC("dec3", [...aC])
      },
      xD = CC => {
        (0, KC.O)(CC.info.primingPacket);
        const DC = (0, rC.fb)(CC.info.primingPacket.data);
        if (!DC) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return qC("ddts", [...(0, rC.u)(DC)])
      },
      nD = (CC, DC) => qC(CC, [Array(6).fill(0), wC(1)], [Pl[DC.track.source._codec](DC), KD(DC)]),
      wD = CC => tC("stts", 0, 0, [SC(CC.timeToSampleTable.length), CC.timeToSampleTable.map((CC => [SC(CC.sampleCount), SC(CC.sampleDelta)]))]),
      uD = CC => {
        if (CC.samples.every((CC => "key" === CC.type))) return null;
        const DC = [...CC.samples.entries()].filter((CC => {
          let [, DC] = CC;
          return "key" === DC.type
        }));
        return tC("stss", 0, 0, [SC(DC.length), DC.map((CC => {
          let [DC] = CC;
          return SC(DC + 1)
        }))])
      },
      jD = CC => tC("stsc", 0, 0, [SC(CC.compactlyCodedChunkTable.length), CC.compactlyCodedChunkTable.map((CC => [SC(CC.firstChunk), SC(CC.samplesPerChunk), SC(1)]))]),
      SD = CC => {
        if ("audio" === CC.type && CC.info.requiresPcmTransformation) {
          const {
            sampleSize: DC
          } = (0, aC.W)(CC.track.source._codec);
          return tC("stsz", 0, 0, [SC(DC * CC.info.numberOfChannels), SC(CC.samples.reduce(((DC, lC) => DC + hl(lC.duration, CC.timescale)), 0))])
        }
        return tC("stsz", 0, 0, [SC(0), SC(CC.samples.length), CC.samples.map((CC => SC(CC.size)))])
      },
      BD = CC => CC.finalizedChunks.length > 0 && (0, KC.lc)(CC.finalizedChunks).offset >= 2 ** 32 ? tC("co64", 0, 0, [SC(CC.finalizedChunks.length), CC.finalizedChunks.map((CC => sC(CC.offset)))]) : tC("stco", 0, 0, [SC(CC.finalizedChunks.length), CC.finalizedChunks.map((CC => SC(CC.offset)))]),
      sD = CC => tC("ctts", 1, 0, [SC(CC.compositionTimeOffsetTable.length), CC.compositionTimeOffsetTable.map((CC => [SC(CC.sampleCount), BC(CC.sampleCompositionTimeOffset)]))]),
      ZD = CC => {
        let DC = 1 / 0,
          lC = -1 / 0,
          oC = 1 / 0,
          aC = -1 / 0;
        (0, KC.O)(CC.compositionTimeOffsetTable.length > 0), (0, KC.O)(CC.samples.length > 0);
        for (let AC = 0; AC < CC.compositionTimeOffsetTable.length; AC++) {
          const oC = CC.compositionTimeOffsetTable[AC];
          DC = Math.min(DC, oC.sampleCompositionTimeOffset), lC = Math.max(lC, oC.sampleCompositionTimeOffset)
        }
        for (let AC = 0; AC < CC.samples.length; AC++) {
          const DC = CC.samples[AC];
          oC = Math.min(oC, hl(DC.timestamp, CC.timescale)), aC = Math.max(aC, hl(DC.timestamp + DC.duration, CC.timescale))
        }
        const PC = Math.max(-DC, 0);
        return aC >= 2 ** 31 ? null : tC("cslg", 0, 0, [BC(PC), BC(DC), BC(lC), BC(oC), BC(aC)])
      },
      UD = CC => qC("mvex", void 0, CC.map(TD)),
      TD = CC => tC("trex", 0, 0, [SC(CC.track.id), SC(1), SC(0), SC(0), SC(0)]),
      dD = (CC, DC) => qC("moof", void 0, [MD(CC), ...DC.map(eD)]),
      MD = CC => tC("mfhd", 0, 0, [SC(CC)]),
      ID = CC => {
        let DC = 0,
          lC = 0;
        const oC = "delta" === CC.type;
        return lC |= +oC, DC |= oC ? 1 : 2, DC << 24 | lC << 16
      },
      eD = CC => qC("traf", void 0, [qD(CC), tD(CC), FD(CC)]),
      qD = CC => {
        (0, KC.O)(CC.currentChunk);
        let DC = 0;
        DC |= 8, DC |= 16, DC |= 32, DC |= 131072;
        const lC = CC.currentChunk.samples[1] ?? CC.currentChunk.samples[0],
          oC = {
            duration: lC.timescaleUnitsToNextSample,
            size: lC.size,
            flags: ID(lC)
          };
        return tC("tfhd", 0, 131128, [SC(CC.track.id), SC(oC.duration), SC(oC.size), SC(oC.flags)])
      },
      tD = CC => ((0, KC.O)(CC.currentChunk), tC("tfdt", 1, 0, [sC(hl(CC.currentChunk.startTimestamp, CC.timescale))])),
      FD = CC => {
        (0, KC.O)(CC.currentChunk);
        const DC = CC.currentChunk.samples.map((CC => CC.timescaleUnitsToNextSample)),
          lC = CC.currentChunk.samples.map((CC => CC.size)),
          oC = CC.currentChunk.samples.map(ID),
          aC = CC.currentChunk.samples.map((DC => hl(DC.timestamp - DC.decodeTimestamp, CC.timescale))),
          PC = new Set(DC),
          AC = new Set(lC),
          LC = new Set(oC),
          vC = new Set(aC),
          bC = 2 === LC.size && oC[0] !== oC[1],
          cC = PC.size > 1,
          hC = AC.size > 1,
          kC = !bC && LC.size > 1,
          QC = vC.size > 1 || [...vC].some((CC => 0 !== CC));
        let rC = 0;
        return rC |= 1, rC |= 4 * +bC, rC |= 256 * +cC, rC |= 512 * +hC, rC |= 1024 * +kC, rC |= 2048 * +QC, tC("trun", 1, rC, [SC(CC.currentChunk.samples.length), SC(CC.currentChunk.offset - CC.currentChunk.moofOffset || 0), bC ? SC(oC[0]) : [], CC.currentChunk.samples.map(((CC, PC) => [cC ? SC(DC[PC]) : [], hC ? SC(lC[PC]) : [], kC ? SC(oC[PC]) : [], QC ? BC(aC[PC]) : []]))])
      },
      JD = CC => tC("tfra", 1, 0, [SC(CC.track.id), SC(63), SC(CC.finalizedChunks.length), CC.finalizedChunks.map((DC => [sC(hl(DC.samples[0].timestamp, CC.timescale)), sC(DC.moofOffset), SC(DC.trafIndex + 1), SC(1), SC(1)]))]),
      OD = () => tC("mfro", 0, 0, [SC(0)]),
      VD = () => qC("vtte"),
      HD = (CC, DC, lC, oC, aC) => qC("vttc", void 0, [null !== aC ? qC("vsid", [BC(aC)]) : null, null !== lC ? qC("iden", [...KC.jd.encode(lC)]) : null, null !== DC ? qC("ctim", [...KC.jd.encode((0, iC.h)(DC))]) : null, null !== oC ? qC("sttg", [...KC.jd.encode(oC)]) : null, qC("payl", [...KC.jd.encode(CC)])]),
      WD = CC => qC("vtta", [...KC.jd.encode(CC)]),
      mD = CC => {
        const DC = [],
          lC = CC.format._options.metadataFormat ?? "auto",
          oC = CC.output._metadataTags;
        if ("mdir" === lC || "auto" === lC && !CC.isQuickTime) {
          const CC = YD(oC);
          CC && DC.push(CC)
        } else if ("mdta" === lC) {
          const CC = ND(oC);
          CC && DC.push(CC)
        } else("udta" === lC || "auto" === lC && CC.isQuickTime) && fD(DC, CC.output._metadataTags);
        return 0 === DC.length ? null : qC("udta", void 0, DC)
      },
      fD = (CC, DC) => {
        for (const {
            key: lC,
            value: oC
          }
          of(0, KC.ic)(DC)) switch (lC) {
          case "title":
            CC.push(GD("\xa9nam", oC));
            break;
          case "description":
            CC.push(GD("\xa9des", oC));
            break;
          case "artist":
            CC.push(GD("\xa9ART", oC));
            break;
          case "album":
            CC.push(GD("\xa9alb", oC));
            break;
          case "albumArtist":
            CC.push(GD("albr", oC));
            break;
          case "genre":
            CC.push(GD("\xa9gen", oC));
            break;
          case "date":
            CC.push(GD("\xa9day", oC.toISOString().slice(0, 10)));
            break;
          case "comment":
            CC.push(GD("\xa9cmt", oC));
            break;
          case "lyrics":
            CC.push(GD("\xa9lyr", oC));
            break;
          case "raw":
          case "discNumber":
          case "discsTotal":
          case "trackNumber":
          case "tracksTotal":
          case "beatsPerMinute":
          case "images":
            break;
          default:
            (0, KC.K)(lC)
        }
        if (DC.raw)
          for (const lC in DC.raw) {
            const oC = DC.raw[lC];
            null == oC || 4 !== lC.length || CC.some((CC => CC.type === lC)) || ("string" === typeof oC ? CC.push(GD(lC, oC)) : oC instanceof Uint8Array && CC.push(qC(lC, Array.from(oC))))
          }
      },
      GD = (CC, DC) => {
        const lC = KC.jd.encode(DC);
        return qC(CC, [wC(lC.length), wC(Al("und")), Array.from(lC)])
      },
      gD = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      zD = (CC, DC) => {
        const lC = [];
        for (const {
            key: oC,
            value: aC
          }
          of(0, KC.ic)(CC)) switch (oC) {
          case "title":
            lC.push({
              key: DC ? "title" : "\xa9nam",
              value: pD(aC)
            });
            break;
          case "description":
            lC.push({
              key: DC ? "description" : "\xa9des",
              value: pD(aC)
            });
            break;
          case "artist":
            lC.push({
              key: DC ? "artist" : "\xa9ART",
              value: pD(aC)
            });
            break;
          case "album":
            lC.push({
              key: DC ? "album" : "\xa9alb",
              value: pD(aC)
            });
            break;
          case "albumArtist":
            lC.push({
              key: DC ? "album_artist" : "aART",
              value: pD(aC)
            });
            break;
          case "comment":
            lC.push({
              key: DC ? "comment" : "\xa9cmt",
              value: pD(aC)
            });
            break;
          case "genre":
            lC.push({
              key: DC ? "genre" : "\xa9gen",
              value: pD(aC)
            });
            break;
          case "beatsPerMinute":
            DC || lC.push({
              key: "tmpo",
              value: qC("data", [SC(21), SC(0), wC(aC)])
            });
            break;
          case "lyrics":
            lC.push({
              key: DC ? "lyrics" : "\xa9lyr",
              value: pD(aC)
            });
            break;
          case "date":
            lC.push({
              key: DC ? "date" : "\xa9day",
              value: pD(aC.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const CC of aC) "coverFront" === CC.kind && lC.push({
              key: "covr",
              value: qC("data", [SC(gD[CC.mimeType] ?? 0), SC(0), Array.from(CC.data)])
            });
            break;
          case "trackNumber":
            if (DC) {
              const DC = void 0 !== CC.tracksTotal ? `${aC}/${CC.tracksTotal}` : aC.toString();
              lC.push({
                key: "track",
                value: pD(DC)
              })
            } else lC.push({
              key: "trkn",
              value: qC("data", [SC(0), SC(0), wC(0), wC(aC), wC(CC.tracksTotal ?? 0), wC(0)])
            });
            break;
          case "discNumber":
            DC || lC.push({
              key: "disc",
              value: qC("data", [SC(0), SC(0), wC(0), wC(aC), wC(CC.discsTotal ?? 0), wC(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, KC.K)(oC)
        }
        if (CC.raw)
          for (const oC in CC.raw) {
            const aC = CC.raw[oC];
            null == aC || !DC && 4 !== oC.length || lC.some((CC => CC.key === oC)) || ("string" === typeof aC ? lC.push({
              key: oC,
              value: pD(aC)
            }) : aC instanceof Uint8Array ? lC.push({
              key: oC,
              value: qC("data", [SC(0), SC(0), Array.from(aC)])
            }) : aC instanceof kC.l && lC.push({
              key: oC,
              value: qC("data", [SC(gD[aC.mimeType] ?? 0), SC(0), Array.from(aC.data)])
            }))
          }
        return lC
      },
      YD = CC => {
        const DC = zD(CC, !1);
        return 0 === DC.length ? null : tC("meta", 0, 0, void 0, [NC(!1, "mdir", "", "appl"), qC("ilst", void 0, DC.map((CC => qC(CC.key, void 0, [CC.value]))))])
      },
      ND = CC => {
        const DC = zD(CC, !0);
        return 0 === DC.length ? null : qC("meta", void 0, [NC(!1, "mdta", ""), tC("keys", 0, 0, [SC(DC.length)], DC.map((CC => qC("mdta", [...KC.jd.encode(CC.key)])))), qC("ilst", void 0, DC.map(((CC, DC) => {
          const lC = String.fromCharCode(...SC(DC + 1));
          return qC(lC, void 0, [CC.value])
        })))])
      },
      pD = CC => qC("data", [SC(1), SC(0), ...KC.jd.encode(CC)]),
      Cl = (CC, DC) => {
        switch (CC) {
          case "avc":
            return DC.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return DC
        }
      },
      Dl = {
        avc: CC => CC.info.decoderConfig && qC("avcC", [...(0, KC.sd)(CC.info.decoderConfig.description)]),
        hevc: CC => CC.info.decoderConfig && qC("hvcC", [...(0, KC.sd)(CC.info.decoderConfig.description)]),
        vp8: bD,
        vp9: bD,
        av1: CC => qC("av1C", (0, aC.I)(CC.info.decoderConfig.codec)),
        prores: null
      },
      ll = (CC, DC, lC) => {
        switch (CC) {
          case "aac":
          case "mp3":
          case "vorbis":
            return "mp4a";
          case "opus":
            return "Opus";
          case "flac":
            return "fLaC";
          case "ulaw":
            return "ulaw";
          case "alaw":
            return "alaw";
          case "pcm-u8":
            return "raw ";
          case "pcm-s8":
            return "sowt";
          case "ac3":
            return "ac-3";
          case "eac3":
            return "ec-3";
          case "dts":
            return DC
        }
        if (lC) switch (CC) {
          case "pcm-s16":
            return "sowt";
          case "pcm-s16be":
            return "twos";
          case "pcm-s24":
          case "pcm-s24be":
            return "in24";
          case "pcm-s32":
          case "pcm-s32be":
            return "in32";
          case "pcm-f32":
          case "pcm-f32be":
            return "fl32";
          case "pcm-f64":
          case "pcm-f64be":
            return "fl64"
        } else switch (CC) {
          case "pcm-s16":
          case "pcm-s16be":
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
            return "ipcm";
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return "fpcm"
        }
      },
      ol = (CC, DC) => {
        switch (CC) {
          case "aac":
          case "mp3":
          case "vorbis":
            return hD;
          case "opus":
            return yD;
          case "flac":
            return iD;
          case "ac3":
            return RD;
          case "eac3":
            return ED;
          case "dts":
            return xD
        }
        if (DC) switch (CC) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return kD
        } else switch (CC) {
          case "pcm-s16":
          case "pcm-s16be":
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return XD
        }
        return null
      },
      al = {
        webvtt: "wvtt"
      },
      Pl = {
        webvtt: CC => qC("vttC", [...KC.jd.encode(CC.info.config.description)])
      },
      Al = CC => {
        (0, KC.O)(3 === CC.length);
        let DC = 0;
        for (let lC = 0; lC < 3; lC++) DC <<= 5, DC += CC.charCodeAt(lC) - 96;
        return DC
      };
    var Kl = lC(42136),
      Ll = lC(42140);
    const vl = CC => {
        const DC = CC.filePos,
          lC = bC(CC, 9),
          oC = new yC.b(lC);
        if (4095 !== oC.readBits(12)) return null;
        oC.skipBits(1);
        if (0 !== oC.readBits(2)) return null;
        const aC = oC.readBits(1),
          PC = oC.readBits(2) + 1,
          AC = oC.readBits(4);
        if (15 === AC) return null;
        oC.skipBits(1);
        const KC = oC.readBits(3);
        if (0 === KC) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        oC.skipBits(1), oC.skipBits(1), oC.skipBits(1), oC.skipBits(1);
        const LC = oC.readBits(13);
        oC.skipBits(11);
        const vC = oC.readBits(2) + 1;
        if (1 !== vC) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let cC = null;
        return 1 === aC ? CC.filePos -= 2 : cC = oC.readBits(16), {
          objectType: PC,
          samplingFrequencyIndex: AC,
          channelConfiguration: KC,
          frameLength: LC,
          numberOfAacFrames: vC,
          crcCheck: cC,
          startPos: DC
        }
      },
      bl = 57600,
      cl = CC => {
        const DC = {},
          lC = CC.track;
        return void 0 !== lC.metadata.name && (DC.name = lC.metadata.name), DC
      },
      hl = function(CC, DC) {
        const lC = CC * DC;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(lC) : lC
      },
      kl = CC => {
        if (0 === CC.samples.length) return 0;
        let DC = 1 / 0,
          lC = -1 / 0;
        for (let oC = 0; oC < CC.samples.length; oC++) {
          const aC = CC.samples[oC];
          aC.timestamp < DC && (DC = aC.timestamp), aC.timestamp + aC.duration > lC && (lC = aC.timestamp + aC.duration)
        }
        return DC === 1 / 0 ? 0 : lC - DC
      };
    class Ql extends QC {
      constructor(CC, DC) {
        super(CC), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new Ll.d, this.auxWriter = new Kl.b(this.auxTarget, !1), this.auxBoxWriter = new RC(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, KC.Ec)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = DC, this.formatOptions = {
          ...DC._options
        }, this.isQuickTime = DC instanceof ql, this.isCmaf = DC instanceof el, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (DC instanceof el ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const CC = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((CC => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : CC instanceof Ll.d)), this.boxWriter = new RC(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof Ll.d && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const CC = await this.output._getInitTarget(),
            DC = new Kl.b(CC, !0);
          DC.start(), this.initWriter = DC, this.initBoxWriter = new RC(DC)
        }
        const DC = this.output.tracks.some((CC => CC.isVideoTrack() && "avc" === CC.source._codec));
        {
          const CC = this.initBoxWriter ?? this.boxWriter;
          if ((0, KC.O)(CC), this.formatOptions.onFtyp && CC.writer.startTrackingWrites(), CC.writeBox((CC => {
              const DC = 512;
              return CC.isQuickTime ? qC("ftyp", [IC("qt  "), SC(DC), IC("qt  ")]) : CC.fragmented ? CC.cmaf ? qC("ftyp", [IC("iso5"), SC(DC), IC("iso5"), IC("iso6"), IC("mp41"), IC("cmfc"), IC("dash")]) : qC("ftyp", [IC("iso5"), SC(DC), IC("iso5"), IC("iso6"), IC("mp41")]) : qC("ftyp", [IC("isom"), SC(DC), IC("isom"), CC.holdsAvc ? IC("avc1") : [], IC("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: DC,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: DC,
              start: lC
            } = CC.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(DC, lC)
          }
          this.ftypSize = CC.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const lC of this.output.tracks)
            if (void 0 === lC.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, KC.O)(this.writer), (0, KC.O)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = OC(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const lC of this.output.tracks) lC.isVideoTrack() && lC.metadata.decoderConfig ? this.getVideoTrackData(lC, lC.metadata.primingPacket ?? null, {
          decoderConfig: lC.metadata.decoderConfig
        }) : lC.isAudioTrack() && lC.metadata.decoderConfig && this.getAudioTrackData(lC, lC.metadata.primingPacket ?? null, {
          decoderConfig: lC.metadata.decoderConfig
        });
        CC()
      }
      allTracksAreKnown() {
        for (const CC of this.output.tracks)
          if (!CC.source._closed && !this.trackDatas.some((DC => DC.track === CC))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const CC = this.trackDatas.map((CC => {
          if ("video" === CC.type) return CC.info.decoderConfig.codec;
          if ("audio" === CC.type) return CC.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [CC.track.source._codec]
        }));
        return (CC => {
          let DC = (CC.hasVideo ? "video/" : CC.hasAudio ? "audio/" : "application/") + (CC.isQuickTime ? "quicktime" : "mp4");
          CC.codecStrings.length > 0 && (DC += `; codecs="${[...new Set(CC.codecStrings)].join(", ")}"`);
          return DC
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((CC => "video" === CC.type)),
          hasAudio: this.trackDatas.some((CC => "audio" === CC.type)),
          codecStrings: CC
        })
      }
      getVideoTrackData(CC, DC, lC) {
        const oC = this.trackDatas.find((DC => DC.track === CC));
        if (oC) return oC;
        (0, aC.db)(lC, CC.source._codec), (0, KC.O)(lC), (0, KC.O)(lC.decoderConfig);
        const PC = {
          ...lC.decoderConfig
        };
        (0, KC.O)(void 0 !== PC.codedWidth), (0, KC.O)(void 0 !== PC.codedHeight);
        let AC = !1;
        if ("avc" !== CC.source._codec || PC.description) {
          if ("hevc" === CC.source._codec && !PC.description) {
            if (!DC) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const CC = (0, rC.N)(DC.data);
            if (!CC) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            PC.description = (0, rC.vb)(CC), AC = !0
          }
        } else {
          if (!DC) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const CC = (0, rC.I)(DC.data);
          if (!CC) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          PC.description = (0, rC.sb)(CC), AC = !0
        }
        const LC = (0, KC.mb)(1 / (CC.metadata.frameRate ?? bl), 1e6).den,
          vC = PC.displayAspectWidth,
          bC = PC.displayAspectHeight,
          cC = void 0 === vC || void 0 === bC ? {
            num: 1,
            den: 1
          } : (0, KC.dd)({
            num: vC * PC.codedHeight,
            den: bC * PC.codedWidth
          }),
          hC = "ap4h" === PC.codec || "ap4x" === PC.codec,
          kC = {
            muxer: this,
            track: CC,
            type: "video",
            info: {
              width: PC.codedWidth,
              height: PC.codedHeight,
              pixelAspectRatio: cC,
              decoderConfig: PC,
              requiresAnnexBTransformation: AC,
              hasAlphaChannel: hC
            },
            timescale: LC,
            samples: [],
            sampleQueue: [],
            timestampProcessingQueue: [],
            timeToSampleTable: [],
            compositionTimeOffsetTable: [],
            lastTimescaleUnits: null,
            lastSample: null,
            startTimestampOffset: null,
            finalizedChunks: [],
            currentChunk: null,
            compactlyCodedChunkTable: [],
            closed: !1,
            avgBitrate: CC.source._nominalBitrate ?? CC.metadata.averageBitrate ?? 0,
            maxBitrate: CC.source._nominalBitrate ?? CC.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(kC), this.trackDatas.sort(((CC, DC) => CC.track.id - DC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), kC
      }
      getAudioTrackData(CC, DC, lC) {
        const PC = this.trackDatas.find((DC => DC.track === CC));
        if (PC) return PC;
        (0, aC._)(lC, CC.source._codec), (0, KC.O)(lC), (0, KC.O)(lC.decoderConfig);
        const AC = {
          ...lC.decoderConfig
        };
        let vC = !1;
        if ("aac" === CC.source._codec && !AC.description) {
          if (!DC) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const CC = vl(LC.tempFromBytes(DC.data));
          if (!CC) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const lC = oC.e[CC.samplingFrequencyIndex],
            aC = oC.c[CC.channelConfiguration];
          if (void 0 === lC || void 0 === aC) throw new Error("Invalid ADTS frame header.");
          AC.description = (0, oC.h)({
            objectType: CC.objectType,
            outputSampleRate: lC,
            outputNumberOfChannels: aC
          }), vC = !0
        }
        if (!DC) {
          if ("ac3" === CC.source._codec || "eac3" === CC.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === CC.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const bC = {
          muxer: this,
          track: CC,
          type: "audio",
          info: {
            numberOfChannels: lC.decoderConfig.numberOfChannels,
            sampleRate: lC.decoderConfig.sampleRate,
            decoderConfig: AC,
            requiresPcmTransformation: !this.isFragmented && aC.p.includes(CC.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: vC,
            primingPacket: DC
          },
          timescale: AC.sampleRate,
          samples: [],
          sampleQueue: [],
          timestampProcessingQueue: [],
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          startTimestampOffset: null,
          finalizedChunks: [],
          currentChunk: null,
          compactlyCodedChunkTable: [],
          closed: !1,
          avgBitrate: CC.source._nominalBitrate ?? CC.metadata.averageBitrate ?? 0,
          maxBitrate: CC.source._nominalBitrate ?? CC.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(bC), this.trackDatas.sort(((CC, DC) => CC.track.id - DC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), bC
      }
      getSubtitleTrackData(CC, DC) {
        const lC = this.trackDatas.find((DC => DC.track === CC));
        if (lC) return lC;
        (0, aC.bb)(DC), (0, KC.O)(DC), (0, KC.O)(DC.config);
        const oC = {
          muxer: this,
          track: CC,
          type: "subtitle",
          info: {
            config: DC.config
          },
          timescale: 1e3,
          samples: [],
          sampleQueue: [],
          timestampProcessingQueue: [],
          timeToSampleTable: [],
          compositionTimeOffsetTable: [],
          lastTimescaleUnits: null,
          lastSample: null,
          startTimestampOffset: null,
          finalizedChunks: [],
          currentChunk: null,
          compactlyCodedChunkTable: [],
          closed: !1,
          avgBitrate: CC.source._nominalBitrate ?? CC.metadata.averageBitrate ?? 0,
          maxBitrate: CC.source._nominalBitrate ?? CC.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(oC), this.trackDatas.sort(((CC, DC) => CC.track.id - DC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), oC
      }
      async addEncodedVideoPacket(CC, DC, lC) {
        const oC = await this.mutex.acquire();
        try {
          const oC = this.getVideoTrackData(CC, DC, lC);
          let aC = DC.data;
          if (oC.info.requiresAnnexBTransformation) {
            const CC = [...(0, rC.$)(aC)].map((CC => aC.subarray(CC.offset, CC.offset + CC.length)));
            if (0 === CC.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            aC = (0, rC.y)(CC, 4)
          }
          this.validateTimestamp(oC.track, DC.timestamp, "key" === DC.type);
          const PC = this.createSampleForTrack(oC, aC, DC.timestamp, DC.duration, DC.type);
          await this.registerSample(oC, PC)
        } finally {
          oC()
        }
      }
      async addEncodedAudioPacket(CC, DC, lC) {
        const oC = await this.mutex.acquire();
        try {
          const oC = this.getAudioTrackData(CC, DC, lC);
          let PC = DC.data;
          if (oC.info.requiresAdtsStripping) {
            const CC = vl(LC.tempFromBytes(PC));
            if (!CC) throw new Error("Expected ADTS frame, didn't get one.");
            const DC = null === CC.crcCheck ? 7 : 9;
            PC = PC.subarray(DC)
          }
          this.validateTimestamp(oC.track, DC.timestamp, "key" === DC.type);
          let AC = DC.timestamp,
            KC = DC.duration;
          if (oC.info.requiresPcmTransformation) {
            const CC = (0, aC.W)(oC.info.decoderConfig.codec).sampleSize * oC.info.numberOfChannels;
            if (KC = PC.byteLength / CC / oC.info.sampleRate, null !== oC.info.expectedNextPcmPacketTimestamp) {
              const CC = AC - oC.info.expectedNextPcmPacketTimestamp;
              if (CC < .01) AC = oC.info.expectedNextPcmPacketTimestamp;
              else {
                const DC = await this.padWithSilence(oC, oC.info.expectedNextPcmPacketTimestamp, CC);
                AC = oC.info.expectedNextPcmPacketTimestamp + DC
              }
            }
            oC.info.expectedNextPcmPacketTimestamp = AC + KC
          }
          const vC = this.createSampleForTrack(oC, PC, AC, KC, DC.type);
          await this.registerSample(oC, vC)
        } finally {
          oC()
        }
      }
      async padWithSilence(CC, DC, lC) {
        const oC = hl(lC, CC.timescale);
        if (lC = oC / CC.timescale, oC > 0) {
          const {
            sampleSize: PC,
            silentValue: AC
          } = (0, aC.W)(CC.info.decoderConfig.codec), KC = oC * CC.info.numberOfChannels, LC = new Uint8Array(PC * KC).fill(AC), vC = this.createSampleForTrack(CC, new Uint8Array(LC.buffer), DC, lC, "key");
          await this.registerSample(CC, vC)
        }
        return lC
      }
      async addSubtitleCue(CC, DC, lC) {
        const oC = await this.mutex.acquire();
        try {
          const oC = this.getSubtitleTrackData(CC, lC);
          this.validateTimestamp(oC.track, DC.timestamp, !0), "webvtt" === CC.source._codec && (oC.cueQueue.push(DC), await this.processWebVTTCues(oC, DC.timestamp))
        } finally {
          oC()
        }
      }
      async processWebVTTCues(CC, DC) {
        for (; CC.cueQueue.length > 0;) {
          CC.lastCueEndTimestamp ??= Math.min(0, CC.cueQueue[0].timestamp);
          const lC = new Set([]);
          for (const vC of CC.cueQueue)(0, KC.O)(vC.timestamp <= DC), (0, KC.O)(CC.lastCueEndTimestamp <= vC.timestamp + vC.duration), lC.add(Math.max(vC.timestamp, CC.lastCueEndTimestamp)), lC.add(vC.timestamp + vC.duration);
          const oC = [...lC].sort(((CC, DC) => CC - DC)),
            aC = oC[0],
            PC = oC[1] ?? aC;
          if (DC < PC) break;
          if (CC.lastCueEndTimestamp < aC) {
            this.auxWriter.seek(0);
            const DC = VD();
            this.auxBoxWriter.writeBox(DC);
            const lC = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              oC = this.createSampleForTrack(CC, lC, CC.lastCueEndTimestamp, aC - CC.lastCueEndTimestamp, "key");
            await this.registerSample(CC, oC), CC.lastCueEndTimestamp = aC
          }
          this.auxWriter.seek(0);
          for (let DC = 0; DC < CC.cueQueue.length; DC++) {
            const lC = CC.cueQueue[DC];
            if (lC.timestamp >= PC) break;
            iC.j.lastIndex = 0;
            const oC = iC.j.test(lC.text),
              AC = lC.timestamp + lC.duration;
            let KC = CC.cueToSourceId.get(lC);
            if (void 0 === KC && PC < AC && (KC = CC.nextSourceId++, CC.cueToSourceId.set(lC, KC)), lC.notes) {
              const CC = WD(lC.notes);
              this.auxBoxWriter.writeBox(CC)
            }
            const LC = HD(lC.text, oC ? aC : null, lC.identifier ?? null, lC.settings ?? null, KC ?? null);
            this.auxBoxWriter.writeBox(LC), AC === PC && CC.cueQueue.splice(DC--, 1)
          }
          const AC = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            LC = this.createSampleForTrack(CC, AC, aC, PC - aC, "key");
          await this.registerSample(CC, LC), CC.lastCueEndTimestamp = PC
        }
      }
      createSampleForTrack(CC, DC, lC, oC, aC) {
        return {
          timestamp: lC,
          decodeTimestamp: lC,
          duration: oC,
          data: DC,
          size: DC.byteLength,
          type: aC,
          timescaleUnitsToNextSample: hl(oC, CC.timescale)
        }
      }
      processTimestamps(CC, DC) {
        if (0 === CC.timestampProcessingQueue.length) return;
        if ("audio" === CC.type && CC.info.requiresPcmTransformation) {
          (0, KC.O)(!this.isFragmented), CC.startTimestampOffset ??= CC.timestampProcessingQueue[0].timestamp;
          let DC = 0;
          for (let lC = 0; lC < CC.timestampProcessingQueue.length; lC++) {
            const oC = CC.timestampProcessingQueue[lC];
            DC += hl(oC.duration, CC.timescale)
          }
          if (0 === CC.timeToSampleTable.length) CC.timeToSampleTable.push({
            sampleCount: DC,
            sampleDelta: 1
          });
          else {
            (0, KC.lc)(CC.timeToSampleTable).sampleCount += DC
          }
          return void(CC.timestampProcessingQueue.length = 0)
        }
        const lC = CC.timestampProcessingQueue.map((CC => CC.timestamp)).sort(((CC, DC) => CC - DC));
        this.isFragmented ? CC.startTimestampOffset ??= Math.min(lC[0], 0) : CC.startTimestampOffset ??= lC[0];
        for (let oC = 0; oC < CC.timestampProcessingQueue.length; oC++) {
          const DC = CC.timestampProcessingQueue[oC];
          DC.decodeTimestamp = lC[oC];
          const aC = hl(DC.timestamp - DC.decodeTimestamp, CC.timescale),
            PC = hl(DC.duration, CC.timescale);
          if (null !== CC.lastTimescaleUnits) {
            (0, KC.O)(CC.lastSample);
            const lC = hl(DC.decodeTimestamp, CC.timescale, !1),
              oC = Math.round(lC - CC.lastTimescaleUnits);
            if ((0, KC.O)(oC >= 0), CC.lastTimescaleUnits += oC, CC.lastSample.timescaleUnitsToNextSample = oC, !this.isFragmented) {
              let DC = (0, KC.lc)(CC.timeToSampleTable);
              if ((0, KC.O)(DC), 1 === DC.sampleCount) {
                DC.sampleDelta = oC;
                const lC = CC.timeToSampleTable[CC.timeToSampleTable.length - 2];
                lC && lC.sampleDelta === oC && (lC.sampleCount++, CC.timeToSampleTable.pop(), DC = lC)
              } else DC.sampleDelta !== oC && (DC.sampleCount--, CC.timeToSampleTable.push(DC = {
                sampleCount: 1,
                sampleDelta: oC
              }));
              DC.sampleDelta === PC ? DC.sampleCount++ : CC.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: PC
              });
              const lC = (0, KC.lc)(CC.compositionTimeOffsetTable);
              (0, KC.O)(lC), lC.sampleCompositionTimeOffset === aC ? lC.sampleCount++ : CC.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: aC
              })
            }
          } else CC.lastTimescaleUnits = hl(DC.decodeTimestamp, CC.timescale, !1), this.isFragmented || (CC.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: PC
          }), CC.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: aC
          }));
          CC.lastSample = DC
        }
        if (CC.timestampProcessingQueue.length = 0, (0, KC.O)(CC.lastSample), (0, KC.O)(null !== CC.lastTimescaleUnits), void 0 !== DC && 0 === CC.lastSample.timescaleUnitsToNextSample) {
          (0, KC.O)("key" === DC.type);
          const lC = hl(DC.timestamp, CC.timescale, !1),
            oC = Math.round(lC - CC.lastTimescaleUnits);
          CC.lastSample.timescaleUnitsToNextSample = oC
        }
      }
      async registerSample(CC, DC) {
        "key" === DC.type && this.processTimestamps(CC, DC), CC.timestampProcessingQueue.push(DC), this.isFragmented ? (CC.sampleQueue.push(DC), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(CC, DC) : await this.addSampleToTrack(CC, DC)
      }
      async addSampleToTrack(CC, DC) {
        if (!this.isFragmented && (CC.samples.push(DC), "reserve" === this.fastStart)) {
          const DC = CC.track.metadata.maximumPacketCount;
          if ((0, KC.O)(void 0 !== DC), CC.samples.length > DC) throw new Error(`Track #${CC.track.id} has already reached the maximum packet count (${DC}). Either add less packets or increase the maximum packet count.`)
        }
        let lC = !1;
        if (CC.currentChunk) {
          CC.currentChunk.startTimestamp = Math.min(CC.currentChunk.startTimestamp, DC.timestamp);
          const oC = DC.timestamp - CC.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const aC = this.trackDatas.every((lC => {
              if (CC === lC) return "key" === DC.type;
              const oC = lC.sampleQueue[0];
              return oC ? "key" === oC.type : lC.closed
            }));
            oC >= this.minimumFragmentDuration && aC && DC.timestamp > this.maxWrittenTimestamp && (lC = !0, await this.finalizeFragment())
          } else lC = oC >= .5
        } else lC = !0;
        lC && (CC.currentChunk && await this.finalizeCurrentChunk(CC), CC.currentChunk = {
          startTimestamp: DC.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, KC.O)(CC.currentChunk), CC.currentChunk.samples.push(DC), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, DC.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, DC.timestamp + DC.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, DC.timestamp))
      }
      async finalizeCurrentChunk(CC) {
        if ((0, KC.O)(!this.isFragmented), (0, KC.O)(this.writer), !CC.currentChunk) return;
        CC.finalizedChunks.push(CC.currentChunk), this.finalizedChunks.push(CC.currentChunk);
        let DC = CC.currentChunk.samples.length;
        if ("audio" === CC.type && CC.info.requiresPcmTransformation && (DC = CC.currentChunk.samples.reduce(((DC, lC) => DC + hl(lC.duration, CC.timescale)), 0)), 0 !== CC.compactlyCodedChunkTable.length && (0, KC.lc)(CC.compactlyCodedChunkTable).samplesPerChunk === DC || CC.compactlyCodedChunkTable.push({
            firstChunk: CC.finalizedChunks.length,
            samplesPerChunk: DC
          }), "in-memory" !== this.fastStart) {
          CC.currentChunk.offset = this.writer.getPos();
          for (const DC of CC.currentChunk.samples)(0, KC.O)(DC.data), this.writer.write(DC.data), DC.data = null;
          await this.writer.flush()
        } else CC.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, KC.O)(this.isFragmented), CC || this.allTracksAreKnown()) CC: for (;;) {
          let DC = null,
            lC = 1 / 0;
          for (const aC of this.trackDatas) {
            if (!CC && 0 === aC.sampleQueue.length && !aC.closed) break CC;
            aC.sampleQueue.length > 0 && aC.sampleQueue[0].timestamp < lC && (DC = aC, lC = aC.sampleQueue[0].timestamp)
          }
          if (!DC) break;
          const oC = DC.sampleQueue.shift();
          await this.addSampleToTrack(DC, oC)
        }
      }
      async finalizeFragment() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, KC.O)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const CC = this.initBoxWriter ?? this.boxWriter;
          (0, KC.O)(CC), this.formatOptions.onMoov && CC.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const DC = VC(this);
          if (CC.writeBox(DC), this.formatOptions.onMoov) {
            const {
              data: DC,
              start: lC
            } = CC.writer.stopTrackingWrites();
            this.formatOptions.onMoov(DC, lC)
          }
          if (this.isCmaf) {
            (0, KC.O)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new RC(this.writer);
            const CC = this.boxWriter.measureBox(FC()),
              DC = this.boxWriter.measureBox(JC(this, 0));
            this.segmentHeaderSize = CC + DC, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, KC.O)(this.writer), (0, KC.O)(this.boxWriter);
        const DC = this.trackDatas.filter((CC => CC.currentChunk));
        if (0 === DC.length) return void(CC && await this.writer.flush());
        const lC = this.nextFragmentNumber++,
          oC = dD(lC, DC),
          aC = this.writer.getPos(),
          PC = aC + this.boxWriter.measureBox(oC);
        let AC = PC + 8,
          LC = 1 / 0;
        for (let kC = 0; kC < DC.length; kC++) {
          const CC = DC[kC];
          (0, KC.O)(CC.currentChunk), (0, KC.O)(null !== CC.startTimestampOffset), CC.currentChunk.offset = AC, CC.currentChunk.moofOffset = aC, CC.currentChunk.trafIndex = kC, CC.currentChunk.startTimestamp -= CC.startTimestampOffset;
          for (const DC of CC.currentChunk.samples) AC += DC.size, DC.timestamp -= CC.startTimestampOffset, DC.decodeTimestamp -= CC.startTimestampOffset;
          LC = Math.min(LC, CC.currentChunk.startTimestamp)
        }
        const vC = AC - PC,
          bC = vC >= 2 ** 32;
        if (bC)
          for (const KC of DC) KC.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const cC = dD(lC, DC);
        if (this.boxWriter.writeBox(cC), this.formatOptions.onMoof) {
          const {
            data: CC,
            start: DC
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(CC, DC, LC)
        }(0, KC.O)(this.writer.getPos() === PC), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const hC = OC(bC);
        hC.size = vC, this.boxWriter.writeBox(hC), this.writer.seek(PC + (bC ? 16 : 8));
        for (const KC of DC)
          for (const CC of KC.currentChunk.samples) this.writer.write(CC.data), CC.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: CC,
            start: DC
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(CC, DC)
        }
        for (const KC of DC) KC.finalizedChunks.push(KC.currentChunk), this.finalizedChunks.push(KC.currentChunk), KC.currentChunk = null;
        CC && await this.writer.flush()
      }
      async registerSampleFastStartReserve(CC, DC) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(CC, DC)) : CC.sampleQueue.push(DC)
      }
      async createFastStartReserveMdat() {
        (0, KC.O)(this.writer), (0, KC.O)(this.boxWriter), this.ensureOneEnabledTrack();
        const CC = VC(this),
          DC = this.boxWriter.measureBox(CC) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, KC.O)(null !== this.ftypSize), this.writer.seek(this.ftypSize + DC), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = OC(!0), this.boxWriter.writeBox(this.mdat);
        for (const lC of this.trackDatas) {
          for (const CC of lC.sampleQueue) await this.addSampleToTrack(lC, CC);
          lC.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, KC.O)("reserve" === this.fastStart);
        let CC = 0;
        for (const DC of this.trackDatas) {
          const lC = DC.track.metadata.maximumPacketCount;
          (0, KC.O)(void 0 !== lC), CC += 8 * Math.ceil(2 / 3 * lC), CC += 4 * lC, CC += 8 * Math.ceil(2 / 3 * lC), CC += 12 * Math.ceil(2 / 3 * lC), CC += 4 * lC, CC += 8 * lC
        }
        return CC
      }
      async onTrackClose(CC) {
        const DC = await this.mutex.acquire(),
          lC = this.trackDatas.find((DC => DC.track === CC));
        lC && (lC.closed = !0, "subtitle" === lC.type && "webvtt" === CC.source._codec && await this.processWebVTTCues(lC, 1 / 0), this.processTimestamps(lC)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), DC()
      }
      ensureOneEnabledTrack() {
        for (const CC of ["video", "audio", "subtitle"]) {
          const DC = this.trackDatas.filter((DC => DC.type === CC));
          if (0 === DC.length) continue;
          if (!DC.some((CC => !1 !== CC.track.metadata.disposition?.default))) {
            const CC = DC[0];
            CC.track.metadata.disposition = {
              ...CC.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, KC.O)(this.isFragmented);
        const CC = await this.mutex.acquire();
        try {
          for (const CC of this.trackDatas) "subtitle" === CC.type && "webvtt" === CC.track.source._codec && await this.processWebVTTCues(CC, 1 / 0), this.processTimestamps(CC);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          CC()
        }
      }
      async finalize() {
        const CC = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const lC of this.trackDatas) lC.closed = !0, "subtitle" === lC.type && "webvtt" === lC.track.source._codec && await this.processWebVTTCues(lC, 1 / 0), this.processTimestamps(lC);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const lC of this.trackDatas) {
            await this.finalizeCurrentChunk(lC);
            const CC = kl(lC);
            if (CC > 0) {
              let DC = 0;
              for (const CC of lC.samples) DC += CC.size;
              lC.avgBitrate = Math.round(8 * DC / CC)
            } else lC.avgBitrate = 0;
            let DC = 0,
              oC = 0,
              aC = 0;
            for (let PC = 0; PC < lC.samples.length; PC++) {
              const CC = lC.samples[PC];
              for (oC += CC.size; CC.decodeTimestamp - lC.samples[DC].decodeTimestamp >= 1;) oC -= lC.samples[DC].size, DC++;
              aC = Math.max(aC, oC)
            }
            if (lC.maxBitrate = 8 * aC, null !== lC.startTimestampOffset)
              for (let PC = 0; PC < lC.samples.length; PC++) {
                const CC = lC.samples[PC];
                CC.timestamp -= lC.startTimestampOffset, CC.decodeTimestamp -= lC.startTimestampOffset
              }
          }
        if ((0, KC.O)(this.writer), (0, KC.O)(this.boxWriter), "in-memory" === this.fastStart) {
          let CC;
          this.mdat = OC(!1);
          for (let lC = 0; lC < 2; lC++) {
            const DC = VC(this),
              lC = this.boxWriter.measureBox(DC);
            CC = this.boxWriter.measureBox(this.mdat);
            let oC = this.writer.getPos() + lC + CC;
            for (const aC of this.finalizedChunks) {
              aC.offset = oC;
              for (const {
                  data: DC
                }
                of aC.samples)(0, KC.O)(DC), oC += DC.byteLength, CC += DC.byteLength
            }
            if (oC < 2 ** 32) break;
            CC >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const DC = VC(this);
          if (this.boxWriter.writeBox(DC), this.formatOptions.onMoov) {
            const {
              data: CC,
              start: DC
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(CC, DC)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = CC, this.boxWriter.writeBox(this.mdat);
          for (const lC of this.finalizedChunks)
            for (const CC of lC.samples)(0, KC.O)(CC.data), this.writer.write(CC.data), CC.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: CC,
              start: DC
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(CC, DC)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const CC = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(FC()), this.boxWriter.writeBox(JC(this, CC))
          } else {
            const CC = this.writer.getPos(),
              lC = (DC = this.trackDatas, qC("mfra", void 0, [...DC.map(JD), OD()]));
            this.boxWriter.writeBox(lC);
            const oC = this.writer.getPos() - CC;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(oC)
          }
        else {
          (0, KC.O)(this.mdat);
          const CC = this.boxWriter.offsets.get(this.mdat);
          (0, KC.O)(void 0 !== CC);
          const DC = this.writer.getPos() - CC;
          if (this.mdat.size = DC, this.mdat.largeSize = DC >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: CC,
              start: DC
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(CC, DC)
          }
          const lC = VC(this);
          if ("reserve" === this.fastStart) {
            (0, KC.O)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(lC);
            const CC = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: CC
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(lC);
          if (this.formatOptions.onMoov) {
            const {
              data: CC,
              start: DC
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(CC, DC)
          }
        }
        var DC;
        CC()
      }
    }
    class rl {
      constructor(CC) {
        this.value = CC
      }
    }
    class yl {
      constructor(CC) {
        this.value = CC
      }
    }
    class il {
      constructor(CC) {
        this.value = CC
      }
    }
    class Xl {
      constructor(CC) {
        this.value = CC
      }
    }
    var Rl;
    ! function(CC) {
      CC[CC.EBML = 440786851] = "EBML", CC[CC.EBMLVersion = 17030] = "EBMLVersion", CC[CC.EBMLReadVersion = 17143] = "EBMLReadVersion", CC[CC.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", CC[CC.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", CC[CC.DocType = 17026] = "DocType", CC[CC.DocTypeVersion = 17031] = "DocTypeVersion", CC[CC.DocTypeReadVersion = 17029] = "DocTypeReadVersion", CC[CC.Void = 236] = "Void", CC[CC.Segment = 408125543] = "Segment", CC[CC.SeekHead = 290298740] = "SeekHead", CC[CC.Seek = 19899] = "Seek", CC[CC.SeekID = 21419] = "SeekID", CC[CC.SeekPosition = 21420] = "SeekPosition", CC[CC.Duration = 17545] = "Duration", CC[CC.Info = 357149030] = "Info", CC[CC.TimestampScale = 2807729] = "TimestampScale", CC[CC.MuxingApp = 19840] = "MuxingApp", CC[CC.WritingApp = 22337] = "WritingApp", CC[CC.Tracks = 374648427] = "Tracks", CC[CC.TrackEntry = 174] = "TrackEntry", CC[CC.TrackNumber = 215] = "TrackNumber", CC[CC.TrackUID = 29637] = "TrackUID", CC[CC.TrackType = 131] = "TrackType", CC[CC.FlagEnabled = 185] = "FlagEnabled", CC[CC.FlagDefault = 136] = "FlagDefault", CC[CC.FlagForced = 21930] = "FlagForced", CC[CC.FlagOriginal = 21934] = "FlagOriginal", CC[CC.FlagHearingImpaired = 21931] = "FlagHearingImpaired", CC[CC.FlagVisualImpaired = 21932] = "FlagVisualImpaired", CC[CC.FlagCommentary = 21935] = "FlagCommentary", CC[CC.FlagLacing = 156] = "FlagLacing", CC[CC.Name = 21358] = "Name", CC[CC.Language = 2274716] = "Language", CC[CC.LanguageBCP47 = 2274717] = "LanguageBCP47", CC[CC.CodecID = 134] = "CodecID", CC[CC.CodecPrivate = 25506] = "CodecPrivate", CC[CC.CodecDelay = 22186] = "CodecDelay", CC[CC.SeekPreRoll = 22203] = "SeekPreRoll", CC[CC.DefaultDuration = 2352003] = "DefaultDuration", CC[CC.Video = 224] = "Video", CC[CC.PixelWidth = 176] = "PixelWidth", CC[CC.PixelHeight = 186] = "PixelHeight", CC[CC.DisplayWidth = 21680] = "DisplayWidth", CC[CC.DisplayHeight = 21690] = "DisplayHeight", CC[CC.DisplayUnit = 21682] = "DisplayUnit", CC[CC.AlphaMode = 21440] = "AlphaMode", CC[CC.Audio = 225] = "Audio", CC[CC.SamplingFrequency = 181] = "SamplingFrequency", CC[CC.Channels = 159] = "Channels", CC[CC.BitDepth = 25188] = "BitDepth", CC[CC.SimpleBlock = 163] = "SimpleBlock", CC[CC.BlockGroup = 160] = "BlockGroup", CC[CC.Block = 161] = "Block", CC[CC.BlockAdditions = 30113] = "BlockAdditions", CC[CC.BlockMore = 166] = "BlockMore", CC[CC.BlockAdditional = 165] = "BlockAdditional", CC[CC.BlockAddID = 238] = "BlockAddID", CC[CC.BlockDuration = 155] = "BlockDuration", CC[CC.ReferenceBlock = 251] = "ReferenceBlock", CC[CC.Cluster = 524531317] = "Cluster", CC[CC.Timestamp = 231] = "Timestamp", CC[CC.Cues = 475249515] = "Cues", CC[CC.CuePoint = 187] = "CuePoint", CC[CC.CueTime = 179] = "CueTime", CC[CC.CueTrackPositions = 183] = "CueTrackPositions", CC[CC.CueTrack = 247] = "CueTrack", CC[CC.CueClusterPosition = 241] = "CueClusterPosition", CC[CC.Colour = 21936] = "Colour", CC[CC.MatrixCoefficients = 21937] = "MatrixCoefficients", CC[CC.TransferCharacteristics = 21946] = "TransferCharacteristics", CC[CC.Primaries = 21947] = "Primaries", CC[CC.Range = 21945] = "Range", CC[CC.Projection = 30320] = "Projection", CC[CC.ProjectionType = 30321] = "ProjectionType", CC[CC.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", CC[CC.ProjectionPosePitch = 30324] = "ProjectionPosePitch", CC[CC.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", CC[CC.Attachments = 423732329] = "Attachments", CC[CC.AttachedFile = 24999] = "AttachedFile", CC[CC.FileDescription = 18046] = "FileDescription", CC[CC.FileName = 18030] = "FileName", CC[CC.FileMediaType = 18016] = "FileMediaType", CC[CC.FileData = 18012] = "FileData", CC[CC.FileUID = 18094] = "FileUID", CC[CC.Chapters = 272869232] = "Chapters", CC[CC.Tags = 307544935] = "Tags", CC[CC.Tag = 29555] = "Tag", CC[CC.Targets = 25536] = "Targets", CC[CC.TargetTypeValue = 26826] = "TargetTypeValue", CC[CC.TargetType = 25546] = "TargetType", CC[CC.TagTrackUID = 25541] = "TagTrackUID", CC[CC.TagEditionUID = 25545] = "TagEditionUID", CC[CC.TagChapterUID = 25540] = "TagChapterUID", CC[CC.TagAttachmentUID = 25542] = "TagAttachmentUID", CC[CC.SimpleTag = 26568] = "SimpleTag", CC[CC.TagName = 17827] = "TagName", CC[CC.TagLanguage = 17530] = "TagLanguage", CC[CC.TagString = 17543] = "TagString", CC[CC.TagBinary = 17541] = "TagBinary", CC[CC.ContentEncodings = 28032] = "ContentEncodings", CC[CC.ContentEncoding = 25152] = "ContentEncoding", CC[CC.ContentEncodingOrder = 20529] = "ContentEncodingOrder", CC[CC.ContentEncodingScope = 20530] = "ContentEncodingScope", CC[CC.ContentCompression = 20532] = "ContentCompression", CC[CC.ContentCompAlgo = 16980] = "ContentCompAlgo", CC[CC.ContentCompSettings = 16981] = "ContentCompSettings", CC[CC.ContentEncryption = 20533] = "ContentEncryption"
    }(Rl || (Rl = {}));
    Rl.EBML, Rl.Segment, Rl.SeekHead, Rl.Info, Rl.Cluster, Rl.Tracks, Rl.Cues, Rl.Attachments, Rl.Chapters, Rl.Tags;
    const El = CC => CC < 256 ? 1 : CC < 65536 ? 2 : CC < 1 << 24 ? 3 : CC < 2 ** 32 ? 4 : CC < 2 ** 40 ? 5 : 6,
      xl = CC => CC < 256n ? 1 : CC < 65536n ? 2 : CC < 1n << 24n ? 3 : CC < 1n << 32n ? 4 : CC < 1n << 40n ? 5 : CC < 1n << 48n ? 6 : CC < 1n << 56n ? 7 : 8,
      nl = CC => CC >= -64 && CC < 64 ? 1 : CC >= -8192 && CC < 8192 ? 2 : CC >= -1048576 && CC < 1 << 20 ? 3 : CC >= -(1 << 27) && CC < 1 << 27 ? 4 : CC >= -(2 ** 34) && CC < 2 ** 34 ? 5 : 6;
    class wl {
      constructor(CC) {
        this.writer = CC, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(CC) {
        this.helperView.setUint8(0, CC), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(CC) {
        this.helperView.setFloat32(0, CC, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(CC) {
        this.helperView.setFloat64(0, CC, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : El(CC),
          lC = 0;
        switch (DC) {
          case 6:
            this.helperView.setUint8(lC++, CC / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(lC++, CC / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(lC++, CC >> 24);
          case 3:
            this.helperView.setUint8(lC++, CC >> 16);
          case 2:
            this.helperView.setUint8(lC++, CC >> 8);
          case 1:
            this.helperView.setUint8(lC++, CC);
            break;
          default:
            throw new Error("Bad unsigned int size " + DC)
        }
        this.writer.write(this.helper.subarray(0, lC))
      }
      writeUnsignedBigInt(CC) {
        let DC = 0;
        for (let lC = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xl(CC)) - 1; lC >= 0; lC--) this.helperView.setUint8(DC++, Number(CC >> BigInt(8 * lC) & 0xffn));
        this.writer.write(this.helper.subarray(0, DC))
      }
      writeSignedInt(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nl(CC);
        CC < 0 && (CC += 2 ** (8 * DC)), this.writeUnsignedInt(CC, DC)
      }
      writeVarInt(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (CC => {
            if (CC < 127) return 1;
            if (CC < 16383) return 2;
            if (CC < 2097151) return 3;
            if (CC < 268435455) return 4;
            if (CC < 2 ** 35 - 1) return 5;
            if (CC < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + CC)
          })(CC),
          lC = 0;
        switch (DC) {
          case 1:
            this.helperView.setUint8(lC++, 128 | CC);
            break;
          case 2:
            this.helperView.setUint8(lC++, 64 | CC >> 8), this.helperView.setUint8(lC++, CC);
            break;
          case 3:
            this.helperView.setUint8(lC++, 32 | CC >> 16), this.helperView.setUint8(lC++, CC >> 8), this.helperView.setUint8(lC++, CC);
            break;
          case 4:
            this.helperView.setUint8(lC++, 16 | CC >> 24), this.helperView.setUint8(lC++, CC >> 16), this.helperView.setUint8(lC++, CC >> 8), this.helperView.setUint8(lC++, CC);
            break;
          case 5:
            this.helperView.setUint8(lC++, 8 | CC / 2 ** 32 & 7), this.helperView.setUint8(lC++, CC >> 24), this.helperView.setUint8(lC++, CC >> 16), this.helperView.setUint8(lC++, CC >> 8), this.helperView.setUint8(lC++, CC);
            break;
          case 6:
            this.helperView.setUint8(lC++, 4 | CC / 2 ** 40 & 3), this.helperView.setUint8(lC++, CC / 2 ** 32 | 0), this.helperView.setUint8(lC++, CC >> 24), this.helperView.setUint8(lC++, CC >> 16), this.helperView.setUint8(lC++, CC >> 8), this.helperView.setUint8(lC++, CC);
            break;
          default:
            throw new Error("Bad EBML varint size " + DC)
        }
        this.writer.write(this.helper.subarray(0, lC))
      }
      writeAsciiString(CC) {
        this.writer.write(new Uint8Array(CC.split("").map((CC => CC.charCodeAt(0)))))
      }
      writeEBML(CC) {
        if (null !== CC)
          if (CC instanceof Uint8Array) this.writer.write(CC);
          else if (Array.isArray(CC))
          for (const DC of CC) this.writeEBML(DC);
        else if (this.offsets.set(CC, this.writer.getPos()), this.writeUnsignedInt(CC.id), Array.isArray(CC.data)) {
          const DC = this.writer.getPos(),
            lC = -1 === CC.size ? 1 : CC.size ?? 4; - 1 === CC.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + lC);
          const oC = this.writer.getPos();
          if (this.dataOffsets.set(CC, oC), this.writeEBML(CC.data), -1 !== CC.size) {
            const CC = this.writer.getPos() - oC,
              aC = this.writer.getPos();
            this.writer.seek(DC), this.writeVarInt(CC, lC), this.writer.seek(aC)
          }
        } else if ("number" === typeof CC.data) {
          const DC = CC.size ?? El(CC.data);
          this.writeVarInt(DC), this.writeUnsignedInt(CC.data, DC)
        } else if ("bigint" === typeof CC.data) {
          const DC = CC.size ?? xl(CC.data);
          this.writeVarInt(DC), this.writeUnsignedBigInt(CC.data, DC)
        } else if ("string" === typeof CC.data) this.writeVarInt(CC.data.length), this.writeAsciiString(CC.data);
        else if (CC.data instanceof Uint8Array) this.writeVarInt(CC.data.byteLength, CC.size), this.writer.write(CC.data);
        else if (CC.data instanceof rl) this.writeVarInt(4), this.writeFloat32(CC.data.value);
        else if (CC.data instanceof yl) this.writeVarInt(8), this.writeFloat64(CC.data.value);
        else if (CC.data instanceof il) {
          const DC = CC.size ?? nl(CC.data.value);
          this.writeVarInt(DC), this.writeSignedInt(CC.data.value, DC)
        } else if (CC.data instanceof Xl) {
          const DC = KC.jd.encode(CC.data.value);
          this.writeVarInt(DC.length), this.writer.write(DC)
        } else(0, KC.K)(CC.data)
      }
    }
    const ul = {
      avc: "V_MPEG4/ISO/AVC",
      hevc: "V_MPEGH/ISO/HEVC",
      vp8: "V_VP8",
      vp9: "V_VP9",
      av1: "V_AV1",
      prores: "V_PRORES",
      aac: "A_AAC",
      mp3: "A_MPEG/L3",
      opus: "A_OPUS",
      vorbis: "A_VORBIS",
      flac: "A_FLAC",
      ac3: "A_AC3",
      eac3: "A_EAC3",
      dts: "A_DTS",
      "pcm-u8": "A_PCM/INT/LIT",
      "pcm-s16": "A_PCM/INT/LIT",
      "pcm-s16be": "A_PCM/INT/BIG",
      "pcm-s24": "A_PCM/INT/LIT",
      "pcm-s24be": "A_PCM/INT/BIG",
      "pcm-s32": "A_PCM/INT/LIT",
      "pcm-s32be": "A_PCM/INT/BIG",
      "pcm-f32": "A_PCM/FLOAT/IEEE",
      "pcm-f64": "A_PCM/FLOAT/IEEE",
      webvtt: "S_TEXT/WEBVTT"
    };
    const jl = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class Sl extends QC {
      constructor(CC, DC) {
        super(CC), this.trackDatas = [], this.allTracksKnown = (0, KC.Ec)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = DC
      }
      async start() {
        const CC = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new wl(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const DC of this.output.tracks) DC.isVideoTrack() && DC.metadata.decoderConfig ? this.getVideoTrackData(DC, DC.metadata.primingPacket ?? null, {
          decoderConfig: DC.metadata.decoderConfig
        }) : DC.isAudioTrack() && DC.metadata.decoderConfig && this.getAudioTrackData(DC, DC.metadata.primingPacket ?? null, {
          decoderConfig: DC.metadata.decoderConfig
        });
        CC()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const CC = {
          id: Rl.EBML,
          data: [{
            id: Rl.EBMLVersion,
            data: 1
          }, {
            id: Rl.EBMLReadVersion,
            data: 1
          }, {
            id: Rl.EBMLMaxIDLength,
            data: 4
          }, {
            id: Rl.EBMLMaxSizeLength,
            data: 8
          }, {
            id: Rl.DocType,
            data: this.format instanceof Fl ? "webm" : "matroska"
          }, {
            id: Rl.DocTypeVersion,
            data: 4
          }, {
            id: Rl.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(CC), this.format._options.onEbmlHeader) {
          const {
            data: CC,
            start: DC
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(CC, DC)
        }
      }
      maybeCreateSeekHead(CC) {
        if (this.format._options.appendOnly) return;
        const DC = new Uint8Array([28, 83, 187, 107]),
          lC = new Uint8Array([21, 73, 169, 102]),
          oC = new Uint8Array([22, 84, 174, 107]),
          aC = new Uint8Array([25, 65, 164, 105]),
          PC = new Uint8Array([18, 84, 195, 103]),
          AC = {
            id: Rl.SeekHead,
            data: [{
              id: Rl.Seek,
              data: [{
                id: Rl.SeekID,
                data: lC
              }, {
                id: Rl.SeekPosition,
                size: 5,
                data: CC ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: Rl.Seek,
              data: [{
                id: Rl.SeekID,
                data: oC
              }, {
                id: Rl.SeekPosition,
                size: 5,
                data: CC ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: Rl.Seek,
              data: [{
                id: Rl.SeekID,
                data: aC
              }, {
                id: Rl.SeekPosition,
                size: 5,
                data: CC ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: Rl.Seek,
              data: [{
                id: Rl.SeekID,
                data: PC
              }, {
                id: Rl.SeekPosition,
                size: 5,
                data: CC ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: Rl.Seek,
              data: [{
                id: Rl.SeekID,
                data: DC
              }, {
                id: Rl.SeekPosition,
                size: 5,
                data: CC ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = AC
      }
      createSegmentInfo() {
        const CC = {
          id: Rl.Duration,
          data: new yl(0)
        };
        this.segmentDuration = CC;
        const DC = {
          id: Rl.Info,
          data: [{
            id: Rl.TimestampScale,
            data: 1e6
          }, {
            id: Rl.MuxingApp,
            data: XC.c
          }, {
            id: Rl.WritingApp,
            data: XC.c
          }, this.format._options.appendOnly ? null : CC]
        };
        this.segmentInfo = DC
      }
      createTracks() {
        const CC = {
          id: Rl.Tracks,
          data: []
        };
        this.tracksElement = CC;
        for (const DC of this.trackDatas) {
          let lC = ul[DC.track.source._codec];
          (0, KC.O)(lC), "audio" === DC.type && "dts" === DC.track.source._codec && ("dtse" === DC.info.decoderConfig.codec ? lC = "A_DTS/EXPRESS" : "dtsl" === DC.info.decoderConfig.codec && (lC = "A_DTS/LOSSLESS"));
          let oC = 0;
          if ("audio" === DC.type && "opus" === DC.track.source._codec) {
            oC = 8e7;
            const CC = DC.info.decoderConfig.description;
            if (CC) {
              const DC = (0, KC.sd)(CC),
                lC = (0, rC.nb)(DC);
              oC = Math.round(lC.preSkip / aC.l * 1e9)
            }
          }
          CC.data.push({
            id: Rl.TrackEntry,
            data: [{
              id: Rl.TrackNumber,
              data: DC.track.id
            }, {
              id: Rl.TrackUID,
              data: DC.track.id
            }, {
              id: Rl.TrackType,
              data: jl[DC.type]
            }, !1 === DC.track.metadata.disposition?.default ? {
              id: Rl.FlagDefault,
              data: 0
            } : null, DC.track.metadata.disposition?.forced ? {
              id: Rl.FlagForced,
              data: 1
            } : null, DC.track.metadata.disposition?.hearingImpaired ? {
              id: Rl.FlagHearingImpaired,
              data: 1
            } : null, DC.track.metadata.disposition?.visuallyImpaired ? {
              id: Rl.FlagVisualImpaired,
              data: 1
            } : null, DC.track.metadata.disposition?.original ? {
              id: Rl.FlagOriginal,
              data: 1
            } : null, DC.track.metadata.disposition?.commentary ? {
              id: Rl.FlagCommentary,
              data: 1
            } : null, {
              id: Rl.FlagLacing,
              data: 0
            }, {
              id: Rl.Language,
              data: DC.track.metadata.languageCode ?? KC.D
            }, {
              id: Rl.CodecID,
              data: lC
            }, DC.codecPrivate ? {
              id: Rl.CodecPrivate,
              data: (0, KC.sd)(DC.codecPrivate)
            } : null, oC > 0 ? {
              id: Rl.SeekPreRoll,
              data: oC
            } : null, void 0 !== DC.track.metadata.name ? {
              id: Rl.Name,
              data: new Xl(DC.track.metadata.name)
            } : null, "video" === DC.type ? this.videoSpecificTrackInfo(DC) : null, "audio" === DC.type ? this.audioSpecificTrackInfo(DC) : null, "subtitle" === DC.type ? this.subtitleSpecificTrackInfo(DC) : null]
          })
        }
      }
      videoSpecificTrackInfo(CC) {
        const {
          frameRate: DC,
          transformationMatrix: lC
        } = CC.track.metadata, oC = [DC ? {
          id: Rl.DefaultDuration,
          data: 1e9 / DC
        } : null];
        let aC, PC, AC;
        if (lC) {
          aC = (0, KC.ob)(lC);
          const CC = (0, KC.uc)((0, KC.Qc)(-aC), lC);
          PC = Math.sign(CC[0]), AC = Math.sign(CC[4]), -1 === AC && (AC = 1, PC = -PC, aC = (0, KC.xc)(aC + 180))
        } else aC = CC.track.metadata.rotation ?? 0, PC = CC.track.metadata.flip ? -1 : 1, AC = 1;
        const LC = aC ? (0, KC.xc)(-1 === PC ? aC : -aC) : 0,
          vC = Math.round(Math.acos(PC) * KC.s),
          bC = Math.round(Math.acos(AC) * KC.s),
          cC = !!CC.info.aspectRatio && CC.info.aspectRatio.num * CC.info.height !== CC.info.aspectRatio.den * CC.info.width,
          hC = CC.info.decoderConfig.colorSpace,
          kC = {
            id: Rl.Video,
            data: [{
              id: Rl.PixelWidth,
              data: CC.info.width
            }, {
              id: Rl.PixelHeight,
              data: CC.info.height
            }, cC ? {
              id: Rl.DisplayWidth,
              data: CC.info.aspectRatio.num
            } : null, cC ? {
              id: Rl.DisplayHeight,
              data: CC.info.aspectRatio.den
            } : null, cC ? {
              id: Rl.DisplayUnit,
              data: 3
            } : null, CC.info.alphaMode ? {
              id: Rl.AlphaMode,
              data: 1
            } : null, (0, KC.ib)(hC) ? null : {
              id: Rl.Colour,
              data: [{
                id: Rl.MatrixCoefficients,
                data: null != hC?.matrix ? KC.r[hC.matrix] : 2
              }, {
                id: Rl.TransferCharacteristics,
                data: null != hC?.transfer ? KC.y[hC.transfer] : 2
              }, {
                id: Rl.Primaries,
                data: null != hC?.primaries ? KC.f[hC.primaries] : 2
              }, {
                id: Rl.Range,
                data: null != hC?.fullRange ? hC.fullRange ? 2 : 1 : 0
              }]
            }, LC || vC || bC ? {
              id: Rl.Projection,
              data: [{
                id: Rl.ProjectionType,
                data: 0
              }, vC ? {
                id: Rl.ProjectionPoseYaw,
                data: new rl(vC)
              } : null, bC ? {
                id: Rl.ProjectionPosePitch,
                data: new rl(bC)
              } : null, LC ? {
                id: Rl.ProjectionPoseRoll,
                data: new rl((LC + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return oC.push(kC), oC
      }
      audioSpecificTrackInfo(CC) {
        const DC = aC.p.includes(CC.track.source._codec) ? (0, aC.W)(CC.track.source._codec) : null;
        return [{
          id: Rl.Audio,
          data: [{
            id: Rl.SamplingFrequency,
            data: new rl(CC.info.sampleRate)
          }, {
            id: Rl.Channels,
            data: CC.info.numberOfChannels
          }, DC ? {
            id: Rl.BitDepth,
            data: 8 * DC.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(CC) {
        return []
      }
      maybeCreateTags() {
        const CC = [],
          DC = (DC, lC) => {
            CC.push({
              id: Rl.SimpleTag,
              data: [{
                id: Rl.TagName,
                data: new Xl(DC)
              }, "string" === typeof lC ? {
                id: Rl.TagString,
                data: new Xl(lC)
              } : {
                id: Rl.TagBinary,
                data: lC
              }]
            })
          },
          lC = this.output._metadataTags,
          oC = new Set;
        for (const {
            key: aC,
            value: PC
          }
          of(0, KC.ic)(lC)) switch (aC) {
          case "title":
            DC("TITLE", PC), oC.add("TITLE");
            break;
          case "description":
            DC("DESCRIPTION", PC), oC.add("DESCRIPTION");
            break;
          case "artist":
            DC("ARTIST", PC), oC.add("ARTIST");
            break;
          case "album":
            DC("ALBUM", PC), oC.add("ALBUM");
            break;
          case "albumArtist":
            DC("ALBUM_ARTIST", PC), oC.add("ALBUM_ARTIST");
            break;
          case "genre":
            DC("GENRE", PC), oC.add("GENRE");
            break;
          case "beatsPerMinute":
            DC("BPM", PC.toString()), oC.add("BPM");
            break;
          case "comment":
            DC("COMMENT", PC), oC.add("COMMENT");
            break;
          case "lyrics":
            DC("LYRICS", PC), oC.add("LYRICS");
            break;
          case "date":
            DC("DATE", PC.toISOString().slice(0, 10)), oC.add("DATE");
            break;
          case "trackNumber":
            DC("PART_NUMBER", void 0 !== lC.tracksTotal ? `${PC}/${lC.tracksTotal}` : PC.toString()), oC.add("PART_NUMBER");
            break;
          case "discNumber":
            DC("DISC", void 0 !== lC.discsTotal ? `${PC}/${lC.discsTotal}` : PC.toString()), oC.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, KC.K)(aC)
        }
        if (lC.raw)
          for (const aC in lC.raw) {
            const CC = lC.raw[aC];
            null == CC || oC.has(aC) || ("string" === typeof CC || CC instanceof Uint8Array) && DC(aC, CC)
          }
        0 !== CC.length && (this.tagsElement = {
          id: Rl.Tags,
          data: [{
            id: Rl.Tag,
            data: [{
              id: Rl.Targets,
              data: [{
                id: Rl.TargetTypeValue,
                data: 50
              }, {
                id: Rl.TargetType,
                data: "MOVIE"
              }]
            }, ...CC]
          }]
        })
      }
      maybeCreateAttachments() {
        const CC = this.output._metadataTags,
          DC = [],
          lC = new Set,
          oC = CC.images ?? [];
        for (const aC of oC) {
          let CC, oC = aC.name;
          if (void 0 === oC) {
            oC = ("coverFront" === aC.kind ? "cover" : "coverBack" === aC.kind ? "back" : "image") + ((0, KC.Cb)(aC.mimeType) ?? "")
          }
          for (;;) {
            CC = 0n;
            for (let DC = 0; DC < 8; DC++) CC <<= 8n, CC |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== CC && !lC.has(CC)) break
          }
          lC.add(CC), DC.push({
            id: Rl.AttachedFile,
            data: [void 0 !== aC.description ? {
              id: Rl.FileDescription,
              data: new Xl(aC.description)
            } : null, {
              id: Rl.FileName,
              data: new Xl(oC)
            }, {
              id: Rl.FileMediaType,
              data: aC.mimeType
            }, {
              id: Rl.FileData,
              data: aC.data
            }, {
              id: Rl.FileUID,
              data: CC
            }]
          })
        }
        for (const [aC, PC] of Object.entries(CC.raw ?? {})) {
          if (!(PC instanceof kC.e)) continue;
          /^\d+$/.test(aC) && (oC.find((CC => CC.mimeType === PC.mimeType && (0, KC.td)(CC.data, PC.data))) || DC.push({
            id: Rl.AttachedFile,
            data: [void 0 !== PC.description ? {
              id: Rl.FileDescription,
              data: new Xl(PC.description)
            } : null, {
              id: Rl.FileName,
              data: new Xl(PC.name ?? "")
            }, {
              id: Rl.FileMediaType,
              data: PC.mimeType ?? ""
            }, {
              id: Rl.FileData,
              data: PC.data
            }, {
              id: Rl.FileUID,
              data: BigInt(aC)
            }]
          }))
        }
        0 !== DC.length && (this.attachmentsElement = {
          id: Rl.Attachments,
          data: DC
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const CC = {
          id: Rl.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = CC, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(CC), this.format._options.onSegmentHeader) {
          const {
            data: CC,
            start: DC
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(CC, DC)
        }
      }
      createCues() {
        this.cues = {
          id: Rl.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, KC.O)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const CC of this.output.tracks)
          if (!CC.source._closed && !this.trackDatas.some((DC => DC.track === CC))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const CC = this.trackDatas.map((CC => {
          if ("video" === CC.type) return CC.info.decoderConfig.codec;
          if ("audio" === CC.type) return CC.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [CC.track.source._codec]
        }));
        return (CC => {
          let DC = (CC.hasVideo ? "video/" : CC.hasAudio ? "audio/" : "application/") + (CC.isWebM ? "webm" : "x-matroska");
          CC.codecStrings.length > 0 && (DC += `; codecs="${[...new Set(CC.codecStrings.filter(Boolean))].join(", ")}"`);
          return DC
        })({
          isWebM: this.format instanceof Fl,
          hasVideo: this.trackDatas.some((CC => "video" === CC.type)),
          hasAudio: this.trackDatas.some((CC => "audio" === CC.type)),
          codecStrings: CC
        })
      }
      getVideoTrackData(CC, DC, lC) {
        const oC = this.trackDatas.find((DC => DC.track === CC));
        if (oC) return oC;
        (0, aC.db)(lC, CC.source._codec), (0, KC.O)(lC), (0, KC.O)(lC.decoderConfig), (0, KC.O)(void 0 !== lC.decoderConfig.codedWidth), (0, KC.O)(void 0 !== lC.decoderConfig.codedHeight);
        const PC = lC.decoderConfig.displayAspectWidth,
          AC = lC.decoderConfig.displayAspectHeight,
          LC = void 0 === PC || void 0 === AC ? null : (0, KC.dd)({
            num: PC,
            den: AC
          }),
          vC = {
            track: CC,
            type: "video",
            info: {
              width: lC.decoderConfig.codedWidth,
              height: lC.decoderConfig.codedHeight,
              aspectRatio: LC,
              decoderConfig: lC.decoderConfig,
              alphaMode: CC.metadata.canBeTransparent || (DC ? !!DC.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: lC.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === CC.source._codec ? vC.codecPrivate = new Uint8Array((0, aC.L)(vC.info.decoderConfig.codec)) : "av1" === CC.source._codec ? vC.codecPrivate = new Uint8Array((0, aC.I)(vC.info.decoderConfig.codec)) : "prores" === CC.source._codec && (vC.codecPrivate = KC.jd.encode(lC.decoderConfig.codec)), this.trackDatas.push(vC), this.trackDatas.sort(((CC, DC) => CC.track.id - DC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), vC
      }
      getAudioTrackData(CC, DC, lC) {
        const PC = this.trackDatas.find((DC => DC.track === CC));
        if (PC) return PC;
        (0, aC._)(lC, CC.source._codec), (0, KC.O)(lC), (0, KC.O)(lC.decoderConfig);
        const AC = {
          ...lC.decoderConfig
        };
        let vC = !1;
        if ("aac" === CC.source._codec && !AC.description) {
          if (!DC) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const CC = vl(LC.tempFromBytes(DC.data));
          if (!CC) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const lC = oC.e[CC.samplingFrequencyIndex],
            aC = oC.c[CC.channelConfiguration];
          if (void 0 === lC || void 0 === aC) throw new Error("Invalid ADTS frame header.");
          AC.description = (0, oC.h)({
            objectType: CC.objectType,
            outputSampleRate: lC,
            outputNumberOfChannels: aC
          }), vC = !0
        }
        const bC = {
          track: CC,
          type: "audio",
          info: {
            numberOfChannels: lC.decoderConfig.numberOfChannels,
            sampleRate: lC.decoderConfig.sampleRate,
            decoderConfig: AC,
            requiresAdtsStripping: vC
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: AC.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(bC), this.trackDatas.sort(((CC, DC) => CC.track.id - DC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), bC
      }
      getSubtitleTrackData(CC, DC) {
        const lC = this.trackDatas.find((DC => DC.track === CC));
        if (lC) return lC;
        (0, aC.bb)(DC), (0, KC.O)(DC), (0, KC.O)(DC.config);
        const oC = {
          track: CC,
          type: "subtitle",
          info: {
            config: DC.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: KC.jd.encode(DC.config.description),
          closed: !1
        };
        return this.trackDatas.push(oC), this.trackDatas.sort(((CC, DC) => CC.track.id - DC.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), oC
      }
      async addEncodedVideoPacket(CC, DC, lC) {
        const oC = await this.mutex.acquire();
        try {
          const oC = this.getVideoTrackData(CC, DC, lC);
          oC.info.alphaMode ??= !!DC.sideData.alpha;
          let aC = DC.data;
          if ("prores" === CC.source._codec) {
            if (aC.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            aC = aC.subarray(8)
          }
          const PC = "key" === DC.type;
          this.validateTimestamp(oC.track, DC.timestamp, PC);
          let AC = DC.timestamp,
            LC = DC.duration;
          void 0 !== CC.metadata.frameRate && (AC = (0, KC.Tc)(AC, CC.metadata.frameRate), LC = (0, KC.Tc)(LC, CC.metadata.frameRate));
          const vC = oC.info.alphaMode ? DC.sideData.alpha ?? null : null,
            bC = this.createInternalChunk(aC, AC, LC, DC.type, vC);
          "vp9" === CC.source._codec && this.fixVP9ColorSpace(oC, bC), oC.chunkQueue.push(bC), await this.interleaveChunks()
        } finally {
          oC()
        }
      }
      async addEncodedAudioPacket(CC, DC, lC) {
        const oC = await this.mutex.acquire();
        try {
          const oC = this.getAudioTrackData(CC, DC, lC);
          let aC = DC.data;
          if (oC.info.requiresAdtsStripping) {
            const CC = vl(LC.tempFromBytes(aC));
            if (!CC) throw new Error("Expected ADTS frame, didn't get one.");
            const DC = null === CC.crcCheck ? 7 : 9;
            aC = aC.subarray(DC)
          }
          const PC = "key" === DC.type;
          this.validateTimestamp(oC.track, DC.timestamp, PC);
          const AC = this.createInternalChunk(aC, DC.timestamp, DC.duration, DC.type);
          oC.chunkQueue.push(AC), await this.interleaveChunks()
        } finally {
          oC()
        }
      }
      async addSubtitleCue(CC, DC, lC) {
        const oC = await this.mutex.acquire();
        try {
          const oC = this.getSubtitleTrackData(CC, lC);
          this.validateTimestamp(oC.track, DC.timestamp, !0);
          let aC = DC.text;
          const PC = Math.round(1e3 * DC.timestamp);
          iC.j.lastIndex = 0, aC = aC.replace(iC.j, (CC => {
            const DC = (0, iC.k)(CC.slice(1, -1)) - PC;
            return `<${(0,iC.h)(DC)}>`
          }));
          const AC = KC.jd.encode(aC),
            LC = `${DC.settings??""}\n${DC.identifier??""}\n${DC.notes??""}`,
            vC = this.createInternalChunk(AC, DC.timestamp, DC.duration, "key", LC.trim() ? KC.jd.encode(LC) : null);
          oC.chunkQueue.push(vC), await this.interleaveChunks()
        } finally {
          oC()
        }
      }
      async interleaveChunks() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (CC || this.allTracksAreKnown()) {
          CC: for (;;) {
            let DC = null,
              lC = 1 / 0;
            for (const aC of this.trackDatas) {
              if (!CC && 0 === aC.chunkQueue.length && !aC.closed) break CC;
              aC.chunkQueue.length > 0 && aC.chunkQueue[0].timestamp < lC && (DC = aC, lC = aC.chunkQueue[0].timestamp)
            }
            if (!DC) break;
            const oC = DC.chunkQueue.shift();
            this.writeBlock(DC, oC)
          }
          CC || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(CC, DC) {
        if ("key" !== DC.type) return;
        if (!CC.info.decoderConfig.colorSpace || !CC.info.decoderConfig.colorSpace.matrix) return;
        const lC = new yC.b(DC.data);
        lC.skipBits(2);
        const oC = lC.readBits(1),
          aC = (lC.readBits(1) << 1) + oC;
        3 === aC && lC.skipBits(1);
        if (lC.readBits(1)) return;
        if (0 !== lC.readBits(1)) return;
        lC.skipBits(2);
        if (4817730 !== lC.readBits(24)) return;
        aC >= 2 && lC.skipBits(1);
        const PC = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [CC.info.decoderConfig.colorSpace.matrix];
        (0, KC.yd)(DC.data, lC.pos, lC.pos + 3, PC)
      }
      createInternalChunk(CC, DC, lC, oC) {
        return {
          data: CC,
          type: oC,
          timestamp: DC,
          duration: lC,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(CC, DC) {
        this.segment || this.createSegment();
        const lC = Math.round(1e3 * DC.timestamp),
          oC = this.trackDatas.every((lC => {
            if (CC === lC) return "key" === DC.type;
            const oC = lC.chunkQueue[0];
            return oC ? "key" === oC.type : lC.closed
          }));
        let aC = !1;
        if (this.currentCluster) {
          (0, KC.O)(null !== this.currentClusterStartMsTimestamp), (0, KC.O)(null !== this.currentClusterMaxMsTimestamp);
          const CC = lC - this.currentClusterStartMsTimestamp;
          aC = oC && lC > this.currentClusterMaxMsTimestamp && CC >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || CC > 32767
        } else aC = !0;
        aC && this.createNewCluster(lC);
        const PC = lC - this.currentClusterStartMsTimestamp;
        if (PC < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const CC = this.format instanceof Fl ? "WebM" : "Matroska";
            AC.b._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${CC}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const LC = new Uint8Array(4),
          vC = new DataView(LC.buffer);
        vC.setUint8(0, 128 | CC.track.id), vC.setInt16(1, PC, !1);
        const bC = Math.round(1e3 * DC.duration);
        if (!!DC.additions || "subtitle" === CC.type) {
          const oC = {
            id: Rl.BlockGroup,
            data: [{
              id: Rl.Block,
              data: [LC, DC.data]
            }, "delta" === DC.type ? {
              id: Rl.ReferenceBlock,
              data: new il(CC.lastWrittenMsTimestamp - lC)
            } : null, DC.additions ? {
              id: Rl.BlockAdditions,
              data: [{
                id: Rl.BlockMore,
                data: [{
                  id: Rl.BlockAddID,
                  data: 1
                }, {
                  id: Rl.BlockAdditional,
                  data: DC.additions
                }]
              }]
            } : null, bC > 0 ? {
              id: Rl.BlockDuration,
              data: bC
            } : null]
          };
          this.ebmlWriter.writeEBML(oC)
        } else {
          vC.setUint8(3, Number("key" === DC.type) << 7);
          const CC = {
            id: Rl.SimpleBlock,
            data: [LC, DC.data]
          };
          this.ebmlWriter.writeEBML(CC)
        }
        this.startTimestamp = Math.min(this.startTimestamp, lC), this.endTimestamp = Math.max(this.endTimestamp, lC + bC), CC.lastWrittenMsTimestamp = lC, this.trackDatasInCurrentCluster.has(CC) || this.trackDatasInCurrentCluster.set(CC, {
          firstMsTimestamp: lC
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, lC)
      }
      createNewCluster(CC) {
        CC = Math.max(0, CC), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: Rl.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: Rl.Timestamp,
            data: CC
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = CC, this.currentClusterMaxMsTimestamp = CC, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, KC.O)(this.currentCluster), !this.format._options.appendOnly) {
          const CC = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            DC = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(CC, 5), this.writer.seek(DC)
        }
        if (this.format._options.onCluster) {
          (0, KC.O)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: CC,
            start: DC
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(CC, DC, this.currentClusterStartMsTimestamp / 1e3)
        }
        const CC = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          DC = new Map;
        for (const [oC, {
            firstMsTimestamp: aC
          }] of this.trackDatasInCurrentCluster) DC.has(aC) || DC.set(aC, []), DC.get(aC).push(oC);
        const lC = [...DC.entries()].sort(((CC, DC) => CC[0] - DC[0]));
        for (const [oC, aC] of lC)(0, KC.O)(this.cues), this.cues.data.push({
          id: Rl.CuePoint,
          data: [{
            id: Rl.CueTime,
            data: Math.max(0, oC)
          }, ...aC.map((DC => ({
            id: Rl.CueTrackPositions,
            data: [{
              id: Rl.CueTrack,
              data: DC.track.id
            }, {
              id: Rl.CueClusterPosition,
              data: CC
            }]
          })))]
        })
      }
      async onTrackClose(CC) {
        const DC = await this.mutex.acquire(),
          lC = this.trackDatas.find((DC => DC.track === CC));
        lC && (lC.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), DC()
      }
      async finalize() {
        const CC = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const DC of this.trackDatas) DC.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, KC.O)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const CC = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(CC, 6);
          const DC = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new yl(DC), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, KC.O)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        CC()
      }
    }
    const Bl = new Uint32Array(256);
    for (let Jl = 0; Jl < 256; Jl++) {
      let CC = Jl << 24;
      for (let DC = 0; DC < 8; DC++) CC = 2147483648 & CC ? CC << 1 ^ 79764919 : CC << 1;
      Bl[Jl] = CC >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const sl = new Uint32Array(256);
    for (let Jl = 0; Jl < 256; Jl++) {
      let CC = Jl << 24;
      for (let DC = 0; DC < 8; DC++) CC = 2147483648 & CC ? CC << 1 ^ 79764919 : CC << 1;
      sl[Jl] = CC >>> 0 & 4294967295
    }
    const Zl = CC => {
        let DC = 4294967295;
        for (let lC = 0; lC < CC.length; lC++) {
          const oC = CC[lC];
          DC = (DC << 8 ^ sl[DC >>> 24 ^ oC]) >>> 0
        }
        return DC
      },
      Ul = new Uint8Array(16);
    {
      const CC = (0, KC.qd)(Ul);
      Ul[0] = 0, CC.setUint16(1, 45069, !1), CC.setUint16(3, 1, !1), Ul[5] = 193, Ul[6] = 0, Ul[7] = 0, CC.setUint16(8, 1, !1), CC.setUint16(10, 61440, !1), CC.setUint32(12, Zl(Ul.subarray(0, 12)), !1)
    }
    var Tl;
    lC(42151);
    ! function(CC) {
      CC[CC.PCM = 1] = "PCM", CC[CC.IEEE_FLOAT = 3] = "IEEE_FLOAT", CC[CC.ALAW = 6] = "ALAW", CC[CC.MULAW = 7] = "MULAW", CC[CC.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(Tl || (Tl = {}));
    lC(42160), lC(42178), lC(42071);
    class dl {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((CC => aC.u.includes(CC)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((CC => aC.c.includes(CC)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((CC => aC.r.includes(CC)))
      }
      _codecUnsupportedHint(CC) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class Ml extends dl {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (void 0 !== CC.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(CC.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== CC.minimumFragmentDuration && (!(0, KC.Vb)(CC.minimumFragmentDuration) || CC.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== CC.onFtyp && "function" !== typeof CC.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== CC.onMoov && "function" !== typeof CC.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== CC.onMdat && "function" !== typeof CC.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== CC.onMoof && "function" !== typeof CC.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== CC.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(CC.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = CC
      }
      getSupportedTrackCounts() {
        const CC = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: CC
          },
          audio: {
            min: 0,
            max: CC
          },
          subtitle: {
            min: 0,
            max: CC
          },
          total: {
            min: 0,
            max: CC
          }
        }
      }
      get supportsVideoTransformationMetadata() {
        return !0
      }
      get supportsTimestampedMediaData() {
        return !0
      }
      get negativeTimestampSupport() {
        return "full"
      }
      _createMuxer(CC) {
        return new Ql(CC, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class Il extends Ml {
      constructor(CC) {
        super(CC)
      }
      get _name() {
        return "MP4"
      }
      get fileExtension() {
        return ".mp4"
      }
      get mimeType() {
        return "video/mp4"
      }
      getSupportedCodecs() {
        return [...aC.u, ...aC.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aC.r]
      }
      _codecUnsupportedHint(CC) {
        return (new ql).getSupportedCodecs().includes(CC) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class el extends Ml {
      constructor(CC) {
        super(CC)
      }
      get _name() {
        return "CMAF"
      }
      get fileExtension() {
        return ".m4s"
      }
      get mimeType() {
        return "video/mp4"
      }
      getSupportedCodecs() {
        return [...aC.u, ...aC.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...aC.r]
      }
    }
    class ql extends Ml {
      constructor(CC) {
        super(CC)
      }
      get _name() {
        return "MOV"
      }
      get fileExtension() {
        return ".mov"
      }
      get mimeType() {
        return "video/quicktime"
      }
      getSupportedCodecs() {
        return [...aC.u, ...aC.c]
      }
      _codecUnsupportedHint(CC) {
        return (new Il).getSupportedCodecs().includes(CC) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class tl extends dl {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (void 0 !== CC.appendOnly && "boolean" !== typeof CC.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== CC.minimumClusterDuration && (!(0, KC.Vb)(CC.minimumClusterDuration) || CC.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== CC.onEbmlHeader && "function" !== typeof CC.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== CC.onSegmentHeader && "function" !== typeof CC.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== CC.onCluster && "function" !== typeof CC.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = CC
      }
      _createMuxer(CC) {
        return new Sl(CC, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const CC = 127;
        return {
          video: {
            min: 0,
            max: CC
          },
          audio: {
            min: 0,
            max: CC
          },
          subtitle: {
            min: 0,
            max: CC
          },
          total: {
            min: 0,
            max: CC
          }
        }
      }
      get fileExtension() {
        return ".mkv"
      }
      get mimeType() {
        return "video/x-matroska"
      }
      getSupportedCodecs() {
        return [...aC.u, ...aC.h, ...aC.p.filter((CC => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(CC))), ...aC.r]
      }
      get supportsVideoTransformationMetadata() {
        return !1
      }
      get supportsTimestampedMediaData() {
        return !0
      }
      get negativeTimestampSupport() {
        return "prefer-non-negative"
      }
    }
    class Fl extends tl {
      constructor(CC) {
        super(CC)
      }
      getSupportedCodecs() {
        return [...aC.u.filter((CC => ["vp8", "vp9", "av1"].includes(CC))), ...aC.c.filter((CC => ["opus", "vorbis"].includes(CC))), ...aC.r]
      }
      get _name() {
        return "WebM"
      }
      get fileExtension() {
        return ".webm"
      }
      get mimeType() {
        return "video/webm"
      }
      _codecUnsupportedHint(CC) {
        return (new tl).getSupportedCodecs().includes(CC) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42071: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => RC
    });
    var oC = lC(42078),
      aC = lC(42083),
      PC = lC(42087),
      AC = lC(42178),
      KC = lC(42140),
      LC = lC(42136),
      vC = lC(42120),
      bC = lC(42151),
      cC = lC(42106);
    const hC = ["video", "audio", "subtitle"];
    class kC {
      constructor(CC, DC, lC, oC, aC) {
        this.id = CC, this.output = DC, this.type = lC, this.source = oC, this.metadata = aC
      }
      isVideoTrack() {
        return "video" === this.type
      }
      isAudioTrack() {
        return "audio" === this.type
      }
      isSubtitleTrack() {
        return "subtitle" === this.type
      }
      canBePairedWith(CC) {
        if (!(CC instanceof kC)) throw new TypeError("other must be an OutputTrack.");
        if (this === CC) return !1;
        const DC = (0, oC.md)(this.metadata.group),
          lC = (0, oC.md)(CC.metadata.group);
        for (const oC of DC) {
          if (this.type !== CC.type && lC.some((CC => oC === CC))) return !0;
          if (lC.some((CC => oC._pairedGroups.has(CC)))) return !0
        }
        return !1
      }
    }
    class QC extends kC {
      constructor(CC, DC, lC, oC) {
        super(CC, DC, "video", lC, oC)
      }
    }
    class rC extends kC {
      constructor(CC, DC, lC, oC) {
        super(CC, DC, "audio", lC, oC)
      }
    }
    class yC extends kC {
      constructor(CC, DC, lC, oC) {
        super(CC, DC, "subtitle", lC, oC)
      }
    }
    class iC {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(CC) {
        if (!(CC instanceof iC)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === CC) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(CC), CC._pairedGroups.add(this)
      }
    }
    const XC = CC => {
      if (!CC || "object" !== typeof CC) throw new TypeError("metadata must be an object.");
      if (void 0 !== CC.languageCode && !(0, oC.Nb)(CC.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== CC.name && "string" !== typeof CC.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== CC.disposition && (0, aC.q)(CC.disposition), void 0 !== CC.maximumPacketCount && (!Number.isInteger(CC.maximumPacketCount) || CC.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== CC.bitrate && (!Number.isFinite(CC.bitrate) || CC.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== CC.averageBitrate && (!Number.isFinite(CC.averageBitrate) || CC.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== CC.group && !(CC.group instanceof iC) && (!Array.isArray(CC.group) || CC.group.some((CC => !(CC instanceof iC))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class RC extends oC.m {
      get target() {
        const CC = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(CC);
        const DC = this._getRootTarget();
        if ((0, oC._b)(DC)) throw new TypeError(CC);
        return DC
      }
      constructor(CC) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new iC, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new oC.b, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (!(CC.format instanceof PC.l)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(CC.target instanceof KC.k || CC.target instanceof KC.j)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (CC.target instanceof KC.k && this._rememberTarget(CC.target), void 0 !== CC.initTarget && !(CC.initTarget instanceof KC.k) && "function" !== typeof CC.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== CC.onFinalize && "function" !== typeof CC.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = CC.format, this.Sc = CC.target, this._onFinalize = CC.onFinalize ?? null, this._initTarget = CC.initTarget ?? null, this._initTarget instanceof KC.k && this._rememberTarget(this._initTarget), this._muxer = CC.format._createMuxer(this)
      }
      _getTargetValidated(CC) {
        (0, oC.O)(this.Sc instanceof KC.j);
        const DC = this.Sc.getTarget(CC),
          lC = CC => {
            if (!(CC instanceof KC.k)) throw new TypeError("getTarget must return a Target.");
            return CC
          };
        return (0, oC._b)(DC) ? DC.then(lC) : lC(DC)
      }
      async _getTarget(CC) {
        (0, oC.O)(this.Sc instanceof KC.j);
        const DC = await this._getTargetValidated(CC);
        return this._emit("target", {
          target: DC,
          request: CC,
          isRoot: CC.isRoot
        }), "canceled" === this.state ? await DC._close() : this._rememberTarget(DC), DC
      }
      _rememberTarget(CC) {
        this._unfinalizedTargets.add(CC), CC.on("finalized", (() => this._unfinalizedTargets.delete(CC)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, oC.O)(null !== this._initTarget), this._initTarget instanceof KC.k) return this._initTarget;
        const CC = await this._initTarget();
        return "canceled" === this.state ? await CC._close() : this._rememberTarget(CC), CC
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Sc instanceof KC.k) return this._emit("target", {
          target: this.Sc,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Sc, this.Sc;
        const CC = {
            path: this.Sc.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          DC = this._getTargetValidated(CC),
          lC = DC => ("canceled" === this.state ? DC._close() : this._rememberTarget(DC), this._emit("target", {
            target: DC,
            request: CC,
            isRoot: !0
          }), this._rootTarget = DC, DC);
        return (0, oC._b)(DC) ? this._rootTargetPromise = DC.then(lC) : lC(DC)
      }
      _getRootWriter(CC) {
        return this._rootWriterPromise ??= (async () => {
          const DC = await this._getRootTarget(),
            lC = new LC.b(DC, "boolean" === typeof CC ? CC : CC(DC));
          return lC.start(), lC
        })()
      }
      addVideoTrack(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(CC instanceof AC.l)) throw new TypeError("source must be a VideoSource.");
        if (XC(DC), void 0 !== DC.rotation && ![0, 90, 180, 270].includes(DC.rotation)) throw new TypeError(`Invalid video rotation: ${DC.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== DC.flip && "boolean" !== typeof DC.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== DC.transformationMatrix && (!Array.isArray(DC.transformationMatrix) || 9 !== DC.transformationMatrix.length || !DC.transformationMatrix.every((CC => Number.isFinite(CC))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== DC.frameRate && (!Number.isFinite(DC.frameRate) || DC.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${DC.frameRate}. Must be a positive number.`);
        if (void 0 !== DC.hasOnlyKeyPackets && "boolean" !== typeof DC.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== DC.canBeTransparent && "boolean" !== typeof DC.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== DC.decoderConfig && (0, cC.db)({
            decoderConfig: DC.decoderConfig
          }, CC._codec), void 0 !== DC.primingPacket) {
          if (!(DC.primingPacket instanceof bC.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === DC.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const lC = {
          ...DC
        };
        return lC.group ??= this.defaultTrackGroup, this._addTrack(new QC(this.tracks.length + 1, this, CC, lC))
      }
      addAudioTrack(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(CC instanceof AC.b)) throw new TypeError("source must be an AudioSource.");
        if (XC(DC), void 0 !== DC.decoderConfig && (0, cC._)({
            decoderConfig: DC.decoderConfig
          }, CC._codec), void 0 !== DC.primingPacket) {
          if (!(DC.primingPacket instanceof bC.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === DC.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const lC = {
          ...DC
        };
        return lC.group ??= this.defaultTrackGroup, this._addTrack(new rC(this.tracks.length + 1, this, CC, lC))
      }
      addSubtitleTrack(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(CC instanceof AC.k)) throw new TypeError("source must be a SubtitleSource.");
        XC(DC);
        const lC = {
          ...DC
        };
        return lC.group ??= this.defaultTrackGroup, this._addTrack(new yC(this.tracks.length + 1, this, CC, lC))
      }
      setMetadataTags(CC) {
        if ((0, aC.p)(CC), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = CC
      }
      _addTrack(CC) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (CC.source._connectedTrack) throw new Error("Source is already used for a track.");
        const DC = this.format.getSupportedTrackCounts(),
          lC = this.tracks.reduce(((DC, lC) => DC + (lC.type === CC.type ? 1 : 0)), 0),
          oC = DC[CC.type].max;
        if (lC === oC) throw new Error(0 === oC ? `${this.format._name} does not support ${CC.type} tracks.` : `${this.format._name} does not support more than ${oC} ${CC.type} track` + (1 === oC ? "" : "s") + ".");
        const aC = DC.total.max;
        if (this.tracks.length === aC) throw new Error(`${this.format._name} does not support more than ${aC} tracks` + (1 === aC ? "" : "s") + " in total.");
        if (CC.isVideoTrack()) {
          const DC = this.format.getSupportedVideoCodecs();
          if (0 === DC.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(CC.source._codec));
          if (!DC.includes(CC.source._codec)) throw new Error(`Codec '${CC.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${DC.map((CC=>`'${CC}'`)).join(", ")}.` + this.format._codecUnsupportedHint(CC.source._codec))
        } else if (CC.isAudioTrack()) {
          const DC = this.format.getSupportedAudioCodecs();
          if (0 === DC.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(CC.source._codec));
          if (!DC.includes(CC.source._codec)) throw new Error(`Codec '${CC.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${DC.map((CC=>`'${CC}'`)).join(", ")}.` + this.format._codecUnsupportedHint(CC.source._codec))
        } else if (CC.isSubtitleTrack()) {
          const DC = this.format.getSupportedSubtitleCodecs();
          if (0 === DC.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(CC.source._codec));
          if (!DC.includes(CC.source._codec)) throw new Error(`Codec '${CC.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${DC.map((CC=>`'${CC}'`)).join(", ")}.` + this.format._codecUnsupportedHint(CC.source._codec))
        }
        return this.tracks.push(CC), CC.source._connectedTrack = CC, CC
      }
      hasEnoughTracks() {
        const CC = this.format.getSupportedTrackCounts();
        for (const lC of hC) {
          if (this.tracks.reduce(((CC, DC) => CC + (DC.type === lC ? 1 : 0)), 0) < CC[lC].min) return !1
        }
        const DC = CC.total.min;
        return !(this.tracks.length < DC)
      }
      async start() {
        const CC = this.format.getSupportedTrackCounts();
        for (const lC of hC) {
          const DC = this.tracks.reduce(((CC, DC) => CC + (DC.type === lC ? 1 : 0)), 0),
            oC = CC[lC].min;
          if (DC < oC) throw new Error(oC === CC[lC].max ? `${this.format._name} requires exactly ${oC} ${lC} track${1===oC?"":"s"}.` : `${this.format._name} requires at least ${oC} ${lC} track${1===oC?"":"s"}.`)
        }
        const DC = CC.total.min;
        if (this.tracks.length < DC) throw new Error(DC === CC.total.max ? `${this.format._name} requires exactly ${DC} track` + (1 === DC ? "" : "s") + "." : `${this.format._name} requires at least ${DC} track` + (1 === DC ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (vC.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const CC = this._mutex.acquire();
          try {
            await this._muxer.start();
            const CC = this.tracks.map((CC => CC.source._start()));
            await Promise.all(CC)
          } finally {
            (await CC)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const CC = await this._mutex.acquire();
          try {
            const CC = this.tracks.map((CC => CC.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(CC), await Promise.all([...this._unfinalizedTargets].map((CC => CC._close()))), this._unfinalizedTargets.clear()
          } finally {
            CC()
          }
        })() : void("finalized" === this.state && vC.b._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (vC.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const CC = await this._mutex.acquire();
          try {
            const CC = this.tracks.map((CC => CC.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(CC), await this._muxer.finalize(), this._rootWriterPromise) {
              const CC = await this._rootWriterPromise;
              CC.finalized || (await CC.flush(), await CC.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (DC) {
            throw this.state = "canceled", DC
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((CC => CC._close().catch((() => {}))))), this._unfinalizedTargets.clear(), CC()
          }
        })()
      }
    }
  },
  42151: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => PC,
      e: () => aC
    });
    var oC = lC(42078);
    const aC = new Uint8Array(0);
    class PC {
      constructor(CC, DC, lC, oC) {
        let PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          AC = arguments.length > 5 ? arguments[5] : void 0,
          KC = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = CC, this.type = DC, this.timestamp = lC, this.duration = oC, this.sequenceNumber = PC, CC === aC && void 0 === AC) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === AC && (AC = CC.byteLength), !(CC instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== DC && "delta" !== DC) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(lC)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(oC) || oC < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(PC)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(AC) || AC < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== KC && ("object" !== typeof KC || !KC)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== KC?.alpha && !(KC.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== KC?.alphaByteLength && (!Number.isInteger(KC.alphaByteLength) || KC.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = AC, this.sideData = KC ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === aC
      }
      get microsecondTimestamp() {
        return Math.trunc(oC.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(oC.u * this.duration)
      }
      toEncodedVideoChunk() {
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.data,
          type: this.type,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      alphaToEncodedVideoChunk() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: CC,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      toEncodedAudioChunk() {
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to an audio chunk.");
        if ("undefined" === typeof EncodedAudioChunk) throw new Error("EncodedAudioChunk is not available in this environment.");
        return new EncodedAudioChunk({
          data: this.data,
          type: this.type,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration
        })
      }
      static fromEncodedChunk(CC, DC) {
        if (!(CC instanceof EncodedVideoChunk || CC instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const lC = new Uint8Array(CC.byteLength);
        return CC.copyTo(lC), new PC(lC, CC.type, CC.timestamp / 1e6, (CC.duration ?? 0) / 1e6, void 0, void 0, DC)
      }
      clone(CC) {
        if (void 0 !== CC && ("object" !== typeof CC || null === CC)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== CC?.data && !(CC.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== CC?.type && "key" !== CC.type && "delta" !== CC.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== CC?.timestamp && !Number.isFinite(CC.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== CC?.duration && !Number.isFinite(CC.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== CC?.sequenceNumber && !Number.isFinite(CC.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== CC?.sideData && ("object" !== typeof CC.sideData || null === CC.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new PC(CC?.data ?? this.data, CC?.type ?? this.type, CC?.timestamp ?? this.timestamp, CC?.duration ?? this.duration, CC?.sequenceNumber ?? this.sequenceNumber, this.byteLength, CC?.sideData ?? this.sideData)
      }
    }
  },
  42169: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => TC,
      d: () => kC,
      e: () => JC,
      i: () => tC,
      m: () => xC
    });
    var oC = lC(42078),
      aC = lC(42120),
      PC = function(CC, DC, lC) {
        if (null !== DC && void 0 !== DC) {
          if ("object" !== typeof DC && "function" !== typeof DC) throw new TypeError("Object expected.");
          var oC, aC;
          if (lC) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            oC = DC[Symbol.asyncDispose]
          }
          if (void 0 === oC) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            oC = DC[Symbol.dispose], lC && (aC = oC)
          }
          if ("function" !== typeof oC) throw new TypeError("Object not disposable.");
          aC && (oC = function() {
            try {
              aC.call(this)
            } catch (CC) {
              return Promise.reject(CC)
            }
          }), CC.stack.push({
            value: DC,
            dispose: oC,
            async: lC
          })
        } else lC && CC.stack.push({
          async: !0
        });
        return DC
      },
      AC = function(CC) {
        return function(DC) {
          function lC(lC) {
            DC.error = DC.hasError ? new CC(lC, DC.error, "An error was suppressed during disposal.") : lC, DC.hasError = !0
          }
          var oC, aC = 0;
          return function CC() {
            for (; oC = DC.stack.pop();) try {
              if (!oC.async && 1 === aC) return aC = 0, DC.stack.push(oC), Promise.resolve().then(CC);
              if (oC.dispose) {
                var PC = oC.dispose.call(oC.value);
                if (oC.async) return aC |= 2, Promise.resolve(PC).then(CC, (function(DC) {
                  return lC(DC), CC()
                }))
              } else aC |= 1
            } catch (AC) {
              lC(AC)
            }
            if (1 === aC) return DC.hasError ? Promise.reject(DC.error) : Promise.resolve();
            if (DC.hasError) throw DC.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(CC, DC, lC) {
        var oC = new Error(lC);
        return oC.name = "SuppressedError", oC.error = CC, oC.suppressed = DC, oC
      });
    (0, oC.zc)();
    let KC = -1 / 0,
      LC = -1 / 0,
      vC = null;
    "undefined" !== typeof FinalizationRegistry && (vC = new FinalizationRegistry((CC => {
      const DC = performance.now();
      "video" === CC.type ? (DC - KC >= 1e3 && (aC.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), KC = DC), "undefined" !== typeof VideoFrame && CC.data instanceof VideoFrame && CC.data.close()) : (DC - LC >= 1e3 && (aC.b._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), LC = DC), "undefined" !== typeof AudioData && CC.data instanceof AudioData && CC.data.close())
    })));
    class bC {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const cC = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      hC = new Set(cC);
    class kC {
      get codedWidth() {
        return this.visibleRect.width
      }
      get codedHeight() {
        return this.visibleRect.height
      }
      get displayWidth() {
        return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
      }
      get displayHeight() {
        return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
      }
      get microsecondTimestamp() {
        return Math.trunc(oC.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(oC.u * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(CC, DC) {
        if (this._closed = !1, CC instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && CC instanceof SharedArrayBuffer || ArrayBuffer.isView(CC)) {
          if (!DC || "object" !== typeof DC) throw new TypeError("init must be an object.");
          if (void 0 === DC.format || !hC.has(DC.format)) throw new TypeError("init.format must be one of: " + cC.join(", "));
          if (!Number.isInteger(DC.codedWidth) || DC.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(DC.codedHeight) || DC.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== DC.rotation && ![0, 90, 180, 270].includes(DC.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== DC.flip && "boolean" !== typeof DC.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(DC.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== DC.duration && (!Number.isFinite(DC.duration) || DC.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== DC.layout) {
            if (!Array.isArray(DC.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const CC of DC.layout) {
              if (!CC || "object" !== typeof CC || Array.isArray(CC)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(CC.offset) || CC.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(CC.stride) || CC.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== DC.visibleRect && (0, oC.vd)(DC.visibleRect, "init.visibleRect"), void 0 !== DC.displayWidth && (!Number.isInteger(DC.displayWidth) || DC.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== DC.displayHeight && (!Number.isInteger(DC.displayHeight) || DC.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== DC.displayWidth !== (void 0 !== DC.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = DC.format, this.rotation = DC.rotation ?? 0, this.flip = DC.flip ?? !1, this.timestamp = DC.timestamp, this.duration = DC.duration ?? 0;
          const lC = DC.layout ?? wC(DC.format, DC.codedWidth, DC.codedHeight);
          let aC = DC.colorSpace ?? null;
          null === aC && (aC = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
            primaries: "bt709",
            transfer: "iec61966-2-1",
            matrix: "rgb",
            fullRange: !0
          } : {
            primaries: "bt709",
            transfer: "bt709",
            matrix: "bt709",
            fullRange: !1
          }), this.visibleRect = {
            left: DC.visibleRect?.left ?? 0,
            top: DC.visibleRect?.top ?? 0,
            width: DC.visibleRect?.width ?? DC.codedWidth,
            height: DC.visibleRect?.height ?? DC.codedHeight
          }, void 0 !== DC.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? DC.displayWidth : DC.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? DC.displayHeight : DC.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = DC._doNotCopy ? (0, oC.sd)(CC) : (0, oC.sd)(CC).slice(), this._layout = lC, this.colorSpace = new XC(aC)
        } else if ("undefined" !== typeof VideoFrame && CC instanceof VideoFrame) {
          if (void 0 !== DC?.rotation && ![0, 90, 180, 270].includes(DC.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== DC?.flip && "boolean" !== typeof DC.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== DC?.timestamp && !Number.isFinite(DC?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== DC?.duration && (!Number.isFinite(DC.duration) || DC.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== DC?.visibleRect && (0, oC.vd)(DC.visibleRect, "init.visibleRect"), this._data = CC, this._layout = null, this.format = CC.format, this.visibleRect = {
            left: CC.visibleRect?.x ?? 0,
            top: CC.visibleRect?.y ?? 0,
            width: CC.visibleRect?.width ?? CC.codedWidth,
            height: CC.visibleRect?.height ?? CC.codedHeight
          }, this.rotation = DC?.rotation ?? 0, this.flip = DC?.flip ?? !1, this.squarePixelWidth = CC.displayWidth, this.squarePixelHeight = CC.displayHeight, this.timestamp = DC?.timestamp ?? CC.timestamp / 1e6, this.duration = DC?.duration ?? (CC.duration ?? 0) / 1e6, this.colorSpace = new XC(CC.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && CC instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && CC instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && CC instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && CC instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && CC instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && CC instanceof OffscreenCanvas) {
          if (!DC || "object" !== typeof DC) throw new TypeError("init must be an object.");
          if (void 0 !== DC.rotation && ![0, 90, 180, 270].includes(DC.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== DC.flip && "boolean" !== typeof DC.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(DC.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== DC.duration && (!Number.isFinite(DC.duration) || DC.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== DC.visibleRect && (0, oC.vd)(DC.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new kC(new VideoFrame(CC, {
            timestamp: Math.trunc(DC.timestamp * oC.u),
            duration: Math.trunc((DC.duration ?? 0) * oC.u) || void 0,
            visibleRect: DC.visibleRect && {
              x: DC.visibleRect.left,
              y: DC.visibleRect.top,
              width: DC.visibleRect.width,
              height: DC.visibleRect.height
            }
          }), DC);
          let lC = 0,
            aC = 0;
          if ("naturalWidth" in CC ? (lC = CC.naturalWidth, aC = CC.naturalHeight) : "videoWidth" in CC ? (lC = CC.videoWidth, aC = CC.videoHeight) : "width" in CC && (lC = Number(CC.width), aC = Number(CC.height)), !lC || !aC) throw new TypeError("Could not determine dimensions.");
          const PC = DC.visibleRect ?? {
              left: 0,
              top: 0,
              width: lC,
              height: aC
            },
            AC = new OffscreenCanvas(PC.width, PC.height),
            KC = AC.getContext("2d", {
              alpha: (0, oC.Mb)(),
              willReadFrequently: !0
            });
          if (!KC) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          KC.drawImage(CC, -PC.left, -PC.top), this._data = AC, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: PC.width,
            height: PC.height
          }, this.squarePixelWidth = PC.width, this.squarePixelHeight = PC.height, this.rotation = DC.rotation ?? 0, this.flip = DC.flip ?? !1, this.timestamp = DC.timestamp, this.duration = DC.duration ?? 0, this.colorSpace = new XC({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(CC instanceof bC)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!DC || "object" !== typeof DC) throw new TypeError("init must be an object.");
          if (void 0 !== DC.rotation && ![0, 90, 180, 270].includes(DC.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== DC.flip && "boolean" !== typeof DC.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(DC.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== DC.duration && (!Number.isFinite(DC.duration) || DC.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = CC, CC._referenceCount++, this.format = CC.getFormat(), null !== this.format && !cC.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: CC.getCodedWidth(),
              height: CC.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = CC.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = CC.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = DC.rotation ?? 0, this.flip = DC.flip ?? !1, this.timestamp = DC.timestamp, this.duration = DC.duration ?? 0, this.colorSpace = CC.getColorSpace()
        }
        this.encodeOptions = DC?.encodeOptions ?? {}, this.pixelAspectRatio = (0, oC.dd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), vC?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, oC.O)(null !== this._data), this._data instanceof bC ? new kC(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : RC(this._data) ? new kC(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, oC.O)(this._layout), new kC(this._data, {
          format: this.format,
          layout: this._layout,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          timestamp: this.timestamp,
          duration: this.duration,
          colorSpace: this.colorSpace,
          rotation: this.rotation,
          flip: this.flip,
          visibleRect: this.visibleRect,
          displayWidth: this.displayWidth,
          displayHeight: this.displayHeight,
          encodeOptions: this.encodeOptions,
          _doNotCopy: !0
        })) : new kC(this._data, {
          format: this.format,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          timestamp: this.timestamp,
          duration: this.duration,
          colorSpace: this.colorSpace,
          rotation: this.rotation,
          flip: this.flip,
          visibleRect: this.visibleRect,
          displayWidth: this.displayWidth,
          displayHeight: this.displayHeight,
          encodeOptions: this.encodeOptions
        })
      }
      close() {
        this._closed || (vC?.unregister(this), this._data instanceof bC ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : RC(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (nC(CC), this._closed) throw new Error("VideoSample is closed.");
        if (null == (CC.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (RC(this._data)) return this._data.allocationSize(CC);
        return jC(this, CC).allocationSize
      }
      async copyTo(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, oC.Eb)(CC)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (nC(DC), this._closed) throw new Error("VideoSample is closed.");
        if (null == (DC.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, oC.O)(null !== this._data), RC(this._data)) return this._data.copyTo(CC, DC);
        if (DC.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(DC.format)) {
          if (!(this._data instanceof bC)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const lC = this.toVideoFrame(),
              oC = await lC.copyTo(CC, DC);
            return lC.close(), oC
          } {
            const lC = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const oC = PC(lC, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, DC.colorSpace ?? "srgb"), !1);
              if (!(oC instanceof kC)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(oC.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${oC.format}' instead.`);
              return await oC.copyTo(CC, DC)
            } catch (hC) {
              lC.error = hC, lC.hasError = !0
            } finally {
              AC(lC)
            }
          }
        }
        const lC = jC(this, DC);
        (0, oC.O)(this.format);
        const aC = (0, oC.sd)(CC);
        if (aC.byteLength < lC.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${lC.allocationSize}, Available: ${aC.byteLength}`);
        const KC = uC(this.format);
        let LC;
        if (this._data instanceof bC) {
          let CC = this._data.getDataPlanes();
          if ((0, oC._b)(CC) && (CC = await CC), !Array.isArray(CC) || CC.some((CC => !(CC.data instanceof Uint8Array) || !Number.isInteger(CC.stride) || CC.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          LC = CC
        } else if (this._data instanceof Uint8Array)(0, oC.O)(this._layout), (0, oC.O)(this._layout.length === KC.length), LC = this._layout.map(((CC, DC) => {
          const lC = Math.ceil(this.codedHeight / KC[DC].heightDivisor);
          return {
            data: this._data.subarray(CC.offset, CC.offset + CC.stride * lC),
            stride: CC.stride
          }
        }));
        else {
          const CC = this._data.getContext("2d");
          (0, oC.O)(CC);
          const DC = CC.getImageData(0, 0, this.codedWidth, this.codedHeight);
          LC = [{
            data: (0, oC.sd)(DC.data),
            stride: 4 * this.codedWidth
          }]
        }
        const vC = [],
          cC = KC.length;
        for (let oC = 0; oC < cC; oC++) {
          const CC = lC.computedLayouts[oC],
            DC = LC[oC].stride,
            PC = LC[oC].data;
          let AC = CC.sourceTop * DC;
          AC += CC.sourceLeftBytes;
          let KC = CC.destinationOffset;
          const bC = CC.sourceWidthBytes,
            cC = {
              offset: KC,
              stride: CC.destinationStride
            };
          for (let lC = 0; lC < CC.sourceHeight; lC++) {
            if (AC + bC > PC.byteLength) throw new Error("Source buffer OOB read.");
            if (KC + bC > aC.byteLength) throw new Error("Destination buffer OOB write.");
            const lC = PC.subarray(AC, AC + bC);
            aC.set(lC, KC), AC += DC, KC += CC.destinationStride
          }
          vC.push(cC)
        }
        if (void 0 !== DC.format) {
          const CC = this.format.startsWith("RGB") !== DC.format.startsWith("RGB"),
            oC = this.format.includes("X") && DC.format.includes("A");
          if (CC || oC)
            for (let DC = 0; DC < lC.allocationSize; DC += 4) {
              if (CC) {
                const CC = aC[DC],
                  lC = aC[DC + 2];
                aC[DC] = lC, aC[DC + 2] = CC
              }
              oC && (aC[DC + 3] = 255)
            }
        }
        return vC
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, oC.O)(null !== this._data), this._data instanceof bC) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const CC = this._data.getDataPlanes();
          if ((0, oC._b)(CC)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const DC = CC.reduce(((CC, DC) => CC + DC.data.byteLength), 0),
            lC = new Uint8Array(DC);
          let aC = 0;
          const PC = [];
          for (const oC of CC) lC.set(oC.data, aC), PC.push(aC), aC += oC.data.byteLength;
          return new VideoFrame(lC, {
            format: this.format,
            layout: CC.map(((CC, DC) => ({
              offset: PC[DC],
              stride: CC.stride
            }))),
            codedWidth: this.codedWidth,
            codedHeight: this.codedHeight,
            timestamp: this.microsecondTimestamp,
            duration: this.microsecondDuration,
            colorSpace: this.colorSpace,
            visibleRect: this.visibleRect,
            displayWidth: this.squarePixelWidth,
            displayHeight: this.squarePixelHeight
          })
        }
        return RC(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, oC.O)(this._layout), new VideoFrame(this._data, {
          format: this.format,
          codedWidth: this.codedWidth,
          codedHeight: this.codedHeight,
          layout: this._layout,
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0,
          colorSpace: this.colorSpace,
          visibleRect: this.visibleRect,
          displayWidth: this.squarePixelWidth,
          displayHeight: this.squarePixelHeight
        })) : new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        })
      }
      draw(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
        let vC = 0,
          bC = 0,
          cC = this.displayWidth,
          hC = this.displayHeight,
          kC = 0,
          QC = 0,
          rC = this.displayWidth,
          yC = this.displayHeight;
        if (void 0 !== PC ? (vC = DC, bC = lC, cC = oC, hC = aC, kC = PC, QC = AC, void 0 !== KC ? (rC = KC, yC = LC) : (rC = cC, yC = hC)) : (kC = DC, QC = lC, void 0 !== oC && (rC = oC, yC = aC)), !("undefined" !== typeof CanvasRenderingContext2D && CC instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && CC instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(vC)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(bC)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(cC) || cC < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(hC) || hC < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(kC)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(QC)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(rC) || rC < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(yC) || yC < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: vC,
          sy: bC,
          sWidth: cC,
          sHeight: hC
        } = this._unmapSourceRegion(vC, bC, cC, hC, this.rotation, this.flip));
        const iC = this.toCanvasImageSource();
        CC.save();
        const XC = kC + rC / 2,
          RC = QC + yC / 2;
        CC.translate(XC, RC), this.flip && CC.scale(-1, 1), CC.rotate(this.rotation * Math.PI / 180);
        const EC = this.rotation % 180 === 0 ? 1 : rC / yC;
        CC.scale(1 / EC, EC), CC.drawImage(iC, vC, bC, cC, hC, -rC / 2, -yC / 2, rC, yC), CC.restore()
      }
      drawWithFit(CC, DC) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && CC instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && CC instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!DC || "object" !== typeof DC) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(DC.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== DC.rotation && ![0, 90, 180, 270].includes(DC.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== DC.flip && "boolean" !== typeof DC.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== DC.crop && xC(DC.crop, "options.");
        const lC = CC.canvas.width,
          oC = CC.canvas.height,
          aC = DC.rotation ?? this.rotation,
          PC = DC.flip ?? this.flip,
          [AC, KC] = aC % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let LC, vC, bC, cC, hC = DC.crop;
        hC && (hC = EC(hC, AC, KC));
        const {
          sx: kC,
          sy: QC,
          sWidth: rC,
          sHeight: yC
        } = this._unmapSourceRegion(DC.crop?.left ?? 0, DC.crop?.top ?? 0, DC.crop?.width ?? AC, DC.crop?.height ?? KC, aC, PC);
        if ("fill" === DC.fit) LC = 0, vC = 0, bC = lC, cC = oC;
        else {
          const [CC, aC] = DC.crop ? [DC.crop.width, DC.crop.height] : [AC, KC], PC = "contain" === DC.fit ? Math.min(lC / CC, oC / aC) : Math.max(lC / CC, oC / aC);
          bC = CC * PC, cC = aC * PC, LC = (lC - bC) / 2, vC = (oC - cC) / 2
        }
        CC.save();
        const iC = aC % 180 === 0 ? 1 : bC / cC;
        CC.translate(lC / 2, oC / 2), PC && CC.scale(-1, 1), CC.rotate(aC * Math.PI / 180), CC.scale(1 / iC, iC), CC.translate(-lC / 2, -oC / 2), CC.drawImage(this.toCanvasImageSource(), kC, QC, rC, yC, LC, vC, bC, cC), CC.restore()
      }
      _unmapSourceRegion(CC, DC, lC, oC, aC, PC) {
        if (PC) {
          CC = (aC % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - CC - lC
        }
        return 90 === aC ? [CC, DC, lC, oC] = [DC, this.squarePixelHeight - CC - lC, oC, lC] : 180 === aC ? [CC, DC] = [this.squarePixelWidth - CC - lC, this.squarePixelHeight - DC - oC] : 270 === aC && ([CC, DC, lC, oC] = [this.squarePixelWidth - DC - oC, CC, oC, lC]), {
          sx: CC,
          sy: DC,
          sWidth: lC,
          sHeight: oC
        }
      }
      _drawWithFitAndMipmapping(CC, DC, lC) {
        const oC = CC.width,
          aC = CC.height,
          [PC, AC] = lC.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          KC = lC.crop ? lC.crop.width : PC,
          LC = lC.crop ? lC.crop.height : AC;
        let vC = 0;
        2 * oC < KC && 2 * aC < LC && (vC = Math.floor(Math.log2(Math.min(KC / oC, LC / aC))));
        const bC = oC * 2 ** vC,
          cC = aC * 2 ** vC,
          {
            canvas: hC,
            context: kC,
            isNew: QC
          } = vC > 0 ? iC(bC, cC) : {
            canvas: CC,
            context: DC,
            isNew: lC.targetIsFresh
          };
        kC.imageSmoothingQuality = "high", lC.fillBlack ? (kC.fillStyle = "black", kC.fillRect(0, 0, bC, cC)) : QC || kC.clearRect(0, 0, bC, cC), this.drawWithFit(kC, {
          fit: lC.fit,
          rotation: lC.rotation,
          flip: lC.flip,
          crop: lC.crop
        }), kC.globalCompositeOperation = "copy";
        for (let rC = vC; rC > 1; rC--) {
          const CC = oC * 2 ** rC,
            DC = aC * 2 ** rC;
          kC.drawImage(hC, 0, 0, CC, DC, 0, 0, CC / 2, DC / 2)
        }
        kC.globalCompositeOperation = "source-over", vC > 0 && (DC.imageSmoothingQuality = "high", DC.globalCompositeOperation = "copy", DC.drawImage(hC, 0, 0, 2 * oC, 2 * aC, 0, 0, oC, aC), DC.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, oC.O)(null !== this._data), this._data instanceof bC || this._data instanceof Uint8Array) {
          const CC = this.toVideoFrame();
          return queueMicrotask((() => CC.close())), CC
        }
        return this._data
      }
      async transform(CC) {
        if (!CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (void 0 !== CC.width && (!Number.isInteger(CC.width) || CC.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== CC.height && (!Number.isInteger(CC.height) || CC.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== CC.roundDimensionsTo && (!Number.isInteger(CC.roundDimensionsTo) || CC.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== CC.fit && !["fill", "contain", "cover"].includes(CC.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== CC.width && void 0 !== CC.height && void 0 === CC.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== CC.rotate && ![0, 90, 180, 270].includes(CC.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== CC.flip && "boolean" !== typeof CC.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== CC.crop && xC(CC.crop, "options."), void 0 !== CC.alpha && !["keep", "discard"].includes(CC.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: DC,
          flip: lC
        } = (0, oC.jb)(this.rotation, this.flip, CC.rotate ?? 0, CC.flip ?? !1), [aC, PC] = DC % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let AC = CC.crop;
        AC && (AC = EC(AC, aC, PC));
        const KC = AC ? AC.width : aC,
          LC = AC ? AC.height : PC,
          vC = KC / LC;
        let bC, cC;
        void 0 !== CC.width && void 0 === CC.height ? (bC = CC.width, cC = bC / vC) : void 0 === CC.width && void 0 !== CC.height ? (cC = CC.height, bC = cC * vC) : void 0 !== CC.width && void 0 !== CC.height ? (bC = CC.width, cC = CC.height) : (bC = KC, cC = LC), bC = (0, oC.Vc)(bC, CC.roundDimensionsTo ?? 1), cC = (0, oC.Vc)(cC, CC.roundDimensionsTo ?? 1);
        const hC = {
          width: bC,
          height: cC,
          fit: CC.fit ?? "fill",
          rotation: DC,
          flip: lC,
          crop: AC ?? {
            left: 0,
            top: 0,
            width: aC,
            height: PC
          },
          alpha: CC.alpha ?? "keep"
        };
        for (const kC of QC) {
          let CC = kC(this, hC);
          if ((0, oC._b)(CC) && (CC = await CC), null !== CC) return CC
        }
        const {
          canvas: rC,
          context: yC,
          isNew: XC
        } = iC(hC.width, hC.height);
        return this._drawWithFitAndMipmapping(rC, yC, {
          fit: hC.fit,
          rotation: hC.rotation,
          flip: hC.flip,
          crop: hC.crop,
          targetIsFresh: XC,
          fillBlack: "discard" === hC.alpha
        }), new kC(rC, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(CC) {
        if (![0, 90, 180, 270].includes(CC)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = CC
      }
      setFlip(CC) {
        if ("boolean" !== typeof CC) throw new TypeError("newFlip must be a boolean.");
        this.flip = CC
      }
      setTimestamp(CC) {
        if (!Number.isFinite(CC)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = CC
      }
      setDuration(CC) {
        if (!Number.isFinite(CC) || CC < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = CC
      }
      setEncodeOptions(CC) {
        if (!CC || "object" !== typeof CC) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = CC
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const QC = [],
      rC = [];
    let yC = 0;
    const iC = (CC, DC) => {
      for (const oC of rC)
        if (oC.canvas.width === CC && oC.canvas.height === DC) return oC.age = yC++, {
          canvas: oC.canvas,
          context: oC.context,
          isNew: !1
        };
      let lC;
      if ("undefined" !== typeof OffscreenCanvas) lC = new OffscreenCanvas(CC, DC);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        lC = document.createElement("canvas"), lC.width = CC, lC.height = DC
      }
      const aC = lC.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!aC) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return rC.length >= 3 && rC.splice((0, oC.G)(rC, (CC => CC.age)), 1), rC.push({
        canvas: lC,
        context: aC,
        age: yC++
      }), {
        canvas: lC,
        context: aC,
        isNew: !0
      }
    };
    class XC {
      constructor(CC) {
        if (void 0 !== CC) {
          if (!CC || "object" !== typeof CC) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const DC = Object.keys(oC.f);
          if (null != CC.primaries && !DC.includes(CC.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${DC.join(", ")}.`);
          const lC = Object.keys(oC.y);
          if (null != CC.transfer && !lC.includes(CC.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${lC.join(", ")}.`);
          const aC = Object.keys(oC.r);
          if (null != CC.matrix && !aC.includes(CC.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${aC.join(", ")}.`);
          if (null != CC.fullRange && "boolean" !== typeof CC.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = CC?.primaries ?? null, this.transfer = CC?.transfer ?? null, this.matrix = CC?.matrix ?? null, this.fullRange = CC?.fullRange ?? null
      }
      toJSON() {
        return {
          primaries: this.primaries,
          transfer: this.transfer,
          matrix: this.matrix,
          fullRange: this.fullRange
        }
      }
    }
    const RC = CC => "undefined" !== typeof VideoFrame && CC instanceof VideoFrame,
      EC = (CC, DC, lC) => {
        const aC = Math.min(CC.left, DC),
          PC = Math.min(CC.top, lC),
          AC = Math.min(CC.width, DC - aC),
          KC = Math.min(CC.height, lC - PC);
        return (0, oC.O)(AC >= 0), (0, oC.O)(KC >= 0), {
          left: aC,
          top: PC,
          width: AC,
          height: KC
        }
      },
      xC = (CC, DC) => {
        if (!CC || "object" !== typeof CC) throw new TypeError(DC + "crop, when provided, must be an object.");
        if (!Number.isInteger(CC.left) || CC.left < 0) throw new TypeError(DC + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(CC.top) || CC.top < 0) throw new TypeError(DC + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(CC.width) || CC.width < 0) throw new TypeError(DC + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(CC.height) || CC.height < 0) throw new TypeError(DC + "crop.height must be a non-negative integer.")
      },
      nC = CC => {
        if (!CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (void 0 !== CC.colorSpace && !["display-p3", "srgb"].includes(CC.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== CC.format && "string" !== typeof CC.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== CC.layout) {
          if (!Array.isArray(CC.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const DC of CC.layout) {
            if (!DC || "object" !== typeof DC) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(DC.offset) || DC.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(DC.stride) || DC.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== CC.rect) {
          if (!CC.rect || "object" !== typeof CC.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== CC.rect.x && (!Number.isInteger(CC.rect.x) || CC.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== CC.rect.y && (!Number.isInteger(CC.rect.y) || CC.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== CC.rect.width && (!Number.isInteger(CC.rect.width) || CC.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== CC.rect.height && (!Number.isInteger(CC.rect.height) || CC.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      wC = (CC, DC, lC) => {
        const oC = uC(CC),
          aC = [];
        let PC = 0;
        for (const AC of oC) {
          const CC = Math.ceil(DC / AC.widthDivisor),
            oC = Math.ceil(lC / AC.heightDivisor),
            KC = CC * AC.sampleBytes,
            LC = KC * oC;
          aC.push({
            offset: PC,
            stride: KC
          }), PC += LC
        }
        return aC
      },
      uC = CC => {
        const DC = (CC, DC, lC, oC, aC) => {
          const PC = [{
            sampleBytes: CC,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: DC,
            widthDivisor: lC,
            heightDivisor: oC
          }, {
            sampleBytes: DC,
            widthDivisor: lC,
            heightDivisor: oC
          }];
          return aC && PC.push({
            sampleBytes: CC,
            widthDivisor: 1,
            heightDivisor: 1
          }), PC
        };
        switch (CC) {
          case "I420":
            return DC(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return DC(2, 2, 2, 2, !1);
          case "I420A":
            return DC(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return DC(2, 2, 2, 2, !0);
          case "I422":
            return DC(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return DC(2, 2, 2, 1, !1);
          case "I422A":
            return DC(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return DC(2, 2, 2, 1, !0);
          case "I444":
            return DC(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return DC(2, 2, 1, 1, !1);
          case "I444A":
            return DC(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return DC(2, 2, 1, 1, !0);
          case "NV12":
            return [{
              sampleBytes: 1,
              widthDivisor: 1,
              heightDivisor: 1
            }, {
              sampleBytes: 2,
              widthDivisor: 2,
              heightDivisor: 2
            }];
          case "RGBA":
          case "RGBX":
          case "BGRA":
          case "BGRX":
            return [{
              sampleBytes: 4,
              widthDivisor: 1,
              heightDivisor: 1
            }];
          default:
            (0, oC.K)(CC), (0, oC.O)(!1)
        }
      },
      jC = (CC, DC) => {
        const lC = {
            left: 0,
            top: 0,
            width: CC.codedWidth,
            height: CC.codedHeight
          },
          oC = DC.rect,
          aC = SC(lC, oC, CC.codedWidth, CC.codedHeight, CC.format),
          PC = DC.layout;
        let AC;
        if (DC.format && DC.format !== CC.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(DC.format)) throw new Error("NotSupportedError: Invalid destination format.");
          AC = DC.format
        } else AC = CC.format;
        return sC(aC, AC, PC)
      },
      SC = (CC, DC, lC, oC, aC) => {
        const PC = {
          ...CC
        };
        if (void 0 !== DC) {
          if (0 === DC.width || 0 === DC.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((DC.x || 0) + (DC.width || 0) > lC) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((DC.y || 0) + (DC.height || 0) > oC) throw new TypeError("visibleRect exceeds codedHeight.");
          PC.x = DC.x || 0, PC.y = DC.y || 0, PC.width = DC.width || 0, PC.height = DC.height || 0
        }
        if (!BC(aC, PC)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return PC
      },
      BC = (CC, DC) => {
        if (null === CC) return !0;
        const lC = uC(CC);
        for (let oC = 0; oC < lC.length; oC++) {
          const CC = lC[oC],
            aC = CC.widthDivisor,
            PC = CC.heightDivisor;
          if ((DC.x || 0) % aC !== 0) return !1;
          if ((DC.y || 0) % PC !== 0) return !1
        }
        return !0
      },
      sC = (CC, DC, lC) => {
        const oC = uC(DC),
          aC = oC.length;
        if (void 0 !== lC && lC.length !== aC) throw new TypeError(`Layout must have ${aC} planes.`);
        let PC = 0;
        const AC = [],
          KC = [];
        for (let LC = 0; LC < aC; LC++) {
          const DC = oC[LC],
            aC = DC.sampleBytes,
            vC = DC.widthDivisor,
            bC = DC.heightDivisor,
            cC = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (cC.sourceTop = Math.ceil(Math.trunc(CC.y || 0) / bC), cC.sourceHeight = Math.ceil(Math.trunc(CC.height || 0) / bC), cC.sourceLeftBytes = Math.floor(Math.trunc(CC.x || 0) / vC) * aC, cC.sourceWidthBytes = Math.floor(Math.trunc(CC.width || 0) / vC) * aC, void 0 !== lC) {
            const CC = lC[LC];
            if (CC.stride < cC.sourceWidthBytes) throw new TypeError(`Stride for plane ${LC} is too small.`);
            cC.destinationOffset = CC.offset, cC.destinationStride = CC.stride
          } else cC.destinationOffset = PC, cC.destinationStride = cC.sourceWidthBytes;
          const hC = cC.destinationStride * cC.sourceHeight + cC.destinationOffset;
          if (hC > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          KC.push(hC), PC = Math.max(PC, hC);
          for (let CC = 0; CC < LC; CC++) {
            const DC = AC[CC];
            if (!(KC[LC] <= DC.destinationOffset || KC[CC] <= cC.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          AC.push(cC)
        }
        return {
          allocationSize: PC,
          computedLayouts: AC
        }
      },
      ZC = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class UC {
      constructor() {
        this._referenceCount = 0
      }
    }
    class TC {
      get microsecondTimestamp() {
        return Math.trunc(oC.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(oC.u * this.duration)
      }
      constructor(CC) {
        if (this._closed = !1, qC(CC)) {
          if (null === CC.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = CC, this.format = CC.format, this.sampleRate = CC.sampleRate, this.numberOfFrames = CC.numberOfFrames, this.numberOfChannels = CC.numberOfChannels, this.timestamp = CC.timestamp / 1e6, this.duration = CC.numberOfFrames / CC.sampleRate
        } else if (CC instanceof UC) {
          if (this._data = CC, CC._referenceCount++, this.format = CC.getFormat(), !ZC.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = CC.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = CC.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = CC.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = CC.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!CC || "object" !== typeof CC) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!ZC.has(CC.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(CC.sampleRate) || CC.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(CC.numberOfChannels) || 0 === CC.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(CC?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const DC = CC.data.byteLength / (dC(CC.format) * CC.numberOfChannels);
          if (!Number.isInteger(DC)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let lC;
          if (this.format = CC.format, this.sampleRate = CC.sampleRate, this.numberOfFrames = DC, this.numberOfChannels = CC.numberOfChannels, this.timestamp = CC.timestamp, this.duration = DC / CC.sampleRate, CC.data instanceof ArrayBuffer) lC = new Uint8Array(CC.data);
          else {
            if (!ArrayBuffer.isView(CC.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            lC = new Uint8Array(CC.data.buffer, CC.data.byteOffset, CC.data.byteLength)
          }
          const oC = this.numberOfFrames * this.numberOfChannels * dC(this.format);
          if (lC.byteLength < oC) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = lC
        }
        vC?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(CC) {
        if (!CC || "object" !== typeof CC) throw new TypeError("options must be an object.");
        if (!Number.isInteger(CC.planeIndex) || CC.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== CC.format && !ZC.has(CC.format)) throw new TypeError("Invalid format.");
        if (void 0 !== CC.frameOffset && (!Number.isInteger(CC.frameOffset) || CC.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== CC.frameCount && (!Number.isInteger(CC.frameCount) || CC.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const DC = CC.format ?? this.format,
          lC = CC.frameOffset ?? 0;
        if (lC >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const oC = void 0 !== CC.frameCount ? CC.frameCount : this.numberOfFrames - lC;
        if (oC > this.numberOfFrames - lC) throw new RangeError("frameCount out of range");
        const aC = dC(DC),
          PC = MC(DC);
        if (PC && CC.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!PC && 0 !== CC.planeIndex) throw new RangeError("planeIndex out of range");
        return (PC ? oC : oC * this.numberOfChannels) * aC
      }
      copyTo(CC, DC) {
        if (!(0, oC.Eb)(CC)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!DC || "object" !== typeof DC) throw new TypeError("options must be an object.");
        if (!Number.isInteger(DC.planeIndex) || DC.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== DC.format && !ZC.has(DC.format)) throw new TypeError("Invalid format.");
        if (void 0 !== DC.frameOffset && (!Number.isInteger(DC.frameOffset) || DC.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== DC.frameCount && (!Number.isInteger(DC.frameCount) || DC.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: lC,
          frameCount: aC,
          frameOffset: PC
        } = DC;
        let {
          planeIndex: AC
        } = DC, KC = this.format;
        const LC = lC ?? this.format;
        if (!LC) throw new Error("Destination format not determined");
        const vC = this.numberOfFrames,
          bC = this.numberOfChannels,
          cC = PC ?? 0;
        if (cC >= vC) throw new RangeError("frameOffset out of range");
        const hC = void 0 !== aC ? aC : vC - cC;
        if (hC > vC - cC) throw new RangeError("frameCount out of range");
        const kC = dC(LC),
          QC = MC(LC);
        if (QC && AC >= bC) throw new RangeError("planeIndex out of range");
        if (!QC && 0 !== AC) throw new RangeError("planeIndex out of range");
        const rC = (QC ? hC : hC * bC) * kC;
        if (CC.byteLength < rC) throw new RangeError("Destination buffer is too small");
        const yC = (0, oC.qd)(CC),
          iC = eC(LC);
        if (qC(this._data)) {
          if ((0, oC.ec)() && bC > 2 && LC !== KC) return void FC(this._data, yC, KC, LC, bC, AC, cC, hC);
          try {
            return void this._data.copyTo(CC, {
              planeIndex: AC,
              frameOffset: cC,
              frameCount: hC,
              format: LC
            })
          } catch (wC) {
            if ("f32-planar" === LC) throw wC;
            KC = "f32-planar"
          }
        }
        const XC = IC(KC),
          RC = dC(KC),
          EC = MC(KC);
        let xC;
        if (this._data instanceof UC) {
          const CC = CC => {
            const DC = this._data.getDataPlane(CC);
            if (!(DC instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const lC = vC * RC * (EC ? 1 : bC);
            if (DC.byteLength !== lC) throw new TypeError(`Data plane ${CC} has invalid size. Expected exactly ${lC} bytes, got ${DC.byteLength} bytes.`);
            return DC
          };
          if (EC)
            if (QC) xC = CC(AC), AC = 0;
            else {
              xC = new Uint8Array(vC * RC * bC);
              for (let DC = 0; DC < bC; DC++) {
                const lC = CC(DC);
                xC.set(lC, DC * vC * RC)
              }
            }
          else xC = CC(0)
        } else if (this._data instanceof Uint8Array) xC = this._data;
        else if ((0, oC.O)("f32-planar" === KC), QC) xC = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: AC
        })), this._data.copyTo(xC, {
          format: "f32-planar",
          planeIndex: AC
        }), AC = 0;
        else {
          xC = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * bC);
          for (let CC = 0; CC < bC; CC++) this._data.copyTo(xC.subarray(CC * vC * RC, (CC + 1) * vC * RC), {
            format: "f32-planar",
            planeIndex: CC
          })
        }
        const nC = (0, oC.qd)(xC);
        for (let oC = 0; oC < hC; oC++)
          if (QC) {
            let CC;
            CC = EC ? (AC * vC + (oC + cC)) * RC : ((oC + cC) * bC + AC) * RC;
            iC(yC, oC * kC, XC(nC, CC))
          } else
            for (let CC = 0; CC < bC; CC++) {
              let DC;
              DC = EC ? (CC * vC + (oC + cC)) * RC : ((oC + cC) * bC + CC) * RC;
              iC(yC, (oC * bC + CC) * kC, XC(nC, DC))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof UC) {
          const CC = new TC(this._data);
          return CC.setTimestamp(this.timestamp), CC
        }
        if (qC(this._data)) {
          const CC = new TC(this._data.clone());
          return CC.setTimestamp(this.timestamp), CC
        }
        return new TC({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(CC) || CC < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(DC) || DC < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (CC > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (DC > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (DC < CC) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const lC = DC - CC,
          oC = dC(this.format);
        let aC;
        if (MC(this.format)) {
          const DC = lC * oC;
          if (aC = new Uint8Array(DC * this.numberOfChannels), lC > 0)
            for (let oC = 0; oC < this.numberOfChannels; oC++) this.copyTo(aC.subarray(oC * DC, (oC + 1) * DC), {
              planeIndex: oC,
              format: this.format,
              frameOffset: CC,
              frameCount: lC
            })
        } else aC = new Uint8Array(lC * this.numberOfChannels * oC), lC > 0 && this.copyTo(aC, {
          planeIndex: 0,
          format: this.format,
          frameOffset: CC,
          frameCount: lC
        });
        return new TC({
          data: aC,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + CC / this.sampleRate
        })
      }
      close() {
        this._closed || (vC?.unregister(this), this._data instanceof UC ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : qC(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof UC ? this._createAudioDataFromData() : qC(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (MC(this.format)) {
          const CC = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            DC = new ArrayBuffer(CC * this.numberOfChannels);
          for (let lC = 0; lC < this.numberOfChannels; lC++) this.copyTo(new Uint8Array(DC, lC * CC, CC), {
            planeIndex: lC,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: DC
          })
        } {
          const CC = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(CC, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: CC
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const CC = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          DC = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let lC = 0; lC < this.numberOfChannels; lC++) this.copyTo(DC, {
          planeIndex: lC,
          format: "f32-planar"
        }), CC.copyToChannel(DC, lC);
        return CC
      }
      setTimestamp(CC) {
        if (!Number.isFinite(CC)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = CC
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(CC, DC) {
        if (!(CC instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const lC = CC.numberOfChannels,
          oC = CC.sampleRate,
          aC = CC.length,
          PC = Math.floor(24e4 / lC);
        let AC = 0,
          KC = aC;
        for (; KC > 0;) {
          const aC = Math.min(PC, KC),
            LC = new Float32Array(lC * aC);
          for (let DC = 0; DC < lC; DC++) CC.copyFromChannel(LC.subarray(DC * aC, (DC + 1) * aC), DC, AC);
          yield new TC({
            format: "f32-planar",
            sampleRate: oC,
            numberOfFrames: aC,
            numberOfChannels: lC,
            timestamp: DC + AC / oC,
            data: LC
          }), AC += aC, KC -= aC
        }
      }
      static fromAudioBuffer(CC, DC) {
        if (!(CC instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const lC = CC.numberOfChannels,
          oC = CC.sampleRate,
          aC = CC.length,
          PC = Math.floor(24e4 / lC);
        let AC = 0,
          KC = aC;
        const LC = [];
        for (; KC > 0;) {
          const aC = Math.min(PC, KC),
            vC = new Float32Array(lC * aC);
          for (let DC = 0; DC < lC; DC++) CC.copyFromChannel(vC.subarray(DC * aC, (DC + 1) * aC), DC, AC);
          const bC = new TC({
            format: "f32-planar",
            sampleRate: oC,
            numberOfFrames: aC,
            numberOfChannels: lC,
            timestamp: DC + AC / oC,
            data: vC
          });
          LC.push(bC), AC += aC, KC -= aC
        }
        return LC
      }
    }
    const dC = CC => {
        switch (CC) {
          case "u8":
          case "u8-planar":
            return 1;
          case "s16":
          case "s16-planar":
            return 2;
          case "s32":
          case "s32-planar":
          case "f32":
          case "f32-planar":
            return 4;
          default:
            throw new Error("Unknown AudioSampleFormat")
        }
      },
      MC = CC => {
        switch (CC) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      IC = CC => {
        switch (CC) {
          case "u8":
          case "u8-planar":
            return (CC, DC) => (CC.getUint8(DC) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (CC, DC) => CC.getInt16(DC, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (CC, DC) => CC.getInt32(DC, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (CC, DC) => CC.getFloat32(DC, !0)
        }
      },
      eC = CC => {
        switch (CC) {
          case "u8":
          case "u8-planar":
            return (CC, DC, lC) => CC.setUint8(DC, (0, oC.bb)(Math.round(128 * lC) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (CC, DC, lC) => CC.setInt16(DC, (0, oC.bb)(Math.round(32768 * lC), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (CC, DC, lC) => CC.setInt32(DC, (0, oC.bb)(Math.round(2147483648 * lC), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (CC, DC, lC) => CC.setFloat32(DC, lC, !0)
        }
      },
      qC = CC => "undefined" !== typeof AudioData && CC instanceof AudioData,
      tC = CC => {
        switch (CC) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return CC
        }
      },
      FC = (CC, DC, lC, aC, PC, AC, KC, LC) => {
        const vC = IC(lC),
          bC = eC(aC),
          cC = dC(lC),
          hC = dC(aC),
          kC = MC(lC);
        if (MC(aC))
          if (kC) {
            const aC = new ArrayBuffer(LC * cC),
              PC = (0, oC.qd)(aC);
            CC.copyTo(aC, {
              planeIndex: AC,
              frameOffset: KC,
              frameCount: LC,
              format: lC
            });
            for (let CC = 0; CC < LC; CC++) {
              bC(DC, CC * hC, vC(PC, CC * cC))
            }
          } else {
            const aC = new ArrayBuffer(LC * PC * cC),
              kC = (0, oC.qd)(aC);
            CC.copyTo(aC, {
              planeIndex: 0,
              frameOffset: KC,
              frameCount: LC,
              format: lC
            });
            for (let CC = 0; CC < LC; CC++) {
              bC(DC, CC * hC, vC(kC, (CC * PC + AC) * cC))
            }
          }
        else if (kC) {
          const aC = new ArrayBuffer(LC * cC),
            AC = (0, oC.qd)(aC);
          for (let oC = 0; oC < PC; oC++) {
            CC.copyTo(aC, {
              planeIndex: oC,
              frameOffset: KC,
              frameCount: LC,
              format: lC
            });
            for (let CC = 0; CC < LC; CC++) {
              bC(DC, (CC * PC + oC) * hC, vC(AC, CC * cC))
            }
          }
        } else {
          const aC = new ArrayBuffer(LC * PC * cC),
            AC = (0, oC.qd)(aC);
          CC.copyTo(aC, {
            planeIndex: 0,
            frameOffset: KC,
            frameCount: LC,
            format: lC
          });
          for (let CC = 0; CC < LC; CC++)
            for (let lC = 0; lC < PC; lC++) {
              const oC = CC * PC + lC;
              bC(DC, oC * hC, vC(AC, oC * cC))
            }
        }
      },
      JC = (CC, DC) => {
        const lC = CC.allocationSize({
            format: DC,
            planeIndex: 0
          }),
          oC = new ArrayBuffer(lC);
        return CC.copyTo(oC, {
          format: DC,
          planeIndex: 0
        }), new TC({
          data: oC,
          format: DC,
          numberOfChannels: CC.numberOfChannels,
          sampleRate: CC.sampleRate,
          timestamp: CC.timestamp,
          duration: CC.duration
        })
      }
  },
  42134: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      h: () => vC,
      j: () => PC,
      k: () => LC
    });
    const oC = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      aC = /^WEBVTT(.|\n)*?\n{2}/,
      PC = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class AC {
      constructor(CC) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = CC
      }
      parse(CC) {
        let DC;
        if (CC = CC.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), oC.lastIndex = 0, !this.preambleText) {
          if (!aC.test(CC)) throw new Error("WebVTT preamble incorrect.");
          DC = oC.exec(CC);
          const lC = CC.slice(0, DC?.index ?? CC.length).trimEnd();
          if (!lC) throw new Error("No WebVTT preamble provided.");
          this.preambleText = lC, DC && (CC = CC.slice(DC.index), oC.lastIndex = 0)
        }
        for (; DC = oC.exec(CC);) {
          const lC = CC.slice(0, DC.index),
            aC = DC[1],
            PC = DC.index + DC[0].length,
            AC = CC.indexOf("\n", PC) + 1,
            KC = CC.slice(PC, AC).trim();
          let vC = CC.indexOf("\n\n", PC); - 1 === vC && (vC = CC.length);
          const bC = LC(DC[2]),
            cC = LC(DC[3]) - bC,
            hC = CC.slice(AC, vC).trim();
          CC = CC.slice(vC).trimStart(), oC.lastIndex = 0;
          const kC = {
              timestamp: bC / 1e3,
              duration: cC / 1e3,
              text: hC,
              identifier: aC,
              settings: KC,
              notes: lC
            },
            QC = {};
          this.preambleEmitted || (QC.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(kC, QC)
        }
      }
    }
    const KC = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      LC = CC => {
        const DC = KC.exec(CC);
        if (!DC) throw new Error("Expected match.");
        return 36e5 * Number(DC[1] || "0") + 6e4 * Number(DC[2]) + 1e3 * Number(DC[3]) + Number(DC[4])
      },
      vC = CC => {
        const DC = Math.floor(CC / 36e5),
          lC = Math.floor(CC % 36e5 / 6e4),
          oC = Math.floor(CC % 6e4 / 1e3),
          aC = CC % 1e3;
        return DC.toString().padStart(2, "0") + ":" + lC.toString().padStart(2, "0") + ":" + oC.toString().padStart(2, "0") + "." + aC.toString().padStart(3, "0")
      }
  },
  42140: (CC, DC, lC) => {
    var oC;
    lC.d(DC, {
      d: () => vC,
      g: () => bC,
      j: () => hC,
      k: () => AC
    });
    var aC = lC(42146),
      PC = lC(42078);
    "undefined" !== typeof(oC || (oC = lC.t(aC, 2))) && (oC || (oC = lC.t(aC, 2)));
    class AC extends PC.m {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(CC) {
        !1 !== this._monotonicity && (this._monotonicity = CC)
      }
      _dispatchWrite(CC, DC) {
        this.onwrite?.(CC, DC), this._emit("write", {
          start: CC,
          end: DC
        })
      }
      slice(CC) {
        if (!Number.isInteger(CC) || CC < 0) throw new TypeError("offset must be a non-negative integer.");
        return new cC(this, CC)
      }
    }
    const KC = 65536,
      LC = 2 ** 32;
    class vC extends AC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !CC || "object" !== typeof CC) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== CC.onFinalize && "function" !== typeof CC.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = CC, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(KC, {
            maxByteLength: LC
          })
        } catch {
          this._buffer = new ArrayBuffer(KC), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(KC);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(CC) {
        let DC = this._buffer.byteLength;
        for (; DC < CC;) DC *= 2;
        if (DC !== this._buffer.byteLength) {
          if (DC > LC) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(DC);
          else {
            const CC = new ArrayBuffer(DC),
              lC = new Uint8Array(CC);
            lC.set(this._bytes, 0), this._buffer = CC, this._bytes = lC
          }
        }
      }
      _start() {}
      _write(CC, DC) {
        this._ensureSize(DC + CC.byteLength), this._bytes.set(CC, DC), this._maxPos = Math.max(this._maxPos, DC + CC.byteLength), this._dispatchWrite(DC, DC + CC.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(CC, DC) {
        return this._bytes.slice(CC, DC)
      }
    }
    class bC extends AC {
      _start() {}
      _write(CC, DC) {
        this._dispatchWrite(DC, DC + CC.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class cC extends AC {
      constructor(CC, DC) {
        super(), this._baseTarget = CC, this._offset = DC
      }
      _start() {}
      _write(CC, DC) {
        this._baseTarget._write(CC, this._offset + DC), this._dispatchWrite(DC, DC + CC.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(CC) {
        super._setMonotonicity(CC), this._baseTarget._setMonotonicity(CC)
      }
    }
    class hC {
      constructor(CC, DC) {
        if (this.rootPath = CC, this.getTarget = DC, "string" !== typeof CC) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof DC) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42125: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    const oC = "Mediabunny v1.61.3"
  },
  42136: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(42078);
    class aC {
      constructor(CC, DC) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, CC._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = CC, CC._setMonotonicity(DC), CC._writerAcquired = !0
      }
      start() {
        (0, oC.O)(!this.started), this.target._start(), this.started = !0
      }
      write(CC) {
        (0, oC.O)(this.started && !this.finalized), this.maybeTrackWrites(CC), this.target._write(CC, this.pos), this.pos += CC.byteLength
      }
      seek(CC) {
        this.pos = CC
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, oC.O)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, oC.O)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(CC) {
        if (!this.trackedWrites) return;
        let DC = this.getPos();
        if (DC < this.trackedStart) {
          if (DC + CC.byteLength <= this.trackedStart) return;
          CC = CC.subarray(this.trackedStart - DC), DC = 0
        }
        const lC = DC + CC.byteLength - this.trackedStart;
        let oC = this.trackedWrites.byteLength;
        for (; oC < lC;) oC *= 2;
        if (oC !== this.trackedWrites.byteLength) {
          const CC = new Uint8Array(oC);
          CC.set(this.trackedWrites, 0), this.trackedWrites = CC
        }
        this.trackedWrites.set(CC, DC - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, DC + CC.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const CC = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, CC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);