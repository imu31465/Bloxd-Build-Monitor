/*! For license information please see bvbs3a.275.365bcce2.chunk.js.LICENSE.txt */
export const id = 275;
export const ids = [275];
export const modules = {
  41010: (xx, Ex, Hx) => {
    function Kx() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function rx(xx) {
      return xx instanceof Uint8Array && (!Kx() || !Buffer.isBuffer(xx))
    }

    function vx(xx) {
      return xx instanceof ArrayBuffer
    }

    function Bx(xx) {
      return !!Kx() && Buffer.isBuffer(xx)
    }
    var ox = Hx(41018).e,
      fx = Hx(41025).d,
      cx = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Ex.c = function(xx) {
      if (!rx(xx) && !vx(xx) && !Bx(xx)) throw new TypeError(cx);
      var Ex = !1,
        Hx = !1;
      rx(xx) ? Ex = !0 : vx(xx) && (Hx = !0, xx = new Uint8Array(xx));
      var Kx, ox, Tx, px = new fx(xx),
        hx = px.maxCompressedLength();
      if (Ex ? (Kx = new Uint8Array(hx), Tx = px.compressToBuffer(Kx)) : Hx ? (Kx = new ArrayBuffer(hx), ox = new Uint8Array(Kx), Tx = px.compressToBuffer(ox)) : (Kx = Buffer.alloc(hx), Tx = px.compressToBuffer(Kx)), !Kx.slice) {
        var Px = new Uint8Array(Array.prototype.slice.call(Kx, 0, Tx));
        if (Ex) return Px;
        if (Hx) return Px.buffer;
        throw new Error("Not implemented")
      }
      return Kx.slice(0, Tx)
    }
  },
  41025: (xx, Ex) => {
    var Hx = new Array(15);

    function Kx(xx, Ex) {
      return 506832829 * xx >>> Ex
    }

    function rx(xx, Ex) {
      return xx[Ex] + (xx[Ex + 1] << 8) + (xx[Ex + 2] << 16) + (xx[Ex + 3] << 24)
    }

    function vx(xx, Ex, Hx) {
      return xx[Ex] === xx[Hx] && xx[Ex + 1] === xx[Hx + 1] && xx[Ex + 2] === xx[Hx + 2] && xx[Ex + 3] === xx[Hx + 3]
    }

    function Bx(xx, Ex, Hx, Kx, rx) {
      return Hx <= 60 ? (Kx[rx] = Hx - 1 << 2, rx += 1) : Hx < 256 ? (Kx[rx] = 240, Kx[rx + 1] = Hx - 1, rx += 2) : (Kx[rx] = 244, Kx[rx + 1] = Hx - 1 & 255, Kx[rx + 2] = Hx - 1 >>> 8, rx += 3),
        function(xx, Ex, Hx, Kx, rx) {
          var vx;
          for (vx = 0; vx < rx; vx++) Hx[Kx + vx] = xx[Ex + vx]
        }(xx, Ex, Kx, rx, Hx), rx + Hx
    }

    function ox(xx, Ex, Hx, Kx) {
      return Kx < 12 && Hx < 2048 ? (xx[Ex] = 1 + (Kx - 4 << 2) + (Hx >>> 8 << 5), xx[Ex + 1] = 255 & Hx, Ex + 2) : (xx[Ex] = 2 + (Kx - 1 << 2), xx[Ex + 1] = 255 & Hx, xx[Ex + 2] = Hx >>> 8, Ex + 3)
    }

    function fx(xx, Ex, Hx, Kx) {
      for (; Kx >= 68;) Ex = ox(xx, Ex, Hx, 64), Kx -= 64;
      return Kx > 64 && (Ex = ox(xx, Ex, Hx, 60), Kx -= 60), ox(xx, Ex, Hx, Kx)
    }

    function cx(xx, Ex, ox, cx, Tx) {
      for (var px = 1; 1 << px <= ox && px <= 14;) px += 1;
      var hx = 32 - (px -= 1);
      "undefined" === typeof Hx[px] && (Hx[px] = new Uint16Array(1 << px));
      var Px, Zx = Hx[px];
      for (Px = 0; Px < Zx.length; Px++) Zx[Px] = 0;
      var jx, Yx, Sx, dx, Gx, ux, ax, Rx, tx, Ax, bx = Ex + ox,
        Qx = Ex,
        nx = Ex,
        wx = !0;
      if (ox >= 15)
        for (jx = bx - 15, Sx = Kx(rx(xx, Ex += 1), hx); wx;) {
          ux = 32, dx = Ex;
          do {
            if (Yx = Sx, ax = ux >>> 5, ux += 1, dx = (Ex = dx) + ax, Ex > jx) {
              wx = !1;
              break
            }
            Sx = Kx(rx(xx, dx), hx), Gx = Qx + Zx[Yx], Zx[Yx] = Ex - Qx
          } while (!vx(xx, Ex, Gx));
          if (!wx) break;
          Tx = Bx(xx, nx, Ex - nx, cx, Tx);
          do {
            for (Rx = Ex, tx = 4; Ex + tx < bx && xx[Ex + tx] === xx[Gx + tx];) tx += 1;
            if (Ex += tx, Tx = fx(cx, Tx, Rx - Gx, tx), nx = Ex, Ex >= jx) {
              wx = !1;
              break
            }
            Zx[Kx(rx(xx, Ex - 1), hx)] = Ex - 1 - Qx, Gx = Qx + Zx[Ax = Kx(rx(xx, Ex), hx)], Zx[Ax] = Ex - Qx
          } while (vx(xx, Ex, Gx));
          if (!wx) break;
          Sx = Kx(rx(xx, Ex += 1), hx)
        }
      return nx < bx && (Tx = Bx(xx, nx, bx - nx, cx, Tx)), Tx
    }

    function Tx(xx) {
      this.array = xx
    }
    Tx.prototype.maxCompressedLength = function() {
      var xx = this.array.length;
      return 32 + xx + Math.floor(xx / 6)
    }, Tx.prototype.compressToBuffer = function(xx) {
      var Ex, Hx = this.array,
        Kx = Hx.length,
        rx = 0,
        vx = 0;
      for (vx = function(xx, Ex, Hx) {
          do {
            Ex[Hx] = 127 & xx, (xx >>>= 7) > 0 && (Ex[Hx] += 128), Hx += 1
          } while (xx > 0);
          return Hx
        }(Kx, xx, vx); rx < Kx;) vx = cx(Hx, rx, Ex = Math.min(Kx - rx, 65536), xx, vx), rx += Ex;
      return vx
    }, Ex.d = Tx
  },
  41018: (xx, Ex) => {
    var Hx = [0, 255, 65535, 16777215, 4294967295];

    function Kx(xx, Ex, Hx, Kx, rx) {
      var vx;
      for (vx = 0; vx < rx; vx++) Hx[Kx + vx] = xx[Ex + vx]
    }

    function rx(xx, Ex, Hx, Kx) {
      var rx;
      for (rx = 0; rx < Kx; rx++) xx[Ex + rx] = xx[Ex - Hx + rx]
    }

    function vx(xx) {
      this.array = xx, this.pos = 0
    }
    vx.prototype.readUncompressedLength = function() {
      for (var xx, Ex, Hx = 0, Kx = 0; Kx < 32 && this.pos < this.array.length;) {
        if (xx = this.array[this.pos], this.pos += 1, (Ex = 127 & xx) << Kx >>> Kx !== Ex) return -1;
        if (Hx |= Ex << Kx, xx < 128) return Hx;
        Kx += 7
      }
      return -1
    }, vx.prototype.uncompressToBuffer = function(xx) {
      for (var Ex, vx, Bx, ox, fx = this.array, cx = fx.length, Tx = this.pos, px = 0; Tx < fx.length;)
        if (Ex = fx[Tx], Tx += 1, 0 === (3 & Ex)) {
          if ((vx = 1 + (Ex >>> 2)) > 60) {
            if (Tx + 3 >= cx) return !1;
            Bx = vx - 60, vx = 1 + ((vx = fx[Tx] + (fx[Tx + 1] << 8) + (fx[Tx + 2] << 16) + (fx[Tx + 3] << 24)) & Hx[Bx]), Tx += Bx
          }
          if (Tx + vx > cx) return !1;
          Kx(fx, Tx, xx, px, vx), Tx += vx, px += vx
        } else {
          switch (3 & Ex) {
            case 1:
              vx = 4 + (Ex >>> 2 & 7), ox = fx[Tx] + (Ex >>> 5 << 8), Tx += 1;
              break;
            case 2:
              if (Tx + 1 >= cx) return !1;
              vx = 1 + (Ex >>> 2), ox = fx[Tx] + (fx[Tx + 1] << 8), Tx += 2;
              break;
            case 3:
              if (Tx + 3 >= cx) return !1;
              vx = 1 + (Ex >>> 2), ox = fx[Tx] + (fx[Tx + 1] << 8) + (fx[Tx + 2] << 16) + (fx[Tx + 3] << 24), Tx += 4
          }
          if (0 === ox || ox > px) return !1;
          rx(xx, px, ox, vx), px += vx
        } return !0
    }, Ex.e = vx
  },
  39733: xx => {
    xx.exports = function(xx, Ex, Hx, Kx) {
      var rx = self || window;
      try {
        try {
          var vx;
          try {
            vx = new rx.Blob([xx])
          } catch (cx) {
            (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
          }
          var Bx = rx.URL || rx.webkitURL,
            ox = Bx.createObjectURL(vx),
            fx = new rx[Ex](ox, Hx);
          return Bx.revokeObjectURL(ox), fx
        } catch (cx) {
          return new rx[Ex]("data:application/javascript,".concat(encodeURIComponent(xx)), Hx)
        }
      } catch (cx) {
        if (!Kx) throw Error("Inline worker is not supported");
        return new rx[Ex](Kx, Hx)
      }
    }
  },
  41181: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      i: () => rx,
      l: () => cx,
      m: () => Px,
      p: () => Bx,
      s: () => Zx
    });
    var Kx = Hx(41184);
    const rx = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      vx = [-1, 1, 2, 3, 4, 5, 6, 8],
      Bx = xx => {
        if (!xx || xx.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Ex = new Kx.b(xx),
          Hx = ox(Ex),
          {
            frequencyIndex: rx,
            sampleRate: Bx
          } = fx(Ex),
          cx = Ex.readBits(4);
        let Tx = null;
        cx >= 1 && cx <= 7 && (Tx = vx[cx]);
        let px = Hx,
          hx = !1,
          Px = Bx;
        if (5 === Hx || 29 === Hx) hx = 29 === Hx, Px = fx(Ex).sampleRate, px = ox(Ex), 22 === px && Ex.skipBits(4);
        else
          for (; Ex.getBitsLeft() > 15;) {
            const xx = Ex.pos;
            if (695 === Ex.readBits(11)) {
              5 === ox(Ex) && Ex.readBits(1) && (Px = fx(Ex).sampleRate, Ex.getBitsLeft() > 11 && 1352 === Ex.readBits(11) && (hx = !!Ex.readBits(1)));
              break
            }
            Ex.pos = xx + 1
          }
        return null !== Tx && Tx > 1 && (hx = !1), {
          objectType: Hx,
          coreObjectType: px,
          frequencyIndex: rx,
          channelConfiguration: cx,
          outputSampleRate: Px,
          outputNumberOfChannels: hx && 1 === Tx ? 2 : Tx
        }
      },
      ox = xx => {
        const Ex = xx.readBits(5);
        return 31 === Ex ? 32 + xx.readBits(6) : Ex
      },
      fx = xx => {
        const Ex = xx.readBits(4);
        return 15 === Ex ? {
          frequencyIndex: Ex,
          sampleRate: xx.readBits(24)
        } : {
          frequencyIndex: Ex,
          sampleRate: Ex < rx.length ? rx[Ex] : null
        }
      },
      cx = xx => {
        const Ex = 5 === xx.objectType || 29 === xx.objectType,
          Hx = 29 === xx.objectType,
          rx = Ex ? xx.outputSampleRate / 2 : xx.outputSampleRate,
          Bx = Hx ? 1 : xx.outputNumberOfChannels,
          ox = vx.indexOf(Bx);
        if (-1 === ox) throw new TypeError(`Unsupported number of channels: ${xx.outputNumberOfChannels}`);
        let fx = 16;
        xx.objectType >= 32 && (fx += 6), 15 === hx(rx) && (fx += 24), Ex && (fx += 9, 15 === hx(xx.outputSampleRate) && (fx += 24));
        const cx = Math.ceil(fx / 8),
          Px = new Uint8Array(cx),
          Zx = new Kx.b(Px);
        return Tx(Zx, xx.objectType), px(Zx, rx), Zx.writeBits(4, ox), Ex && (px(Zx, xx.outputSampleRate), Tx(Zx, 2)), Zx.writeBits(3, 0), Px
      },
      Tx = (xx, Ex) => {
        Ex < 32 ? xx.writeBits(5, Ex) : (xx.writeBits(5, 31), xx.writeBits(6, Ex - 32))
      },
      px = (xx, Ex) => {
        const Hx = hx(Ex);
        xx.writeBits(4, Hx), 15 === Hx && xx.writeBits(24, Ex)
      },
      hx = xx => {
        const Ex = rx.indexOf(xx);
        return -1 === Ex ? 15 : Ex
      },
      Px = xx => {
        const Ex = new Uint8Array(7),
          Hx = new Kx.b(Ex),
          {
            coreObjectType: rx,
            frequencyIndex: vx,
            channelConfiguration: Bx
          } = xx,
          ox = rx - 1;
        return Hx.writeBits(12, 4095), Hx.writeBits(1, 0), Hx.writeBits(2, 0), Hx.writeBits(1, 1), Hx.writeBits(2, ox), Hx.writeBits(4, vx), Hx.writeBits(1, 0), Hx.writeBits(3, Bx), Hx.writeBits(1, 0), Hx.writeBits(1, 0), Hx.writeBits(1, 0), Hx.writeBits(1, 0), Hx.skipBits(13), Hx.writeBits(11, 2047), Hx.writeBits(2, 0), {
          header: Ex,
          bitstream: Hx
        }
      },
      Zx = (xx, Ex) => {
        xx.pos = 30, xx.writeBits(13, Ex)
      }
  },
  41184: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx
    });
    class Kx {
      constructor(xx) {
        this.bytes = xx, this.pos = 0
      }
      seekToByte(xx) {
        this.pos = 8 * xx
      }
      readBit() {
        const xx = Math.floor(this.pos / 8),
          Ex = this.bytes[xx] ?? 0,
          Hx = 7 - (7 & this.pos),
          Kx = (Ex & 1 << Hx) >> Hx;
        return this.pos++, Kx
      }
      readBits(xx) {
        if (1 === xx) return this.readBit();
        let Ex = 0;
        for (let Hx = 0; Hx < xx; Hx++) Ex <<= 1, Ex |= this.readBit();
        return Ex
      }
      writeBits(xx, Ex) {
        const Hx = this.pos + xx;
        for (let Kx = this.pos; Kx < Hx; Kx++) {
          const xx = Math.floor(Kx / 8);
          let rx = this.bytes[xx];
          const vx = 7 - (7 & Kx);
          rx &= ~(1 << vx), rx |= (Ex & 1 << Hx - Kx - 1) >> Hx - Kx - 1 << vx, this.bytes[xx] = rx
        }
        this.pos = Hx
      }
      copyBits(xx, Ex) {
        let Hx = 0;
        for (; Hx < xx - 7; Hx += 8) this.writeBits(8, Ex.readBits(8));
        const Kx = xx - Hx;
        Kx > 0 && this.writeBits(Kx, Ex.readBits(Kx))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const xx = this.pos / 8,
          Ex = this.bytes[xx] ?? 0;
        return this.pos += 8, Ex
      }
      skipBits(xx) {
        this.pos += xx
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const xx = new Kx(this.bytes);
        return xx.pos = this.pos, xx
      }
    }
  },
  41193: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => sx,
      e: () => fx,
      g: () => xE,
      h: () => zx,
      i: () => cx,
      l: () => ex,
      o: () => ZE,
      q: () => Sx,
      t: () => dx,
      u: () => Nx,
      y: () => ax,
      A: () => lx,
      C: () => ix,
      G: () => Jx,
      D: () => Gx,
      K: () => nx,
      M: () => Zx,
      O: () => Qx,
      P: () => kx,
      R: () => hx,
      V: () => Px,
      Y: () => Cx,
      Z: () => pE,
      $: () => HE,
      ab: () => Wx,
      bb: () => mx,
      eb: () => Ox,
      fb: () => ux,
      jb: () => Ix
    });
    var Kx = Hx(41187),
      rx = Hx(41168),
      vx = Hx(41197);
    const Bx = [48e3, 44100, 32e3],
      ox = [24e3, 22050, 16e3];
    var fx, cx, Tx = Hx(41184),
      px = Hx(41203);
    ! function(xx) {
      xx[xx.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", xx[xx.SLICE_DPA = 2] = "SLICE_DPA", xx[xx.SLICE_DPB = 3] = "SLICE_DPB", xx[xx.SLICE_DPC = 4] = "SLICE_DPC", xx[xx.IDR = 5] = "IDR", xx[xx.SEI = 6] = "SEI", xx[xx.SPS = 7] = "SPS", xx[xx.PPS = 8] = "PPS", xx[xx.AUD = 9] = "AUD", xx[xx.SPS_EXT = 13] = "SPS_EXT"
    }(fx || (fx = {})),
    function(xx) {
      xx[xx.RASL_N = 8] = "RASL_N", xx[xx.RASL_R = 9] = "RASL_R", xx[xx.BLA_W_LP = 16] = "BLA_W_LP", xx[xx.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", xx[xx.VPS_NUT = 32] = "VPS_NUT", xx[xx.SPS_NUT = 33] = "SPS_NUT", xx[xx.PPS_NUT = 34] = "PPS_NUT", xx[xx.AUD_NUT = 35] = "AUD_NUT", xx[xx.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", xx[xx.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(cx || (cx = {}));
    const hx = function*(xx) {
        let Ex = 0,
          Hx = -1;
        for (; Ex < xx.length - 2;) {
          const Kx = xx.indexOf(0, Ex);
          if (-1 === Kx || Kx >= xx.length - 2) break;
          Ex = Kx;
          let rx = 0;
          Ex + 3 < xx.length && 0 === xx[Ex + 1] && 0 === xx[Ex + 2] && 1 === xx[Ex + 3] ? rx = 4 : 0 === xx[Ex + 1] && 1 === xx[Ex + 2] && (rx = 3), 0 !== rx ? (-1 !== Hx && Ex > Hx && (yield {
            offset: Hx,
            length: Ex - Hx
          }), Hx = Ex + rx, Ex = Hx) : Ex++
        } - 1 !== Hx && Hx < xx.length && (yield {
          offset: Hx,
          length: xx.length - Hx
        })
      },
      Px = function*(xx, Ex) {
        let Hx = 0;
        const Kx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
        for (; Hx + Ex <= xx.length;) {
          let xx;
          1 === Ex ? xx = Kx.getUint8(Hx) : 2 === Ex ? xx = Kx.getUint16(Hx, !1) : 3 === Ex ? xx = (0, rx.sb)(Kx, Hx, !1) : ((0, rx.K)(4 === Ex), xx = Kx.getUint32(Hx, !1)), Hx += Ex, yield {
            offset: Hx,
            length: xx
          }, Hx += xx
        }
      },
      Zx = xx => 31 & xx,
      jx = xx => {
        const Ex = [],
          Hx = xx.length;
        for (let Kx = 0; Kx < Hx; Kx++) Kx + 2 < Hx && 0 === xx[Kx] && 0 === xx[Kx + 1] && 3 === xx[Kx + 2] ? (Ex.push(0, 0), Kx += 2) : Ex.push(xx[Kx]);
        return new Uint8Array(Ex)
      },
      Yx = new Uint8Array([0, 0, 0, 1]),
      Sx = xx => {
        const Ex = xx.reduce(((xx, Ex) => xx + Yx.byteLength + Ex.byteLength), 0),
          Hx = new Uint8Array(Ex);
        let Kx = 0;
        for (const rx of xx) Hx.set(Yx, Kx), Kx += Yx.byteLength, Hx.set(rx, Kx), Kx += rx.byteLength;
        return Hx
      },
      dx = (xx, Ex) => {
        const Hx = xx.reduce(((xx, Hx) => xx + Ex + Hx.byteLength), 0),
          Kx = new Uint8Array(Hx);
        let vx = 0;
        for (const Bx of xx) {
          const xx = new DataView(Kx.buffer, Kx.byteOffset, Kx.byteLength);
          switch (Ex) {
            case 1:
              xx.setUint8(vx, Bx.byteLength);
              break;
            case 2:
              xx.setUint16(vx, Bx.byteLength, !1);
              break;
            case 3:
              (0, rx.$c)(xx, vx, Bx.byteLength, !1);
              break;
            case 4:
              xx.setUint32(vx, Bx.byteLength, !1)
          }
          vx += Ex, Kx.set(Bx, vx), vx += Bx.byteLength
        }
        return Kx
      },
      Gx = xx => {
        try {
          const Ex = [],
            Hx = [],
            Kx = [];
          for (const rx of hx(xx)) {
            const vx = xx.subarray(rx.offset, rx.offset + rx.length),
              Bx = Zx(vx[0]);
            Bx === fx.SPS ? Ex.push(vx) : Bx === fx.PPS ? Hx.push(vx) : Bx === fx.SPS_EXT && Kx.push(vx)
          }
          if (0 === Ex.length) return null;
          if (0 === Hx.length) return null;
          const vx = Ex[0],
            Bx = tx(vx);
          (0, rx.K)(null !== Bx);
          const ox = 100 === Bx.profileIdc || 110 === Bx.profileIdc || 122 === Bx.profileIdc || 144 === Bx.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: Bx.profileIdc,
            profileCompatibility: Bx.constraintFlags,
            avcLevelIndication: Bx.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Ex,
            pictureParameterSets: Hx,
            chromaFormat: ox ? Bx.chromaFormatIdc : null,
            bitDepthLumaMinus8: ox ? Bx.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: ox ? Bx.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: ox ? Kx : null
          }
        } catch (Ex) {
          return vx.d._error("Error building AVC Decoder Configuration Record:", Ex), null
        }
      },
      ux = xx => {
        const Ex = [];
        Ex.push(xx.configurationVersion), Ex.push(xx.avcProfileIndication), Ex.push(xx.profileCompatibility), Ex.push(xx.avcLevelIndication), Ex.push(252 | 3 & xx.lengthSizeMinusOne), Ex.push(224 | 31 & xx.sequenceParameterSets.length);
        for (const Hx of xx.sequenceParameterSets) {
          const xx = Hx.byteLength;
          Ex.push(xx >> 8), Ex.push(255 & xx);
          for (let Kx = 0; Kx < xx; Kx++) Ex.push(Hx[Kx])
        }
        Ex.push(xx.pictureParameterSets.length);
        for (const Hx of xx.pictureParameterSets) {
          const xx = Hx.byteLength;
          Ex.push(xx >> 8), Ex.push(255 & xx);
          for (let Kx = 0; Kx < xx; Kx++) Ex.push(Hx[Kx])
        }
        if ((100 === xx.avcProfileIndication || 110 === xx.avcProfileIndication || 122 === xx.avcProfileIndication || 144 === xx.avcProfileIndication) && null !== xx.chromaFormat) {
          (0, rx.K)(null !== xx.bitDepthLumaMinus8), (0, rx.K)(null !== xx.bitDepthChromaMinus8), (0, rx.K)(null !== xx.sequenceParameterSetExt), Ex.push(252 | 3 & xx.chromaFormat), Ex.push(248 | 7 & xx.bitDepthLumaMinus8), Ex.push(248 | 7 & xx.bitDepthChromaMinus8), Ex.push(xx.sequenceParameterSetExt.length);
          for (const Hx of xx.sequenceParameterSetExt) {
            const xx = Hx.byteLength;
            Ex.push(xx >> 8), Ex.push(255 & xx);
            for (let Kx = 0; Kx < xx; Kx++) Ex.push(Hx[Kx])
          }
        }
        return new Uint8Array(Ex)
      },
      ax = xx => {
        try {
          const Ex = (0, rx.od)(xx);
          let Hx = 0;
          const Kx = Ex.getUint8(Hx++),
            vx = Ex.getUint8(Hx++),
            Bx = Ex.getUint8(Hx++),
            ox = Ex.getUint8(Hx++),
            fx = 3 & Ex.getUint8(Hx++),
            cx = 31 & Ex.getUint8(Hx++),
            Tx = [];
          for (let rx = 0; rx < cx; rx++) {
            const Kx = Ex.getUint16(Hx, !1);
            Hx += 2, Tx.push(xx.subarray(Hx, Hx + Kx)), Hx += Kx
          }
          const px = Ex.getUint8(Hx++),
            hx = [];
          for (let rx = 0; rx < px; rx++) {
            const Kx = Ex.getUint16(Hx, !1);
            Hx += 2, hx.push(xx.subarray(Hx, Hx + Kx)), Hx += Kx
          }
          const Px = {
            configurationVersion: Kx,
            avcProfileIndication: vx,
            profileCompatibility: Bx,
            avcLevelIndication: ox,
            lengthSizeMinusOne: fx,
            sequenceParameterSets: Tx,
            pictureParameterSets: hx,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === vx || 110 === vx || 122 === vx || 144 === vx) && Hx + 4 <= xx.length) {
            const Kx = 3 & Ex.getUint8(Hx++),
              rx = 7 & Ex.getUint8(Hx++),
              vx = 7 & Ex.getUint8(Hx++),
              Bx = Ex.getUint8(Hx++);
            Px.chromaFormat = Kx, Px.bitDepthLumaMinus8 = rx, Px.bitDepthChromaMinus8 = vx;
            const ox = [];
            for (let fx = 0; fx < Bx; fx++) {
              const Kx = Ex.getUint16(Hx, !1);
              Hx += 2, ox.push(xx.subarray(Hx, Hx + Kx)), Hx += Kx
            }
            Px.sequenceParameterSetExt = ox
          }
          return Px
        } catch (Ex) {
          return vx.d._error("Error deserializing AVC Decoder Configuration Record:", Ex), null
        }
      },
      Rx = {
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
      tx = xx => {
        try {
          const Ex = jx(xx),
            Hx = new Tx.b(Ex);
          Hx.skipBits(1), Hx.skipBits(2);
          if (7 !== Hx.readBits(5)) return null;
          const vx = Hx.readAlignedByte(),
            Bx = Hx.readAlignedByte(),
            ox = Hx.readAlignedByte();
          (0, rx.Ec)(Hx);
          let fx = 1,
            cx = 0,
            px = 0,
            hx = 0;
          if (100 === vx || 110 === vx || 122 === vx || 244 === vx || 44 === vx || 83 === vx || 86 === vx || 118 === vx || 128 === vx) {
            fx = (0, rx.Ec)(Hx), 3 === fx && (hx = Hx.readBits(1)), cx = (0, rx.Ec)(Hx), px = (0, rx.Ec)(Hx), Hx.skipBits(1);
            if (Hx.readBits(1))
              for (let xx = 0; xx < (3 !== fx ? 8 : 12); xx++) {
                if (Hx.readBits(1)) {
                  const Ex = xx < 6 ? 16 : 64;
                  let Kx = 8,
                    vx = 8;
                  for (let xx = 0; xx < Ex; xx++) {
                    if (0 !== vx) {
                      vx = (Kx + (0, rx.Fc)(Hx) + 256) % 256
                    }
                    Kx = 0 === vx ? Kx : vx
                  }
                }
              }
          }(0, rx.Ec)(Hx);
          const Px = (0, rx.Ec)(Hx);
          if (0 === Px)(0, rx.Ec)(Hx);
          else if (1 === Px) {
            Hx.skipBits(1), (0, rx.Fc)(Hx), (0, rx.Fc)(Hx);
            const xx = (0, rx.Ec)(Hx);
            for (let Ex = 0; Ex < xx; Ex++)(0, rx.Fc)(Hx)
          }(0, rx.Ec)(Hx), Hx.skipBits(1);
          const Zx = (0, rx.Ec)(Hx),
            Yx = (0, rx.Ec)(Hx),
            Sx = 16 * (Zx + 1),
            dx = 16 * (Yx + 1);
          let Gx = Sx,
            ux = dx;
          const ax = Hx.readBits(1);
          ax || Hx.skipBits(1), Hx.skipBits(1);
          if (Hx.readBits(1)) {
            const xx = (0, rx.Ec)(Hx),
              Ex = (0, rx.Ec)(Hx),
              Kx = (0, rx.Ec)(Hx),
              vx = (0, rx.Ec)(Hx);
            let Bx, ox;
            if (0 === (0 === hx ? fx : 0)) Bx = 1, ox = 2 - ax;
            else {
              Bx = 3 === fx ? 1 : 2, ox = (1 === fx ? 2 : 1) * (2 - ax)
            }
            Gx -= Bx * (xx + Ex), ux -= ox * (Kx + vx)
          }
          let tx = 2,
            bx = 2,
            Qx = 2,
            nx = 0,
            wx = {
              num: 1,
              den: 1
            },
            Dx = null,
            Fx = null,
            Xx = null,
            qx = null;
          const gx = Hx.pos;
          if (Hx.readBits(1)) {
            if (Hx.readBits(1)) {
              const xx = Hx.readBits(8);
              if (255 === xx) wx = {
                num: Hx.readBits(16),
                den: Hx.readBits(16)
              };
              else {
                const Ex = Rx[xx];
                Ex && (wx = Ex)
              }
            }
            Hx.readBits(1) && Hx.skipBits(1);
            if (Hx.readBits(1)) {
              Hx.skipBits(3), nx = Hx.readBits(1);
              Hx.readBits(1) && (tx = Hx.readBits(8), bx = Hx.readBits(8), Qx = Hx.readBits(8))
            }
            Hx.readBits(1) && ((0, rx.Ec)(Hx), (0, rx.Ec)(Hx));
            Hx.readBits(1) && (Hx.skipBits(32), Hx.skipBits(32), Hx.skipBits(1));
            const xx = Hx.readBits(1);
            xx && Ax(Hx);
            const Ex = Hx.readBits(1);
            Ex && Ax(Hx), (xx || Ex) && Hx.skipBits(1), Hx.skipBits(1), Xx = Hx.pos, qx = Hx.readBits(1), qx && (Hx.skipBits(1), (0, rx.Ec)(Hx), (0, rx.Ec)(Hx), (0, rx.Ec)(Hx), (0, rx.Ec)(Hx), Dx = (0, rx.Ec)(Hx), Fx = (0, rx.Ec)(Hx))
          }
          if (null === Dx) {
            (0, rx.K)(null === Fx);
            if (44 !== vx && 86 !== vx && 100 !== vx && 110 !== vx && 122 !== vx && 244 !== vx || !(16 & Bx)) {
              const xx = Zx + 1,
                Ex = (2 - ax) * (Yx + 1),
                Hx = Kx.d.find((xx => xx.level >= ox)) ?? (0, rx.ec)(Kx.d),
                vx = Math.min(Math.floor(Hx.maxDpbMbs / (xx * Ex)), 16);
              Dx = vx, Fx = vx
            } else Dx = 0, Fx = 0
          }
          return (0, rx.K)(null !== Fx), {
            emulationUnpreventedBytes: Ex,
            profileIdc: vx,
            constraintFlags: Bx,
            levelIdc: ox,
            frameMbsOnlyFlag: ax,
            chromaFormatIdc: fx,
            bitDepthLumaMinus8: cx,
            bitDepthChromaMinus8: px,
            codedWidth: Sx,
            codedHeight: dx,
            displayWidth: Gx,
            displayHeight: ux,
            pixelAspectRatio: wx,
            colourPrimaries: tx,
            matrixCoefficients: Qx,
            transferCharacteristics: bx,
            fullRangeFlag: nx,
            numReorderFrames: Dx,
            maxDecFrameBuffering: Fx,
            vuiParametersFlagBitOffset: gx,
            bitstreamRestrictionFlagBitOffset: Xx,
            bitstreamRestrictionFlag: qx
          }
        } catch (Ex) {
          return vx.d._error("Error parsing AVC SPS:", Ex), null
        }
      },
      Ax = xx => {
        const Ex = (0, rx.Ec)(xx);
        xx.skipBits(4), xx.skipBits(4);
        for (let Hx = 0; Hx <= Ex; Hx++)(0, rx.Ec)(xx), (0, rx.Ec)(xx), xx.skipBits(1);
        xx.skipBits(5), xx.skipBits(5), xx.skipBits(5), xx.skipBits(5)
      },
      bx = (xx, Ex) => {
        if (Ex.description) {
          const Hx = 3 & (0, rx.rd)(Ex.description)[21];
          return Px(xx, Hx + 1)
        }
        return hx(xx)
      },
      Qx = xx => xx >> 1 & 63,
      nx = xx => {
        try {
          const Ex = [],
            Hx = [],
            Kx = [],
            Bx = [];
          for (const rx of hx(xx)) {
            const vx = xx.subarray(rx.offset, rx.offset + rx.length),
              ox = Qx(vx[0]);
            ox === cx.VPS_NUT ? Ex.push(vx) : ox === cx.SPS_NUT ? Hx.push(vx) : ox === cx.PPS_NUT ? Kx.push(vx) : ox !== cx.PREFIX_SEI_NUT && ox !== cx.SUFFIX_SEI_NUT || Bx.push(vx)
          }
          if (0 === Hx.length || 0 === Kx.length) return null;
          const ox = (xx => {
            try {
              const Ex = new Tx.b(jx(xx));
              Ex.skipBits(16), Ex.readBits(4);
              const Hx = Ex.readBits(3),
                Kx = Ex.readBits(1),
                {
                  general_profile_space: vx,
                  general_tier_flag: Bx,
                  general_profile_idc: ox,
                  general_profile_compatibility_flags: fx,
                  general_constraint_indicator_flags: cx,
                  general_level_idc: px
                } = wx(Ex, Hx);
              (0, rx.Ec)(Ex);
              const hx = (0, rx.Ec)(Ex);
              let Px = 0;
              3 === hx && (Px = Ex.readBits(1));
              const Zx = (0, rx.Ec)(Ex),
                Yx = (0, rx.Ec)(Ex);
              let Sx = Zx,
                dx = Yx;
              if (Ex.readBits(1)) {
                const xx = (0, rx.Ec)(Ex),
                  Hx = (0, rx.Ec)(Ex),
                  Kx = (0, rx.Ec)(Ex),
                  vx = (0, rx.Ec)(Ex);
                let Bx = 1,
                  ox = 1;
                const fx = 0 === Px ? hx : 0;
                1 === fx ? (Bx = 2, ox = 2) : 2 === fx && (Bx = 2, ox = 1), Sx -= (xx + Hx) * Bx, dx -= (Kx + vx) * ox
              }
              const Gx = (0, rx.Ec)(Ex),
                ux = (0, rx.Ec)(Ex);
              (0, rx.Ec)(Ex);
              const ax = Ex.readBits(1);
              let Rx = 0;
              for (let xx = ax ? 0 : Hx; xx <= Hx; xx++)(0, rx.Ec)(Ex), Rx = (0, rx.Ec)(Ex), (0, rx.Ec)(Ex);
              (0, rx.Ec)(Ex), (0, rx.Ec)(Ex), (0, rx.Ec)(Ex), (0, rx.Ec)(Ex), (0, rx.Ec)(Ex), (0, rx.Ec)(Ex), Ex.readBits(1) && Ex.readBits(1) && Dx(Ex), Ex.skipBits(1), Ex.skipBits(1), Ex.readBits(1) && (Ex.skipBits(4), Ex.skipBits(4), (0, rx.Ec)(Ex), (0, rx.Ec)(Ex), Ex.skipBits(1));
              const tx = (0, rx.Ec)(Ex);
              if (Fx(Ex, tx), Ex.readBits(1)) {
                const xx = (0, rx.Ec)(Ex);
                for (let Hx = 0; Hx < xx; Hx++)(0, rx.Ec)(Ex), Ex.skipBits(1)
              }
              Ex.skipBits(1), Ex.skipBits(1);
              let Ax = 2,
                bx = 2,
                Qx = 2,
                nx = 0,
                Xx = 0,
                gx = {
                  num: 1,
                  den: 1
                };
              if (Ex.readBits(1)) {
                const xx = qx(Ex, Hx);
                gx = xx.pixelAspectRatio, Ax = xx.colourPrimaries, bx = xx.transferCharacteristics, Qx = xx.matrixCoefficients, nx = xx.fullRangeFlag, Xx = xx.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Sx,
                displayHeight: dx,
                pixelAspectRatio: gx,
                colourPrimaries: Ax,
                transferCharacteristics: bx,
                matrixCoefficients: Qx,
                fullRangeFlag: nx,
                maxDecFrameBuffering: Rx + 1,
                spsMaxSubLayersMinus1: Hx,
                spsTemporalIdNestingFlag: Kx,
                generalProfileSpace: vx,
                generalTierFlag: Bx,
                generalProfileIdc: ox,
                generalProfileCompatibilityFlags: fx,
                generalConstraintIndicatorFlags: cx,
                generalLevelIdc: px,
                chromaFormatIdc: hx,
                bitDepthLumaMinus8: Gx,
                bitDepthChromaMinus8: ux,
                minSpatialSegmentationIdc: Xx
              }
            } catch (Ex) {
              return vx.d._error("Error parsing HEVC SPS:", Ex), null
            }
          })(Hx[0]);
          if (!ox) return null;
          let fx = 0;
          if (Kx.length > 0) {
            const xx = Kx[0],
              Ex = new Tx.b(jx(xx));
            Ex.skipBits(16), (0, rx.Ec)(Ex), (0, rx.Ec)(Ex), Ex.skipBits(1), Ex.skipBits(1), Ex.skipBits(3), Ex.skipBits(1), Ex.skipBits(1), (0, rx.Ec)(Ex), (0, rx.Ec)(Ex), (0, rx.Fc)(Ex), Ex.skipBits(1), Ex.skipBits(1), Ex.readBits(1) && (0, rx.Ec)(Ex), (0, rx.Fc)(Ex), (0, rx.Fc)(Ex), Ex.skipBits(1), Ex.skipBits(1), Ex.skipBits(1), Ex.skipBits(1);
            const Hx = Ex.readBits(1),
              vx = Ex.readBits(1);
            fx = Hx || vx ? Hx && !vx ? 2 : !Hx && vx ? 3 : 0 : 0
          }
          const px = [...Ex.length ? [{
            arrayCompleteness: 1,
            nalUnitType: cx.VPS_NUT,
            nalUnits: Ex
          }] : [], ...Hx.length ? [{
            arrayCompleteness: 1,
            nalUnitType: cx.SPS_NUT,
            nalUnits: Hx
          }] : [], ...Kx.length ? [{
            arrayCompleteness: 1,
            nalUnitType: cx.PPS_NUT,
            nalUnits: Kx
          }] : [], ...Bx.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Qx(Bx[0][0]),
            nalUnits: Bx
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: ox.generalProfileSpace,
            generalTierFlag: ox.generalTierFlag,
            generalProfileIdc: ox.generalProfileIdc,
            generalProfileCompatibilityFlags: ox.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: ox.generalConstraintIndicatorFlags,
            generalLevelIdc: ox.generalLevelIdc,
            minSpatialSegmentationIdc: ox.minSpatialSegmentationIdc,
            parallelismType: fx,
            chromaFormatIdc: ox.chromaFormatIdc,
            bitDepthLumaMinus8: ox.bitDepthLumaMinus8,
            bitDepthChromaMinus8: ox.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: ox.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: ox.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: px
          }
        } catch (Ex) {
          return vx.d._error("Error building HEVC Decoder Configuration Record:", Ex), null
        }
      },
      wx = (xx, Ex) => {
        const Hx = xx.readBits(2),
          Kx = xx.readBits(1),
          rx = xx.readBits(5);
        let vx = 0;
        for (let Tx = 0; Tx < 32; Tx++) vx = vx << 1 | xx.readBits(1);
        const Bx = new Uint8Array(6);
        for (let Tx = 0; Tx < 6; Tx++) Bx[Tx] = xx.readBits(8);
        const ox = xx.readBits(8),
          fx = [],
          cx = [];
        for (let Tx = 0; Tx < Ex; Tx++) fx.push(xx.readBits(1)), cx.push(xx.readBits(1));
        if (Ex > 0)
          for (let Tx = Ex; Tx < 8; Tx++) xx.skipBits(2);
        for (let Tx = 0; Tx < Ex; Tx++) fx[Tx] && xx.skipBits(88), cx[Tx] && xx.skipBits(8);
        return {
          general_profile_space: Hx,
          general_tier_flag: Kx,
          general_profile_idc: rx,
          general_profile_compatibility_flags: vx,
          general_constraint_indicator_flags: Bx,
          general_level_idc: ox
        }
      },
      Dx = xx => {
        for (let Ex = 0; Ex < 4; Ex++)
          for (let Hx = 0; Hx < (3 === Ex ? 2 : 6); Hx++) {
            if (xx.readBits(1)) {
              const Hx = Math.min(64, 1 << 4 + (Ex << 1));
              Ex > 1 && (0, rx.Fc)(xx);
              for (let Ex = 0; Ex < Hx; Ex++)(0, rx.Fc)(xx)
            } else(0, rx.Ec)(xx)
          }
      },
      Fx = (xx, Ex) => {
        const Hx = [];
        for (let Kx = 0; Kx < Ex; Kx++) Hx[Kx] = Xx(xx, Kx, Ex, Hx)
      },
      Xx = (xx, Ex, Hx, Kx) => {
        let vx = 0,
          Bx = 0,
          ox = 0;
        if (0 !== Ex && (Bx = xx.readBits(1)), Bx) {
          if (Ex === Hx) {
            ox = Ex - ((0, rx.Ec)(xx) + 1)
          } else ox = Ex - 1;
          xx.readBits(1), (0, rx.Ec)(xx);
          const Bx = Kx[ox] ?? 0;
          for (let Ex = 0; Ex <= Bx; Ex++) {
            xx.readBits(1) || xx.readBits(1)
          }
          vx = Kx[ox]
        } else {
          const Ex = (0, rx.Ec)(xx),
            Hx = (0, rx.Ec)(xx);
          for (let Kx = 0; Kx < Ex; Kx++)(0, rx.Ec)(xx), xx.readBits(1);
          for (let Kx = 0; Kx < Hx; Kx++)(0, rx.Ec)(xx), xx.readBits(1);
          vx = Ex + Hx
        }
        return vx
      },
      qx = (xx, Ex) => {
        let Hx = 2,
          Kx = 2,
          vx = 2,
          Bx = 0,
          ox = 0,
          fx = {
            num: 1,
            den: 1
          };
        if (xx.readBits(1)) {
          const Ex = xx.readBits(8);
          if (255 === Ex) fx = {
            num: xx.readBits(16),
            den: xx.readBits(16)
          };
          else {
            const xx = Rx[Ex];
            xx && (fx = xx)
          }
        }
        return xx.readBits(1) && xx.readBits(1), xx.readBits(1) && (xx.readBits(3), Bx = xx.readBits(1), xx.readBits(1) && (Hx = xx.readBits(8), Kx = xx.readBits(8), vx = xx.readBits(8))), xx.readBits(1) && ((0, rx.Ec)(xx), (0, rx.Ec)(xx)), xx.readBits(1), xx.readBits(1), xx.readBits(1), xx.readBits(1) && ((0, rx.Ec)(xx), (0, rx.Ec)(xx), (0, rx.Ec)(xx), (0, rx.Ec)(xx)), xx.readBits(1) && (xx.readBits(32), xx.readBits(32), xx.readBits(1) && (0, rx.Ec)(xx), xx.readBits(1) && gx(xx, !0, Ex)), xx.readBits(1) && (xx.readBits(1), xx.readBits(1), xx.readBits(1), ox = (0, rx.Ec)(xx), (0, rx.Ec)(xx), (0, rx.Ec)(xx), (0, rx.Ec)(xx), (0, rx.Ec)(xx)), {
          pixelAspectRatio: fx,
          colourPrimaries: Hx,
          transferCharacteristics: Kx,
          matrixCoefficients: vx,
          fullRangeFlag: Bx,
          minSpatialSegmentationIdc: ox
        }
      },
      gx = (xx, Ex, Hx) => {
        let Kx = !1,
          vx = !1,
          Bx = !1;
        Ex && (Kx = 1 === xx.readBits(1), vx = 1 === xx.readBits(1), (Kx || vx) && (Bx = 1 === xx.readBits(1), Bx && (xx.readBits(8), xx.readBits(5), xx.readBits(1), xx.readBits(5)), xx.readBits(4), xx.readBits(4), Bx && xx.readBits(4), xx.readBits(5), xx.readBits(5), xx.readBits(5)));
        for (let ox = 0; ox <= Hx; ox++) {
          let Ex = !0;
          1 === xx.readBits(1) || (Ex = 1 === xx.readBits(1));
          let Hx = !1;
          Ex ? (0, rx.Ec)(xx) : Hx = 1 === xx.readBits(1);
          let ox = 1;
          if (!Hx) {
            ox = (0, rx.Ec)(xx) + 1
          }
          Kx && Vx(xx, ox, Bx), vx && Vx(xx, ox, Bx)
        }
      },
      Vx = (xx, Ex, Hx) => {
        for (let Kx = 0; Kx < Ex; Kx++)(0, rx.Ec)(xx), (0, rx.Ec)(xx), Hx && ((0, rx.Ec)(xx), (0, rx.Ec)(xx)), xx.readBits(1)
      },
      Ix = xx => {
        const Ex = [];
        Ex.push(xx.configurationVersion), Ex.push((3 & xx.generalProfileSpace) << 6 | (1 & xx.generalTierFlag) << 5 | 31 & xx.generalProfileIdc), Ex.push(xx.generalProfileCompatibilityFlags >>> 24 & 255), Ex.push(xx.generalProfileCompatibilityFlags >>> 16 & 255), Ex.push(xx.generalProfileCompatibilityFlags >>> 8 & 255), Ex.push(255 & xx.generalProfileCompatibilityFlags), Ex.push(...xx.generalConstraintIndicatorFlags), Ex.push(255 & xx.generalLevelIdc), Ex.push(240 | xx.minSpatialSegmentationIdc >> 8 & 15), Ex.push(255 & xx.minSpatialSegmentationIdc), Ex.push(252 | 3 & xx.parallelismType), Ex.push(252 | 3 & xx.chromaFormatIdc), Ex.push(248 | 7 & xx.bitDepthLumaMinus8), Ex.push(248 | 7 & xx.bitDepthChromaMinus8), Ex.push(xx.avgFrameRate >> 8 & 255), Ex.push(255 & xx.avgFrameRate), Ex.push((3 & xx.constantFrameRate) << 6 | (7 & xx.numTemporalLayers) << 3 | (1 & xx.temporalIdNested) << 2 | 3 & xx.lengthSizeMinusOne), Ex.push(255 & xx.arrays.length);
        for (const Hx of xx.arrays) {
          Ex.push((1 & Hx.arrayCompleteness) << 7 | 63 & Hx.nalUnitType), Ex.push(Hx.nalUnits.length >> 8 & 255), Ex.push(255 & Hx.nalUnits.length);
          for (const xx of Hx.nalUnits) {
            Ex.push(xx.length >> 8 & 255), Ex.push(255 & xx.length);
            for (let Hx = 0; Hx < xx.length; Hx++) Ex.push(xx[Hx])
          }
        }
        return new Uint8Array(Ex)
      },
      lx = xx => {
        try {
          const Ex = (0, rx.od)(xx);
          let Hx = 0;
          const Kx = Ex.getUint8(Hx++),
            vx = Ex.getUint8(Hx++),
            Bx = vx >> 6 & 3,
            ox = vx >> 5 & 1,
            fx = 31 & vx,
            cx = Ex.getUint32(Hx, !1);
          Hx += 4;
          const Tx = xx.subarray(Hx, Hx + 6);
          Hx += 6;
          const px = Ex.getUint8(Hx++),
            hx = (15 & Ex.getUint8(Hx++)) << 8 | Ex.getUint8(Hx++),
            Px = 3 & Ex.getUint8(Hx++),
            Zx = 3 & Ex.getUint8(Hx++),
            jx = 7 & Ex.getUint8(Hx++),
            Yx = 7 & Ex.getUint8(Hx++),
            Sx = Ex.getUint16(Hx, !1);
          Hx += 2;
          const dx = Ex.getUint8(Hx++),
            Gx = dx >> 6 & 3,
            ux = dx >> 3 & 7,
            ax = dx >> 2 & 1,
            Rx = 3 & dx,
            tx = Ex.getUint8(Hx++),
            Ax = [];
          for (let rx = 0; rx < tx; rx++) {
            const Kx = Ex.getUint8(Hx++),
              rx = Kx >> 7 & 1,
              vx = 63 & Kx,
              Bx = Ex.getUint16(Hx, !1);
            Hx += 2;
            const ox = [];
            for (let fx = 0; fx < Bx; fx++) {
              const Kx = Ex.getUint16(Hx, !1);
              Hx += 2, ox.push(xx.subarray(Hx, Hx + Kx)), Hx += Kx
            }
            Ax.push({
              arrayCompleteness: rx,
              nalUnitType: vx,
              nalUnits: ox
            })
          }
          return {
            configurationVersion: Kx,
            generalProfileSpace: Bx,
            generalTierFlag: ox,
            generalProfileIdc: fx,
            generalProfileCompatibilityFlags: cx,
            generalConstraintIndicatorFlags: Tx,
            generalLevelIdc: px,
            minSpatialSegmentationIdc: hx,
            parallelismType: Px,
            chromaFormatIdc: Zx,
            bitDepthLumaMinus8: jx,
            bitDepthChromaMinus8: Yx,
            avgFrameRate: Sx,
            constantFrameRate: Gx,
            numTemporalLayers: ux,
            temporalIdNested: ax,
            lengthSizeMinusOne: Rx,
            arrays: Ax
          }
        } catch (Ex) {
          return vx.d._error("Error deserializing HEVC Decoder Configuration Record:", Ex), null
        }
      };
    var yx;
    ! function(xx) {
      xx[xx.audAllowed = 0] = "audAllowed", xx[xx.beforeFirstVcl = 1] = "beforeFirstVcl", xx[xx.afterFirstVcl = 2] = "afterFirstVcl", xx[xx.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", xx[xx.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(yx || (yx = {}));
    const Ux = {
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
      kx = xx => {
        const Ex = new Tx.b(xx);
        if (2 !== Ex.readBits(2)) return null;
        const Hx = Ex.readBits(1),
          vx = (Ex.readBits(1) << 1) + Hx;
        3 === vx && Ex.skipBits(1);
        if (1 === Ex.readBits(1)) return null;
        if (0 !== Ex.readBits(1)) return null;
        Ex.skipBits(2);
        if (4817730 !== Ex.readBits(24)) return null;
        let Bx = 8;
        if (vx >= 2) {
          Bx = Ex.readBits(1) ? 12 : 10
        }
        const ox = Ex.readBits(3);
        let fx = 0,
          cx = 0;
        if (7 !== ox) {
          if (cx = Ex.readBits(1), 1 === vx || 3 === vx) {
            const xx = Ex.readBits(1),
              Hx = Ex.readBits(1);
            fx = xx || Hx ? xx && !Hx ? 2 : 1 : 3, Ex.skipBits(1)
          } else fx = 1
        } else fx = 3, cx = 1;
        const px = (Ex.readBits(16) + 1) * (Ex.readBits(16) + 1);
        let hx = (0, rx.ec)(Kx.o).level;
        for (const rx of Kx.o)
          if (px <= rx.maxPictureSize) {
            hx = rx.level;
            break
          } const Px = Ux[ox];
        return {
          profile: vx,
          level: hx,
          bitDepth: Bx,
          chromaSubsampling: fx,
          videoFullRangeFlag: cx,
          colourPrimaries: Px?.colourPrimaries ?? 2,
          transferCharacteristics: Px?.transferCharacteristics ?? 2,
          matrixCoefficients: Px?.matrixCoefficients ?? 2
        }
      },
      Mx = function*(xx) {
        const Ex = new Tx.b(xx),
          Hx = () => {
            let xx = 0;
            for (let Hx = 0; Hx < 8; Hx++) {
              const Kx = Ex.readAlignedByte();
              if (xx += (127 & Kx) * 2 ** (7 * Hx), !(128 & Kx)) break;
              if (7 === Hx && 128 & Kx) return null
            }
            return xx > 2 ** 32 - 1 ? null : xx
          };
        for (; Ex.getBitsLeft() >= 8;) {
          Ex.skipBits(1);
          const Kx = Ex.readBits(4),
            vx = Ex.readBits(1),
            Bx = Ex.readBits(1);
          let ox;
          if (Ex.skipBits(1), vx && Ex.skipBits(8), Bx) {
            const xx = Hx();
            if (null === xx) return;
            ox = xx
          } else ox = Math.floor(Ex.getBitsLeft() / 8);
          (0, rx.K)(Ex.pos % 8 === 0), yield {
            type: Kx,
            data: xx.subarray(Ex.pos / 8, Ex.pos / 8 + ox)
          }, Ex.skipBits(8 * ox)
        }
      },
      Jx = xx => {
        for (const {
            type: Ex,
            data: Hx
          }
          of Mx(xx)) {
          if (1 !== Ex) continue;
          const xx = new Tx.b(Hx),
            Kx = xx.readBits(3),
            rx = (xx.readBits(1), xx.readBits(1));
          let vx = 0,
            Bx = 0,
            ox = 0;
          if (rx) vx = xx.readBits(5);
          else {
            let Ex = 0;
            if (xx.readBits(1)) {
              xx.skipBits(32), xx.skipBits(32);
              if (xx.readBits(1)) {
                let Ex = 0;
                for (; Ex < 32 && !xx.readBits(1);) Ex++;
                Ex < 32 && xx.skipBits(Ex)
              }
              Ex = xx.readBits(1), Ex && (ox = xx.readBits(5), xx.skipBits(32), xx.skipBits(5), xx.skipBits(5))
            }
            const Hx = xx.readBits(1),
              Kx = xx.readBits(5);
            for (let rx = 0; rx <= Kx; rx++) {
              xx.skipBits(12);
              const Kx = xx.readBits(5);
              if (0 === rx && (vx = Kx), Kx > 7) {
                const Ex = xx.readBits(1);
                0 === rx && (Bx = Ex)
              }
              if (Ex) {
                if (xx.readBits(1)) {
                  const Ex = ox + 1;
                  xx.skipBits(Ex), xx.skipBits(Ex), xx.skipBits(1)
                }
              }
              if (Hx) {
                xx.readBits(1) && xx.skipBits(4)
              }
            }
          }
          const fx = xx.readBits(4),
            cx = xx.readBits(4),
            px = fx + 1;
          xx.skipBits(px);
          const hx = cx + 1;
          xx.skipBits(hx);
          let Px = 0;
          if (Px = rx ? 0 : xx.readBits(1), Px && (xx.skipBits(4), xx.skipBits(3)), xx.skipBits(1), xx.skipBits(1), xx.skipBits(1), !rx) {
            xx.skipBits(1), xx.skipBits(1), xx.skipBits(1), xx.skipBits(1);
            const Ex = xx.readBits(1);
            Ex && (xx.skipBits(1), xx.skipBits(1));
            let Hx = 0;
            if (Hx = xx.readBits(1) ? 2 : xx.readBits(1), Hx > 0) {
              xx.readBits(1) || xx.skipBits(1)
            }
            Ex && xx.skipBits(3)
          }
          xx.skipBits(1), xx.skipBits(1), xx.skipBits(1);
          const Zx = xx.readBits(1);
          let jx = 8;
          if (2 === Kx && Zx) {
            jx = xx.readBits(1) ? 12 : 10
          } else Kx <= 2 && (jx = Zx ? 10 : 8);
          let Yx = 0;
          1 !== Kx && (Yx = xx.readBits(1));
          let Sx = 2,
            dx = 2,
            Gx = 2;
          xx.readBits(1) && (Sx = xx.readBits(8), dx = xx.readBits(8), Gx = xx.readBits(8));
          let ux = 0,
            ax = 1,
            Rx = 1,
            tx = 0;
          return Yx ? ux = xx.readBits(1) : 1 === Sx && 13 === dx && 0 === Gx ? (ux = 1, ax = 0, Rx = 0) : (ux = xx.readBits(1), 0 === Kx ? (ax = 1, Rx = 1) : 1 === Kx ? (ax = 0, Rx = 0) : 12 === jx ? (ax = xx.readBits(1), Rx = ax ? xx.readBits(1) : 0) : (ax = 1, Rx = 0), ax && Rx && (tx = xx.readBits(2))), {
            profile: Kx,
            level: vx,
            tier: Bx,
            bitDepth: jx,
            monochrome: Yx,
            chromaSubsamplingX: ax,
            chromaSubsamplingY: Rx,
            chromaSamplePosition: tx,
            videoFullRangeFlag: ux,
            colourPrimaries: Sx,
            transferCharacteristics: dx,
            matrixCoefficients: Gx
          }
        }
        return null
      },
      ex = xx => 2 !== xx.colourPrimaries || 2 !== xx.transferCharacteristics || 2 !== xx.matrixCoefficients,
      mx = xx => {
        const Ex = (0, rx.od)(xx),
          Hx = Ex.getUint8(9),
          Kx = Ex.getUint16(10, !0),
          vx = Ex.getUint32(12, !0),
          Bx = Ex.getInt16(16, !0),
          ox = Ex.getUint8(18);
        let fx = null;
        return ox && (fx = xx.subarray(19, 21 + Hx)), {
          outputChannelCount: Hx,
          preSkip: Kx,
          inputSampleRate: vx,
          outputGain: Bx,
          channelMappingFamily: ox,
          channelMappingTable: fx
        }
      },
      Lx = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Ox = xx => {
        const Ex = xx[0] >> 3,
          Hx = 3 & xx[0];
        let Kx;
        return Kx = 0 === Hx ? 1 : 1 === Hx || 2 === Hx ? 2 : 63 & xx[1], {
          durationInSamples: Lx[Ex] * Kx
        }
      },
      Wx = xx => {
        if (xx.length < 7) throw new Error("Setup header is too short.");
        if (5 !== xx[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...xx.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Ex = xx.length,
          Hx = new Uint8Array(Ex);
        for (let Tx = 0; Tx < Ex; Tx++) Hx[Tx] = xx[Ex - 1 - Tx];
        const Kx = new Tx.b(Hx);
        let rx = 0;
        for (; Kx.getBitsLeft() > 97;)
          if (1 === Kx.readBits(1)) {
            rx = Kx.pos;
            break
          } if (0 === rx) throw new Error("Invalid Setup header: framing bit not found.");
        let vx = 0,
          Bx = !1,
          ox = 0;
        for (; Kx.getBitsLeft() >= 97;) {
          const xx = Kx.pos,
            Ex = Kx.readBits(8),
            Hx = Kx.readBits(16),
            rx = Kx.readBits(16);
          if (Ex > 63 || 0 !== Hx || 0 !== rx) {
            Kx.pos = xx;
            break
          }
          if (Kx.skipBits(1), vx++, vx > 64) break;
          Kx.clone().readBits(6) + 1 === vx && (Bx = !0, ox = vx)
        }
        if (!Bx) throw new Error("Invalid Setup header: mode header not found.");
        if (ox > 63) throw new Error(`Unsupported mode count: ${ox}.`);
        const fx = ox;
        Kx.pos = 0, Kx.skipBits(rx);
        const cx = Array(fx).fill(0);
        for (let Tx = fx - 1; Tx >= 0; Tx--) Kx.skipBits(40), cx[Tx] = Kx.readBits(1);
        return {
          modeBlockflags: cx
        }
      },
      ix = (xx, Ex, Hx) => {
        switch (xx) {
          case "avc":
            for (const xx of ((xx, Ex) => {
                if (Ex.description) {
                  const Hx = 3 & (0, rx.rd)(Ex.description)[4];
                  return Px(xx, Hx + 1)
                }
                return hx(xx)
              })(Hx, Ex)) {
              const Ex = Hx[xx.offset],
                Kx = Zx(Ex);
              if (Kx >= fx.NON_IDR_SLICE && Kx <= fx.SLICE_DPC) return "delta";
              if (Kx === fx.IDR) return "key";
              if (Kx === fx.SEI && !(0, rx.Bb)()) {
                const Ex = Hx.subarray(xx.offset, xx.offset + xx.length),
                  Kx = jx(Ex);
                let vx = 1;
                do {
                  let xx = 0;
                  for (;;) {
                    const Ex = Kx[vx++];
                    if (void 0 === Ex) break;
                    if (xx += Ex, Ex < 255) break
                  }
                  let Ex = 0;
                  for (;;) {
                    const xx = Kx[vx++];
                    if (void 0 === xx) break;
                    if (Ex += xx, xx < 255) break
                  }
                  if (xx === 6) {
                    const xx = new Tx.b(Kx);
                    xx.pos = 8 * vx;
                    const Ex = (0, rx.Ec)(xx),
                      Hx = xx.readBits(1);
                    if (0 === Ex && 1 === Hx) return "key"
                  }
                  vx += Ex
                } while (vx < Kx.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const xx of bx(Hx, Ex)) {
              const Ex = Qx(Hx[xx.offset]);
              if (Ex < cx.BLA_W_LP) return "delta";
              if (Ex <= cx.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Hx[0]) ? "key" : "delta";
          case "vp9": {
            const xx = new Tx.b(Hx);
            if (2 !== xx.readBits(2)) return null;
            const Ex = xx.readBits(1);
            3 === (xx.readBits(1) << 1) + Ex && xx.skipBits(1);
            if (xx.readBits(1)) return null;
            return 0 === xx.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let xx = !1;
            for (const {
                type: Ex,
                data: Kx
              }
              of Mx(Hx))
              if (1 === Ex) {
                const Ex = new Tx.b(Kx);
                Ex.skipBits(4), xx = !!Ex.readBits(1)
              } else if (3 === Ex || 6 === Ex || 7 === Ex) {
              if (xx) return "key";
              const Ex = new Tx.b(Kx);
              if (Ex.readBits(1)) return null;
              return 0 === Ex.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, rx.J)(xx), (0, rx.K)(!1)
        }
      };
    var zx;
    ! function(xx) {
      xx[xx.STREAMINFO = 0] = "STREAMINFO", xx[xx.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", xx[xx.PICTURE = 6] = "PICTURE"
    }(zx || (zx = {}));
    const Nx = (xx, Ex, Hx) => {
        const Kx = [xx],
          vx = rx.hd.encode(px.e);
        let Bx = new Uint8Array(4 + vx.length),
          ox = new DataView(Bx.buffer);
        ox.setUint32(0, vx.length, !0), Bx.set(vx, 4), Kx.push(Bx);
        const fx = [],
          cx = (xx, Ex) => {
            const Hx = `${xx}=${Ex}`,
              vx = rx.hd.encode(Hx);
            Bx = new Uint8Array(4 + vx.length), ox = new DataView(Bx.buffer), ox.setUint32(0, vx.length, !0), Bx.set(vx, 4), Kx.push(Bx), fx.push(xx)
          };
        for (const {
            key: px,
            value: jx
          }
          of(0, rx.dc)(Ex)) switch (px) {
          case "title":
            cx("TITLE", jx);
            break;
          case "description":
            cx("DESCRIPTION", jx);
            break;
          case "artist":
            cx("ARTIST", jx);
            break;
          case "album":
            cx("ALBUM", jx);
            break;
          case "albumArtist":
            cx("ALBUMARTIST", jx);
            break;
          case "genre":
            cx("GENRE", jx);
            break;
          case "date":
            cx("DATE", jx.toISOString().slice(0, 10));
            break;
          case "comment":
            cx("COMMENT", jx);
            break;
          case "lyrics":
            cx("LYRICS", jx);
            break;
          case "trackNumber":
            cx("TRACKNUMBER", jx.toString());
            break;
          case "tracksTotal":
            cx("TRACKTOTAL", jx.toString());
            break;
          case "discNumber":
            cx("DISCNUMBER", jx.toString());
            break;
          case "discsTotal":
            cx("DISCTOTAL", jx.toString());
            break;
          case "beatsPerMinute":
            cx("BPM", jx.toString());
            break;
          case "images":
            if (!Hx) break;
            for (const xx of jx) {
              const Ex = "coverFront" === xx.kind ? 3 : "coverBack" === xx.kind ? 4 : 0,
                Hx = new Uint8Array(xx.mimeType.length);
              for (let rx = 0; rx < xx.mimeType.length; rx++) Hx[rx] = xx.mimeType.charCodeAt(rx);
              const Kx = rx.hd.encode(xx.description ?? ""),
                vx = new Uint8Array(8 + Hx.length + 4 + Kx.length + 16 + 4 + xx.data.length),
                Bx = (0, rx.od)(vx);
              Bx.setUint32(0, Ex, !1), Bx.setUint32(4, Hx.length, !1), vx.set(Hx, 8), Bx.setUint32(8 + Hx.length, Kx.length, !1), vx.set(Kx, 12 + Hx.length), Bx.setUint32(28 + Hx.length + Kx.length, xx.data.length, !1), vx.set(xx.data, 32 + Hx.length + Kx.length);
              cx("METADATA_BLOCK_PICTURE", (0, rx.P)(vx))
            }
            break;
          case "raw":
            break;
          default:
            (0, rx.J)(px)
        }
        if (Ex.raw)
          for (const rx in Ex.raw) {
            const xx = Ex.raw[rx] ?? Ex.raw[rx.toLowerCase()];
            if ("vendor" !== rx && null != xx && !fx.includes(rx))
              if ("string" === typeof xx) cx(rx, xx);
              else if (Array.isArray(xx)) {
              if (xx.every((xx => "string" === typeof xx)))
                for (const Ex of xx) cx(rx, Ex)
            }
          }
        const Tx = new Uint8Array(4);
        (0, rx.od)(Tx).setUint32(0, fx.length, !0), Kx.splice(2, 0, Tx);
        const hx = Kx.reduce(((xx, Ex) => xx + Ex.length), 0),
          Px = new Uint8Array(hx);
        let Zx = 0;
        for (const rx of Kx) Px.set(rx, Zx), Zx += rx.length;
        return Px
      },
      Cx = xx => {
        if (xx.length < 7) return null;
        if (11 !== xx[0] || 119 !== xx[1]) return null;
        const Ex = new Tx.b(xx);
        Ex.skipBits(16), Ex.skipBits(16);
        const Hx = Ex.readBits(2);
        if (3 === Hx) return null;
        const Kx = Ex.readBits(6),
          rx = Ex.readBits(5);
        if (rx > 8) return null;
        const vx = Ex.readBits(3),
          Bx = Ex.readBits(3);
        0 !== (1 & Bx) && 1 !== Bx && Ex.skipBits(2), 0 !== (4 & Bx) && Ex.skipBits(2), 2 === Bx && Ex.skipBits(2);
        return {
          fscod: Hx,
          bsid: rx,
          bsmod: vx,
          acmod: Bx,
          lfeon: Ex.readBits(1),
          bitRateCode: Math.floor(Kx / 2)
        }
      },
      sx = new Uint8Array([5, 4, 65, 67, 45, 51]),
      xE = new Uint8Array([5, 4, 69, 65, 67, 51]),
      EE = [1, 2, 3, 6],
      HE = xx => {
        if (xx.length < 6) return null;
        if (11 !== xx[0] || 119 !== xx[1]) return null;
        const Ex = new Tx.b(xx);
        Ex.skipBits(16);
        const Hx = Ex.readBits(2);
        if (Ex.skipBits(3), 0 !== Hx && 2 !== Hx) return null;
        const Kx = Ex.readBits(11),
          rx = Ex.readBits(2);
        let vx, fx = 0;
        3 === rx ? (fx = Ex.readBits(2), vx = 3) : vx = Ex.readBits(2);
        const cx = Ex.readBits(3),
          px = Ex.readBits(1),
          hx = Ex.readBits(5);
        if (hx < 11 || hx > 16) return null;
        const Px = EE[vx];
        let Zx;
        Zx = rx < 3 ? Bx[rx] / 1e3 : ox[fx] / 1e3;
        return {
          dataRate: Math.round((Kx + 1) * Zx / (16 * Px)),
          substreams: [{
            fscod: rx,
            fscod2: fx,
            bsid: hx,
            bsmod: 0,
            acmod: cx,
            lfeon: px,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      KE = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      rE = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      vE = [16, 16, 20, 20, 0, 24, 24, 0],
      BE = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      oE = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      fE = [32e3, 44100, 48e3, 0],
      cE = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      TE = [512, 1024, 2048, 4096],
      pE = xx => {
        const Ex = hE(xx),
          Hx = (0, rx.od)(xx);
        let Kx = Ex ? 4 * Math.ceil(Ex.frameSize / 4) : 0,
          vx = null;
        for (; Kx + 4 <= xx.length && 1683496997 === Hx.getUint32(Kx);) {
          const Ex = PE(xx.subarray(Kx));
          if (!Ex) break;
          vx ??= Ex, Kx += Ex.frameSize
        }
        if (Ex) return {
          frameSize: vx ? Kx : Ex.frameSize,
          sampleRate: Ex.sampleRate,
          numberOfChannels: Ex.numberOfChannels,
          sampleCount: Ex.sampleCount,
          channelLayout: Ex.channelLayout,
          pcmResolution: Ex.pcmResolution,
          bitRate: Ex.bitRate,
          core: Ex,
          hasExtensions: null !== vx
        };
        if (!vx?.asset) return null;
        const {
          asset: Bx
        } = vx;
        return {
          frameSize: Kx,
          sampleRate: Bx.sampleRate,
          numberOfChannels: Bx.numberOfChannels,
          sampleCount: Bx.sampleCount,
          channelLayout: Bx.channelLayout,
          pcmResolution: Bx.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      hE = xx => {
        if (xx.length < 18) return null;
        if (127 !== xx[0] || 254 !== xx[1] || 128 !== xx[2] || 1 !== xx[3]) return null;
        const Ex = new Tx.b(xx);
        if (Ex.skipBits(32), Ex.skipBits(1), 31 !== Ex.readBits(5)) return null;
        const Hx = Ex.readBits(1),
          Kx = Ex.readBits(7) + 1;
        if (Kx % 8 !== 0) return null;
        const rx = Ex.readBits(14) + 1;
        if (rx < 96) return null;
        const vx = Ex.readBits(6);
        if (vx >= BE.length) return null;
        const Bx = KE[Ex.readBits(4)];
        if (0 === Bx) return null;
        const ox = rE[Ex.readBits(5)];
        if (0 !== Ex.readBits(1)) return null;
        Ex.skipBits(4), Ex.skipBits(5);
        const fx = Ex.readBits(2);
        if (3 === fx) return null;
        Ex.skipBits(1), Hx && Ex.skipBits(16), Ex.skipBits(7);
        const cx = vE[Ex.readBits(3)];
        if (0 === cx) return null;
        const px = 0 !== fx;
        return {
          frameSize: rx,
          sampleRate: Bx,
          numberOfChannels: BE[vx] + (px ? 1 : 0),
          sampleCount: 32 * Kx,
          channelLayout: oE[vx] | (px ? 8 : 0),
          amode: vx,
          lfePresent: px,
          bitRate: ox,
          pcmResolution: cx
        }
      },
      PE = xx => {
        if (xx.length < 10) return null;
        if (100 !== xx[0] || 88 !== xx[1] || 32 !== xx[2] || 37 !== xx[3]) return null;
        const Ex = new Tx.b(xx);
        Ex.skipBits(32), Ex.skipBits(8);
        const Hx = Ex.readBits(2),
          Kx = Ex.readBits(1),
          vx = 8 + 4 * Kx,
          Bx = 16 + 4 * Kx;
        Ex.skipBits(vx);
        const ox = Ex.readBits(Bx) + 1,
          fx = {
            frameSize: ox,
            asset: null
          };
        if (!Ex.readBits(1)) return fx;
        const cx = fE[Ex.readBits(2)],
          px = 512 * (Ex.readBits(3) + 1);
        Ex.readBits(1) && Ex.skipBits(36);
        const hx = Ex.readBits(3) + 1,
          Px = Ex.readBits(3) + 1,
          Zx = [];
        for (let rx = 0; rx < hx; rx++) Zx.push(Ex.readBits(Hx + 1));
        for (const Tx of Zx) Ex.skipBits(8 * (0, rx.xc)(Tx));
        if (Ex.readBits(1)) {
          Ex.skipBits(2);
          const xx = Ex.readBits(2) + 1 << 2,
            Hx = Ex.readBits(2) + 1;
          Ex.skipBits(Hx * xx)
        }
        for (let rx = 0; rx < Px; rx++) Ex.skipBits(Bx);
        Ex.skipBits(9), Ex.skipBits(3), Ex.readBits(1) && Ex.skipBits(4), Ex.readBits(1) && Ex.skipBits(24), Ex.readBits(1) && Ex.skipBits(8 * (Ex.readBits(10) + 1));
        const jx = Ex.readBits(5) + 1,
          Yx = cE[Ex.readBits(4)],
          Sx = Ex.readBits(8) + 1;
        let dx = 0;
        if (Ex.readBits(1) && (Sx > 2 && Ex.skipBits(1), Sx > 6 && Ex.skipBits(1), Ex.readBits(1))) {
          const xx = Ex.readBits(2) + 1 << 2;
          dx = Ex.readBits(xx)
        }
        return 0 === cx || Ex.getBitsLeft() < 0 ? fx : {
          frameSize: ox,
          asset: {
            sampleRate: Yx,
            numberOfChannels: Sx,
            sampleCount: Math.round(px * Yx / cx),
            channelLayout: dx,
            pcmResolution: jx
          }
        }
      },
      ZE = xx => {
        const Ex = new Uint8Array(20),
          Hx = (0, rx.od)(Ex);
        Hx.setUint32(0, xx.sampleRate), Hx.setUint32(4, xx.bitRate), Hx.setUint32(8, xx.bitRate), Ex[12] = xx.pcmResolution;
        const Kx = xx.core && !xx.hasExtensions ? 1 : 0,
          vx = new Tx.b(Ex);
        return vx.seekToByte(13), vx.writeBits(2, Math.max(TE.indexOf(xx.sampleCount), 0)), vx.writeBits(5, Kx), vx.writeBits(1, xx.core?.lfePresent ? 1 : 0), vx.writeBits(6, xx.core?.amode ?? 0), vx.writeBits(14, xx.core ? xx.core.frameSize - 1 : 0), vx.writeBits(1, 0), vx.writeBits(3, 0), vx.writeBits(16, xx.channelLayout), vx.writeBits(1, 0), vx.writeBits(1, 0), vx.writeBits(1, 0), vx.writeBits(5, 0), Ex
      }
  },
  41187: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      C: () => ax,
      D: () => ux,
      G: () => Dx,
      K: () => wx,
      N: () => nx,
      P: () => Qx,
      T: () => yx,
      X: () => Ux,
      Y: () => Ix,
      b: () => fx,
      d: () => Tx,
      e: () => ox,
      f: () => Ax,
      i: () => Bx,
      j: () => cx,
      n: () => vx,
      o: () => hx,
      r: () => tx,
      v: () => Gx,
      z: () => Rx
    });
    var Kx = Hx(41193),
      rx = Hx(41168);
    const vx = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      Bx = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      ox = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      fx = [...ox, ...Bx],
      cx = ["webvtt"],
      Tx = [{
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
      px = [{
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
      hx = [{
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
      Px = [{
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
      Zx = ".01.01.01.01.00",
      jx = ".0.110.01.01.01.0",
      Yx = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Sx = ["dtsc", "dtsh", "dtsl", "dtse"],
      dx = [{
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
      Gx = (xx, Ex, Hx, Kx, vx) => {
        if ("avc" === xx) {
          const xx = 100,
            vx = Math.ceil(Ex / 16) * Math.ceil(Hx / 16),
            Bx = Tx.find((xx => vx <= xx.maxMacroblocks && Kx <= xx.maxBitrate)) ?? (0, rx.ec)(Tx),
            ox = Bx ? Bx.level : 0;
          return `avc1.${xx.toString(16).padStart(2,"0")}${"00"}${ox.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === xx) {
          const xx = "",
            vx = 1,
            Bx = "6",
            ox = Ex * Hx,
            fx = px.find((xx => ox <= xx.maxPictureSize && Kx <= xx.maxBitrate)) ?? (0, rx.ec)(px),
            cx = "B0";
          return `hev1.${xx}${vx}.${Bx}.${fx.tier}${fx.level}.${cx}`
        }
        if ("vp8" === xx) return "vp8";
        if ("vp9" === xx) {
          const xx = Ex * Hx,
            vx = "08";
          return `vp09.${"00"}.${(hx.find((Ex=>xx<=Ex.maxPictureSize&&Kx<=Ex.maxBitrate))??(0,rx.ec)(hx)).level.toString().padStart(2,"0")}.${vx}`
        }
        if ("av1" === xx) {
          const xx = 0,
            vx = Ex * Hx,
            Bx = Px.find((xx => vx <= xx.maxPictureSize && Kx <= xx.maxBitrate)) ?? (0, rx.ec)(Px),
            ox = "08";
          return `av01.${xx}.${Bx.level.toString().padStart(2,"0")}${Bx.tier}.${ox}`
        }
        if ("prores" === xx) {
          const xx = 2073600,
            rx = Math.pow(Ex * Hx / xx, .95),
            Bx = dx.filter((xx => xx.alpha === vx));
          let ox = Bx[0].fourCc,
            fx = 1 / 0;
          for (const {
              fourCc: Ex,
              bitrate: Hx
            }
            of Bx) {
            const xx = Math.abs(Hx * rx - Kx);
            xx < fx && (fx = xx, ox = Ex)
          }
          return ox
        }
        throw (0, rx.J)(xx), new TypeError(`Unhandled codec '${String(xx)}'.`)
      },
      ux = xx => {
        const Ex = xx.split(".");
        return [1, 1, Number(Ex[1]), 2, 1, Number(Ex[2]), 3, 1, Number(Ex[3]), 4, 1, Ex[4] ? Number(Ex[4]) : 1]
      },
      ax = xx => {
        const Ex = xx.split("."),
          Hx = Number(Ex[1]),
          Kx = Ex[2],
          rx = (Hx << 5) + Number(Kx.slice(0, -1)),
          vx = "H" === Kx.slice(-1) ? 1 : 0,
          Bx = Number(Ex[3]);
        return [129, rx, (vx << 7) + ((8 === Bx ? 0 : 1) << 6) + ((12 === Bx ? 1 : 0) << 5) + ((Ex[4] ? Number(Ex[4]) : 0) << 4) + ((Ex[5] ? Number(Ex[5][0]) : 1) << 3) + ((Ex[5] ? Number(Ex[5][1]) : 1) << 2) + (Ex[5] ? Number(Ex[5][2]) : 0), 0]
      },
      Rx = xx => {
        const {
          codec: Ex,
          codecDescription: Hx,
          colorSpace: vx,
          avcCodecInfo: Bx,
          hevcCodecInfo: ox,
          vp9CodecInfo: fx,
          av1CodecInfo: cx,
          proresFormat: Tx
        } = xx;
        if ("avc" === Ex) {
          if ((0, rx.K)(null !== xx.avcType), Bx) {
            const Ex = new Uint8Array([Bx.avcProfileIndication, Bx.profileCompatibility, Bx.avcLevelIndication]);
            return `avc${xx.avcType}.${(0,rx.T)(Ex)}`
          }
          if (!Hx || Hx.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${xx.avcType}.${(0,rx.T)(Hx.subarray(1,4))}`
        }
        if ("hevc" === Ex) {
          let xx, Ex, Kx, vx, Bx, fx;
          if (ox) xx = ox.generalProfileSpace, Ex = ox.generalProfileIdc, Kx = (0, rx.Hc)(ox.generalProfileCompatibilityFlags), vx = ox.generalTierFlag, Bx = ox.generalLevelIdc, fx = [...ox.generalConstraintIndicatorFlags];
          else {
            if (!Hx || Hx.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const ox = (0, rx.od)(Hx),
              cx = ox.getUint8(1);
            xx = cx >> 6 & 3, Ex = 31 & cx, Kx = (0, rx.Hc)(ox.getUint32(2)), vx = cx >> 5 & 1, Bx = ox.getUint8(12), fx = [];
            for (let xx = 0; xx < 6; xx++) fx.push(ox.getUint8(6 + xx))
          }
          let cx = "hev1.";
          for (cx += ["", "A", "B", "C"][xx] + Ex, cx += ".", cx += Kx.toString(16).toUpperCase(), cx += ".", cx += 0 === vx ? "L" : "H", cx += Bx; fx.length > 0 && 0 === fx[fx.length - 1];) fx.pop();
          return fx.length > 0 && (cx += ".", cx += fx.map((xx => xx.toString(16).toUpperCase())).join(".")), cx
        }
        if ("vp8" === Ex) return "vp8";
        if ("vp9" === Ex) {
          if (!fx) {
            const Ex = xx.width * xx.height;
            let Hx = (0, rx.ec)(hx).level;
            for (const xx of hx)
              if (Ex <= xx.maxPictureSize) {
                Hx = xx.level;
                break
              } return `vp09.00.${Hx.toString().padStart(2,"0")}.08`
          }
          let Ex = `vp09.${fx.profile.toString().padStart(2,"0")}.${fx.level.toString().padStart(2,"0")}.${fx.bitDepth.toString().padStart(2,"0")}.${fx.chromaSubsampling.toString().padStart(2,"0")}`;
          return Ex += `.${fx.colourPrimaries.toString().padStart(2,"0")}.${fx.transferCharacteristics.toString().padStart(2,"0")}.${fx.matrixCoefficients.toString().padStart(2,"0")}.${fx.videoFullRangeFlag.toString().padStart(2,"0")}`, Ex.endsWith(Zx) && (Ex = Ex.slice(0, -15)), Ex
        }
        if ("av1" === Ex) {
          if (!cx) {
            const Ex = xx.width * xx.height;
            let Hx = (0, rx.ec)(hx).level;
            for (const xx of hx)
              if (Ex <= xx.maxPictureSize) {
                Hx = xx.level;
                break
              } return `av01.0.${Hx.toString().padStart(2,"0")}M.08`
          }
          const Ex = cx.profile,
            Hx = cx.level.toString().padStart(2, "0"),
            Bx = cx.tier ? "H" : "M",
            ox = cx.bitDepth.toString().padStart(2, "0"),
            fx = cx.monochrome ? "1" : "0",
            Tx = 100 * cx.chromaSubsamplingX + 10 * cx.chromaSubsamplingY + 1 * (cx.chromaSubsamplingX && cx.chromaSubsamplingY ? cx.chromaSamplePosition : 0);
          let px, Px, Zx, Yx;
          (0, Kx.l)(cx) ? (px = cx.colourPrimaries, Px = cx.transferCharacteristics, Zx = cx.matrixCoefficients, Yx = cx.videoFullRangeFlag) : (px = vx?.primaries ? rx.g[vx.primaries] : 1, Px = vx?.transfer ? rx.y[vx.transfer] : 1, Zx = vx?.matrix ? rx.r[vx.matrix] : 1, Yx = vx?.fullRange ? 1 : 0);
          let Sx = `av01.${Ex}.${Hx}${Bx}.${ox}`;
          return Sx += `.${fx}.${Tx.toString().padStart(3,"0")}`, Sx += `.${px.toString().padStart(2,"0")}`, Sx += `.${Px.toString().padStart(2,"0")}`, Sx += `.${Zx.toString().padStart(2,"0")}`, Sx += `.${Yx}`, Sx.endsWith(jx) && (Sx = Sx.slice(0, -17)), Sx
        }
        if ("prores" === Ex) return Tx ?? "apch";
        throw null !== Ex && (0, rx.J)(Ex), new TypeError(`Unhandled codec '${Ex}'.`)
      },
      tx = (xx, Ex, Hx) => {
        if ("aac" === xx) return Ex >= 2 && Hx <= 24e3 ? "mp4a.40.29" : Hx <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === xx) return "mp3";
        if ("opus" === xx) return "opus";
        if ("vorbis" === xx) return "vorbis";
        if ("flac" === xx) return "flac";
        if ("ac3" === xx) return "ac-3";
        if ("eac3" === xx) return "ec-3";
        if ("dts" === xx) return "dtsc";
        if (Bx.includes(xx)) return xx;
        throw new TypeError(`Unhandled codec '${xx}'.`)
      },
      Ax = 48e3,
      bx = /^pcm-([usf])(\d+)(be)?$/,
      Qx = xx => {
        if ((0, rx.K)(Bx.includes(xx)), "ulaw" === xx) return {
          dataType: "ulaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 255
        };
        if ("alaw" === xx) return {
          dataType: "alaw",
          sampleSize: 1,
          littleEndian: !0,
          silentValue: 213
        };
        const Ex = bx.exec(xx);
        let Hx;
        (0, rx.K)(Ex), Hx = "u" === Ex[1] ? "unsigned" : "s" === Ex[1] ? "signed" : "float";
        return {
          dataType: Hx,
          sampleSize: Number(Ex[2]) / 8,
          littleEndian: "be" !== Ex[3],
          silentValue: "pcm-u8" === xx ? 128 : 0
        }
      },
      nx = xx => xx.startsWith("avc1") || xx.startsWith("avc3") ? "avc" : xx.startsWith("hev1") || xx.startsWith("hvc1") ? "hevc" : "vp8" === xx ? "vp8" : xx.startsWith("vp09") ? "vp9" : xx.startsWith("av01") ? "av1" : Yx.includes(xx) ? "prores" : "mp3" === xx || "mp4a.69" === xx || "mp4a.6B" === xx || "mp4a.6b" === xx || "mp4a.40.34" === xx ? "mp3" : xx.startsWith("mp4a.40.") || "mp4a.67" === xx ? "aac" : "opus" === xx || "Opus" === xx ? "opus" : "vorbis" === xx ? "vorbis" : "flac" === xx ? "flac" : "ac-3" === xx || "ac3" === xx ? "ac3" : "ec-3" === xx || "eac3" === xx ? "eac3" : Sx.includes(xx) ? "dts" : "ulaw" === xx ? "ulaw" : "alaw" === xx ? "alaw" : bx.test(xx) ? xx : "webvtt" === xx ? "webvtt" : null,
      wx = xx => "avc" === xx ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === xx ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      Dx = xx => "aac" === xx ? {
        aac: {
          format: "aac"
        }
      } : "opus" === xx ? {
        opus: {
          format: "opus"
        }
      } : {},
      Fx = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Yx],
      Xx = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      qx = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      gx = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      Vx = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      Ix = (xx, Ex) => {
        if (!xx) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof xx) throw new TypeError("Video chunk metadata must be an object.");
        if (!xx.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof xx.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof xx.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Fx.some((Ex => xx.decoderConfig.codec.startsWith(Ex)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(xx.decoderConfig.codedWidth) || xx.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(xx.decoderConfig.codedHeight) || xx.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== xx.decoderConfig.displayAspectWidth && (!Number.isInteger(xx.decoderConfig.displayAspectWidth) || xx.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== xx.decoderConfig.displayAspectHeight && (!Number.isInteger(xx.decoderConfig.displayAspectHeight) || xx.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== xx.decoderConfig.displayAspectWidth !== (void 0 !== xx.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== xx.decoderConfig.description && !(0, rx.Ab)(xx.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== xx.decoderConfig.colorSpace) {
          const {
            colorSpace: Ex
          } = xx.decoderConfig;
          if ("object" !== typeof Ex) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Hx = Object.keys(rx.g);
          if (null != Ex.primaries && !Hx.includes(Ex.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Hx.join(", ")}.`);
          const Kx = Object.keys(rx.y);
          if (null != Ex.transfer && !Kx.includes(Ex.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${Kx.join(", ")}.`);
          const vx = Object.keys(rx.r);
          if (null != Ex.matrix && !vx.includes(Ex.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${vx.join(", ")}.`);
          if (null != Ex.fullRange && "boolean" !== typeof Ex.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (xx.decoderConfig.codec.startsWith("avc1") || xx.decoderConfig.codec.startsWith("avc3")) {
          if (!Xx.test(xx.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (xx.decoderConfig.codec.startsWith("hev1") || xx.decoderConfig.codec.startsWith("hvc1")) {
          if (!qx.test(xx.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (xx.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== xx.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (xx.decoderConfig.codec.startsWith("vp09")) {
          if (!gx.test(xx.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (xx.decoderConfig.codec.startsWith("av01")) {
          if (!Vx.test(xx.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Yx.some((Ex => xx.decoderConfig.codec.startsWith(Ex))) && !Yx.some((Ex => xx.decoderConfig.codec === Ex))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Yx.join(", ")}.`);
        if (null !== Ex && nx(xx.decoderConfig.codec) !== Ex) throw new TypeError(`Video chunk metadata decoder configuration codec string '${xx.decoderConfig.codec}' does not fit to the track codec '${Ex}'.`)
      },
      lx = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      yx = (xx, Ex) => {
        if (!xx) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof xx) throw new TypeError("Audio chunk metadata must be an object.");
        if (!xx.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof xx.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof xx.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!lx.some((Ex => xx.decoderConfig.codec.startsWith(Ex)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(xx.decoderConfig.sampleRate) || xx.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(xx.decoderConfig.numberOfChannels) || xx.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== xx.decoderConfig.description && !(0, rx.Ab)(xx.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (xx.decoderConfig.codec.startsWith("mp4a") && "mp4a.69" !== xx.decoderConfig.codec && "mp4a.6B" !== xx.decoderConfig.codec && "mp4a.6b" !== xx.decoderConfig.codec) {
          if (!["mp4a.40.2", "mp4a.40.02", "mp4a.40.5", "mp4a.40.05", "mp4a.40.29", "mp4a.67"].includes(xx.decoderConfig.codec)) throw new TypeError("Audio chunk metadata decoder configuration codec string for AAC must be a valid AAC codec string as specified in https://www.w3.org/TR/webcodecs-aac-codec-registration/.")
        } else if (xx.decoderConfig.codec.startsWith("mp3") || xx.decoderConfig.codec.startsWith("mp4a")) {
          if ("mp3" !== xx.decoderConfig.codec && "mp4a.69" !== xx.decoderConfig.codec && "mp4a.6B" !== xx.decoderConfig.codec && "mp4a.6b" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for MP3 must be "mp3", "mp4a.69" or "mp4a.6B".')
        } else if (xx.decoderConfig.codec.startsWith("opus")) {
          if ("opus" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Opus must be "opus".');
          if (xx.decoderConfig.description && xx.decoderConfig.description.byteLength < 18) throw new TypeError("Audio chunk metadata decoder configuration description, when specified, is expected to be an Identification Header as specified in Section 5.1 of RFC 7845.")
        } else if (xx.decoderConfig.codec.startsWith("vorbis")) {
          if ("vorbis" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for Vorbis must be "vorbis".');
          if (!xx.decoderConfig.description) throw new TypeError("Audio chunk metadata decoder configuration for Vorbis must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-vorbis-codec-registration/.")
        } else if (xx.decoderConfig.codec.startsWith("flac")) {
          if ("flac" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for FLAC must be "flac".');
          const Ex = 42;
          if (!xx.decoderConfig.description || xx.decoderConfig.description.byteLength < Ex) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (xx.decoderConfig.codec.startsWith("ac-3") || xx.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (xx.decoderConfig.codec.startsWith("ec-3") || xx.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (xx.decoderConfig.codec.startsWith("dts")) {
          if (!Sx.includes(xx.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Sx.join(", ")}.`)
        } else if ((xx.decoderConfig.codec.startsWith("pcm") || xx.decoderConfig.codec.startsWith("ulaw") || xx.decoderConfig.codec.startsWith("alaw")) && !Bx.includes(xx.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${Bx.join(", ")}).`);
        if (null !== Ex && nx(xx.decoderConfig.codec) !== Ex) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${xx.decoderConfig.codec}' does not fit to the track codec '${Ex}'.`)
      },
      Ux = xx => {
        if (!xx) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof xx) throw new TypeError("Subtitle metadata must be an object.");
        if (!xx.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof xx.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof xx.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  41233: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      e: () => px,
      h: () => Sx,
      k: () => fx,
      o: () => dx,
      p: () => cx,
      q: () => Bx
    });
    var Kx = Hx(41187),
      rx = Hx(41168),
      vx = Hx(41242);
    new Map, new Map;
    const Bx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("Encoding config must be an object.");
        if (!Kx.n.includes(xx.codec)) throw new TypeError(`Invalid video codec '${xx.codec}'. Must be one of: ${Kx.n.join(", ")}.`);
        const Ex = xx.bitrate;
        if (void 0 === xx.quality && void 0 === Ex) throw new TypeError("config.quality must be provided.");
        if (void 0 !== xx.quality && void 0 !== Ex) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== xx.quality && !(xx.quality instanceof hx)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Ex && !(Ex instanceof hx) && (!Number.isInteger(Ex) || Ex <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== xx.keyFrameInterval && (!Number.isFinite(xx.keyFrameInterval) || xx.keyFrameInterval < 0)) throw new TypeError("config.keyFrameInterval, when provided, must be a non-negative number.");
        if (void 0 !== xx.sizeChangeBehavior && !["deny", "passThrough", "fill", "contain", "cover"].includes(xx.sizeChangeBehavior)) throw new TypeError("config.sizeChangeBehavior, when provided, must be 'deny', 'passThrough', 'fill', 'contain' or 'cover'.");
        if (void 0 !== xx.transform) {
          if ("object" !== typeof xx.transform || !xx.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== xx.transform.width && (!Number.isInteger(xx.transform.width) || xx.transform.width <= 0)) throw new TypeError("config.transform.width, when provided, must be a positive integer.");
          if (void 0 !== xx.transform.height && (!Number.isInteger(xx.transform.height) || xx.transform.height <= 0)) throw new TypeError("config.transform.height, when provided, must be a positive integer.");
          if (void 0 !== xx.transform.fit && !["fill", "contain", "cover"].includes(xx.transform.fit)) throw new TypeError('config.transform.fit, when provided, must be one of "fill", "contain", or "cover".');
          if (void 0 !== xx.transform.width && void 0 !== xx.transform.height && void 0 === xx.transform.fit && !["fill", "contain", "cover"].includes(xx.sizeChangeBehavior)) throw new TypeError("When both config.transform.width and config.transform.height are provided, config.transform.fit must also be provided.");
          if (void 0 !== xx.transform.fit && ["fill", "contain", "cover"].includes(xx.sizeChangeBehavior) && xx.transform.fit !== xx.sizeChangeBehavior) throw new TypeError("config.transform.fit, when provided, cannot differ from config.sizeChangeBehavior when config.sizeChangeBehavior is 'fill', 'contain' or 'cover', as sizeChangeBehavior already determines the fitting algorithm.");
          if (void 0 !== xx.transform.rotate && ![0, 90, 180, 270].includes(xx.transform.rotate)) throw new TypeError("config.transform.rotate, when provided, must be 0, 90, 180 or 270.");
          if (void 0 !== xx.transform.flip && "boolean" !== typeof xx.transform.flip) throw new TypeError("config.transform.flip, when provided, must be a boolean.");
          if (void 0 !== xx.transform.crop && (0, vx.m)(xx.transform.crop, "config.transform."), void 0 !== xx.transform.process && "function" !== typeof xx.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== xx.transform.frameRate && (!Number.isFinite(xx.transform.frameRate) || xx.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== xx.transform.force && "boolean" !== typeof xx.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== xx.onEncodedPacket && "function" !== typeof xx.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== xx.onEncoderConfig && "function" !== typeof xx.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== xx.onEncodedSample && "function" !== typeof xx.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        ox(xx.codec, xx)
      },
      ox = (xx, Ex) => {
        if (!Ex || "object" !== typeof Ex) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Ex.alpha && !["discard", "keep"].includes(Ex.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Hx = Ex.bitrateMode;
        if (void 0 !== Hx && !["constant", "variable"].includes(Hx)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Ex.latencyMode && !["quality", "realtime"].includes(Ex.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Ex.fullCodecString && "string" !== typeof Ex.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Ex.fullCodecString && (0, Kx.N)(Ex.fullCodecString) !== xx) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${xx}).`);
        if (void 0 !== Ex.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Ex.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Ex.scalabilityMode && "string" !== typeof Ex.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Ex.contentHint && "string" !== typeof Ex.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      fx = xx => {
        const Ex = xx.bitrateMode,
          Hx = xx.quality._toVideoRateControl(xx.codec, xx.width, xx.height, Ex),
          vx = (Ex, Hx, rx) => ({
            codec: xx.fullCodecString ?? (0, Kx.v)(xx.codec, xx.width, xx.height, rx, "keep" === xx.alpha),
            width: xx.width,
            height: xx.height,
            displayWidth: xx.squarePixelWidth,
            displayHeight: xx.squarePixelHeight,
            bitrate: Ex,
            bitrateMode: Hx,
            alpha: xx.alpha ?? "discard",
            framerate: xx.framerate,
            latencyMode: xx.latencyMode,
            hardwareAcceleration: xx.hardwareAcceleration,
            scalabilityMode: xx.scalabilityMode,
            contentHint: xx.contentHint,
            ...(0, Kx.K)(xx.codec)
          }),
          Bx = [];
        return null !== Hx.quantizer && Bx.push({
          config: vx(void 0, "quantizer", Hx.bitrate),
          quantizer: Hx.quantizer
        }), "quantizer" !== Hx.bitrateMode && Bx.push({
          config: vx(Hx.bitrate, Hx.bitrateMode, Hx.bitrate),
          quantizer: null
        }), (0, rx.K)(Bx.length > 0), Bx
      },
      cx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("Encoding config must be an object.");
        if (!Kx.b.includes(xx.codec)) throw new TypeError(`Invalid audio codec '${xx.codec}'. Must be one of: ${Kx.b.join(", ")}.`);
        const Ex = xx.bitrate;
        if (void 0 === xx.quality && void 0 === Ex && !Kx.i.includes(xx.codec) && "flac" !== xx.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== xx.quality && void 0 !== Ex) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== xx.quality && !(xx.quality instanceof hx)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Ex && !(Ex instanceof hx) && (!Number.isInteger(Ex) || Ex <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
        if (void 0 !== xx.transform) {
          if ("object" !== typeof xx.transform || !xx.transform) throw new TypeError("config.transform, when provided, must be an object.");
          if (void 0 !== xx.transform.numberOfChannels && (!Number.isInteger(xx.transform.numberOfChannels) || xx.transform.numberOfChannels <= 0)) throw new TypeError("config.transform.numberOfChannels, when provided, must be a positive integer.");
          if (void 0 !== xx.transform.sampleRate && (!Number.isInteger(xx.transform.sampleRate) || xx.transform.sampleRate <= 0)) throw new TypeError("config.transform.sampleRate, when provided, must be a positive integer.");
          if (void 0 !== xx.transform.sampleFormat && !["u8", "s16", "s32", "f32"].includes(xx.transform.sampleFormat)) throw new TypeError("config.transform.sampleFormat, when provided, must be one of: u8, s16, s32, f32.");
          if (void 0 !== xx.transform.process && "function" !== typeof xx.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.")
        }
        if (void 0 !== xx.onEncodedPacket && "function" !== typeof xx.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== xx.onEncoderConfig && "function" !== typeof xx.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== xx.onEncodedSample && "function" !== typeof xx.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Tx(xx.codec, xx)
      },
      Tx = (xx, Ex) => {
        if (!Ex || "object" !== typeof Ex) throw new TypeError("Encoding options must be an object.");
        const Hx = Ex.bitrateMode;
        if (void 0 !== Hx && !["constant", "variable"].includes(Hx)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Ex.fullCodecString && "string" !== typeof Ex.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Ex.fullCodecString && (0, Kx.N)(Ex.fullCodecString) !== xx) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${xx}).`)
      },
      px = xx => {
        const Ex = xx.bitrateMode;
        return {
          codec: xx.fullCodecString ?? (0, Kx.r)(xx.codec, xx.numberOfChannels, xx.sampleRate),
          numberOfChannels: xx.numberOfChannels,
          sampleRate: xx.sampleRate,
          bitrate: xx.quality?._toAudioBitrate(xx.codec),
          bitrateMode: xx.quality?._bitrateMode ?? Ex,
          ...(0, Kx.G)(xx.codec)
        }
      };
    class hx {
      constructor(xx) {
        if ("number" !== typeof xx && "string" !== typeof xx || (xx = {
            quality: xx
          }), !xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.bitrateMode && !["constant", "variable"].includes(xx.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in xx) {
          if ("string" === typeof xx.quality ? !(xx.quality in Px) : "number" !== typeof xx.quality || Number.isNaN(xx.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== xx.preferBitrate && "boolean" !== typeof xx.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in xx || "quantizer" in xx) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof xx.quality ? Px[xx.quality] : xx.quality, this._preferBitrate = xx.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== xx.bitrate && (!Number.isInteger(xx.bitrate) || xx.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== xx.quantizer && (!Number.isInteger(xx.quantizer) || xx.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === xx.bitrate && void 0 === xx.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in xx) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = xx.bitrate, this._quantizer = xx.quantizer
        }
        this._bitrateMode = xx.bitrateMode
      }
      _toVideoRateControl(xx, Ex, Hx, Kx) {
        const vx = Zx[xx];
        let Bx, ox = null,
          fx = this._bitrateMode ?? Kx ?? "variable";
        if (void 0 !== this._quantizer) {
          if (vx)
            if (this._quantizer < vx.min || this._quantizer > vx.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${xx}'; must be between ${vx.min} and ${vx.max}.`)
            } else ox = this._quantizer, void 0 === this._bitrate && (fx = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${xx}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && vx && !this._preferBitrate && ((0, rx.K)(void 0 !== this._quality), ox = (0, rx.Z)(Math.round((0, rx.fc)(vx.worst, vx.best, this._quality)), vx.min, vx.max));
        if (void 0 !== this._bitrate) Bx = this._bitrate;
        else {
          let Kx = this._quality;
          void 0 === Kx && ((0, rx.K)(null !== ox && vx), Kx = (0, rx.Z)((ox - vx.worst) / (vx.best - vx.worst), 0, 1)), Bx = Yx(xx, Ex, Hx, jx(Kx))
        }
        return {
          quantizer: ox,
          bitrate: Bx,
          bitrateMode: fx
        }
      }
      _toVideoBitrate(xx, Ex, Hx) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, rx.K)(void 0 !== this._quality), Yx(xx, Ex, Hx, jx(this._quality)))
      }
      _toAudioBitrate(xx) {
        if (Kx.i.includes(xx) || "flac" === xx) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Ex = jx(this._quality),
          Hx = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [xx];
        if (!Hx) throw new Error(`Unhandled codec: ${xx}`);
        let rx = Hx * Ex;
        if ("aac" === xx) {
          rx = [96e3, 128e3, 16e4, 192e3].reduce(((xx, Ex) => Math.abs(Ex - rx) < Math.abs(xx - rx) ? Ex : xx))
        } else if ("opus" === xx || "vorbis" === xx) rx = Math.max(6e3, rx);
        else if ("mp3" === xx) {
          rx = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((xx, Ex) => Math.abs(Ex - rx) < Math.abs(xx - rx) ? Ex : xx))
        }
        return 1e3 * Math.round(rx / 1e3)
      }
    }
    const Px = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Zx = {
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
      jx = xx => .3 * Math.exp(2.5538 * xx),
      Yx = (xx, Ex, Hx, Kx) => {
        const rx = Ex * Hx,
          vx = 3e6,
          Bx = vx * Math.pow(rx / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [xx] * Kx;
        return 1e3 * Math.ceil(Bx / 1e3)
      },
      Sx = (xx, Ex) => "avc" === xx ? {
        avc: {
          quantizer: Ex
        }
      } : "hevc" === xx ? {
        hevc: {
          quantizer: Ex
        }
      } : "vp9" === xx ? {
        vp9: {
          quantizer: Ex
        }
      } : "av1" === xx ? {
        av1: {
          quantizer: Ex
        }
      } : void(0, rx.K)(!1),
      dx = (xx, Ex) => void 0 !== xx ? xx : void 0 !== Ex ? Ex instanceof hx ? Ex : new hx({
        bitrate: Ex
      }) : void 0
  },
  41197: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx
    });
    var Kx, rx = Hx(41168);
    ! function(xx) {
      xx[xx.Silent = 0] = "Silent", xx[xx.Errors = 1] = "Errors", xx[xx.Warnings = 2] = "Warnings", xx[xx.Info = 3] = "Info"
    }(Kx || (Kx = {}));
    class vx {
      constructor() {}
      static get level() {
        return vx._level
      }
      static set level(xx) {
        if (xx !== Kx.Silent && xx !== Kx.Errors && xx !== Kx.Warnings && xx !== Kx.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        vx._level = xx
      }
      static get _emitter() {
        return vx._emitterInstance ??= new rx.m
      }
      static on(xx, Ex, Hx) {
        return vx._emitter.on(xx, Ex, Hx)
      }
      static _error() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        vx._emitter._emit("error", Ex), vx._level >= Kx.Errors && console.error(...Ex)
      }
      static _warn() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        vx._emitter._emit("warn", Ex), vx._level >= Kx.Warnings && console.warn(...Ex)
      }
      static _info() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        vx._emitter._emit("info", Ex), vx._level >= Kx.Info && console.info(...Ex)
      }
    }
    vx._level = Kx.Info, vx._emitterInstance = null
  },
  41244: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => cx,
      i: () => Tx,
      m: () => fx,
      q: () => px,
      u: () => Bx
    });
    Hx(41181);
    var Kx = Hx(41187);
    Hx(41168), Hx(41205);
    var rx = Hx(41229);
    Hx(41242), Hx(41233);
    Hx(41193), Hx(41197), "function" === typeof SuppressedError && SuppressedError;
    class vx {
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
      async _flushAndClose(xx) {}
      close() {
        if (this._closingPromise) return;
        const xx = this._connectedTrack;
        if (!xx) throw new Error("Cannot call close without connecting the source to an output track.");
        if ("pending" === xx.output.state) throw new Error("Cannot call close before output has been started.");
        this._closingPromise = (async () => {
          await this._flushAndClose(!1), this._closed = !0, "finalizing" !== xx.output.state && "finalized" !== xx.output.state && xx.output._muxer.onTrackClose(xx)
        })()
      }
      async _flushOrWaitForOngoingClose(xx) {
        return this._closingPromise ??= (async () => {
          await this._flushAndClose(xx), this._closed = !0
        })()
      }
    }
    class Bx extends vx {
      constructor(xx) {
        if (super(), !Kx.n.includes(xx)) throw new TypeError(`Invalid video codec '${xx}'. Must be one of: ${Kx.n.join(", ")}.`);
        this._codec = xx
      }
    }
    const ox = (xx, Ex) => {
      if (xx.metadata.hasOnlyKeyPackets && "key" !== Ex.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class fx extends Bx {
      constructor(xx) {
        super(xx)
      }
      add(xx, Ex) {
        if (!(xx instanceof rx.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (xx.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Ex && (!Ex || "object" !== typeof Ex)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), ox(this._connectedTrack, xx), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, xx, Ex)
      }
    }
    class cx extends vx {
      constructor(xx) {
        if (super(), !Kx.b.includes(xx)) throw new TypeError(`Invalid audio codec '${xx}'. Must be one of: ${Kx.b.join(", ")}.`);
        this._codec = xx
      }
    }
    class Tx extends cx {
      constructor(xx) {
        super(xx)
      }
      add(xx, Ex) {
        if (!(xx instanceof rx.d)) throw new TypeError("packet must be an EncodedPacket.");
        if (xx.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Ex && (!Ex || "object" !== typeof Ex)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, xx, Ex)
      }
    }
    class px extends vx {
      constructor(xx) {
        if (super(), !Kx.j.includes(xx)) throw new TypeError(`Invalid subtitle codec '${xx}'. Must be one of: ${Kx.j.join(", ")}.`);
        this._codec = xx
      }
    }
  },
  41175: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      g: () => fx,
      k: () => rx,
      m: () => ox,
      o: () => Bx,
      s: () => cx
    });
    var Kx = Hx(41168);
    class rx {
      constructor(xx, Ex) {
        if (this.data = xx, this.mimeType = Ex, !(xx instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Ex) throw new TypeError("mimeType must be a string.")
      }
    }
    class vx {
      constructor(xx, Ex, Hx, Kx) {
        if (this.data = xx, this.mimeType = Ex, this.name = Hx, this.description = Kx, !(xx instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Ex && "string" !== typeof Ex) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Hx && "string" !== typeof Hx) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== Kx && "string" !== typeof Kx) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const Bx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("tags must be an object.");
        if (void 0 !== xx.title && "string" !== typeof xx.title) throw new TypeError("tags.title, when provided, must be a string.");
        if (void 0 !== xx.description && "string" !== typeof xx.description) throw new TypeError("tags.description, when provided, must be a string.");
        if (void 0 !== xx.artist && "string" !== typeof xx.artist) throw new TypeError("tags.artist, when provided, must be a string.");
        if (void 0 !== xx.album && "string" !== typeof xx.album) throw new TypeError("tags.album, when provided, must be a string.");
        if (void 0 !== xx.albumArtist && "string" !== typeof xx.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
        if (void 0 !== xx.trackNumber && (!Number.isInteger(xx.trackNumber) || xx.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
        if (void 0 !== xx.tracksTotal && (!Number.isInteger(xx.tracksTotal) || xx.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
        if (void 0 !== xx.discNumber && (!Number.isInteger(xx.discNumber) || xx.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
        if (void 0 !== xx.discsTotal && (!Number.isInteger(xx.discsTotal) || xx.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
        if (void 0 !== xx.genre && "string" !== typeof xx.genre) throw new TypeError("tags.genre, when provided, must be a string.");
        if (void 0 !== xx.date && (!(xx.date instanceof Date) || Number.isNaN(xx.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
        if (void 0 !== xx.beatsPerMinute && (!Number.isInteger(xx.beatsPerMinute) || xx.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
        if (void 0 !== xx.lyrics && "string" !== typeof xx.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
        if (void 0 !== xx.images) {
          if (!Array.isArray(xx.images)) throw new TypeError("tags.images, when provided, must be an array.");
          for (const Ex of xx.images) {
            if (!Ex || "object" !== typeof Ex) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Ex.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Ex.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Ex.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== xx.comment && "string" !== typeof xx.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== xx.raw) {
          if (!xx.raw || "object" !== typeof xx.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Ex of Object.values(xx.raw))
            if (null !== Ex && "string" !== typeof Ex && (!Array.isArray(Ex) || !Ex.every((xx => "string" === typeof xx))) && !(Ex instanceof Uint8Array) && !(Ex instanceof rx) && !(Ex instanceof vx) && !(0, Kx.Pb)(Ex)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      ox = xx => void 0 === xx.title && void 0 === xx.description && void 0 === xx.artist && void 0 === xx.album && void 0 === xx.albumArtist && void 0 === xx.trackNumber && void 0 === xx.tracksTotal && void 0 === xx.discNumber && void 0 === xx.discsTotal && void 0 === xx.genre && void 0 === xx.beatsPerMinute && void 0 === xx.date && void 0 === xx.lyrics && (!xx.images || 0 === xx.images.length) && void 0 === xx.comment && (void 0 === xx.raw || 0 === Object.keys(xx.raw).length),
      fx = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      cx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("disposition must be an object.");
        if (void 0 !== xx.default && "boolean" !== typeof xx.default) throw new TypeError("disposition.default must be a boolean.");
        if (void 0 !== xx.primary && "boolean" !== typeof xx.primary) throw new TypeError("disposition.primary must be a boolean.");
        if (void 0 !== xx.forced && "boolean" !== typeof xx.forced) throw new TypeError("disposition.forced must be a boolean.");
        if (void 0 !== xx.original && "boolean" !== typeof xx.original) throw new TypeError("disposition.original must be a boolean.");
        if (void 0 !== xx.commentary && "boolean" !== typeof xx.commentary) throw new TypeError("disposition.commentary must be a boolean.");
        if (void 0 !== xx.hearingImpaired && "boolean" !== typeof xx.hearingImpaired) throw new TypeError("disposition.hearingImpaired must be a boolean.");
        if (void 0 !== xx.visuallyImpaired && "boolean" !== typeof xx.visuallyImpaired) throw new TypeError("disposition.visuallyImpaired must be a boolean.")
      }
  },
  41168: (xx, Ex, Hx) => {
    function Kx(xx) {
      if (!xx) throw new Error("Assertion failed.")
    }
    Hx.d(Ex, {
      $: () => yE,
      $b: () => AE,
      $c: () => ex,
      Ab: () => gx,
      B: () => bx,
      Bb: () => hE,
      Bc: () => Ux,
      C: () => zx,
      Db: () => ZE,
      E: () => QE,
      Eb: () => TE,
      Ec: () => Gx,
      Fb: () => KE,
      Fc: () => ux,
      G: () => bE,
      Hc: () => lx,
      Ib: () => wx,
      J: () => Mx,
      Jc: () => px,
      K: () => Kx,
      L: () => yx,
      Lc: () => Cx,
      Mb: () => dx,
      Nb: () => tE,
      P: () => uE,
      Pb: () => JE,
      Pc: () => Nx,
      Qc: () => Px,
      Sb: () => YE,
      T: () => Ix,
      Ub: () => Sx,
      Uc: () => lE,
      V: () => fx,
      Wc: () => mx,
      Xb: () => fE,
      Z: () => Ox,
      Zc: () => Lx,
      bb: () => SE,
      bd: () => nE,
      d: () => Vx,
      db: () => qx,
      dc: () => dE,
      ec: () => Yx,
      ed: () => Qx,
      fb: () => jx,
      fc: () => Wx,
      g: () => Dx,
      hd: () => nx,
      ib: () => vE,
      j: () => BE,
      jb: () => cx,
      jc: () => PE,
      kc: () => ix,
      lb: () => kx,
      ld: () => kE,
      m: () => ME,
      nc: () => Zx,
      o: () => ox,
      ob: () => sx,
      od: () => tx,
      qc: () => Bx,
      r: () => Xx,
      rd: () => Rx,
      sb: () => Jx,
      sd: () => aE,
      t: () => vx,
      u: () => rE,
      ub: () => xE,
      uc: () => RE,
      vd: () => wE,
      wb: () => GE,
      wd: () => UE,
      xc: () => EE,
      y: () => Fx,
      yd: () => ax
    });
    const rx = Math.PI / 180,
      vx = 180 / Math.PI,
      Bx = xx => {
        const Ex = (xx % 360 + 360) % 360;
        if (0 === Ex || 90 === Ex || 180 === Ex || 270 === Ex) return Ex;
        throw new Error(`Invalid rotation ${xx}.`)
      },
      ox = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      fx = (xx, Ex, Hx) => {
        const [Kx, rx, , vx, Bx] = xx, ox = Math.abs(Kx) * Ex + Math.abs(vx) * Hx, fx = Math.abs(rx) * Ex + Math.abs(Bx) * Hx;
        return Zx(Zx(hx(-Ex / 2, -Hx / 2), xx), hx(ox / 2, fx / 2))
      },
      cx = xx => {
        const [Ex, Hx] = xx, Kx = Math.atan2(Hx, Tx(xx) ? -Ex : Ex);
        return Bx(Nx(Kx * vx, 90))
      },
      Tx = xx => {
        const [Ex, Hx, , Kx, rx] = xx;
        return Ex * rx - Hx * Kx < 0
      },
      px = xx => {
        const Ex = xx * rx,
          Hx = Math.round(Math.cos(Ex)),
          Kx = Math.round(Math.sin(Ex));
        return [Hx, Kx, 0, -Kx, Hx, 0, 0, 0, 1]
      },
      hx = (xx, Ex) => [1, 0, 0, 0, 1, 0, xx, Ex, 1],
      Px = (xx, Ex) => [xx, 0, 0, 0, Ex, 0, 0, 0, 1],
      Zx = (xx, Ex) => {
        const Hx = new Array(9);
        for (let Kx = 0; Kx < 3; Kx++)
          for (let rx = 0; rx < 3; rx++) Hx[3 * Kx + rx] = xx[3 * Kx] * Ex[rx] + xx[3 * Kx + 1] * Ex[3 + rx] + xx[3 * Kx + 2] * Ex[6 + rx];
        return Hx
      },
      jx = (xx, Ex, Hx, Kx) => ({
        rotation: Bx(xx + (Ex ? -Hx : Hx)),
        flip: Ex !== Kx
      }),
      Yx = xx => xx && xx[xx.length - 1],
      Sx = xx => xx >= 0 && xx < 2 ** 32,
      dx = xx => xx >= -(2 ** 31) && xx < 2 ** 31,
      Gx = xx => {
        let Ex = 0;
        for (; 0 === xx.readBits(1) && Ex < 32;) Ex++;
        if (Ex >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Ex) - 1 + xx.readBits(Ex)
      },
      ux = xx => {
        const Ex = Gx(xx);
        return 0 === (1 & Ex) ? -(Ex >> 1) : Ex + 1 >> 1
      },
      ax = (xx, Ex, Hx, Kx) => {
        for (let rx = Ex; rx < Hx; rx++) {
          const Ex = Math.floor(rx / 8);
          let vx = xx[Ex];
          const Bx = 7 - (7 & rx);
          vx &= ~(1 << Bx), vx |= (Kx & 1 << Hx - rx - 1) >> Hx - rx - 1 << Bx, xx[Ex] = vx
        }
      },
      Rx = xx => xx.constructor === Uint8Array ? xx : ArrayBuffer.isView(xx) ? new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength) : new Uint8Array(xx),
      tx = xx => xx.constructor === DataView ? xx : ArrayBuffer.isView(xx) ? new DataView(xx.buffer, xx.byteOffset, xx.byteLength) : new DataView(xx),
      Ax = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Ex = new Uint8Array(3 * xx.length);
          let Hx = 0;
          for (let Kx = 0; Kx < xx.length; Kx++) {
            let rx = xx.charCodeAt(Kx);
            if (rx < 128) Ex[Hx++] = rx;
            else if (rx < 2048) Ex[Hx++] = 192 | rx >> 6, Ex[Hx++] = 128 | 63 & rx;
            else if (rx < 55296 || rx > 57343) Ex[Hx++] = 224 | rx >> 12, Ex[Hx++] = 128 | rx >> 6 & 63, Ex[Hx++] = 128 | 63 & rx;
            else {
              const vx = Kx + 1 < xx.length ? xx.charCodeAt(Kx + 1) : 0;
              rx < 56320 && vx >= 56320 && vx <= 57343 ? (rx = 65536 + (rx - 55296 << 10) + (vx - 56320), Kx++, Ex[Hx++] = 240 | rx >> 18, Ex[Hx++] = 128 | rx >> 12 & 63, Ex[Hx++] = 128 | rx >> 6 & 63, Ex[Hx++] = 128 | 63 & rx) : (Ex[Hx++] = 239, Ex[Hx++] = 191, Ex[Hx++] = 189)
            }
          }
          return Ex.slice(0, Hx)
        }
      },
      bx = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Ex = xx.trim().toLowerCase();
          if ("utf-8" === Ex || "utf8" === Ex || "unicode-1-1-utf-8" === Ex) this.encoding = "utf-8";
          else if ("utf-16le" === Ex || "utf-16" === Ex) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Ex) throw new RangeError(`The encoding label provided ('${xx}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(xx) {
          const Ex = xx ? Rx(xx) : new Uint8Array(0),
            Hx = [];
          if ("utf-8" === this.encoding) {
            let xx = Ex.length >= 3 && 239 === Ex[0] && 187 === Ex[1] && 191 === Ex[2] ? 3 : 0;
            for (; xx < Ex.length;) {
              const Kx = Ex[xx];
              if (Kx < 128) {
                Hx.push(Kx), xx++;
                continue
              }
              let rx, vx;
              if (Kx >= 194 && Kx < 224) rx = 1, vx = 31 & Kx;
              else if (Kx >= 224 && Kx < 240) rx = 2, vx = 15 & Kx;
              else {
                if (!(Kx >= 240 && Kx < 245)) {
                  Hx.push(65533), xx++;
                  continue
                }
                rx = 3, vx = 7 & Kx
              }
              let Bx = 224 === Kx ? 160 : 240 === Kx ? 144 : 128,
                ox = 237 === Kx ? 159 : 244 === Kx ? 143 : 191,
                fx = 1;
              for (; fx <= rx; fx++) {
                const Hx = xx + fx < Ex.length ? Ex[xx + fx] : 0;
                if (Hx < Bx || Hx > ox) break;
                vx = vx << 6 | 63 & Hx, Bx = 128, ox = 191
              }
              xx += fx, fx <= rx ? Hx.push(65533) : vx >= 65536 ? (vx -= 65536, Hx.push(55296 | vx >> 10, 56320 | 1023 & vx)) : Hx.push(vx)
            }
          } else {
            const xx = "utf-16le" === this.encoding,
              Kx = xx ? 255 : 254,
              rx = xx ? 254 : 255;
            let vx = Ex.length >= 2 && Ex[0] === Kx && Ex[1] === rx ? 2 : 0;
            for (; vx + 1 < Ex.length;) {
              const Kx = xx ? Ex[vx] | Ex[vx + 1] << 8 : Ex[vx] << 8 | Ex[vx + 1];
              if (vx += 2, Kx >= 55296 && Kx <= 56319) {
                const rx = vx + 1 < Ex.length ? xx ? Ex[vx] | Ex[vx + 1] << 8 : Ex[vx] << 8 | Ex[vx + 1] : -1;
                rx >= 56320 && rx <= 57343 ? (Hx.push(Kx, rx), vx += 2) : Hx.push(65533)
              } else Kx >= 56320 && Kx <= 57343 ? Hx.push(65533) : Hx.push(Kx)
            }
            vx < Ex.length && Hx.push(65533)
          }
          let Kx = "";
          for (let rx = 0; rx < Hx.length; rx += 8192) Kx += String.fromCharCode(...Hx.slice(rx, rx + 8192));
          return Kx
        }
      },
      Qx = new bx,
      nx = new Ax,
      wx = xx => {
        for (let Ex = 0; Ex < xx.length; Ex++) {
          if (xx.charCodeAt(Ex) > 255) return !1
        }
        return !0
      },
      Dx = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Fx = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Xx = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      qx = xx => !xx || null == xx.primaries && null == xx.transfer && null == xx.matrix && null == xx.fullRange,
      gx = xx => xx instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && xx instanceof SharedArrayBuffer || ArrayBuffer.isView(xx);
    class Vx {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let xx;
        const Ex = new Promise((Ex => {
            let Hx = !1;
            xx = () => {
              Hx || (Ex(), this.pending--, Hx = !0)
            }
          })),
          Hx = this.currentPromise;
        return this.currentPromise = Ex, this.pending++, await Hx, xx
      }
    }
    const Ix = xx => [...xx].map((xx => xx.toString(16).padStart(2, "0"))).join(""),
      lx = xx => (xx = (xx = (xx = (xx = (xx = xx >> 1 & 1431655765 | (1431655765 & xx) << 1) >> 2 & 858993459 | (858993459 & xx) << 2) >> 4 & 252645135 | (252645135 & xx) << 4) >> 8 & 16711935 | (16711935 & xx) << 8) >> 16 & 65535 | (65535 & xx) << 16) >>> 0,
      yx = (xx, Ex, Hx) => {
        let Kx = 0,
          rx = xx.length - 1,
          vx = -1;
        for (; Kx <= rx;) {
          const Bx = Kx + (rx - Kx + 1) / 2 | 0;
          Hx(xx[Bx]) <= Ex ? (vx = Bx, Kx = Bx + 1) : rx = Bx - 1
        }
        return vx
      },
      Ux = () => {
        let xx, Ex;
        return {
          promise: new Promise(((Hx, Kx) => {
            xx = Hx, Ex = Kx
          })),
          resolve: xx,
          reject: Ex
        }
      },
      kx = (xx, Ex) => {
        for (let Hx = xx.length - 1; Hx >= 0; Hx--)
          if (Ex(xx[Hx])) return Hx;
        return -1
      },
      Mx = xx => {
        throw new Error(`Unexpected value: ${xx}`)
      },
      Jx = (xx, Ex, Hx) => {
        const Kx = xx.getUint8(Ex),
          rx = xx.getUint8(Ex + 1),
          vx = xx.getUint8(Ex + 2);
        return Hx ? Kx | rx << 8 | vx << 16 : Kx << 16 | rx << 8 | vx
      },
      ex = (xx, Ex, Hx, Kx) => {
        Hx >>>= 0, Hx &= 16777215, Kx ? (xx.setUint8(Ex, 255 & Hx), xx.setUint8(Ex + 1, Hx >>> 8 & 255), xx.setUint8(Ex + 2, Hx >>> 16 & 255)) : (xx.setUint8(Ex, Hx >>> 16 & 255), xx.setUint8(Ex + 1, Hx >>> 8 & 255), xx.setUint8(Ex + 2, 255 & Hx))
      },
      mx = (xx, Ex, Hx, Kx) => {
        (Hx = Ox(Hx, -8388608, 8388607)) < 0 && (Hx = Hx + 16777216 & 16777215), ex(xx, Ex, Hx, Kx)
      },
      Lx = (xx, Ex, Hx, Kx) => {
        Kx ? (xx.setUint32(Ex + 0, Hx, !0), xx.setInt32(Ex + 4, Math.floor(Hx / 2 ** 32), !0)) : (xx.setInt32(Ex + 0, Math.floor(Hx / 2 ** 32), !0), xx.setUint32(Ex + 4, Hx, !0))
      },
      Ox = (xx, Ex, Hx) => Math.max(Ex, Math.min(Hx, xx)),
      Wx = (xx, Ex, Hx) => xx + (Ex - xx) * Hx,
      ix = (xx, Ex) => xx - Math.floor(xx / Ex) * Ex,
      zx = "und",
      Nx = (xx, Ex) => Math.round(xx / Ex) * Ex,
      Cx = (xx, Ex) => Math.round(xx * Ex) / Ex,
      sx = (xx, Ex) => Math.floor(xx * Ex) / Ex,
      xE = xx => {
        let Ex = 0;
        for (; xx;) Ex++, xx >>= 1;
        return Ex
      },
      EE = xx => {
        let Ex = 0;
        for (; 0 !== xx;) xx &= xx - 1, Ex++;
        return Ex
      },
      HE = /^[a-z]{3}$/,
      KE = xx => HE.test(xx),
      rE = 1e6 * (1 + Number.EPSILON),
      vE = (xx, Ex) => {
        const Hx = xx < 0 ? -1 : 1;
        let Kx = 0,
          rx = 1,
          vx = 1,
          Bx = 0,
          ox = xx = Math.abs(xx);
        for (;;) {
          const xx = Math.floor(ox),
            fx = xx * vx + Kx,
            cx = xx * Bx + rx;
          if (cx > Ex) return {
            num: Hx * vx,
            den: Bx
          };
          if (Kx = vx, rx = Bx, vx = fx, Bx = cx, ox = 1 / (ox - xx), !isFinite(ox)) break
        }
        return {
          num: Hx * vx,
          den: Bx
        }
      };
    class BE {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(xx) {
        return this.currentPromise = this.currentPromise.then(xx)
      }
    }
    let oE = null;
    const fE = () => null !== oE ? oE : oE = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let cE = null;
    const TE = () => null !== cE ? cE : cE = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let pE = null;
    const hE = () => null !== pE ? pE : pE = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const PE = xx => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${xx} is not available in this environment.` : `${xx} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      ZE = xx => xx instanceof DOMException && "QuotaExceededError" === xx.name && /reclaimed/i.test(xx.message),
      jE = (async () => {})().constructor,
      YE = xx => xx instanceof jE || xx instanceof Promise || "function" === typeof xx?.then,
      SE = (xx, Ex) => -1 !== xx ? xx : Ex,
      dE = function*(xx) {
        for (const Ex in xx) {
          const Hx = xx[Ex];
          void 0 !== Hx && (yield {
            key: Ex,
            value: Hx
          })
        }
      },
      GE = xx => {
        switch (xx.toLowerCase()) {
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
      uE = xx => {
        let Ex = "";
        for (let Hx = 0; Hx < xx.length; Hx++) Ex += String.fromCharCode(xx[Hx]);
        return btoa(Ex)
      },
      aE = (xx, Ex) => {
        if (xx.length !== Ex.length) return !1;
        for (let Hx = 0; Hx < xx.length; Hx++)
          if (xx[Hx] !== Ex[Hx]) return !1;
        return !0
      },
      RE = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      tE = xx => "number" === typeof xx && !Number.isNaN(xx),
      AE = (xx, Ex) => {
        if (Ex.includes("://")) return Ex;
        if (xx.includes("://")) {
          const Ex = xx.indexOf("?"); - 1 !== Ex && (xx = xx.slice(0, Ex))
        }
        let Hx;
        if (Ex.startsWith("/")) {
          const Kx = xx.indexOf("://");
          if (-1 === Kx) Hx = Ex;
          else {
            const rx = xx.indexOf("/", Kx + 3);
            Hx = -1 === rx ? xx + Ex : xx.slice(0, rx) + Ex
          }
        } else {
          const Kx = xx.lastIndexOf("/");
          Hx = -1 === Kx ? Ex : xx.slice(0, Kx + 1) + Ex
        }
        let Kx = "";
        const rx = Hx.indexOf("://");
        if (-1 !== rx) {
          const xx = Hx.indexOf("/", rx + 3); - 1 !== xx && (Kx = Hx.slice(0, xx), Hx = Hx.slice(xx))
        }
        const vx = Hx.split("/"),
          Bx = [];
        for (const ox of vx) ".." === ox ? Bx.pop() : "." !== ox && Bx.push(ox);
        return Kx + Bx.join("/")
      },
      bE = (xx, Ex) => {
        let Hx = -1,
          Kx = 1 / 0;
        for (let rx = 0; rx < xx.length; rx++) {
          const vx = Ex(xx[rx]);
          vx < Kx && (Kx = vx, Hx = rx)
        }
        return Hx
      },
      QE = (xx, Ex) => {
        let Hx = -1,
          Kx = -1 / 0;
        for (let rx = 0; rx < xx.length; rx++) {
          const vx = Ex(xx[rx]);
          vx > Kx && (Kx = vx, Hx = rx)
        }
        return Hx
      },
      nE = xx => {
        Kx(Number.isInteger(xx.num)), Kx(Number.isInteger(xx.den)), Kx(0 !== xx.den);
        let Ex = Math.abs(xx.num),
          Hx = Math.abs(xx.den);
        for (; 0 !== Hx;) {
          const xx = Ex % Hx;
          Ex = Hx, Hx = xx
        }
        const rx = Ex || 1;
        return {
          num: xx.num / rx,
          den: xx.den / rx
        }
      },
      wE = (xx, Ex) => {
        if ("object" !== typeof xx || !xx) throw new TypeError(`${Ex} must be an object.`);
        if (!Number.isInteger(xx.left) || xx.left < 0) throw new TypeError(`${Ex}.left must be a non-negative integer.`);
        if (!Number.isInteger(xx.top) || xx.top < 0) throw new TypeError(`${Ex}.top must be a non-negative integer.`);
        if (!Number.isInteger(xx.width) || xx.width < 0) throw new TypeError(`${Ex}.width must be a non-negative integer.`);
        if (!Number.isInteger(xx.height) || xx.height < 0) throw new TypeError(`${Ex}.height must be a non-negative integer.`)
      };
    let DE, FE = 1;
    const XE = new Map,
      qE = new Map,
      gE = () => "undefined" === typeof window,
      VE = () => {
        const xx = new Map,
          Ex = new Map;
        self.onmessage = Hx => {
          const Kx = Hx.data;
          switch (Kx.type) {
            case "set-timeout": {
              const Ex = setTimeout((() => {
                xx.delete(Kx.timerId), self.postMessage({
                  type: "fire",
                  timerId: Kx.timerId
                })
              }), Kx.delay);
              xx.set(Kx.timerId, Ex)
            }
            break;
            case "set-interval": {
              const xx = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: Kx.timerId
                })
              }), Kx.delay);
              Ex.set(Kx.timerId, xx)
            }
            break;
            case "clear-timeout": {
              const Ex = xx.get(Kx.timerId);
              void 0 !== Ex && (clearTimeout(Ex), xx.delete(Kx.timerId))
            }
            break;
            case "clear-interval": {
              const xx = Ex.get(Kx.timerId);
              void 0 !== xx && (clearInterval(xx), Ex.delete(Kx.timerId))
            }
          }
        }
      },
      IE = () => {
        if (DE) return DE;
        const xx = `(${VE.toString()})();`,
          Ex = URL.createObjectURL(new Blob([xx], {
            type: "text/javascript"
          }));
        return DE = new Worker(Ex), URL.revokeObjectURL(Ex), DE.onmessage = xx => {
          const Ex = xx.data,
            Hx = XE.get(Ex.timerId);
          if (Hx) return XE.delete(Ex.timerId), void Hx();
          const Kx = qE.get(Ex.timerId);
          Kx && Kx()
        }, DE
      },
      lE = (xx, Ex) => {
        if (gE()) return {
          id: setInterval(xx, Ex)
        };
        const Hx = FE++;
        return qE.set(Hx, (() => {
          xx()
        })), IE().postMessage({
          type: "set-interval",
          timerId: Hx,
          delay: Ex
        }), {
          id: Hx
        }
      },
      yE = xx => {
        gE() ? clearInterval(xx.id) : (Kx("number" === typeof xx.id), qE.delete(xx.id), IE().postMessage({
          type: "clear-interval",
          timerId: xx.id
        }))
      },
      UE = xx => new Promise((Ex => setTimeout(Ex, xx))),
      kE = xx => Array.isArray(xx) ? xx : [xx];
    class ME {
      constructor() {
        this._listeners = new Map
      }
      on(xx, Ex, Hx) {
        this._listeners.has(xx) || this._listeners.set(xx, new Set);
        const Kx = {
          wp: Ex,
          once: Hx?.once ?? !1
        };
        return this._listeners.get(xx).add(Kx), () => {
          this._listeners.get(xx)?.delete(Kx)
        }
      }
      _emit() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        const [Kx, rx] = Ex, vx = this._listeners.get(Kx);
        if (vx)
          for (const ox of vx) {
            try {
              ox.wp(rx)
            } catch (Bx) {
              console.error(Bx)
            }
            ox.once && vx.delete(ox)
          }
      }
    }
    const JE = xx => null !== xx && "object" === typeof xx && Object.getPrototypeOf(xx) === Object.prototype && Object.values(xx).every((xx => "string" === typeof xx))
  },
  41179: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => IH,
      e: () => lH,
      g: () => VH,
      h: () => qH,
      l: () => UH
    });
    var Kx = Hx(41181),
      rx = Hx(41187);
    var vx;
    ! function(xx) {
      xx[xx.FrameCount = 1] = "FrameCount", xx[xx.FileSize = 2] = "FileSize", xx[xx.Toc = 4] = "Toc"
    }(vx || (vx = {}));
    var Bx = Hx(41197),
      ox = Hx(41168);
    class fx {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.bytes = xx, this.view = Ex, this.offset = Hx, this.start = Kx, this.end = rx, this.bufferPos = Kx - Hx
      }
      static tempFromBytes(xx) {
        return new fx(xx, (0, ox.od)(xx), 0, 0, xx.length)
      }
      get length() {
        return this.end - this.start
      }
      get filePos() {
        return this.offset + this.bufferPos
      }
      set filePos(xx) {
        this.bufferPos = xx - this.offset
      }
      get remainingLength() {
        return Math.max(this.end - this.filePos, 0)
      }
      skip(xx) {
        this.bufferPos += xx
      }
      slice(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - xx;
        if (xx < this.start || xx + Ex > this.end) throw new RangeError("Slicing outside of original slice.");
        return new fx(this.bytes, this.view, this.offset, xx, xx + Ex)
      }
    }
    const cx = (xx, Ex) => {
        if (xx.filePos < xx.start || xx.filePos + Ex > xx.end) throw new RangeError(`Tried reading [${xx.filePos}, ${xx.filePos+Ex}), but slice is [${xx.start}, ${xx.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Tx = (xx, Ex) => {
        cx(xx, Ex);
        const Hx = xx.bytes.subarray(xx.bufferPos, xx.bufferPos + Ex);
        return xx.bufferPos += Ex, Hx
      };
    var px, hx;
    ! function(xx) {
      xx[xx.Unsynchronisation = 128] = "Unsynchronisation", xx[xx.ExtendedHeader = 64] = "ExtendedHeader", xx[xx.ExperimentalIndicator = 32] = "ExperimentalIndicator", xx[xx.Footer = 16] = "Footer"
    }(px || (px = {})),
    function(xx) {
      xx[xx.ISO_8859_1 = 0] = "ISO_8859_1", xx[xx.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", xx[xx.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", xx[xx.UTF_8 = 3] = "UTF_8"
    }(hx || (hx = {}));
    var Px = Hx(41175);
    class Zx {
      constructor(xx) {
        this.mutex = new ox.d, this.trackTimestampInfo = new WeakMap, this.output = xx
      }
      onTrackClose(xx) {}
      validateTimestamp(xx, Ex, Hx) {
        let Kx = this.trackTimestampInfo.get(xx);
        if (Kx) {
          if (Hx && (Kx.maxTimestampBeforeLastKeyPacket = Kx.maxTimestamp), null !== Kx.maxTimestampBeforeLastKeyPacket && Ex < Kx.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Ex}s, but largest timestamp is ${Kx.maxTimestampBeforeLastKeyPacket}s.`);
          Kx.maxTimestamp = Math.max(Kx.maxTimestamp, Ex)
        } else {
          if (!Hx) throw new Error("First packet must be a key packet.");
          Kx = {
            maxTimestamp: Ex,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(xx, Kx)
        }
      }
    }
    var jx = Hx(41193),
      Yx = Hx(41184);
    var Sx = Hx(41205),
      dx = Hx(41203);
    class Gx {
      constructor(xx) {
        this.writer = xx, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap
      }
      writeU32(xx) {
        this.helperView.setUint32(0, xx, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeU64(xx) {
        this.helperView.setUint32(0, Math.floor(xx / 2 ** 32), !1), this.helperView.setUint32(4, xx, !1), this.writer.write(this.helper.subarray(0, 8))
      }
      writeAscii(xx) {
        for (let Ex = 0; Ex < xx.length; Ex++) this.helperView.setUint8(Ex % 8, xx.charCodeAt(Ex)), Ex % 8 === 7 && this.writer.write(this.helper);
        xx.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, xx.length % 8))
      }
      writeBox(xx) {
        if (this.offsets.set(xx, this.writer.getPos()), xx.contents && !xx.children) this.writeBoxHeader(xx, xx.size ?? xx.contents.byteLength + 8), this.writer.write(xx.contents);
        else {
          const Ex = this.writer.getPos();
          if (this.writeBoxHeader(xx, 0), xx.contents && this.writer.write(xx.contents), xx.children)
            for (const rx of xx.children) rx && this.writeBox(rx);
          const Hx = this.writer.getPos(),
            Kx = xx.size ?? Hx - Ex;
          this.writer.seek(Ex), this.writeBoxHeader(xx, Kx), this.writer.seek(Hx)
        }
      }
      writeBoxHeader(xx, Ex) {
        this.writeU32(xx.largeSize ? 1 : Ex), this.writeAscii(xx.type), xx.largeSize && this.writeU64(Ex)
      }
      measureBoxHeader(xx) {
        return 8 + (xx.largeSize ? 8 : 0)
      }
      patchBox(xx) {
        const Ex = this.offsets.get(xx);
        (0, ox.K)(void 0 !== Ex);
        const Hx = this.writer.getPos();
        this.writer.seek(Ex), this.writeBox(xx), this.writer.seek(Hx)
      }
      measureBox(xx) {
        if (xx.contents && !xx.children) {
          return this.measureBoxHeader(xx) + xx.contents.byteLength
        } {
          let Ex = this.measureBoxHeader(xx);
          if (xx.contents && (Ex += xx.contents.byteLength), xx.children)
            for (const Hx of xx.children) Hx && (Ex += this.measureBox(Hx));
          return Ex
        }
      }
    }
    const ux = new Uint8Array(8),
      ax = new DataView(ux.buffer),
      Rx = xx => [(xx % 256 + 256) % 256],
      tx = xx => (ax.setUint16(0, xx, !1), [ux[0], ux[1]]),
      Ax = xx => (ax.setInt16(0, xx, !1), [ux[0], ux[1]]),
      bx = xx => (ax.setUint32(0, xx, !1), [ux[1], ux[2], ux[3]]),
      Qx = xx => (ax.setUint32(0, xx, !1), [ux[0], ux[1], ux[2], ux[3]]),
      nx = xx => (ax.setInt32(0, xx, !1), [ux[0], ux[1], ux[2], ux[3]]),
      wx = xx => (ax.setUint32(0, Math.floor(xx / 2 ** 32), !1), ax.setUint32(4, xx, !1), [ux[0], ux[1], ux[2], ux[3], ux[4], ux[5], ux[6], ux[7]]),
      Dx = xx => (ax.setInt32(0, Math.floor(xx / 2 ** 32), !1), ax.setUint32(4, xx, !1), [ux[0], ux[1], ux[2], ux[3], ux[4], ux[5], ux[6], ux[7]]),
      Fx = xx => (ax.setInt16(0, 256 * xx, !1), [ux[0], ux[1]]),
      Xx = xx => (ax.setInt32(0, 65536 * xx, !1), [ux[0], ux[1], ux[2], ux[3]]),
      qx = xx => (ax.setInt32(0, 2 ** 30 * xx, !1), [ux[0], ux[1], ux[2], ux[3]]),
      gx = (xx, Ex) => {
        const Hx = [];
        let Kx = xx;
        do {
          let xx = 127 & Kx;
          Kx >>= 7, Hx.length > 0 && (xx |= 128), Hx.push(xx), void 0 !== Ex && Ex--
        } while (Kx > 0 || Ex);
        return Hx.reverse()
      },
      Vx = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Hx = Array(xx.length).fill(null).map(((Ex, Hx) => xx.charCodeAt(Hx)));
        return Ex && Hx.push(0), Hx
      },
      Ix = xx => [Xx(xx[0]), Xx(xx[1]), qx(xx[2]), Xx(xx[3]), Xx(xx[4]), qx(xx[5]), Xx(xx[6]), Xx(xx[7]), qx(xx[8])],
      lx = (xx, Ex, Hx) => ({
        type: xx,
        contents: Ex && new Uint8Array(Ex.flat(10)),
        children: Hx
      }),
      yx = (xx, Ex, Hx, Kx, rx) => lx(xx, [Rx(Ex), bx(Hx), Kx ?? []], rx),
      Ux = () => lx("styp", [Vx("iso5"), Qx(0), Vx("iso5"), Vx("iso6"), Vx("mp41"), Vx("cmfc"), Vx("dash")]),
      kx = (xx, Ex) => {
        const Hx = Math.max(0, xx.minWrittenTimestamp);
        let Kx = Math.max(0, xx.maxWrittenEndTimestamp - Hx);
        return Number.isFinite(Kx) || (Kx = 0), yx("sidx", 1, 0, [Qx(1), Qx(TH), wx(hH(Hx, TH)), wx(0), tx(0), tx(1), Qx(2147483647 & Ex), Qx(hH(Kx, TH)), Qx(0)])
      },
      Mx = xx => ({
        type: "mdat",
        largeSize: xx
      }),
      Jx = xx => lx("moov", void 0, [ex(xx.creationTime, xx.trackDatas), ...xx.trackDatas.map((Ex => mx(Ex, xx.creationTime))), xx.isFragmented ? FE(xx.trackDatas) : null, LE(xx)]),
      ex = (xx, Ex) => {
        const Hx = Math.max(0, ...Ex.map((xx => Math.max(0, hH(PH(xx), TH) + hH(xx.startTimestampOffset ?? 0, TH))))),
          Kx = Math.max(0, ...Ex.map((xx => xx.track.id))) + 1,
          rx = !(0, ox.Ub)(xx) || !(0, ox.Ub)(Hx),
          vx = rx ? wx : Qx;
        return yx("mvhd", +rx, 0, [vx(xx), vx(xx), Qx(TH), vx(Hx), Xx(1), Fx(1), Array(10).fill(0), Ix(ox.o), Array(24).fill(0), Qx(Kx)])
      },
      mx = (xx, Ex) => {
        const Hx = pH(xx),
          Kx = null !== xx.startTimestampOffset && 0 !== xx.startTimestampOffset;
        return lx("trak", void 0, [Lx(xx, Ex), Kx ? Ox(xx) : null, Wx(xx, Ex), void 0 !== Hx.name ? lx("udta", void 0, [lx("name", [...ox.hd.encode(Hx.name)])]) : null])
      },
      Lx = (xx, Ex) => {
        const Hx = Math.max(0, hH(PH(xx), TH) + hH(xx.startTimestampOffset ?? 0, TH)),
          Kx = !(0, ox.Ub)(Ex) || !(0, ox.Ub)(Hx),
          rx = Kx ? wx : Qx;
        let vx;
        if ("video" === xx.type && xx.track.metadata.transformationMatrix) vx = xx.track.metadata.transformationMatrix;
        else if ("video" === xx.type) {
          const {
            rotation: Ex,
            flip: Hx
          } = xx.track.metadata, Kx = (0, ox.nc)((0, ox.Jc)(Ex ?? 0), (0, ox.Qc)(Hx ? -1 : 1, 1));
          vx = (0, ox.V)(Kx, xx.info.width, xx.info.height)
        } else vx = ox.o;
        let Bx = 2;
        !1 !== xx.track.metadata.disposition?.default && (Bx |= 1);
        const fx = "video" === xx.type ? 0 : "audio" === xx.type ? 1 : "subtitle" === xx.type ? 2 : (0, ox.J)(xx);
        return yx("tkhd", +Kx, Bx, [rx(Ex), rx(Ex), Qx(xx.track.id), Qx(0), rx(Hx), Array(8).fill(0), tx(0), tx(fx), Fx("audio" === xx.type ? 1 : 0), tx(0), Ix(vx), Xx("video" === xx.type ? xx.info.width : 0), Xx("video" === xx.type ? xx.info.height : 0)])
      },
      Ox = xx => {
        const Ex = xx.startTimestampOffset;
        if ((0, ox.K)(null !== Ex), Ex > 0) {
          const Hx = hH(Ex, TH),
            Kx = hH(PH(xx), TH),
            rx = !(0, ox.Ub)(Hx) || !(0, ox.Ub)(Kx),
            vx = rx ? wx : Qx,
            Bx = rx ? Dx : nx;
          return lx("edts", void 0, [yx("elst", rx ? 1 : 0, 0, [Qx(2), vx(Hx), Bx(-1), Xx(1), vx(Kx), Bx(0), Xx(1)])])
        } {
          const Hx = hH(-Ex, xx.timescale),
            Kx = Math.max(0, hH(PH(xx), TH) + hH(Ex, TH)),
            rx = !(0, ox.Mb)(Hx) || !(0, ox.Ub)(Kx),
            vx = rx ? wx : Qx,
            Bx = rx ? Dx : nx;
          return lx("edts", void 0, [yx("elst", rx ? 1 : 0, 0, [Qx(1), vx(Kx), Bx(Hx), Xx(1)])])
        }
      },
      Wx = (xx, Ex) => lx("mdia", void 0, [ix(xx, Ex), Cx(!0, zx[xx.type], Nx[xx.type]), sx(xx)]),
      ix = (xx, Ex) => {
        const Hx = hH(PH(xx), xx.timescale),
          Kx = !(0, ox.Ub)(Ex) || !(0, ox.Ub)(Hx),
          rx = Kx ? wx : Qx;
        return yx("mdhd", +Kx, 0, [rx(Ex), rx(Ex), Qx(xx.timescale), rx(Hx), tx(BH(xx.track.metadata.languageCode ?? ox.C)), tx(0)])
      },
      zx = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      Nx = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      Cx = function(xx, Ex, Hx) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return yx("hdlr", 0, 0, [xx ? Vx("mhlr") : Qx(0), Vx(Ex), Vx(Kx), Qx(0), Qx(0), Vx(Hx, !0)])
      },
      sx = xx => lx("minf", void 0, [xE[xx.type](), EE(), rE(xx)]),
      xE = {
        video: () => yx("vmhd", 0, 1, [tx(0), tx(0), tx(0), tx(0)]),
        audio: () => yx("smhd", 0, 0, [tx(0), tx(0)]),
        subtitle: () => yx("nmhd", 0, 0)
      },
      EE = () => lx("dinf", void 0, [HE()]),
      HE = () => yx("dref", 0, 0, [Qx(1)], [KE()]),
      KE = () => yx("url ", 0, 1),
      rE = xx => {
        const Ex = xx.compositionTimeOffsetTable.length > 1 || xx.compositionTimeOffsetTable.some((xx => 0 !== xx.sampleCompositionTimeOffset));
        return lx("stbl", void 0, [vE(xx), tE(xx), Ex ? wE(xx) : null, Ex ? DE(xx) : null, bE(xx), QE(xx), nE(xx), AE(xx)])
      },
      vE = xx => {
        let Ex;
        if ("video" === xx.type) Ex = BE(xH(xx.track.source._codec, xx.info.decoderConfig.codec), xx);
        else if ("audio" === xx.type) {
          const Hx = HH(xx.track.source._codec, xx.info.decoderConfig.codec, xx.muxer.isQuickTime);
          (0, ox.K)(Hx), Ex = pE(Hx, xx)
        } else "subtitle" === xx.type && (Ex = RE(rH[xx.track.source._codec], xx));
        return (0, ox.K)(Ex), yx("stsd", 0, 0, [Qx(1)], [Ex])
      },
      BE = (xx, Ex) => lx(xx, [Array(6).fill(0), tx(1), tx(0), tx(0), Array(12).fill(0), tx(Ex.info.width), tx(Ex.info.height), Qx(4718592), Qx(4718592), Qx(0), tx(1), Rx(dx.e.length), Vx(dx.e), Array(31 - dx.e.length).fill(0), tx(Ex.info.hasAlphaChannel ? 32 : 24), Ax(65535)], [EH[Ex.track.source._codec]?.(Ex) ?? null, fE(Ex), (0, ox.db)(Ex.info.decoderConfig.colorSpace) ? null : cE(Ex), oE(Ex)]),
      oE = xx => 0 === xx.avgBitrate && 0 === xx.maxBitrate ? null : lx("btrt", [Qx(0), Qx(xx.maxBitrate), Qx(xx.avgBitrate)]),
      fE = xx => xx.info.pixelAspectRatio.num === xx.info.pixelAspectRatio.den ? null : lx("pasp", [Qx(xx.info.pixelAspectRatio.num), Qx(xx.info.pixelAspectRatio.den)]),
      cE = xx => {
        const Ex = xx.info.decoderConfig.colorSpace;
        return lx("colr", [Vx(xx.muxer.isQuickTime ? "nclc" : "nclx"), tx(null != Ex?.primaries ? ox.g[Ex.primaries] : 2), tx(null != Ex?.transfer ? ox.y[Ex.transfer] : 2), tx(null != Ex?.matrix ? ox.r[Ex.matrix] : 2), xx.muxer.isQuickTime ? [] : Rx((Ex?.fullRange ? 1 : 0) << 7)])
      },
      TE = xx => {
        if (!xx.info.decoderConfig) return null;
        const Ex = xx.info.decoderConfig,
          Hx = Ex.codec.split("."),
          Kx = Number(Hx[1]),
          rx = Number(Hx[2]),
          vx = (Number(Hx[3]) << 4) + ((Hx[4] ? Number(Hx[4]) : 1) << 1) + (Hx[8] ? Number(Hx[8]) : Number(Ex.colorSpace?.fullRange ?? 0)),
          Bx = Hx[5] ? Number(Hx[5]) : Ex.colorSpace?.primaries ? ox.g[Ex.colorSpace.primaries] : 1,
          fx = Hx[6] ? Number(Hx[6]) : Ex.colorSpace?.transfer ? ox.y[Ex.colorSpace.transfer] : 1,
          cx = Hx[7] ? Number(Hx[7]) : Ex.colorSpace?.matrix ? ox.r[Ex.colorSpace.matrix] : 1;
        return yx("vpcC", 1, 0, [Rx(Kx), Rx(rx), Rx(vx), Rx(Bx), Rx(fx), Rx(cx), tx(0)])
      },
      pE = (xx, Ex) => {
        let Hx, Kx = 0,
          vx = 16;
        const Bx = rx.i.includes(Ex.track.source._codec);
        if (Bx) {
          const xx = Ex.track.source._codec,
            {
              sampleSize: Hx
            } = (0, rx.P)(xx);
          vx = 8 * Hx, vx > 16 && (Kx = 1)
        }
        if (Ex.muxer.isQuickTime && (Kx = 1), 0 === Kx) Hx = [Array(6).fill(0), tx(1), tx(Kx), tx(0), Qx(0), tx(Ex.info.numberOfChannels), tx(vx), tx(0), tx(0), tx(Ex.info.sampleRate < 65536 ? Ex.info.sampleRate : 0), tx(0)];
        else {
          const xx = Bx ? 0 : -2;
          Hx = [Array(6).fill(0), tx(1), tx(Kx), tx(0), Qx(0), tx(Ex.info.numberOfChannels), tx(Math.min(vx, 16)), Ax(xx), tx(0), tx(Ex.info.sampleRate < 65536 ? Ex.info.sampleRate : 0), tx(0), Bx ? [Qx(1), Qx(vx / 8), Qx(Ex.info.numberOfChannels * vx / 8)] : [Qx(0), Qx(0), Qx(0)], Qx(2)]
        }
        return lx(xx, Hx, [KH(Ex.track.source._codec, Ex.muxer.isQuickTime)?.(Ex) ?? null, oE(Ex)])
      },
      hE = xx => {
        let Ex;
        switch (xx.track.source._codec) {
          case "aac":
            Ex = 64;
            break;
          case "mp3":
            Ex = 107;
            break;
          case "vorbis":
            Ex = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${xx.track.source._codec}`)
        }
        let Hx = [...Rx(Ex), ...Rx(21), ...bx(0), ...Qx(xx.maxBitrate), ...Qx(xx.avgBitrate)];
        if (xx.info.decoderConfig.description) {
          const Ex = (0, ox.rd)(xx.info.decoderConfig.description);
          Hx = [...Hx, ...Rx(5), ...gx(Ex.byteLength), ...Ex]
        }
        return Hx = [...tx(1), ...Rx(0), ...Rx(4), ...gx(Hx.length), ...Hx, ...Rx(6), ...Rx(1), ...Rx(2)], Hx = [...Rx(3), ...gx(Hx.length), ...Hx], yx("esds", 0, 0, Hx)
      },
      PE = xx => lx("wave", void 0, [ZE(xx), jE(xx), lx("\0\0\0\0")]),
      ZE = xx => lx("frma", [Vx(HH(xx.track.source._codec, xx.info.decoderConfig.codec, xx.muxer.isQuickTime))]),
      jE = xx => {
        const {
          littleEndian: Ex
        } = (0, rx.P)(xx.track.source._codec);
        return lx("enda", [tx(+Ex)])
      },
      YE = xx => {
        let Ex = xx.info.numberOfChannels,
          Hx = 3840,
          Kx = xx.info.sampleRate,
          rx = 0,
          vx = 0,
          Bx = new Uint8Array(0);
        const fx = xx.info.decoderConfig?.description;
        if (fx) {
          (0, ox.K)(fx.byteLength >= 18);
          const xx = (0, ox.rd)(fx),
            cx = (0, jx.bb)(xx);
          Ex = cx.outputChannelCount, Hx = cx.preSkip, Kx = cx.inputSampleRate, rx = cx.outputGain, vx = cx.channelMappingFamily, cx.channelMappingTable && (Bx = cx.channelMappingTable)
        }
        return lx("dOps", [Rx(0), Rx(Ex), tx(Hx), Qx(Kx), Ax(rx), Rx(vx), ...Bx])
      },
      SE = xx => {
        const Ex = xx.info.decoderConfig?.description;
        (0, ox.K)(Ex);
        const Hx = (0, ox.rd)(Ex);
        return yx("dfLa", 0, 0, [...Hx.subarray(4)])
      },
      dE = xx => {
        const {
          littleEndian: Ex,
          sampleSize: Hx
        } = (0, rx.P)(xx.track.source._codec);
        return yx("pcmC", 0, 0, [Rx(+Ex), Rx(8 * Hx)])
      },
      GE = xx => {
        (0, ox.K)(xx.info.primingPacket);
        const Ex = (0, jx.Y)(xx.info.primingPacket.data);
        if (!Ex) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Hx = new Uint8Array(3),
          Kx = new Yx.b(Hx);
        return Kx.writeBits(2, Ex.fscod), Kx.writeBits(5, Ex.bsid), Kx.writeBits(3, Ex.bsmod), Kx.writeBits(3, Ex.acmod), Kx.writeBits(1, Ex.lfeon), Kx.writeBits(5, Ex.bitRateCode), Kx.writeBits(5, 0), lx("dac3", [...Hx])
      },
      uE = xx => {
        (0, ox.K)(xx.info.primingPacket);
        const Ex = (0, jx.$)(xx.info.primingPacket.data);
        if (!Ex) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Hx = 16;
        for (const Bx of Ex.substreams) Hx += 23, Bx.numDepSub > 0 ? Hx += 9 : Hx += 1;
        const Kx = Math.ceil(Hx / 8),
          rx = new Uint8Array(Kx),
          vx = new Yx.b(rx);
        vx.writeBits(13, Ex.dataRate), vx.writeBits(3, Ex.substreams.length - 1);
        for (const Bx of Ex.substreams) vx.writeBits(2, Bx.fscod), vx.writeBits(5, Bx.bsid), vx.writeBits(1, 0), vx.writeBits(1, 0), vx.writeBits(3, Bx.bsmod), vx.writeBits(3, Bx.acmod), vx.writeBits(1, Bx.lfeon), vx.writeBits(3, 0), vx.writeBits(4, Bx.numDepSub), Bx.numDepSub > 0 ? vx.writeBits(9, Bx.chanLoc) : vx.writeBits(1, 0);
        return lx("dec3", [...rx])
      },
      aE = xx => {
        (0, ox.K)(xx.info.primingPacket);
        const Ex = (0, jx.Z)(xx.info.primingPacket.data);
        if (!Ex) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return lx("ddts", [...(0, jx.o)(Ex)])
      },
      RE = (xx, Ex) => lx(xx, [Array(6).fill(0), tx(1)], [vH[Ex.track.source._codec](Ex), oE(Ex)]),
      tE = xx => yx("stts", 0, 0, [Qx(xx.timeToSampleTable.length), xx.timeToSampleTable.map((xx => [Qx(xx.sampleCount), Qx(xx.sampleDelta)]))]),
      AE = xx => {
        if (xx.samples.every((xx => "key" === xx.type))) return null;
        const Ex = [...xx.samples.entries()].filter((xx => {
          let [, Ex] = xx;
          return "key" === Ex.type
        }));
        return yx("stss", 0, 0, [Qx(Ex.length), Ex.map((xx => {
          let [Ex] = xx;
          return Qx(Ex + 1)
        }))])
      },
      bE = xx => yx("stsc", 0, 0, [Qx(xx.compactlyCodedChunkTable.length), xx.compactlyCodedChunkTable.map((xx => [Qx(xx.firstChunk), Qx(xx.samplesPerChunk), Qx(1)]))]),
      QE = xx => {
        if ("audio" === xx.type && xx.info.requiresPcmTransformation) {
          const {
            sampleSize: Ex
          } = (0, rx.P)(xx.track.source._codec);
          return yx("stsz", 0, 0, [Qx(Ex * xx.info.numberOfChannels), Qx(xx.samples.reduce(((Ex, Hx) => Ex + hH(Hx.duration, xx.timescale)), 0))])
        }
        return yx("stsz", 0, 0, [Qx(0), Qx(xx.samples.length), xx.samples.map((xx => Qx(xx.size)))])
      },
      nE = xx => xx.finalizedChunks.length > 0 && (0, ox.ec)(xx.finalizedChunks).offset >= 2 ** 32 ? yx("co64", 0, 0, [Qx(xx.finalizedChunks.length), xx.finalizedChunks.map((xx => wx(xx.offset)))]) : yx("stco", 0, 0, [Qx(xx.finalizedChunks.length), xx.finalizedChunks.map((xx => Qx(xx.offset)))]),
      wE = xx => yx("ctts", 1, 0, [Qx(xx.compositionTimeOffsetTable.length), xx.compositionTimeOffsetTable.map((xx => [Qx(xx.sampleCount), nx(xx.sampleCompositionTimeOffset)]))]),
      DE = xx => {
        let Ex = 1 / 0,
          Hx = -1 / 0,
          Kx = 1 / 0,
          rx = -1 / 0;
        (0, ox.K)(xx.compositionTimeOffsetTable.length > 0), (0, ox.K)(xx.samples.length > 0);
        for (let Bx = 0; Bx < xx.compositionTimeOffsetTable.length; Bx++) {
          const Kx = xx.compositionTimeOffsetTable[Bx];
          Ex = Math.min(Ex, Kx.sampleCompositionTimeOffset), Hx = Math.max(Hx, Kx.sampleCompositionTimeOffset)
        }
        for (let Bx = 0; Bx < xx.samples.length; Bx++) {
          const Ex = xx.samples[Bx];
          Kx = Math.min(Kx, hH(Ex.timestamp, xx.timescale)), rx = Math.max(rx, hH(Ex.timestamp + Ex.duration, xx.timescale))
        }
        const vx = Math.max(-Ex, 0);
        return rx >= 2 ** 31 ? null : yx("cslg", 0, 0, [nx(vx), nx(Ex), nx(Hx), nx(Kx), nx(rx)])
      },
      FE = xx => lx("mvex", void 0, xx.map(XE)),
      XE = xx => yx("trex", 0, 0, [Qx(xx.track.id), Qx(1), Qx(0), Qx(0), Qx(0)]),
      qE = (xx, Ex) => lx("moof", void 0, [gE(xx), ...Ex.map(IE)]),
      gE = xx => yx("mfhd", 0, 0, [Qx(xx)]),
      VE = xx => {
        let Ex = 0,
          Hx = 0;
        const Kx = "delta" === xx.type;
        return Hx |= +Kx, Ex |= Kx ? 1 : 2, Ex << 24 | Hx << 16
      },
      IE = xx => lx("traf", void 0, [lE(xx), yE(xx), UE(xx)]),
      lE = xx => {
        (0, ox.K)(xx.currentChunk);
        let Ex = 0;
        Ex |= 8, Ex |= 16, Ex |= 32, Ex |= 131072;
        const Hx = xx.currentChunk.samples[1] ?? xx.currentChunk.samples[0],
          Kx = {
            duration: Hx.timescaleUnitsToNextSample,
            size: Hx.size,
            flags: VE(Hx)
          };
        return yx("tfhd", 0, 131128, [Qx(xx.track.id), Qx(Kx.duration), Qx(Kx.size), Qx(Kx.flags)])
      },
      yE = xx => ((0, ox.K)(xx.currentChunk), yx("tfdt", 1, 0, [wx(hH(xx.currentChunk.startTimestamp, xx.timescale))])),
      UE = xx => {
        (0, ox.K)(xx.currentChunk);
        const Ex = xx.currentChunk.samples.map((xx => xx.timescaleUnitsToNextSample)),
          Hx = xx.currentChunk.samples.map((xx => xx.size)),
          Kx = xx.currentChunk.samples.map(VE),
          rx = xx.currentChunk.samples.map((Ex => hH(Ex.timestamp - Ex.decodeTimestamp, xx.timescale))),
          vx = new Set(Ex),
          Bx = new Set(Hx),
          fx = new Set(Kx),
          cx = new Set(rx),
          Tx = 2 === fx.size && Kx[0] !== Kx[1],
          px = vx.size > 1,
          hx = Bx.size > 1,
          Px = !Tx && fx.size > 1,
          Zx = cx.size > 1 || [...cx].some((xx => 0 !== xx));
        let jx = 0;
        return jx |= 1, jx |= 4 * +Tx, jx |= 256 * +px, jx |= 512 * +hx, jx |= 1024 * +Px, jx |= 2048 * +Zx, yx("trun", 1, jx, [Qx(xx.currentChunk.samples.length), Qx(xx.currentChunk.offset - xx.currentChunk.moofOffset || 0), Tx ? Qx(Kx[0]) : [], xx.currentChunk.samples.map(((xx, vx) => [px ? Qx(Ex[vx]) : [], hx ? Qx(Hx[vx]) : [], Px ? Qx(Kx[vx]) : [], Zx ? nx(rx[vx]) : []]))])
      },
      kE = xx => yx("tfra", 1, 0, [Qx(xx.track.id), Qx(63), Qx(xx.finalizedChunks.length), xx.finalizedChunks.map((Ex => [wx(hH(Ex.samples[0].timestamp, xx.timescale)), wx(Ex.moofOffset), Qx(Ex.trafIndex + 1), Qx(1), Qx(1)]))]),
      ME = () => yx("mfro", 0, 0, [Qx(0)]),
      JE = () => lx("vtte"),
      eE = (xx, Ex, Hx, Kx, rx) => lx("vttc", void 0, [null !== rx ? lx("vsid", [nx(rx)]) : null, null !== Hx ? lx("iden", [...ox.hd.encode(Hx)]) : null, null !== Ex ? lx("ctim", [...ox.hd.encode((0, Sx.g)(Ex))]) : null, null !== Kx ? lx("sttg", [...ox.hd.encode(Kx)]) : null, lx("payl", [...ox.hd.encode(xx)])]),
      mE = xx => lx("vtta", [...ox.hd.encode(xx)]),
      LE = xx => {
        const Ex = [],
          Hx = xx.format._options.metadataFormat ?? "auto",
          Kx = xx.output._metadataTags;
        if ("mdir" === Hx || "auto" === Hx && !xx.isQuickTime) {
          const xx = NE(Kx);
          xx && Ex.push(xx)
        } else if ("mdta" === Hx) {
          const xx = CE(Kx);
          xx && Ex.push(xx)
        } else("udta" === Hx || "auto" === Hx && xx.isQuickTime) && OE(Ex, xx.output._metadataTags);
        return 0 === Ex.length ? null : lx("udta", void 0, Ex)
      },
      OE = (xx, Ex) => {
        for (const {
            key: Hx,
            value: Kx
          }
          of(0, ox.dc)(Ex)) switch (Hx) {
          case "title":
            xx.push(WE("\xa9nam", Kx));
            break;
          case "description":
            xx.push(WE("\xa9des", Kx));
            break;
          case "artist":
            xx.push(WE("\xa9ART", Kx));
            break;
          case "album":
            xx.push(WE("\xa9alb", Kx));
            break;
          case "albumArtist":
            xx.push(WE("albr", Kx));
            break;
          case "genre":
            xx.push(WE("\xa9gen", Kx));
            break;
          case "date":
            xx.push(WE("\xa9day", Kx.toISOString().slice(0, 10)));
            break;
          case "comment":
            xx.push(WE("\xa9cmt", Kx));
            break;
          case "lyrics":
            xx.push(WE("\xa9lyr", Kx));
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
            (0, ox.J)(Hx)
        }
        if (Ex.raw)
          for (const Hx in Ex.raw) {
            const Kx = Ex.raw[Hx];
            null == Kx || 4 !== Hx.length || xx.some((xx => xx.type === Hx)) || ("string" === typeof Kx ? xx.push(WE(Hx, Kx)) : Kx instanceof Uint8Array && xx.push(lx(Hx, Array.from(Kx))))
          }
      },
      WE = (xx, Ex) => {
        const Hx = ox.hd.encode(Ex);
        return lx(xx, [tx(Hx.length), tx(BH("und")), Array.from(Hx)])
      },
      iE = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      zE = (xx, Ex) => {
        const Hx = [];
        for (const {
            key: Kx,
            value: rx
          }
          of(0, ox.dc)(xx)) switch (Kx) {
          case "title":
            Hx.push({
              key: Ex ? "title" : "\xa9nam",
              value: sE(rx)
            });
            break;
          case "description":
            Hx.push({
              key: Ex ? "description" : "\xa9des",
              value: sE(rx)
            });
            break;
          case "artist":
            Hx.push({
              key: Ex ? "artist" : "\xa9ART",
              value: sE(rx)
            });
            break;
          case "album":
            Hx.push({
              key: Ex ? "album" : "\xa9alb",
              value: sE(rx)
            });
            break;
          case "albumArtist":
            Hx.push({
              key: Ex ? "album_artist" : "aART",
              value: sE(rx)
            });
            break;
          case "comment":
            Hx.push({
              key: Ex ? "comment" : "\xa9cmt",
              value: sE(rx)
            });
            break;
          case "genre":
            Hx.push({
              key: Ex ? "genre" : "\xa9gen",
              value: sE(rx)
            });
            break;
          case "beatsPerMinute":
            Ex || Hx.push({
              key: "tmpo",
              value: lx("data", [Qx(21), Qx(0), tx(rx)])
            });
            break;
          case "lyrics":
            Hx.push({
              key: Ex ? "lyrics" : "\xa9lyr",
              value: sE(rx)
            });
            break;
          case "date":
            Hx.push({
              key: Ex ? "date" : "\xa9day",
              value: sE(rx.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const xx of rx) "coverFront" === xx.kind && Hx.push({
              key: "covr",
              value: lx("data", [Qx(iE[xx.mimeType] ?? 0), Qx(0), Array.from(xx.data)])
            });
            break;
          case "trackNumber":
            if (Ex) {
              const Ex = void 0 !== xx.tracksTotal ? `${rx}/${xx.tracksTotal}` : rx.toString();
              Hx.push({
                key: "track",
                value: sE(Ex)
              })
            } else Hx.push({
              key: "trkn",
              value: lx("data", [Qx(0), Qx(0), tx(0), tx(rx), tx(xx.tracksTotal ?? 0), tx(0)])
            });
            break;
          case "discNumber":
            Ex || Hx.push({
              key: "disc",
              value: lx("data", [Qx(0), Qx(0), tx(0), tx(rx), tx(xx.discsTotal ?? 0), tx(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, ox.J)(Kx)
        }
        if (xx.raw)
          for (const Kx in xx.raw) {
            const rx = xx.raw[Kx];
            null == rx || !Ex && 4 !== Kx.length || Hx.some((xx => xx.key === Kx)) || ("string" === typeof rx ? Hx.push({
              key: Kx,
              value: sE(rx)
            }) : rx instanceof Uint8Array ? Hx.push({
              key: Kx,
              value: lx("data", [Qx(0), Qx(0), Array.from(rx)])
            }) : rx instanceof Px.k && Hx.push({
              key: Kx,
              value: lx("data", [Qx(iE[rx.mimeType] ?? 0), Qx(0), Array.from(rx.data)])
            }))
          }
        return Hx
      },
      NE = xx => {
        const Ex = zE(xx, !1);
        return 0 === Ex.length ? null : yx("meta", 0, 0, void 0, [Cx(!1, "mdir", "", "appl"), lx("ilst", void 0, Ex.map((xx => lx(xx.key, void 0, [xx.value]))))])
      },
      CE = xx => {
        const Ex = zE(xx, !0);
        return 0 === Ex.length ? null : lx("meta", void 0, [Cx(!1, "mdta", ""), yx("keys", 0, 0, [Qx(Ex.length)], Ex.map((xx => lx("mdta", [...ox.hd.encode(xx.key)])))), lx("ilst", void 0, Ex.map(((xx, Ex) => {
          const Hx = String.fromCharCode(...Qx(Ex + 1));
          return lx(Hx, void 0, [xx.value])
        })))])
      },
      sE = xx => lx("data", [Qx(1), Qx(0), ...ox.hd.encode(xx)]),
      xH = (xx, Ex) => {
        switch (xx) {
          case "avc":
            return Ex.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Ex
        }
      },
      EH = {
        avc: xx => xx.info.decoderConfig && lx("avcC", [...(0, ox.rd)(xx.info.decoderConfig.description)]),
        hevc: xx => xx.info.decoderConfig && lx("hvcC", [...(0, ox.rd)(xx.info.decoderConfig.description)]),
        vp8: TE,
        vp9: TE,
        av1: xx => lx("av1C", (0, rx.C)(xx.info.decoderConfig.codec)),
        prores: null
      },
      HH = (xx, Ex, Hx) => {
        switch (xx) {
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
            return Ex
        }
        if (Hx) switch (xx) {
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
        } else switch (xx) {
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
      KH = (xx, Ex) => {
        switch (xx) {
          case "aac":
          case "mp3":
          case "vorbis":
            return hE;
          case "opus":
            return YE;
          case "flac":
            return SE;
          case "ac3":
            return GE;
          case "eac3":
            return uE;
          case "dts":
            return aE
        }
        if (Ex) switch (xx) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return PE
        } else switch (xx) {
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
            return dE
        }
        return null
      },
      rH = {
        webvtt: "wvtt"
      },
      vH = {
        webvtt: xx => lx("vttC", [...ox.hd.encode(xx.info.config.description)])
      },
      BH = xx => {
        (0, ox.K)(3 === xx.length);
        let Ex = 0;
        for (let Hx = 0; Hx < 3; Hx++) Ex <<= 5, Ex += xx.charCodeAt(Hx) - 96;
        return Ex
      };
    var oH = Hx(41209),
      fH = Hx(41213);
    const cH = xx => {
        const Ex = xx.filePos,
          Hx = Tx(xx, 9),
          Kx = new Yx.b(Hx);
        if (4095 !== Kx.readBits(12)) return null;
        Kx.skipBits(1);
        if (0 !== Kx.readBits(2)) return null;
        const rx = Kx.readBits(1),
          vx = Kx.readBits(2) + 1,
          Bx = Kx.readBits(4);
        if (15 === Bx) return null;
        Kx.skipBits(1);
        const ox = Kx.readBits(3);
        if (0 === ox) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        Kx.skipBits(1), Kx.skipBits(1), Kx.skipBits(1), Kx.skipBits(1);
        const fx = Kx.readBits(13);
        Kx.skipBits(11);
        const cx = Kx.readBits(2) + 1;
        if (1 !== cx) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let px = null;
        return 1 === rx ? xx.filePos -= 2 : px = Kx.readBits(16), {
          objectType: vx,
          samplingFrequencyIndex: Bx,
          channelConfiguration: ox,
          frameLength: fx,
          numberOfAacFrames: cx,
          crcCheck: px,
          startPos: Ex
        }
      },
      TH = 57600,
      pH = xx => {
        const Ex = {},
          Hx = xx.track;
        return void 0 !== Hx.metadata.name && (Ex.name = Hx.metadata.name), Ex
      },
      hH = function(xx, Ex) {
        const Hx = xx * Ex;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Hx) : Hx
      },
      PH = xx => {
        if (0 === xx.samples.length) return 0;
        let Ex = 1 / 0,
          Hx = -1 / 0;
        for (let Kx = 0; Kx < xx.samples.length; Kx++) {
          const rx = xx.samples[Kx];
          rx.timestamp < Ex && (Ex = rx.timestamp), rx.timestamp + rx.duration > Hx && (Hx = rx.timestamp + rx.duration)
        }
        return Ex === 1 / 0 ? 0 : Hx - Ex
      };
    class ZH extends Zx {
      constructor(xx, Ex) {
        super(xx), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new fH.b, this.auxWriter = new oH.c(this.auxTarget, !1), this.auxBoxWriter = new Gx(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, ox.Bc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Ex, this.formatOptions = {
          ...Ex._options
        }, this.isQuickTime = Ex instanceof lH, this.isCmaf = Ex instanceof IH, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Ex instanceof IH ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const xx = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((xx => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : xx instanceof fH.b)), this.boxWriter = new Gx(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof fH.b && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const xx = await this.output._getInitTarget(),
            Ex = new oH.c(xx, !0);
          Ex.start(), this.initWriter = Ex, this.initBoxWriter = new Gx(Ex)
        }
        const Ex = this.output.tracks.some((xx => xx.isVideoTrack() && "avc" === xx.source._codec));
        {
          const xx = this.initBoxWriter ?? this.boxWriter;
          if ((0, ox.K)(xx), this.formatOptions.onFtyp && xx.writer.startTrackingWrites(), xx.writeBox((xx => {
              const Ex = 512;
              return xx.isQuickTime ? lx("ftyp", [Vx("qt  "), Qx(Ex), Vx("qt  ")]) : xx.fragmented ? xx.cmaf ? lx("ftyp", [Vx("iso5"), Qx(Ex), Vx("iso5"), Vx("iso6"), Vx("mp41"), Vx("cmfc"), Vx("dash")]) : lx("ftyp", [Vx("iso5"), Qx(Ex), Vx("iso5"), Vx("iso6"), Vx("mp41")]) : lx("ftyp", [Vx("isom"), Qx(Ex), Vx("isom"), xx.holdsAvc ? Vx("avc1") : [], Vx("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Ex,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Ex,
              start: Hx
            } = xx.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Ex, Hx)
          }
          this.ftypSize = xx.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Hx of this.output.tracks)
            if (void 0 === Hx.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, ox.K)(this.writer), (0, ox.K)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Mx(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Hx of this.output.tracks) Hx.isVideoTrack() && Hx.metadata.decoderConfig ? this.getVideoTrackData(Hx, Hx.metadata.primingPacket ?? null, {
          decoderConfig: Hx.metadata.decoderConfig
        }) : Hx.isAudioTrack() && Hx.metadata.decoderConfig && this.getAudioTrackData(Hx, Hx.metadata.primingPacket ?? null, {
          decoderConfig: Hx.metadata.decoderConfig
        });
        xx()
      }
      allTracksAreKnown() {
        for (const xx of this.output.tracks)
          if (!xx.source._closed && !this.trackDatas.some((Ex => Ex.track === xx))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const xx = this.trackDatas.map((xx => {
          if ("video" === xx.type) return xx.info.decoderConfig.codec;
          if ("audio" === xx.type) return xx.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [xx.track.source._codec]
        }));
        return (xx => {
          let Ex = (xx.hasVideo ? "video/" : xx.hasAudio ? "audio/" : "application/") + (xx.isQuickTime ? "quicktime" : "mp4");
          xx.codecStrings.length > 0 && (Ex += `; codecs="${[...new Set(xx.codecStrings)].join(", ")}"`);
          return Ex
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((xx => "video" === xx.type)),
          hasAudio: this.trackDatas.some((xx => "audio" === xx.type)),
          codecStrings: xx
        })
      }
      getVideoTrackData(xx, Ex, Hx) {
        const Kx = this.trackDatas.find((Ex => Ex.track === xx));
        if (Kx) return Kx;
        (0, rx.Y)(Hx, xx.source._codec), (0, ox.K)(Hx), (0, ox.K)(Hx.decoderConfig);
        const vx = {
          ...Hx.decoderConfig
        };
        (0, ox.K)(void 0 !== vx.codedWidth), (0, ox.K)(void 0 !== vx.codedHeight);
        let Bx = !1;
        if ("avc" !== xx.source._codec || vx.description) {
          if ("hevc" === xx.source._codec && !vx.description) {
            if (!Ex) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const xx = (0, jx.K)(Ex.data);
            if (!xx) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            vx.description = (0, jx.jb)(xx), Bx = !0
          }
        } else {
          if (!Ex) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const xx = (0, jx.D)(Ex.data);
          if (!xx) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          vx.description = (0, jx.fb)(xx), Bx = !0
        }
        const fx = (0, ox.ib)(1 / (xx.metadata.frameRate ?? TH), 1e6).den,
          cx = vx.displayAspectWidth,
          Tx = vx.displayAspectHeight,
          px = void 0 === cx || void 0 === Tx ? {
            num: 1,
            den: 1
          } : (0, ox.bd)({
            num: cx * vx.codedHeight,
            den: Tx * vx.codedWidth
          }),
          hx = "ap4h" === vx.codec || "ap4x" === vx.codec,
          Px = {
            muxer: this,
            track: xx,
            type: "video",
            info: {
              width: vx.codedWidth,
              height: vx.codedHeight,
              pixelAspectRatio: px,
              decoderConfig: vx,
              requiresAnnexBTransformation: Bx,
              hasAlphaChannel: hx
            },
            timescale: fx,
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
            avgBitrate: xx.source._nominalBitrate ?? xx.metadata.averageBitrate ?? 0,
            maxBitrate: xx.source._nominalBitrate ?? xx.metadata.bitrate ?? 0
          };
        return this.trackDatas.push(Px), this.trackDatas.sort(((xx, Ex) => xx.track.id - Ex.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Px
      }
      getAudioTrackData(xx, Ex, Hx) {
        const vx = this.trackDatas.find((Ex => Ex.track === xx));
        if (vx) return vx;
        (0, rx.T)(Hx, xx.source._codec), (0, ox.K)(Hx), (0, ox.K)(Hx.decoderConfig);
        const Bx = {
          ...Hx.decoderConfig
        };
        let cx = !1;
        if ("aac" === xx.source._codec && !Bx.description) {
          if (!Ex) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const xx = cH(fx.tempFromBytes(Ex.data));
          if (!xx) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Hx = Kx.i[xx.samplingFrequencyIndex],
            rx = Kx.e[xx.channelConfiguration];
          if (void 0 === Hx || void 0 === rx) throw new Error("Invalid ADTS frame header.");
          Bx.description = (0, Kx.l)({
            objectType: xx.objectType,
            outputSampleRate: Hx,
            outputNumberOfChannels: rx
          }), cx = !0
        }
        if (!Ex) {
          if ("ac3" === xx.source._codec || "eac3" === xx.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === xx.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Tx = {
          muxer: this,
          track: xx,
          type: "audio",
          info: {
            numberOfChannels: Hx.decoderConfig.numberOfChannels,
            sampleRate: Hx.decoderConfig.sampleRate,
            decoderConfig: Bx,
            requiresPcmTransformation: !this.isFragmented && rx.i.includes(xx.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: cx,
            primingPacket: Ex
          },
          timescale: Bx.sampleRate,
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
          avgBitrate: xx.source._nominalBitrate ?? xx.metadata.averageBitrate ?? 0,
          maxBitrate: xx.source._nominalBitrate ?? xx.metadata.bitrate ?? 0
        };
        return this.trackDatas.push(Tx), this.trackDatas.sort(((xx, Ex) => xx.track.id - Ex.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Tx
      }
      getSubtitleTrackData(xx, Ex) {
        const Hx = this.trackDatas.find((Ex => Ex.track === xx));
        if (Hx) return Hx;
        (0, rx.X)(Ex), (0, ox.K)(Ex), (0, ox.K)(Ex.config);
        const Kx = {
          muxer: this,
          track: xx,
          type: "subtitle",
          info: {
            config: Ex.config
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
          avgBitrate: xx.source._nominalBitrate ?? xx.metadata.averageBitrate ?? 0,
          maxBitrate: xx.source._nominalBitrate ?? xx.metadata.bitrate ?? 0,
          lastCueEndTimestamp: null,
          cueQueue: [],
          nextSourceId: 0,
          cueToSourceId: new WeakMap
        };
        return this.trackDatas.push(Kx), this.trackDatas.sort(((xx, Ex) => xx.track.id - Ex.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Kx
      }
      async addEncodedVideoPacket(xx, Ex, Hx) {
        const Kx = await this.mutex.acquire();
        try {
          const Kx = this.getVideoTrackData(xx, Ex, Hx);
          let rx = Ex.data;
          if (Kx.info.requiresAnnexBTransformation) {
            const xx = [...(0, jx.R)(rx)].map((xx => rx.subarray(xx.offset, xx.offset + xx.length)));
            if (0 === xx.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            rx = (0, jx.t)(xx, 4)
          }
          this.validateTimestamp(Kx.track, Ex.timestamp, "key" === Ex.type);
          const vx = this.createSampleForTrack(Kx, rx, Ex.timestamp, Ex.duration, Ex.type);
          await this.registerSample(Kx, vx)
        } finally {
          Kx()
        }
      }
      async addEncodedAudioPacket(xx, Ex, Hx) {
        const Kx = await this.mutex.acquire();
        try {
          const Kx = this.getAudioTrackData(xx, Ex, Hx);
          let vx = Ex.data;
          if (Kx.info.requiresAdtsStripping) {
            const xx = cH(fx.tempFromBytes(vx));
            if (!xx) throw new Error("Expected ADTS frame, didn't get one.");
            const Ex = null === xx.crcCheck ? 7 : 9;
            vx = vx.subarray(Ex)
          }
          this.validateTimestamp(Kx.track, Ex.timestamp, "key" === Ex.type);
          let Bx = Ex.timestamp,
            ox = Ex.duration;
          if (Kx.info.requiresPcmTransformation) {
            const xx = (0, rx.P)(Kx.info.decoderConfig.codec).sampleSize * Kx.info.numberOfChannels;
            if (ox = vx.byteLength / xx / Kx.info.sampleRate, null !== Kx.info.expectedNextPcmPacketTimestamp) {
              const xx = Bx - Kx.info.expectedNextPcmPacketTimestamp;
              if (xx < .01) Bx = Kx.info.expectedNextPcmPacketTimestamp;
              else {
                const Ex = await this.padWithSilence(Kx, Kx.info.expectedNextPcmPacketTimestamp, xx);
                Bx = Kx.info.expectedNextPcmPacketTimestamp + Ex
              }
            }
            Kx.info.expectedNextPcmPacketTimestamp = Bx + ox
          }
          const cx = this.createSampleForTrack(Kx, vx, Bx, ox, Ex.type);
          await this.registerSample(Kx, cx)
        } finally {
          Kx()
        }
      }
      async padWithSilence(xx, Ex, Hx) {
        const Kx = hH(Hx, xx.timescale);
        if (Hx = Kx / xx.timescale, Kx > 0) {
          const {
            sampleSize: vx,
            silentValue: Bx
          } = (0, rx.P)(xx.info.decoderConfig.codec), ox = Kx * xx.info.numberOfChannels, fx = new Uint8Array(vx * ox).fill(Bx), cx = this.createSampleForTrack(xx, new Uint8Array(fx.buffer), Ex, Hx, "key");
          await this.registerSample(xx, cx)
        }
        return Hx
      }
      async addSubtitleCue(xx, Ex, Hx) {
        const Kx = await this.mutex.acquire();
        try {
          const Kx = this.getSubtitleTrackData(xx, Hx);
          this.validateTimestamp(Kx.track, Ex.timestamp, !0), "webvtt" === xx.source._codec && (Kx.cueQueue.push(Ex), await this.processWebVTTCues(Kx, Ex.timestamp))
        } finally {
          Kx()
        }
      }
      async processWebVTTCues(xx, Ex) {
        for (; xx.cueQueue.length > 0;) {
          xx.lastCueEndTimestamp ??= Math.min(0, xx.cueQueue[0].timestamp);
          const Hx = new Set([]);
          for (const cx of xx.cueQueue)(0, ox.K)(cx.timestamp <= Ex), (0, ox.K)(xx.lastCueEndTimestamp <= cx.timestamp + cx.duration), Hx.add(Math.max(cx.timestamp, xx.lastCueEndTimestamp)), Hx.add(cx.timestamp + cx.duration);
          const Kx = [...Hx].sort(((xx, Ex) => xx - Ex)),
            rx = Kx[0],
            vx = Kx[1] ?? rx;
          if (Ex < vx) break;
          if (xx.lastCueEndTimestamp < rx) {
            this.auxWriter.seek(0);
            const Ex = JE();
            this.auxBoxWriter.writeBox(Ex);
            const Hx = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              Kx = this.createSampleForTrack(xx, Hx, xx.lastCueEndTimestamp, rx - xx.lastCueEndTimestamp, "key");
            await this.registerSample(xx, Kx), xx.lastCueEndTimestamp = rx
          }
          this.auxWriter.seek(0);
          for (let Ex = 0; Ex < xx.cueQueue.length; Ex++) {
            const Hx = xx.cueQueue[Ex];
            if (Hx.timestamp >= vx) break;
            Sx.i.lastIndex = 0;
            const Kx = Sx.i.test(Hx.text),
              Bx = Hx.timestamp + Hx.duration;
            let ox = xx.cueToSourceId.get(Hx);
            if (void 0 === ox && vx < Bx && (ox = xx.nextSourceId++, xx.cueToSourceId.set(Hx, ox)), Hx.notes) {
              const xx = mE(Hx.notes);
              this.auxBoxWriter.writeBox(xx)
            }
            const fx = eE(Hx.text, Kx ? rx : null, Hx.identifier ?? null, Hx.settings ?? null, ox ?? null);
            this.auxBoxWriter.writeBox(fx), Bx === vx && xx.cueQueue.splice(Ex--, 1)
          }
          const Bx = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            fx = this.createSampleForTrack(xx, Bx, rx, vx - rx, "key");
          await this.registerSample(xx, fx), xx.lastCueEndTimestamp = vx
        }
      }
      createSampleForTrack(xx, Ex, Hx, Kx, rx) {
        return {
          timestamp: Hx,
          decodeTimestamp: Hx,
          duration: Kx,
          data: Ex,
          size: Ex.byteLength,
          type: rx,
          timescaleUnitsToNextSample: hH(Kx, xx.timescale)
        }
      }
      processTimestamps(xx, Ex) {
        if (0 === xx.timestampProcessingQueue.length) return;
        if ("audio" === xx.type && xx.info.requiresPcmTransformation) {
          (0, ox.K)(!this.isFragmented), xx.startTimestampOffset ??= xx.timestampProcessingQueue[0].timestamp;
          let Ex = 0;
          for (let Hx = 0; Hx < xx.timestampProcessingQueue.length; Hx++) {
            const Kx = xx.timestampProcessingQueue[Hx];
            Ex += hH(Kx.duration, xx.timescale)
          }
          if (0 === xx.timeToSampleTable.length) xx.timeToSampleTable.push({
            sampleCount: Ex,
            sampleDelta: 1
          });
          else {
            (0, ox.ec)(xx.timeToSampleTable).sampleCount += Ex
          }
          return void(xx.timestampProcessingQueue.length = 0)
        }
        const Hx = xx.timestampProcessingQueue.map((xx => xx.timestamp)).sort(((xx, Ex) => xx - Ex));
        this.isFragmented ? xx.startTimestampOffset ??= Math.min(Hx[0], 0) : xx.startTimestampOffset ??= Hx[0];
        for (let Kx = 0; Kx < xx.timestampProcessingQueue.length; Kx++) {
          const Ex = xx.timestampProcessingQueue[Kx];
          Ex.decodeTimestamp = Hx[Kx];
          const rx = hH(Ex.timestamp - Ex.decodeTimestamp, xx.timescale),
            vx = hH(Ex.duration, xx.timescale);
          if (null !== xx.lastTimescaleUnits) {
            (0, ox.K)(xx.lastSample);
            const Hx = hH(Ex.decodeTimestamp, xx.timescale, !1),
              Kx = Math.round(Hx - xx.lastTimescaleUnits);
            if ((0, ox.K)(Kx >= 0), xx.lastTimescaleUnits += Kx, xx.lastSample.timescaleUnitsToNextSample = Kx, !this.isFragmented) {
              let Ex = (0, ox.ec)(xx.timeToSampleTable);
              if ((0, ox.K)(Ex), 1 === Ex.sampleCount) {
                Ex.sampleDelta = Kx;
                const Hx = xx.timeToSampleTable[xx.timeToSampleTable.length - 2];
                Hx && Hx.sampleDelta === Kx && (Hx.sampleCount++, xx.timeToSampleTable.pop(), Ex = Hx)
              } else Ex.sampleDelta !== Kx && (Ex.sampleCount--, xx.timeToSampleTable.push(Ex = {
                sampleCount: 1,
                sampleDelta: Kx
              }));
              Ex.sampleDelta === vx ? Ex.sampleCount++ : xx.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: vx
              });
              const Hx = (0, ox.ec)(xx.compositionTimeOffsetTable);
              (0, ox.K)(Hx), Hx.sampleCompositionTimeOffset === rx ? Hx.sampleCount++ : xx.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: rx
              })
            }
          } else xx.lastTimescaleUnits = hH(Ex.decodeTimestamp, xx.timescale, !1), this.isFragmented || (xx.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: vx
          }), xx.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: rx
          }));
          xx.lastSample = Ex
        }
        if (xx.timestampProcessingQueue.length = 0, (0, ox.K)(xx.lastSample), (0, ox.K)(null !== xx.lastTimescaleUnits), void 0 !== Ex && 0 === xx.lastSample.timescaleUnitsToNextSample) {
          (0, ox.K)("key" === Ex.type);
          const Hx = hH(Ex.timestamp, xx.timescale, !1),
            Kx = Math.round(Hx - xx.lastTimescaleUnits);
          xx.lastSample.timescaleUnitsToNextSample = Kx
        }
      }
      async registerSample(xx, Ex) {
        "key" === Ex.type && this.processTimestamps(xx, Ex), xx.timestampProcessingQueue.push(Ex), this.isFragmented ? (xx.sampleQueue.push(Ex), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(xx, Ex) : await this.addSampleToTrack(xx, Ex)
      }
      async addSampleToTrack(xx, Ex) {
        if (!this.isFragmented && (xx.samples.push(Ex), "reserve" === this.fastStart)) {
          const Ex = xx.track.metadata.maximumPacketCount;
          if ((0, ox.K)(void 0 !== Ex), xx.samples.length > Ex) throw new Error(`Track #${xx.track.id} has already reached the maximum packet count (${Ex}). Either add less packets or increase the maximum packet count.`)
        }
        let Hx = !1;
        if (xx.currentChunk) {
          xx.currentChunk.startTimestamp = Math.min(xx.currentChunk.startTimestamp, Ex.timestamp);
          const Kx = Ex.timestamp - xx.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const rx = this.trackDatas.every((Hx => {
              if (xx === Hx) return "key" === Ex.type;
              const Kx = Hx.sampleQueue[0];
              return Kx ? "key" === Kx.type : Hx.closed
            }));
            Kx >= this.minimumFragmentDuration && rx && Ex.timestamp > this.maxWrittenTimestamp && (Hx = !0, await this.finalizeFragment())
          } else Hx = Kx >= .5
        } else Hx = !0;
        Hx && (xx.currentChunk && await this.finalizeCurrentChunk(xx), xx.currentChunk = {
          startTimestamp: Ex.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, ox.K)(xx.currentChunk), xx.currentChunk.samples.push(Ex), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Ex.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Ex.timestamp + Ex.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Ex.timestamp))
      }
      async finalizeCurrentChunk(xx) {
        if ((0, ox.K)(!this.isFragmented), (0, ox.K)(this.writer), !xx.currentChunk) return;
        xx.finalizedChunks.push(xx.currentChunk), this.finalizedChunks.push(xx.currentChunk);
        let Ex = xx.currentChunk.samples.length;
        if ("audio" === xx.type && xx.info.requiresPcmTransformation && (Ex = xx.currentChunk.samples.reduce(((Ex, Hx) => Ex + hH(Hx.duration, xx.timescale)), 0)), 0 !== xx.compactlyCodedChunkTable.length && (0, ox.ec)(xx.compactlyCodedChunkTable).samplesPerChunk === Ex || xx.compactlyCodedChunkTable.push({
            firstChunk: xx.finalizedChunks.length,
            samplesPerChunk: Ex
          }), "in-memory" !== this.fastStart) {
          xx.currentChunk.offset = this.writer.getPos();
          for (const Ex of xx.currentChunk.samples)(0, ox.K)(Ex.data), this.writer.write(Ex.data), Ex.data = null;
          await this.writer.flush()
        } else xx.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, ox.K)(this.isFragmented), xx || this.allTracksAreKnown()) xx: for (;;) {
          let Ex = null,
            Hx = 1 / 0;
          for (const rx of this.trackDatas) {
            if (!xx && 0 === rx.sampleQueue.length && !rx.closed) break xx;
            rx.sampleQueue.length > 0 && rx.sampleQueue[0].timestamp < Hx && (Ex = rx, Hx = rx.sampleQueue[0].timestamp)
          }
          if (!Ex) break;
          const Kx = Ex.sampleQueue.shift();
          await this.addSampleToTrack(Ex, Kx)
        }
      }
      async finalizeFragment() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, ox.K)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const xx = this.initBoxWriter ?? this.boxWriter;
          (0, ox.K)(xx), this.formatOptions.onMoov && xx.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Ex = Jx(this);
          if (xx.writeBox(Ex), this.formatOptions.onMoov) {
            const {
              data: Ex,
              start: Hx
            } = xx.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Ex, Hx)
          }
          if (this.isCmaf) {
            (0, ox.K)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Gx(this.writer);
            const xx = this.boxWriter.measureBox(Ux()),
              Ex = this.boxWriter.measureBox(kx(this, 0));
            this.segmentHeaderSize = xx + Ex, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, ox.K)(this.writer), (0, ox.K)(this.boxWriter);
        const Ex = this.trackDatas.filter((xx => xx.currentChunk));
        if (0 === Ex.length) return void(xx && await this.writer.flush());
        const Hx = this.nextFragmentNumber++,
          Kx = qE(Hx, Ex),
          rx = this.writer.getPos(),
          vx = rx + this.boxWriter.measureBox(Kx);
        let Bx = vx + 8,
          fx = 1 / 0;
        for (let Px = 0; Px < Ex.length; Px++) {
          const xx = Ex[Px];
          (0, ox.K)(xx.currentChunk), (0, ox.K)(null !== xx.startTimestampOffset), xx.currentChunk.offset = Bx, xx.currentChunk.moofOffset = rx, xx.currentChunk.trafIndex = Px, xx.currentChunk.startTimestamp -= xx.startTimestampOffset;
          for (const Ex of xx.currentChunk.samples) Bx += Ex.size, Ex.timestamp -= xx.startTimestampOffset, Ex.decodeTimestamp -= xx.startTimestampOffset;
          fx = Math.min(fx, xx.currentChunk.startTimestamp)
        }
        const cx = Bx - vx,
          Tx = cx >= 2 ** 32;
        if (Tx)
          for (const ox of Ex) ox.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const px = qE(Hx, Ex);
        if (this.boxWriter.writeBox(px), this.formatOptions.onMoof) {
          const {
            data: xx,
            start: Ex
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(xx, Ex, fx)
        }(0, ox.K)(this.writer.getPos() === vx), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const hx = Mx(Tx);
        hx.size = cx, this.boxWriter.writeBox(hx), this.writer.seek(vx + (Tx ? 16 : 8));
        for (const ox of Ex)
          for (const xx of ox.currentChunk.samples) this.writer.write(xx.data), xx.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: xx,
            start: Ex
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(xx, Ex)
        }
        for (const ox of Ex) ox.finalizedChunks.push(ox.currentChunk), this.finalizedChunks.push(ox.currentChunk), ox.currentChunk = null;
        xx && await this.writer.flush()
      }
      async registerSampleFastStartReserve(xx, Ex) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(xx, Ex)) : xx.sampleQueue.push(Ex)
      }
      async createFastStartReserveMdat() {
        (0, ox.K)(this.writer), (0, ox.K)(this.boxWriter), this.ensureOneEnabledTrack();
        const xx = Jx(this),
          Ex = this.boxWriter.measureBox(xx) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, ox.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Ex), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Mx(!0), this.boxWriter.writeBox(this.mdat);
        for (const Hx of this.trackDatas) {
          for (const xx of Hx.sampleQueue) await this.addSampleToTrack(Hx, xx);
          Hx.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, ox.K)("reserve" === this.fastStart);
        let xx = 0;
        for (const Ex of this.trackDatas) {
          const Hx = Ex.track.metadata.maximumPacketCount;
          (0, ox.K)(void 0 !== Hx), xx += 8 * Math.ceil(2 / 3 * Hx), xx += 4 * Hx, xx += 8 * Math.ceil(2 / 3 * Hx), xx += 12 * Math.ceil(2 / 3 * Hx), xx += 4 * Hx, xx += 8 * Hx
        }
        return xx
      }
      async onTrackClose(xx) {
        const Ex = await this.mutex.acquire(),
          Hx = this.trackDatas.find((Ex => Ex.track === xx));
        Hx && (Hx.closed = !0, "subtitle" === Hx.type && "webvtt" === xx.source._codec && await this.processWebVTTCues(Hx, 1 / 0), this.processTimestamps(Hx)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Ex()
      }
      ensureOneEnabledTrack() {
        for (const xx of ["video", "audio", "subtitle"]) {
          const Ex = this.trackDatas.filter((Ex => Ex.type === xx));
          if (0 === Ex.length) continue;
          if (!Ex.some((xx => !1 !== xx.track.metadata.disposition?.default))) {
            const xx = Ex[0];
            xx.track.metadata.disposition = {
              ...xx.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, ox.K)(this.isFragmented);
        const xx = await this.mutex.acquire();
        try {
          for (const xx of this.trackDatas) "subtitle" === xx.type && "webvtt" === xx.track.source._codec && await this.processWebVTTCues(xx, 1 / 0), this.processTimestamps(xx);
          await this.interleaveSamples(!0), await this.finalizeFragment()
        } finally {
          xx()
        }
      }
      async finalize() {
        const xx = await this.mutex.acquire();
        this.allTracksKnown.resolve(), this.ensureOneEnabledTrack(), this.mdat || "reserve" !== this.fastStart || await this.createFastStartReserveMdat();
        for (const Hx of this.trackDatas) Hx.closed = !0, "subtitle" === Hx.type && "webvtt" === Hx.track.source._codec && await this.processWebVTTCues(Hx, 1 / 0), this.processTimestamps(Hx);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Hx of this.trackDatas) {
            await this.finalizeCurrentChunk(Hx);
            const xx = PH(Hx);
            if (xx > 0) {
              let Ex = 0;
              for (const xx of Hx.samples) Ex += xx.size;
              Hx.avgBitrate = Math.round(8 * Ex / xx)
            } else Hx.avgBitrate = 0;
            let Ex = 0,
              Kx = 0,
              rx = 0;
            for (let vx = 0; vx < Hx.samples.length; vx++) {
              const xx = Hx.samples[vx];
              for (Kx += xx.size; xx.decodeTimestamp - Hx.samples[Ex].decodeTimestamp >= 1;) Kx -= Hx.samples[Ex].size, Ex++;
              rx = Math.max(rx, Kx)
            }
            if (Hx.maxBitrate = 8 * rx, null !== Hx.startTimestampOffset)
              for (let vx = 0; vx < Hx.samples.length; vx++) {
                const xx = Hx.samples[vx];
                xx.timestamp -= Hx.startTimestampOffset, xx.decodeTimestamp -= Hx.startTimestampOffset
              }
          }
        if ((0, ox.K)(this.writer), (0, ox.K)(this.boxWriter), "in-memory" === this.fastStart) {
          let xx;
          this.mdat = Mx(!1);
          for (let Hx = 0; Hx < 2; Hx++) {
            const Ex = Jx(this),
              Hx = this.boxWriter.measureBox(Ex);
            xx = this.boxWriter.measureBox(this.mdat);
            let Kx = this.writer.getPos() + Hx + xx;
            for (const rx of this.finalizedChunks) {
              rx.offset = Kx;
              for (const {
                  data: Ex
                }
                of rx.samples)(0, ox.K)(Ex), Kx += Ex.byteLength, xx += Ex.byteLength
            }
            if (Kx < 2 ** 32) break;
            xx >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Ex = Jx(this);
          if (this.boxWriter.writeBox(Ex), this.formatOptions.onMoov) {
            const {
              data: xx,
              start: Ex
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(xx, Ex)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = xx, this.boxWriter.writeBox(this.mdat);
          for (const Hx of this.finalizedChunks)
            for (const xx of Hx.samples)(0, ox.K)(xx.data), this.writer.write(xx.data), xx.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: xx,
              start: Ex
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(xx, Ex)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const xx = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Ux()), this.boxWriter.writeBox(kx(this, xx))
          } else {
            const xx = this.writer.getPos(),
              Hx = (Ex = this.trackDatas, lx("mfra", void 0, [...Ex.map(kE), ME()]));
            this.boxWriter.writeBox(Hx);
            const Kx = this.writer.getPos() - xx;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(Kx)
          }
        else {
          (0, ox.K)(this.mdat);
          const xx = this.boxWriter.offsets.get(this.mdat);
          (0, ox.K)(void 0 !== xx);
          const Ex = this.writer.getPos() - xx;
          if (this.mdat.size = Ex, this.mdat.largeSize = Ex >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: xx,
              start: Ex
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(xx, Ex)
          }
          const Hx = Jx(this);
          if ("reserve" === this.fastStart) {
            (0, ox.K)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Hx);
            const xx = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: xx
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Hx);
          if (this.formatOptions.onMoov) {
            const {
              data: xx,
              start: Ex
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(xx, Ex)
          }
        }
        var Ex;
        xx()
      }
    }
    class jH {
      constructor(xx) {
        this.value = xx
      }
    }
    class YH {
      constructor(xx) {
        this.value = xx
      }
    }
    class SH {
      constructor(xx) {
        this.value = xx
      }
    }
    class dH {
      constructor(xx) {
        this.value = xx
      }
    }
    var GH;
    ! function(xx) {
      xx[xx.EBML = 440786851] = "EBML", xx[xx.EBMLVersion = 17030] = "EBMLVersion", xx[xx.EBMLReadVersion = 17143] = "EBMLReadVersion", xx[xx.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", xx[xx.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", xx[xx.DocType = 17026] = "DocType", xx[xx.DocTypeVersion = 17031] = "DocTypeVersion", xx[xx.DocTypeReadVersion = 17029] = "DocTypeReadVersion", xx[xx.Void = 236] = "Void", xx[xx.Segment = 408125543] = "Segment", xx[xx.SeekHead = 290298740] = "SeekHead", xx[xx.Seek = 19899] = "Seek", xx[xx.SeekID = 21419] = "SeekID", xx[xx.SeekPosition = 21420] = "SeekPosition", xx[xx.Duration = 17545] = "Duration", xx[xx.Info = 357149030] = "Info", xx[xx.TimestampScale = 2807729] = "TimestampScale", xx[xx.MuxingApp = 19840] = "MuxingApp", xx[xx.WritingApp = 22337] = "WritingApp", xx[xx.Tracks = 374648427] = "Tracks", xx[xx.TrackEntry = 174] = "TrackEntry", xx[xx.TrackNumber = 215] = "TrackNumber", xx[xx.TrackUID = 29637] = "TrackUID", xx[xx.TrackType = 131] = "TrackType", xx[xx.FlagEnabled = 185] = "FlagEnabled", xx[xx.FlagDefault = 136] = "FlagDefault", xx[xx.FlagForced = 21930] = "FlagForced", xx[xx.FlagOriginal = 21934] = "FlagOriginal", xx[xx.FlagHearingImpaired = 21931] = "FlagHearingImpaired", xx[xx.FlagVisualImpaired = 21932] = "FlagVisualImpaired", xx[xx.FlagCommentary = 21935] = "FlagCommentary", xx[xx.FlagLacing = 156] = "FlagLacing", xx[xx.Name = 21358] = "Name", xx[xx.Language = 2274716] = "Language", xx[xx.LanguageBCP47 = 2274717] = "LanguageBCP47", xx[xx.CodecID = 134] = "CodecID", xx[xx.CodecPrivate = 25506] = "CodecPrivate", xx[xx.CodecDelay = 22186] = "CodecDelay", xx[xx.SeekPreRoll = 22203] = "SeekPreRoll", xx[xx.DefaultDuration = 2352003] = "DefaultDuration", xx[xx.Video = 224] = "Video", xx[xx.PixelWidth = 176] = "PixelWidth", xx[xx.PixelHeight = 186] = "PixelHeight", xx[xx.DisplayWidth = 21680] = "DisplayWidth", xx[xx.DisplayHeight = 21690] = "DisplayHeight", xx[xx.DisplayUnit = 21682] = "DisplayUnit", xx[xx.AlphaMode = 21440] = "AlphaMode", xx[xx.Audio = 225] = "Audio", xx[xx.SamplingFrequency = 181] = "SamplingFrequency", xx[xx.Channels = 159] = "Channels", xx[xx.BitDepth = 25188] = "BitDepth", xx[xx.SimpleBlock = 163] = "SimpleBlock", xx[xx.BlockGroup = 160] = "BlockGroup", xx[xx.Block = 161] = "Block", xx[xx.BlockAdditions = 30113] = "BlockAdditions", xx[xx.BlockMore = 166] = "BlockMore", xx[xx.BlockAdditional = 165] = "BlockAdditional", xx[xx.BlockAddID = 238] = "BlockAddID", xx[xx.BlockDuration = 155] = "BlockDuration", xx[xx.ReferenceBlock = 251] = "ReferenceBlock", xx[xx.Cluster = 524531317] = "Cluster", xx[xx.Timestamp = 231] = "Timestamp", xx[xx.Cues = 475249515] = "Cues", xx[xx.CuePoint = 187] = "CuePoint", xx[xx.CueTime = 179] = "CueTime", xx[xx.CueTrackPositions = 183] = "CueTrackPositions", xx[xx.CueTrack = 247] = "CueTrack", xx[xx.CueClusterPosition = 241] = "CueClusterPosition", xx[xx.Colour = 21936] = "Colour", xx[xx.MatrixCoefficients = 21937] = "MatrixCoefficients", xx[xx.TransferCharacteristics = 21946] = "TransferCharacteristics", xx[xx.Primaries = 21947] = "Primaries", xx[xx.Range = 21945] = "Range", xx[xx.Projection = 30320] = "Projection", xx[xx.ProjectionType = 30321] = "ProjectionType", xx[xx.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", xx[xx.ProjectionPosePitch = 30324] = "ProjectionPosePitch", xx[xx.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", xx[xx.Attachments = 423732329] = "Attachments", xx[xx.AttachedFile = 24999] = "AttachedFile", xx[xx.FileDescription = 18046] = "FileDescription", xx[xx.FileName = 18030] = "FileName", xx[xx.FileMediaType = 18016] = "FileMediaType", xx[xx.FileData = 18012] = "FileData", xx[xx.FileUID = 18094] = "FileUID", xx[xx.Chapters = 272869232] = "Chapters", xx[xx.Tags = 307544935] = "Tags", xx[xx.Tag = 29555] = "Tag", xx[xx.Targets = 25536] = "Targets", xx[xx.TargetTypeValue = 26826] = "TargetTypeValue", xx[xx.TargetType = 25546] = "TargetType", xx[xx.TagTrackUID = 25541] = "TagTrackUID", xx[xx.TagEditionUID = 25545] = "TagEditionUID", xx[xx.TagChapterUID = 25540] = "TagChapterUID", xx[xx.TagAttachmentUID = 25542] = "TagAttachmentUID", xx[xx.SimpleTag = 26568] = "SimpleTag", xx[xx.TagName = 17827] = "TagName", xx[xx.TagLanguage = 17530] = "TagLanguage", xx[xx.TagString = 17543] = "TagString", xx[xx.TagBinary = 17541] = "TagBinary", xx[xx.ContentEncodings = 28032] = "ContentEncodings", xx[xx.ContentEncoding = 25152] = "ContentEncoding", xx[xx.ContentEncodingOrder = 20529] = "ContentEncodingOrder", xx[xx.ContentEncodingScope = 20530] = "ContentEncodingScope", xx[xx.ContentCompression = 20532] = "ContentCompression", xx[xx.ContentCompAlgo = 16980] = "ContentCompAlgo", xx[xx.ContentCompSettings = 16981] = "ContentCompSettings", xx[xx.ContentEncryption = 20533] = "ContentEncryption"
    }(GH || (GH = {}));
    GH.EBML, GH.Segment, GH.SeekHead, GH.Info, GH.Cluster, GH.Tracks, GH.Cues, GH.Attachments, GH.Chapters, GH.Tags;
    const uH = xx => xx < 256 ? 1 : xx < 65536 ? 2 : xx < 1 << 24 ? 3 : xx < 2 ** 32 ? 4 : xx < 2 ** 40 ? 5 : 6,
      aH = xx => xx < 256n ? 1 : xx < 65536n ? 2 : xx < 1n << 24n ? 3 : xx < 1n << 32n ? 4 : xx < 1n << 40n ? 5 : xx < 1n << 48n ? 6 : xx < 1n << 56n ? 7 : 8,
      RH = xx => xx >= -64 && xx < 64 ? 1 : xx >= -8192 && xx < 8192 ? 2 : xx >= -1048576 && xx < 1 << 20 ? 3 : xx >= -(1 << 27) && xx < 1 << 27 ? 4 : xx >= -(2 ** 34) && xx < 2 ** 34 ? 5 : 6;
    class tH {
      constructor(xx) {
        this.writer = xx, this.helper = new Uint8Array(8), this.helperView = new DataView(this.helper.buffer), this.offsets = new WeakMap, this.dataOffsets = new WeakMap
      }
      writeByte(xx) {
        this.helperView.setUint8(0, xx), this.writer.write(this.helper.subarray(0, 1))
      }
      writeFloat32(xx) {
        this.helperView.setFloat32(0, xx, !1), this.writer.write(this.helper.subarray(0, 4))
      }
      writeFloat64(xx) {
        this.helperView.setFloat64(0, xx, !1), this.writer.write(this.helper)
      }
      writeUnsignedInt(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uH(xx),
          Hx = 0;
        switch (Ex) {
          case 6:
            this.helperView.setUint8(Hx++, xx / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Hx++, xx / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Hx++, xx >> 24);
          case 3:
            this.helperView.setUint8(Hx++, xx >> 16);
          case 2:
            this.helperView.setUint8(Hx++, xx >> 8);
          case 1:
            this.helperView.setUint8(Hx++, xx);
            break;
          default:
            throw new Error("Bad unsigned int size " + Ex)
        }
        this.writer.write(this.helper.subarray(0, Hx))
      }
      writeUnsignedBigInt(xx) {
        let Ex = 0;
        for (let Hx = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aH(xx)) - 1; Hx >= 0; Hx--) this.helperView.setUint8(Ex++, Number(xx >> BigInt(8 * Hx) & 0xffn));
        this.writer.write(this.helper.subarray(0, Ex))
      }
      writeSignedInt(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RH(xx);
        xx < 0 && (xx += 2 ** (8 * Ex)), this.writeUnsignedInt(xx, Ex)
      }
      writeVarInt(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (xx => {
            if (xx < 127) return 1;
            if (xx < 16383) return 2;
            if (xx < 2097151) return 3;
            if (xx < 268435455) return 4;
            if (xx < 2 ** 35 - 1) return 5;
            if (xx < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + xx)
          })(xx),
          Hx = 0;
        switch (Ex) {
          case 1:
            this.helperView.setUint8(Hx++, 128 | xx);
            break;
          case 2:
            this.helperView.setUint8(Hx++, 64 | xx >> 8), this.helperView.setUint8(Hx++, xx);
            break;
          case 3:
            this.helperView.setUint8(Hx++, 32 | xx >> 16), this.helperView.setUint8(Hx++, xx >> 8), this.helperView.setUint8(Hx++, xx);
            break;
          case 4:
            this.helperView.setUint8(Hx++, 16 | xx >> 24), this.helperView.setUint8(Hx++, xx >> 16), this.helperView.setUint8(Hx++, xx >> 8), this.helperView.setUint8(Hx++, xx);
            break;
          case 5:
            this.helperView.setUint8(Hx++, 8 | xx / 2 ** 32 & 7), this.helperView.setUint8(Hx++, xx >> 24), this.helperView.setUint8(Hx++, xx >> 16), this.helperView.setUint8(Hx++, xx >> 8), this.helperView.setUint8(Hx++, xx);
            break;
          case 6:
            this.helperView.setUint8(Hx++, 4 | xx / 2 ** 40 & 3), this.helperView.setUint8(Hx++, xx / 2 ** 32 | 0), this.helperView.setUint8(Hx++, xx >> 24), this.helperView.setUint8(Hx++, xx >> 16), this.helperView.setUint8(Hx++, xx >> 8), this.helperView.setUint8(Hx++, xx);
            break;
          default:
            throw new Error("Bad EBML varint size " + Ex)
        }
        this.writer.write(this.helper.subarray(0, Hx))
      }
      writeAsciiString(xx) {
        this.writer.write(new Uint8Array(xx.split("").map((xx => xx.charCodeAt(0)))))
      }
      writeEBML(xx) {
        if (null !== xx)
          if (xx instanceof Uint8Array) this.writer.write(xx);
          else if (Array.isArray(xx))
          for (const Ex of xx) this.writeEBML(Ex);
        else if (this.offsets.set(xx, this.writer.getPos()), this.writeUnsignedInt(xx.id), Array.isArray(xx.data)) {
          const Ex = this.writer.getPos(),
            Hx = -1 === xx.size ? 1 : xx.size ?? 4; - 1 === xx.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Hx);
          const Kx = this.writer.getPos();
          if (this.dataOffsets.set(xx, Kx), this.writeEBML(xx.data), -1 !== xx.size) {
            const xx = this.writer.getPos() - Kx,
              rx = this.writer.getPos();
            this.writer.seek(Ex), this.writeVarInt(xx, Hx), this.writer.seek(rx)
          }
        } else if ("number" === typeof xx.data) {
          const Ex = xx.size ?? uH(xx.data);
          this.writeVarInt(Ex), this.writeUnsignedInt(xx.data, Ex)
        } else if ("bigint" === typeof xx.data) {
          const Ex = xx.size ?? aH(xx.data);
          this.writeVarInt(Ex), this.writeUnsignedBigInt(xx.data, Ex)
        } else if ("string" === typeof xx.data) this.writeVarInt(xx.data.length), this.writeAsciiString(xx.data);
        else if (xx.data instanceof Uint8Array) this.writeVarInt(xx.data.byteLength, xx.size), this.writer.write(xx.data);
        else if (xx.data instanceof jH) this.writeVarInt(4), this.writeFloat32(xx.data.value);
        else if (xx.data instanceof YH) this.writeVarInt(8), this.writeFloat64(xx.data.value);
        else if (xx.data instanceof SH) {
          const Ex = xx.size ?? RH(xx.data.value);
          this.writeVarInt(Ex), this.writeSignedInt(xx.data.value, Ex)
        } else if (xx.data instanceof dH) {
          const Ex = ox.hd.encode(xx.data.value);
          this.writeVarInt(Ex.length), this.writer.write(Ex)
        } else(0, ox.J)(xx.data)
      }
    }
    const AH = {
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
    const bH = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class QH extends Zx {
      constructor(xx, Ex) {
        super(xx), this.trackDatas = [], this.allTracksKnown = (0, ox.Bc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Ex
      }
      async start() {
        const xx = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new tH(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Ex of this.output.tracks) Ex.isVideoTrack() && Ex.metadata.decoderConfig ? this.getVideoTrackData(Ex, Ex.metadata.primingPacket ?? null, {
          decoderConfig: Ex.metadata.decoderConfig
        }) : Ex.isAudioTrack() && Ex.metadata.decoderConfig && this.getAudioTrackData(Ex, Ex.metadata.primingPacket ?? null, {
          decoderConfig: Ex.metadata.decoderConfig
        });
        xx()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const xx = {
          id: GH.EBML,
          data: [{
            id: GH.EBMLVersion,
            data: 1
          }, {
            id: GH.EBMLReadVersion,
            data: 1
          }, {
            id: GH.EBMLMaxIDLength,
            data: 4
          }, {
            id: GH.EBMLMaxSizeLength,
            data: 8
          }, {
            id: GH.DocType,
            data: this.format instanceof UH ? "webm" : "matroska"
          }, {
            id: GH.DocTypeVersion,
            data: 4
          }, {
            id: GH.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(xx), this.format._options.onEbmlHeader) {
          const {
            data: xx,
            start: Ex
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(xx, Ex)
        }
      }
      maybeCreateSeekHead(xx) {
        if (this.format._options.appendOnly) return;
        const Ex = new Uint8Array([28, 83, 187, 107]),
          Hx = new Uint8Array([21, 73, 169, 102]),
          Kx = new Uint8Array([22, 84, 174, 107]),
          rx = new Uint8Array([25, 65, 164, 105]),
          vx = new Uint8Array([18, 84, 195, 103]),
          Bx = {
            id: GH.SeekHead,
            data: [{
              id: GH.Seek,
              data: [{
                id: GH.SeekID,
                data: Hx
              }, {
                id: GH.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: GH.Seek,
              data: [{
                id: GH.SeekID,
                data: Kx
              }, {
                id: GH.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: GH.Seek,
              data: [{
                id: GH.SeekID,
                data: rx
              }, {
                id: GH.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: GH.Seek,
              data: [{
                id: GH.SeekID,
                data: vx
              }, {
                id: GH.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: GH.Seek,
              data: [{
                id: GH.SeekID,
                data: Ex
              }, {
                id: GH.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = Bx
      }
      createSegmentInfo() {
        const xx = {
          id: GH.Duration,
          data: new YH(0)
        };
        this.segmentDuration = xx;
        const Ex = {
          id: GH.Info,
          data: [{
            id: GH.TimestampScale,
            data: 1e6
          }, {
            id: GH.MuxingApp,
            data: dx.e
          }, {
            id: GH.WritingApp,
            data: dx.e
          }, this.format._options.appendOnly ? null : xx]
        };
        this.segmentInfo = Ex
      }
      createTracks() {
        const xx = {
          id: GH.Tracks,
          data: []
        };
        this.tracksElement = xx;
        for (const Ex of this.trackDatas) {
          let Hx = AH[Ex.track.source._codec];
          (0, ox.K)(Hx), "audio" === Ex.type && "dts" === Ex.track.source._codec && ("dtse" === Ex.info.decoderConfig.codec ? Hx = "A_DTS/EXPRESS" : "dtsl" === Ex.info.decoderConfig.codec && (Hx = "A_DTS/LOSSLESS"));
          let Kx = 0;
          if ("audio" === Ex.type && "opus" === Ex.track.source._codec) {
            Kx = 8e7;
            const xx = Ex.info.decoderConfig.description;
            if (xx) {
              const Ex = (0, ox.rd)(xx),
                Hx = (0, jx.bb)(Ex);
              Kx = Math.round(Hx.preSkip / rx.f * 1e9)
            }
          }
          xx.data.push({
            id: GH.TrackEntry,
            data: [{
              id: GH.TrackNumber,
              data: Ex.track.id
            }, {
              id: GH.TrackUID,
              data: Ex.track.id
            }, {
              id: GH.TrackType,
              data: bH[Ex.type]
            }, !1 === Ex.track.metadata.disposition?.default ? {
              id: GH.FlagDefault,
              data: 0
            } : null, Ex.track.metadata.disposition?.forced ? {
              id: GH.FlagForced,
              data: 1
            } : null, Ex.track.metadata.disposition?.hearingImpaired ? {
              id: GH.FlagHearingImpaired,
              data: 1
            } : null, Ex.track.metadata.disposition?.visuallyImpaired ? {
              id: GH.FlagVisualImpaired,
              data: 1
            } : null, Ex.track.metadata.disposition?.original ? {
              id: GH.FlagOriginal,
              data: 1
            } : null, Ex.track.metadata.disposition?.commentary ? {
              id: GH.FlagCommentary,
              data: 1
            } : null, {
              id: GH.FlagLacing,
              data: 0
            }, {
              id: GH.Language,
              data: Ex.track.metadata.languageCode ?? ox.C
            }, {
              id: GH.CodecID,
              data: Hx
            }, Ex.codecPrivate ? {
              id: GH.CodecPrivate,
              data: (0, ox.rd)(Ex.codecPrivate)
            } : null, Kx > 0 ? {
              id: GH.SeekPreRoll,
              data: Kx
            } : null, void 0 !== Ex.track.metadata.name ? {
              id: GH.Name,
              data: new dH(Ex.track.metadata.name)
            } : null, "video" === Ex.type ? this.videoSpecificTrackInfo(Ex) : null, "audio" === Ex.type ? this.audioSpecificTrackInfo(Ex) : null, "subtitle" === Ex.type ? this.subtitleSpecificTrackInfo(Ex) : null]
          })
        }
      }
      videoSpecificTrackInfo(xx) {
        const {
          frameRate: Ex,
          transformationMatrix: Hx
        } = xx.track.metadata, Kx = [Ex ? {
          id: GH.DefaultDuration,
          data: 1e9 / Ex
        } : null];
        let rx, vx, Bx;
        if (Hx) {
          rx = (0, ox.jb)(Hx);
          const xx = (0, ox.nc)((0, ox.Jc)(-rx), Hx);
          vx = Math.sign(xx[0]), Bx = Math.sign(xx[4]), -1 === Bx && (Bx = 1, vx = -vx, rx = (0, ox.qc)(rx + 180))
        } else rx = xx.track.metadata.rotation ?? 0, vx = xx.track.metadata.flip ? -1 : 1, Bx = 1;
        const fx = rx ? (0, ox.qc)(-1 === vx ? rx : -rx) : 0,
          cx = Math.round(Math.acos(vx) * ox.t),
          Tx = Math.round(Math.acos(Bx) * ox.t),
          px = !!xx.info.aspectRatio && xx.info.aspectRatio.num * xx.info.height !== xx.info.aspectRatio.den * xx.info.width,
          hx = xx.info.decoderConfig.colorSpace,
          Px = {
            id: GH.Video,
            data: [{
              id: GH.PixelWidth,
              data: xx.info.width
            }, {
              id: GH.PixelHeight,
              data: xx.info.height
            }, px ? {
              id: GH.DisplayWidth,
              data: xx.info.aspectRatio.num
            } : null, px ? {
              id: GH.DisplayHeight,
              data: xx.info.aspectRatio.den
            } : null, px ? {
              id: GH.DisplayUnit,
              data: 3
            } : null, xx.info.alphaMode ? {
              id: GH.AlphaMode,
              data: 1
            } : null, (0, ox.db)(hx) ? null : {
              id: GH.Colour,
              data: [{
                id: GH.MatrixCoefficients,
                data: null != hx?.matrix ? ox.r[hx.matrix] : 2
              }, {
                id: GH.TransferCharacteristics,
                data: null != hx?.transfer ? ox.y[hx.transfer] : 2
              }, {
                id: GH.Primaries,
                data: null != hx?.primaries ? ox.g[hx.primaries] : 2
              }, {
                id: GH.Range,
                data: null != hx?.fullRange ? hx.fullRange ? 2 : 1 : 0
              }]
            }, fx || cx || Tx ? {
              id: GH.Projection,
              data: [{
                id: GH.ProjectionType,
                data: 0
              }, cx ? {
                id: GH.ProjectionPoseYaw,
                data: new jH(cx)
              } : null, Tx ? {
                id: GH.ProjectionPosePitch,
                data: new jH(Tx)
              } : null, fx ? {
                id: GH.ProjectionPoseRoll,
                data: new jH((fx + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return Kx.push(Px), Kx
      }
      audioSpecificTrackInfo(xx) {
        const Ex = rx.i.includes(xx.track.source._codec) ? (0, rx.P)(xx.track.source._codec) : null;
        return [{
          id: GH.Audio,
          data: [{
            id: GH.SamplingFrequency,
            data: new jH(xx.info.sampleRate)
          }, {
            id: GH.Channels,
            data: xx.info.numberOfChannels
          }, Ex ? {
            id: GH.BitDepth,
            data: 8 * Ex.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(xx) {
        return []
      }
      maybeCreateTags() {
        const xx = [],
          Ex = (Ex, Hx) => {
            xx.push({
              id: GH.SimpleTag,
              data: [{
                id: GH.TagName,
                data: new dH(Ex)
              }, "string" === typeof Hx ? {
                id: GH.TagString,
                data: new dH(Hx)
              } : {
                id: GH.TagBinary,
                data: Hx
              }]
            })
          },
          Hx = this.output._metadataTags,
          Kx = new Set;
        for (const {
            key: rx,
            value: vx
          }
          of(0, ox.dc)(Hx)) switch (rx) {
          case "title":
            Ex("TITLE", vx), Kx.add("TITLE");
            break;
          case "description":
            Ex("DESCRIPTION", vx), Kx.add("DESCRIPTION");
            break;
          case "artist":
            Ex("ARTIST", vx), Kx.add("ARTIST");
            break;
          case "album":
            Ex("ALBUM", vx), Kx.add("ALBUM");
            break;
          case "albumArtist":
            Ex("ALBUM_ARTIST", vx), Kx.add("ALBUM_ARTIST");
            break;
          case "genre":
            Ex("GENRE", vx), Kx.add("GENRE");
            break;
          case "beatsPerMinute":
            Ex("BPM", vx.toString()), Kx.add("BPM");
            break;
          case "comment":
            Ex("COMMENT", vx), Kx.add("COMMENT");
            break;
          case "lyrics":
            Ex("LYRICS", vx), Kx.add("LYRICS");
            break;
          case "date":
            Ex("DATE", vx.toISOString().slice(0, 10)), Kx.add("DATE");
            break;
          case "trackNumber":
            Ex("PART_NUMBER", void 0 !== Hx.tracksTotal ? `${vx}/${Hx.tracksTotal}` : vx.toString()), Kx.add("PART_NUMBER");
            break;
          case "discNumber":
            Ex("DISC", void 0 !== Hx.discsTotal ? `${vx}/${Hx.discsTotal}` : vx.toString()), Kx.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, ox.J)(rx)
        }
        if (Hx.raw)
          for (const rx in Hx.raw) {
            const xx = Hx.raw[rx];
            null == xx || Kx.has(rx) || ("string" === typeof xx || xx instanceof Uint8Array) && Ex(rx, xx)
          }
        0 !== xx.length && (this.tagsElement = {
          id: GH.Tags,
          data: [{
            id: GH.Tag,
            data: [{
              id: GH.Targets,
              data: [{
                id: GH.TargetTypeValue,
                data: 50
              }, {
                id: GH.TargetType,
                data: "MOVIE"
              }]
            }, ...xx]
          }]
        })
      }
      maybeCreateAttachments() {
        const xx = this.output._metadataTags,
          Ex = [],
          Hx = new Set,
          Kx = xx.images ?? [];
        for (const rx of Kx) {
          let xx, Kx = rx.name;
          if (void 0 === Kx) {
            Kx = ("coverFront" === rx.kind ? "cover" : "coverBack" === rx.kind ? "back" : "image") + ((0, ox.wb)(rx.mimeType) ?? "")
          }
          for (;;) {
            xx = 0n;
            for (let Ex = 0; Ex < 8; Ex++) xx <<= 8n, xx |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== xx && !Hx.has(xx)) break
          }
          Hx.add(xx), Ex.push({
            id: GH.AttachedFile,
            data: [void 0 !== rx.description ? {
              id: GH.FileDescription,
              data: new dH(rx.description)
            } : null, {
              id: GH.FileName,
              data: new dH(Kx)
            }, {
              id: GH.FileMediaType,
              data: rx.mimeType
            }, {
              id: GH.FileData,
              data: rx.data
            }, {
              id: GH.FileUID,
              data: xx
            }]
          })
        }
        for (const [rx, vx] of Object.entries(xx.raw ?? {})) {
          if (!(vx instanceof Px.d)) continue;
          /^\d+$/.test(rx) && (Kx.find((xx => xx.mimeType === vx.mimeType && (0, ox.sd)(xx.data, vx.data))) || Ex.push({
            id: GH.AttachedFile,
            data: [void 0 !== vx.description ? {
              id: GH.FileDescription,
              data: new dH(vx.description)
            } : null, {
              id: GH.FileName,
              data: new dH(vx.name ?? "")
            }, {
              id: GH.FileMediaType,
              data: vx.mimeType ?? ""
            }, {
              id: GH.FileData,
              data: vx.data
            }, {
              id: GH.FileUID,
              data: BigInt(rx)
            }]
          }))
        }
        0 !== Ex.length && (this.attachmentsElement = {
          id: GH.Attachments,
          data: Ex
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const xx = {
          id: GH.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = xx, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(xx), this.format._options.onSegmentHeader) {
          const {
            data: xx,
            start: Ex
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(xx, Ex)
        }
      }
      createCues() {
        this.cues = {
          id: GH.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, ox.K)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const xx of this.output.tracks)
          if (!xx.source._closed && !this.trackDatas.some((Ex => Ex.track === xx))) return !1;
        return !0
      }
      async getMimeType() {
        await this.allTracksKnown.promise;
        const xx = this.trackDatas.map((xx => {
          if ("video" === xx.type) return xx.info.decoderConfig.codec;
          if ("audio" === xx.type) return xx.info.decoderConfig.codec;
          return {
            webvtt: "wvtt"
          } [xx.track.source._codec]
        }));
        return (xx => {
          let Ex = (xx.hasVideo ? "video/" : xx.hasAudio ? "audio/" : "application/") + (xx.isWebM ? "webm" : "x-matroska");
          xx.codecStrings.length > 0 && (Ex += `; codecs="${[...new Set(xx.codecStrings.filter(Boolean))].join(", ")}"`);
          return Ex
        })({
          isWebM: this.format instanceof UH,
          hasVideo: this.trackDatas.some((xx => "video" === xx.type)),
          hasAudio: this.trackDatas.some((xx => "audio" === xx.type)),
          codecStrings: xx
        })
      }
      getVideoTrackData(xx, Ex, Hx) {
        const Kx = this.trackDatas.find((Ex => Ex.track === xx));
        if (Kx) return Kx;
        (0, rx.Y)(Hx, xx.source._codec), (0, ox.K)(Hx), (0, ox.K)(Hx.decoderConfig), (0, ox.K)(void 0 !== Hx.decoderConfig.codedWidth), (0, ox.K)(void 0 !== Hx.decoderConfig.codedHeight);
        const vx = Hx.decoderConfig.displayAspectWidth,
          Bx = Hx.decoderConfig.displayAspectHeight,
          fx = void 0 === vx || void 0 === Bx ? null : (0, ox.bd)({
            num: vx,
            den: Bx
          }),
          cx = {
            track: xx,
            type: "video",
            info: {
              width: Hx.decoderConfig.codedWidth,
              height: Hx.decoderConfig.codedHeight,
              aspectRatio: fx,
              decoderConfig: Hx.decoderConfig,
              alphaMode: xx.metadata.canBeTransparent || (Ex ? !!Ex.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Hx.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === xx.source._codec ? cx.codecPrivate = new Uint8Array((0, rx.D)(cx.info.decoderConfig.codec)) : "av1" === xx.source._codec ? cx.codecPrivate = new Uint8Array((0, rx.C)(cx.info.decoderConfig.codec)) : "prores" === xx.source._codec && (cx.codecPrivate = ox.hd.encode(Hx.decoderConfig.codec)), this.trackDatas.push(cx), this.trackDatas.sort(((xx, Ex) => xx.track.id - Ex.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), cx
      }
      getAudioTrackData(xx, Ex, Hx) {
        const vx = this.trackDatas.find((Ex => Ex.track === xx));
        if (vx) return vx;
        (0, rx.T)(Hx, xx.source._codec), (0, ox.K)(Hx), (0, ox.K)(Hx.decoderConfig);
        const Bx = {
          ...Hx.decoderConfig
        };
        let cx = !1;
        if ("aac" === xx.source._codec && !Bx.description) {
          if (!Ex) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const xx = cH(fx.tempFromBytes(Ex.data));
          if (!xx) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Hx = Kx.i[xx.samplingFrequencyIndex],
            rx = Kx.e[xx.channelConfiguration];
          if (void 0 === Hx || void 0 === rx) throw new Error("Invalid ADTS frame header.");
          Bx.description = (0, Kx.l)({
            objectType: xx.objectType,
            outputSampleRate: Hx,
            outputNumberOfChannels: rx
          }), cx = !0
        }
        const Tx = {
          track: xx,
          type: "audio",
          info: {
            numberOfChannels: Hx.decoderConfig.numberOfChannels,
            sampleRate: Hx.decoderConfig.sampleRate,
            decoderConfig: Bx,
            requiresAdtsStripping: cx
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Bx.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Tx), this.trackDatas.sort(((xx, Ex) => xx.track.id - Ex.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Tx
      }
      getSubtitleTrackData(xx, Ex) {
        const Hx = this.trackDatas.find((Ex => Ex.track === xx));
        if (Hx) return Hx;
        (0, rx.X)(Ex), (0, ox.K)(Ex), (0, ox.K)(Ex.config);
        const Kx = {
          track: xx,
          type: "subtitle",
          info: {
            config: Ex.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: ox.hd.encode(Ex.config.description),
          closed: !1
        };
        return this.trackDatas.push(Kx), this.trackDatas.sort(((xx, Ex) => xx.track.id - Ex.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Kx
      }
      async addEncodedVideoPacket(xx, Ex, Hx) {
        const Kx = await this.mutex.acquire();
        try {
          const Kx = this.getVideoTrackData(xx, Ex, Hx);
          Kx.info.alphaMode ??= !!Ex.sideData.alpha;
          let rx = Ex.data;
          if ("prores" === xx.source._codec) {
            if (rx.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            rx = rx.subarray(8)
          }
          const vx = "key" === Ex.type;
          this.validateTimestamp(Kx.track, Ex.timestamp, vx);
          let Bx = Ex.timestamp,
            fx = Ex.duration;
          void 0 !== xx.metadata.frameRate && (Bx = (0, ox.Lc)(Bx, xx.metadata.frameRate), fx = (0, ox.Lc)(fx, xx.metadata.frameRate));
          const cx = Kx.info.alphaMode ? Ex.sideData.alpha ?? null : null,
            Tx = this.createInternalChunk(rx, Bx, fx, Ex.type, cx);
          "vp9" === xx.source._codec && this.fixVP9ColorSpace(Kx, Tx), Kx.chunkQueue.push(Tx), await this.interleaveChunks()
        } finally {
          Kx()
        }
      }
      async addEncodedAudioPacket(xx, Ex, Hx) {
        const Kx = await this.mutex.acquire();
        try {
          const Kx = this.getAudioTrackData(xx, Ex, Hx);
          let rx = Ex.data;
          if (Kx.info.requiresAdtsStripping) {
            const xx = cH(fx.tempFromBytes(rx));
            if (!xx) throw new Error("Expected ADTS frame, didn't get one.");
            const Ex = null === xx.crcCheck ? 7 : 9;
            rx = rx.subarray(Ex)
          }
          const vx = "key" === Ex.type;
          this.validateTimestamp(Kx.track, Ex.timestamp, vx);
          const Bx = this.createInternalChunk(rx, Ex.timestamp, Ex.duration, Ex.type);
          Kx.chunkQueue.push(Bx), await this.interleaveChunks()
        } finally {
          Kx()
        }
      }
      async addSubtitleCue(xx, Ex, Hx) {
        const Kx = await this.mutex.acquire();
        try {
          const Kx = this.getSubtitleTrackData(xx, Hx);
          this.validateTimestamp(Kx.track, Ex.timestamp, !0);
          let rx = Ex.text;
          const vx = Math.round(1e3 * Ex.timestamp);
          Sx.i.lastIndex = 0, rx = rx.replace(Sx.i, (xx => {
            const Ex = (0, Sx.j)(xx.slice(1, -1)) - vx;
            return `<${(0,Sx.g)(Ex)}>`
          }));
          const Bx = ox.hd.encode(rx),
            fx = `${Ex.settings??""}\n${Ex.identifier??""}\n${Ex.notes??""}`,
            cx = this.createInternalChunk(Bx, Ex.timestamp, Ex.duration, "key", fx.trim() ? ox.hd.encode(fx) : null);
          Kx.chunkQueue.push(cx), await this.interleaveChunks()
        } finally {
          Kx()
        }
      }
      async interleaveChunks() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (xx || this.allTracksAreKnown()) {
          xx: for (;;) {
            let Ex = null,
              Hx = 1 / 0;
            for (const rx of this.trackDatas) {
              if (!xx && 0 === rx.chunkQueue.length && !rx.closed) break xx;
              rx.chunkQueue.length > 0 && rx.chunkQueue[0].timestamp < Hx && (Ex = rx, Hx = rx.chunkQueue[0].timestamp)
            }
            if (!Ex) break;
            const Kx = Ex.chunkQueue.shift();
            this.writeBlock(Ex, Kx)
          }
          xx || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(xx, Ex) {
        if ("key" !== Ex.type) return;
        if (!xx.info.decoderConfig.colorSpace || !xx.info.decoderConfig.colorSpace.matrix) return;
        const Hx = new Yx.b(Ex.data);
        Hx.skipBits(2);
        const Kx = Hx.readBits(1),
          rx = (Hx.readBits(1) << 1) + Kx;
        3 === rx && Hx.skipBits(1);
        if (Hx.readBits(1)) return;
        if (0 !== Hx.readBits(1)) return;
        Hx.skipBits(2);
        if (4817730 !== Hx.readBits(24)) return;
        rx >= 2 && Hx.skipBits(1);
        const vx = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [xx.info.decoderConfig.colorSpace.matrix];
        (0, ox.yd)(Ex.data, Hx.pos, Hx.pos + 3, vx)
      }
      createInternalChunk(xx, Ex, Hx, Kx) {
        return {
          data: xx,
          type: Kx,
          timestamp: Ex,
          duration: Hx,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(xx, Ex) {
        this.segment || this.createSegment();
        const Hx = Math.round(1e3 * Ex.timestamp),
          Kx = this.trackDatas.every((Hx => {
            if (xx === Hx) return "key" === Ex.type;
            const Kx = Hx.chunkQueue[0];
            return Kx ? "key" === Kx.type : Hx.closed
          }));
        let rx = !1;
        if (this.currentCluster) {
          (0, ox.K)(null !== this.currentClusterStartMsTimestamp), (0, ox.K)(null !== this.currentClusterMaxMsTimestamp);
          const xx = Hx - this.currentClusterStartMsTimestamp;
          rx = Kx && Hx > this.currentClusterMaxMsTimestamp && xx >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || xx > 32767
        } else rx = !0;
        rx && this.createNewCluster(Hx);
        const vx = Hx - this.currentClusterStartMsTimestamp;
        if (vx < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const xx = this.format instanceof UH ? "WebM" : "Matroska";
            Bx.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${xx}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const fx = new Uint8Array(4),
          cx = new DataView(fx.buffer);
        cx.setUint8(0, 128 | xx.track.id), cx.setInt16(1, vx, !1);
        const Tx = Math.round(1e3 * Ex.duration);
        if (!!Ex.additions || "subtitle" === xx.type) {
          const Kx = {
            id: GH.BlockGroup,
            data: [{
              id: GH.Block,
              data: [fx, Ex.data]
            }, "delta" === Ex.type ? {
              id: GH.ReferenceBlock,
              data: new SH(xx.lastWrittenMsTimestamp - Hx)
            } : null, Ex.additions ? {
              id: GH.BlockAdditions,
              data: [{
                id: GH.BlockMore,
                data: [{
                  id: GH.BlockAddID,
                  data: 1
                }, {
                  id: GH.BlockAdditional,
                  data: Ex.additions
                }]
              }]
            } : null, Tx > 0 ? {
              id: GH.BlockDuration,
              data: Tx
            } : null]
          };
          this.ebmlWriter.writeEBML(Kx)
        } else {
          cx.setUint8(3, Number("key" === Ex.type) << 7);
          const xx = {
            id: GH.SimpleBlock,
            data: [fx, Ex.data]
          };
          this.ebmlWriter.writeEBML(xx)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Hx), this.endTimestamp = Math.max(this.endTimestamp, Hx + Tx), xx.lastWrittenMsTimestamp = Hx, this.trackDatasInCurrentCluster.has(xx) || this.trackDatasInCurrentCluster.set(xx, {
          firstMsTimestamp: Hx
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Hx)
      }
      createNewCluster(xx) {
        xx = Math.max(0, xx), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: GH.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: GH.Timestamp,
            data: xx
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = xx, this.currentClusterMaxMsTimestamp = xx, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, ox.K)(this.currentCluster), !this.format._options.appendOnly) {
          const xx = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Ex = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(xx, 5), this.writer.seek(Ex)
        }
        if (this.format._options.onCluster) {
          (0, ox.K)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: xx,
            start: Ex
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(xx, Ex, this.currentClusterStartMsTimestamp / 1e3)
        }
        const xx = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Ex = new Map;
        for (const [Kx, {
            firstMsTimestamp: rx
          }] of this.trackDatasInCurrentCluster) Ex.has(rx) || Ex.set(rx, []), Ex.get(rx).push(Kx);
        const Hx = [...Ex.entries()].sort(((xx, Ex) => xx[0] - Ex[0]));
        for (const [Kx, rx] of Hx)(0, ox.K)(this.cues), this.cues.data.push({
          id: GH.CuePoint,
          data: [{
            id: GH.CueTime,
            data: Math.max(0, Kx)
          }, ...rx.map((Ex => ({
            id: GH.CueTrackPositions,
            data: [{
              id: GH.CueTrack,
              data: Ex.track.id
            }, {
              id: GH.CueClusterPosition,
              data: xx
            }]
          })))]
        })
      }
      async onTrackClose(xx) {
        const Ex = await this.mutex.acquire(),
          Hx = this.trackDatas.find((Ex => Ex.track === xx));
        Hx && (Hx.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Ex()
      }
      async finalize() {
        const xx = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Ex of this.trackDatas) Ex.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, ox.K)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const xx = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(xx, 6);
          const Ex = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new YH(Ex), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, ox.K)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        xx()
      }
    }
    const nH = new Uint32Array(256);
    for (let kH = 0; kH < 256; kH++) {
      let xx = kH << 24;
      for (let Ex = 0; Ex < 8; Ex++) xx = 2147483648 & xx ? xx << 1 ^ 79764919 : xx << 1;
      nH[kH] = xx >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const wH = new Uint32Array(256);
    for (let kH = 0; kH < 256; kH++) {
      let xx = kH << 24;
      for (let Ex = 0; Ex < 8; Ex++) xx = 2147483648 & xx ? xx << 1 ^ 79764919 : xx << 1;
      wH[kH] = xx >>> 0 & 4294967295
    }
    const DH = xx => {
        let Ex = 4294967295;
        for (let Hx = 0; Hx < xx.length; Hx++) {
          const Kx = xx[Hx];
          Ex = (Ex << 8 ^ wH[Ex >>> 24 ^ Kx]) >>> 0
        }
        return Ex
      },
      FH = new Uint8Array(16);
    {
      const xx = (0, ox.od)(FH);
      FH[0] = 0, xx.setUint16(1, 45069, !1), xx.setUint16(3, 1, !1), FH[5] = 193, FH[6] = 0, FH[7] = 0, xx.setUint16(8, 1, !1), xx.setUint16(10, 61440, !1), xx.setUint32(12, DH(FH.subarray(0, 12)), !1)
    }
    var XH;
    Hx(41229);
    ! function(xx) {
      xx[xx.PCM = 1] = "PCM", xx[xx.IEEE_FLOAT = 3] = "IEEE_FLOAT", xx[xx.ALAW = 6] = "ALAW", xx[xx.MULAW = 7] = "MULAW", xx[xx.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(XH || (XH = {}));
    Hx(41233), Hx(41244), Hx(41160);
    class qH {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((xx => rx.n.includes(xx)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((xx => rx.b.includes(xx)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((xx => rx.j.includes(xx)))
      }
      _codecUnsupportedHint(xx) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class gH extends qH {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(xx.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== xx.minimumFragmentDuration && (!(0, ox.Nb)(xx.minimumFragmentDuration) || xx.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
        if (void 0 !== xx.onFtyp && "function" !== typeof xx.onFtyp) throw new TypeError("options.onFtyp, when provided, must be a function.");
        if (void 0 !== xx.onMoov && "function" !== typeof xx.onMoov) throw new TypeError("options.onMoov, when provided, must be a function.");
        if (void 0 !== xx.onMdat && "function" !== typeof xx.onMdat) throw new TypeError("options.onMdat, when provided, must be a function.");
        if (void 0 !== xx.onMoof && "function" !== typeof xx.onMoof) throw new TypeError("options.onMoof, when provided, must be a function.");
        if (void 0 !== xx.metadataFormat && !["mdir", "mdta", "udta", "auto"].includes(xx.metadataFormat)) throw new TypeError("options.metadataFormat, when provided, must be either 'auto', 'mdir', 'mdta', or 'udta'.");
        super(), this._options = xx
      }
      getSupportedTrackCounts() {
        const xx = 2 ** 32 - 1;
        return {
          video: {
            min: 0,
            max: xx
          },
          audio: {
            min: 0,
            max: xx
          },
          subtitle: {
            min: 0,
            max: xx
          },
          total: {
            min: 0,
            max: xx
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
      _createMuxer(xx) {
        return new ZH(xx, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class VH extends gH {
      constructor(xx) {
        super(xx)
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
        return [...rx.n, ...rx.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...rx.j]
      }
      _codecUnsupportedHint(xx) {
        return (new lH).getSupportedCodecs().includes(xx) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class IH extends gH {
      constructor(xx) {
        super(xx)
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
        return [...rx.n, ...rx.e, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...rx.j]
      }
    }
    class lH extends gH {
      constructor(xx) {
        super(xx)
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
        return [...rx.n, ...rx.b]
      }
      _codecUnsupportedHint(xx) {
        return (new VH).getSupportedCodecs().includes(xx) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class yH extends qH {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.appendOnly && "boolean" !== typeof xx.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== xx.minimumClusterDuration && (!(0, ox.Nb)(xx.minimumClusterDuration) || xx.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== xx.onEbmlHeader && "function" !== typeof xx.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== xx.onSegmentHeader && "function" !== typeof xx.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== xx.onCluster && "function" !== typeof xx.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = xx
      }
      _createMuxer(xx) {
        return new QH(xx, this)
      }
      get _name() {
        return "Matroska"
      }
      getSupportedTrackCounts() {
        const xx = 127;
        return {
          video: {
            min: 0,
            max: xx
          },
          audio: {
            min: 0,
            max: xx
          },
          subtitle: {
            min: 0,
            max: xx
          },
          total: {
            min: 0,
            max: xx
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
        return [...rx.n, ...rx.e, ...rx.i.filter((xx => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(xx))), ...rx.j]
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
    class UH extends yH {
      constructor(xx) {
        super(xx)
      }
      getSupportedCodecs() {
        return [...rx.n.filter((xx => ["vp8", "vp9", "av1"].includes(xx))), ...rx.b.filter((xx => ["opus", "vorbis"].includes(xx))), ...rx.j]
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
      _codecUnsupportedHint(xx) {
        return (new yH).getSupportedCodecs().includes(xx) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  41160: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Gx
    });
    var Kx = Hx(41168),
      rx = Hx(41175),
      vx = Hx(41179),
      Bx = Hx(41244),
      ox = Hx(41213),
      fx = Hx(41209),
      cx = Hx(41197),
      Tx = Hx(41229),
      px = Hx(41187);
    const hx = ["video", "audio", "subtitle"];
    class Px {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.id = xx, this.output = Ex, this.type = Hx, this.source = Kx, this.metadata = rx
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
      canBePairedWith(xx) {
        if (!(xx instanceof Px)) throw new TypeError("other must be an OutputTrack.");
        if (this === xx) return !1;
        const Ex = (0, Kx.ld)(this.metadata.group),
          Hx = (0, Kx.ld)(xx.metadata.group);
        for (const Kx of Ex) {
          if (this.type !== xx.type && Hx.some((xx => Kx === xx))) return !0;
          if (Hx.some((xx => Kx._pairedGroups.has(xx)))) return !0
        }
        return !1
      }
    }
    class Zx extends Px {
      constructor(xx, Ex, Hx, Kx) {
        super(xx, Ex, "video", Hx, Kx)
      }
    }
    class jx extends Px {
      constructor(xx, Ex, Hx, Kx) {
        super(xx, Ex, "audio", Hx, Kx)
      }
    }
    class Yx extends Px {
      constructor(xx, Ex, Hx, Kx) {
        super(xx, Ex, "subtitle", Hx, Kx)
      }
    }
    class Sx {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(xx) {
        if (!(xx instanceof Sx)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === xx) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(xx), xx._pairedGroups.add(this)
      }
    }
    const dx = xx => {
      if (!xx || "object" !== typeof xx) throw new TypeError("metadata must be an object.");
      if (void 0 !== xx.languageCode && !(0, Kx.Fb)(xx.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== xx.name && "string" !== typeof xx.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== xx.disposition && (0, rx.s)(xx.disposition), void 0 !== xx.maximumPacketCount && (!Number.isInteger(xx.maximumPacketCount) || xx.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== xx.bitrate && (!Number.isFinite(xx.bitrate) || xx.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== xx.averageBitrate && (!Number.isFinite(xx.averageBitrate) || xx.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== xx.group && !(xx.group instanceof Sx) && (!Array.isArray(xx.group) || xx.group.some((xx => !(xx instanceof Sx))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Gx extends Kx.m {
      get target() {
        const xx = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(xx);
        const Ex = this._getRootTarget();
        if ((0, Kx.Sb)(Ex)) throw new TypeError(xx);
        return Ex
      }
      constructor(xx) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Sx, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new Kx.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (!(xx.format instanceof vx.h)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(xx.target instanceof ox.j || xx.target instanceof ox.g)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (xx.target instanceof ox.j && this._rememberTarget(xx.target), void 0 !== xx.initTarget && !(xx.initTarget instanceof ox.j) && "function" !== typeof xx.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== xx.onFinalize && "function" !== typeof xx.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = xx.format, this.Np = xx.target, this._onFinalize = xx.onFinalize ?? null, this._initTarget = xx.initTarget ?? null, this._initTarget instanceof ox.j && this._rememberTarget(this._initTarget), this._muxer = xx.format._createMuxer(this)
      }
      _getTargetValidated(xx) {
        (0, Kx.K)(this.Np instanceof ox.g);
        const Ex = this.Np.getTarget(xx),
          Hx = xx => {
            if (!(xx instanceof ox.j)) throw new TypeError("getTarget must return a Target.");
            return xx
          };
        return (0, Kx.Sb)(Ex) ? Ex.then(Hx) : Hx(Ex)
      }
      async _getTarget(xx) {
        (0, Kx.K)(this.Np instanceof ox.g);
        const Ex = await this._getTargetValidated(xx);
        return this._emit("target", {
          target: Ex,
          request: xx,
          isRoot: xx.isRoot
        }), "canceled" === this.state ? await Ex._close() : this._rememberTarget(Ex), Ex
      }
      _rememberTarget(xx) {
        this._unfinalizedTargets.add(xx), xx.on("finalized", (() => this._unfinalizedTargets.delete(xx)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, Kx.K)(null !== this._initTarget), this._initTarget instanceof ox.j) return this._initTarget;
        const xx = await this._initTarget();
        return "canceled" === this.state ? await xx._close() : this._rememberTarget(xx), xx
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Np instanceof ox.j) return this._emit("target", {
          target: this.Np,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Np, this.Np;
        const xx = {
            path: this.Np.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Ex = this._getTargetValidated(xx),
          Hx = Ex => ("canceled" === this.state ? Ex._close() : this._rememberTarget(Ex), this._emit("target", {
            target: Ex,
            request: xx,
            isRoot: !0
          }), this._rootTarget = Ex, Ex);
        return (0, Kx.Sb)(Ex) ? this._rootTargetPromise = Ex.then(Hx) : Hx(Ex)
      }
      _getRootWriter(xx) {
        return this._rootWriterPromise ??= (async () => {
          const Ex = await this._getRootTarget(),
            Hx = new fx.c(Ex, "boolean" === typeof xx ? xx : xx(Ex));
          return Hx.start(), Hx
        })()
      }
      addVideoTrack(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(xx instanceof Bx.u)) throw new TypeError("source must be a VideoSource.");
        if (dx(Ex), void 0 !== Ex.rotation && ![0, 90, 180, 270].includes(Ex.rotation)) throw new TypeError(`Invalid video rotation: ${Ex.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Ex.flip && "boolean" !== typeof Ex.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Ex.transformationMatrix && (!Array.isArray(Ex.transformationMatrix) || 9 !== Ex.transformationMatrix.length || !Ex.transformationMatrix.every((xx => Number.isFinite(xx))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Ex.frameRate && (!Number.isFinite(Ex.frameRate) || Ex.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Ex.frameRate}. Must be a positive number.`);
        if (void 0 !== Ex.hasOnlyKeyPackets && "boolean" !== typeof Ex.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Ex.canBeTransparent && "boolean" !== typeof Ex.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Ex.decoderConfig && (0, px.Y)({
            decoderConfig: Ex.decoderConfig
          }, xx._codec), void 0 !== Ex.primingPacket) {
          if (!(Ex.primingPacket instanceof Tx.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Ex.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Hx = {
          ...Ex
        };
        return Hx.group ??= this.defaultTrackGroup, this._addTrack(new Zx(this.tracks.length + 1, this, xx, Hx))
      }
      addAudioTrack(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(xx instanceof Bx.e)) throw new TypeError("source must be an AudioSource.");
        if (dx(Ex), void 0 !== Ex.decoderConfig && (0, px.T)({
            decoderConfig: Ex.decoderConfig
          }, xx._codec), void 0 !== Ex.primingPacket) {
          if (!(Ex.primingPacket instanceof Tx.d)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Ex.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Hx = {
          ...Ex
        };
        return Hx.group ??= this.defaultTrackGroup, this._addTrack(new jx(this.tracks.length + 1, this, xx, Hx))
      }
      addSubtitleTrack(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(xx instanceof Bx.q)) throw new TypeError("source must be a SubtitleSource.");
        dx(Ex);
        const Hx = {
          ...Ex
        };
        return Hx.group ??= this.defaultTrackGroup, this._addTrack(new Yx(this.tracks.length + 1, this, xx, Hx))
      }
      setMetadataTags(xx) {
        if ((0, rx.o)(xx), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = xx
      }
      _addTrack(xx) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (xx.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Ex = this.format.getSupportedTrackCounts(),
          Hx = this.tracks.reduce(((Ex, Hx) => Ex + (Hx.type === xx.type ? 1 : 0)), 0),
          Kx = Ex[xx.type].max;
        if (Hx === Kx) throw new Error(0 === Kx ? `${this.format._name} does not support ${xx.type} tracks.` : `${this.format._name} does not support more than ${Kx} ${xx.type} track` + (1 === Kx ? "" : "s") + ".");
        const rx = Ex.total.max;
        if (this.tracks.length === rx) throw new Error(`${this.format._name} does not support more than ${rx} tracks` + (1 === rx ? "" : "s") + " in total.");
        if (xx.isVideoTrack()) {
          const Ex = this.format.getSupportedVideoCodecs();
          if (0 === Ex.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(xx.source._codec));
          if (!Ex.includes(xx.source._codec)) throw new Error(`Codec '${xx.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Ex.map((xx=>`'${xx}'`)).join(", ")}.` + this.format._codecUnsupportedHint(xx.source._codec))
        } else if (xx.isAudioTrack()) {
          const Ex = this.format.getSupportedAudioCodecs();
          if (0 === Ex.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(xx.source._codec));
          if (!Ex.includes(xx.source._codec)) throw new Error(`Codec '${xx.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Ex.map((xx=>`'${xx}'`)).join(", ")}.` + this.format._codecUnsupportedHint(xx.source._codec))
        } else if (xx.isSubtitleTrack()) {
          const Ex = this.format.getSupportedSubtitleCodecs();
          if (0 === Ex.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(xx.source._codec));
          if (!Ex.includes(xx.source._codec)) throw new Error(`Codec '${xx.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Ex.map((xx=>`'${xx}'`)).join(", ")}.` + this.format._codecUnsupportedHint(xx.source._codec))
        }
        return this.tracks.push(xx), xx.source._connectedTrack = xx, xx
      }
      hasEnoughTracks() {
        const xx = this.format.getSupportedTrackCounts();
        for (const Hx of hx) {
          if (this.tracks.reduce(((xx, Ex) => xx + (Ex.type === Hx ? 1 : 0)), 0) < xx[Hx].min) return !1
        }
        const Ex = xx.total.min;
        return !(this.tracks.length < Ex)
      }
      async start() {
        const xx = this.format.getSupportedTrackCounts();
        for (const Hx of hx) {
          const Ex = this.tracks.reduce(((xx, Ex) => xx + (Ex.type === Hx ? 1 : 0)), 0),
            Kx = xx[Hx].min;
          if (Ex < Kx) throw new Error(Kx === xx[Hx].max ? `${this.format._name} requires exactly ${Kx} ${Hx} track${1===Kx?"":"s"}.` : `${this.format._name} requires at least ${Kx} ${Hx} track${1===Kx?"":"s"}.`)
        }
        const Ex = xx.total.min;
        if (this.tracks.length < Ex) throw new Error(Ex === xx.total.max ? `${this.format._name} requires exactly ${Ex} track` + (1 === Ex ? "" : "s") + "." : `${this.format._name} requires at least ${Ex} track` + (1 === Ex ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (cx.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
          this.state = "started";
          const xx = this._mutex.acquire();
          try {
            await this._muxer.start();
            const xx = this.tracks.map((xx => xx.source._start()));
            await Promise.all(xx)
          } finally {
            (await xx)()
          }
        })()
      }
      getMimeType() {
        return this._muxer.getMimeType()
      }
      async cancel() {
        return "canceled" === this.state ? this._cancelPromise ?? void 0 : "finalizing" !== this.state && "finalized" !== this.state ? this._cancelPromise = (async () => {
          this.state = "canceled";
          const xx = await this._mutex.acquire();
          try {
            const xx = this.tracks.map((xx => xx.source._flushOrWaitForOngoingClose(!0)));
            await Promise.all(xx), await Promise.all([...this._unfinalizedTargets].map((xx => xx._close()))), this._unfinalizedTargets.clear()
          } finally {
            xx()
          }
        })() : void("finalized" === this.state && cx.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (cx.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const xx = await this._mutex.acquire();
          try {
            const xx = this.tracks.map((xx => xx.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(xx), await this._muxer.finalize(), this._rootWriterPromise) {
              const xx = await this._rootWriterPromise;
              xx.finalized || (await xx.flush(), await xx.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Ex) {
            throw this.state = "canceled", Ex
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((xx => xx._close().catch((() => {}))))), this._unfinalizedTargets.clear(), xx()
          }
        })()
      }
    }
  },
  41229: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      e: () => rx
    });
    var Kx = Hx(41168);
    const rx = new Uint8Array(0);
    class vx {
      constructor(xx, Ex, Hx, Kx) {
        let vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          Bx = arguments.length > 5 ? arguments[5] : void 0,
          ox = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = xx, this.type = Ex, this.timestamp = Hx, this.duration = Kx, this.sequenceNumber = vx, xx === rx && void 0 === Bx) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === Bx && (Bx = xx.byteLength), !(xx instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Ex && "delta" !== Ex) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Hx)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(Kx) || Kx < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(vx)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(Bx) || Bx < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== ox && ("object" !== typeof ox || !ox)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== ox?.alpha && !(ox.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== ox?.alphaByteLength && (!Number.isInteger(ox.alphaByteLength) || ox.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = Bx, this.sideData = ox ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === rx
      }
      get microsecondTimestamp() {
        return Math.trunc(Kx.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Kx.u * this.duration)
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
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.type;
        if (!this.sideData.alpha) throw new TypeError("This packet does not contain alpha side data.");
        if (this.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be converted to a video chunk.");
        if ("undefined" === typeof EncodedVideoChunk) throw new Error("EncodedVideoChunk is not available in this environment.");
        return new EncodedVideoChunk({
          data: this.sideData.alpha,
          type: xx,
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
      static fromEncodedChunk(xx, Ex) {
        if (!(xx instanceof EncodedVideoChunk || xx instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Hx = new Uint8Array(xx.byteLength);
        return xx.copyTo(Hx), new vx(Hx, xx.type, xx.timestamp / 1e6, (xx.duration ?? 0) / 1e6, void 0, void 0, Ex)
      }
      clone(xx) {
        if (void 0 !== xx && ("object" !== typeof xx || null === xx)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== xx?.data && !(xx.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== xx?.type && "key" !== xx.type && "delta" !== xx.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== xx?.timestamp && !Number.isFinite(xx.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== xx?.duration && !Number.isFinite(xx.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== xx?.sequenceNumber && !Number.isFinite(xx.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== xx?.sideData && ("object" !== typeof xx.sideData || null === xx.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new vx(xx?.data ?? this.data, xx?.type ?? this.type, xx?.timestamp ?? this.timestamp, xx?.duration ?? this.duration, xx?.sequenceNumber ?? this.sequenceNumber, this.byteLength, xx?.sideData ?? this.sideData)
      }
    }
  },
  41242: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Xx,
      f: () => Px,
      j: () => kx,
      k: () => yx,
      m: () => ax
    });
    var Kx = Hx(41168),
      rx = Hx(41197),
      vx = function(xx, Ex, Hx) {
        if (null !== Ex && void 0 !== Ex) {
          if ("object" !== typeof Ex && "function" !== typeof Ex) throw new TypeError("Object expected.");
          var Kx, rx;
          if (Hx) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            Kx = Ex[Symbol.asyncDispose]
          }
          if (void 0 === Kx) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            Kx = Ex[Symbol.dispose], Hx && (rx = Kx)
          }
          if ("function" !== typeof Kx) throw new TypeError("Object not disposable.");
          rx && (Kx = function() {
            try {
              rx.call(this)
            } catch (xx) {
              return Promise.reject(xx)
            }
          }), xx.stack.push({
            value: Ex,
            dispose: Kx,
            async: Hx
          })
        } else Hx && xx.stack.push({
          async: !0
        });
        return Ex
      },
      Bx = function(xx) {
        return function(Ex) {
          function Hx(Hx) {
            Ex.error = Ex.hasError ? new xx(Hx, Ex.error, "An error was suppressed during disposal.") : Hx, Ex.hasError = !0
          }
          var Kx, rx = 0;
          return function xx() {
            for (; Kx = Ex.stack.pop();) try {
              if (!Kx.async && 1 === rx) return rx = 0, Ex.stack.push(Kx), Promise.resolve().then(xx);
              if (Kx.dispose) {
                var vx = Kx.dispose.call(Kx.value);
                if (Kx.async) return rx |= 2, Promise.resolve(vx).then(xx, (function(Ex) {
                  return Hx(Ex), xx()
                }))
              } else rx |= 1
            } catch (Bx) {
              Hx(Bx)
            }
            if (1 === rx) return Ex.hasError ? Promise.reject(Ex.error) : Promise.resolve();
            if (Ex.hasError) throw Ex.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(xx, Ex, Hx) {
        var Kx = new Error(Hx);
        return Kx.name = "SuppressedError", Kx.error = xx, Kx.suppressed = Ex, Kx
      });
    (0, Kx.uc)();
    let ox = -1 / 0,
      fx = -1 / 0,
      cx = null;
    "undefined" !== typeof FinalizationRegistry && (cx = new FinalizationRegistry((xx => {
      const Ex = performance.now();
      "video" === xx.type ? (Ex - ox >= 1e3 && (rx.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), ox = Ex), "undefined" !== typeof VideoFrame && xx.data instanceof VideoFrame && xx.data.close()) : (Ex - fx >= 1e3 && (rx.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), fx = Ex), "undefined" !== typeof AudioData && xx.data instanceof AudioData && xx.data.close())
    })));
    class Tx {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const px = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      hx = new Set(px);
    class Px {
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
        return Math.trunc(Kx.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Kx.u * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(xx, Ex) {
        if (this._closed = !1, xx instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && xx instanceof SharedArrayBuffer || ArrayBuffer.isView(xx)) {
          if (!Ex || "object" !== typeof Ex) throw new TypeError("init must be an object.");
          if (void 0 === Ex.format || !hx.has(Ex.format)) throw new TypeError("init.format must be one of: " + px.join(", "));
          if (!Number.isInteger(Ex.codedWidth) || Ex.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Ex.codedHeight) || Ex.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Ex.rotation && ![0, 90, 180, 270].includes(Ex.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Ex.flip && "boolean" !== typeof Ex.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Ex.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Ex.duration && (!Number.isFinite(Ex.duration) || Ex.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Ex.layout) {
            if (!Array.isArray(Ex.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const xx of Ex.layout) {
              if (!xx || "object" !== typeof xx || Array.isArray(xx)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(xx.offset) || xx.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(xx.stride) || xx.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Ex.visibleRect && (0, Kx.vd)(Ex.visibleRect, "init.visibleRect"), void 0 !== Ex.displayWidth && (!Number.isInteger(Ex.displayWidth) || Ex.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Ex.displayHeight && (!Number.isInteger(Ex.displayHeight) || Ex.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Ex.displayWidth !== (void 0 !== Ex.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Ex.format, this.rotation = Ex.rotation ?? 0, this.flip = Ex.flip ?? !1, this.timestamp = Ex.timestamp, this.duration = Ex.duration ?? 0;
          const Hx = Ex.layout ?? tx(Ex.format, Ex.codedWidth, Ex.codedHeight);
          let rx = Ex.colorSpace ?? null;
          null === rx && (rx = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Ex.visibleRect?.left ?? 0,
            top: Ex.visibleRect?.top ?? 0,
            width: Ex.visibleRect?.width ?? Ex.codedWidth,
            height: Ex.visibleRect?.height ?? Ex.codedHeight
          }, void 0 !== Ex.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Ex.displayWidth : Ex.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Ex.displayHeight : Ex.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Ex._doNotCopy ? (0, Kx.rd)(xx) : (0, Kx.rd)(xx).slice(), this._layout = Hx, this.colorSpace = new dx(rx)
        } else if ("undefined" !== typeof VideoFrame && xx instanceof VideoFrame) {
          if (void 0 !== Ex?.rotation && ![0, 90, 180, 270].includes(Ex.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Ex?.flip && "boolean" !== typeof Ex.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Ex?.timestamp && !Number.isFinite(Ex?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Ex?.duration && (!Number.isFinite(Ex.duration) || Ex.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Ex?.visibleRect && (0, Kx.vd)(Ex.visibleRect, "init.visibleRect"), this._data = xx, this._layout = null, this.format = xx.format, this.visibleRect = {
            left: xx.visibleRect?.x ?? 0,
            top: xx.visibleRect?.y ?? 0,
            width: xx.visibleRect?.width ?? xx.codedWidth,
            height: xx.visibleRect?.height ?? xx.codedHeight
          }, this.rotation = Ex?.rotation ?? 0, this.flip = Ex?.flip ?? !1, this.squarePixelWidth = xx.displayWidth, this.squarePixelHeight = xx.displayHeight, this.timestamp = Ex?.timestamp ?? xx.timestamp / 1e6, this.duration = Ex?.duration ?? (xx.duration ?? 0) / 1e6, this.colorSpace = new dx(xx.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && xx instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && xx instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && xx instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && xx instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && xx instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && xx instanceof OffscreenCanvas) {
          if (!Ex || "object" !== typeof Ex) throw new TypeError("init must be an object.");
          if (void 0 !== Ex.rotation && ![0, 90, 180, 270].includes(Ex.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Ex.flip && "boolean" !== typeof Ex.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Ex.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Ex.duration && (!Number.isFinite(Ex.duration) || Ex.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Ex.visibleRect && (0, Kx.vd)(Ex.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Px(new VideoFrame(xx, {
            timestamp: Math.trunc(Ex.timestamp * Kx.u),
            duration: Math.trunc((Ex.duration ?? 0) * Kx.u) || void 0,
            visibleRect: Ex.visibleRect && {
              x: Ex.visibleRect.left,
              y: Ex.visibleRect.top,
              width: Ex.visibleRect.width,
              height: Ex.visibleRect.height
            }
          }), Ex);
          let Hx = 0,
            rx = 0;
          if ("naturalWidth" in xx ? (Hx = xx.naturalWidth, rx = xx.naturalHeight) : "videoWidth" in xx ? (Hx = xx.videoWidth, rx = xx.videoHeight) : "width" in xx && (Hx = Number(xx.width), rx = Number(xx.height)), !Hx || !rx) throw new TypeError("Could not determine dimensions.");
          const vx = Ex.visibleRect ?? {
              left: 0,
              top: 0,
              width: Hx,
              height: rx
            },
            Bx = new OffscreenCanvas(vx.width, vx.height),
            ox = Bx.getContext("2d", {
              alpha: (0, Kx.Eb)(),
              willReadFrequently: !0
            });
          if (!ox) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          ox.drawImage(xx, -vx.left, -vx.top), this._data = Bx, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: vx.width,
            height: vx.height
          }, this.squarePixelWidth = vx.width, this.squarePixelHeight = vx.height, this.rotation = Ex.rotation ?? 0, this.flip = Ex.flip ?? !1, this.timestamp = Ex.timestamp, this.duration = Ex.duration ?? 0, this.colorSpace = new dx({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(xx instanceof Tx)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Ex || "object" !== typeof Ex) throw new TypeError("init must be an object.");
          if (void 0 !== Ex.rotation && ![0, 90, 180, 270].includes(Ex.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Ex.flip && "boolean" !== typeof Ex.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Ex.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Ex.duration && (!Number.isFinite(Ex.duration) || Ex.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = xx, xx._referenceCount++, this.format = xx.getFormat(), null !== this.format && !px.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: xx.getCodedWidth(),
              height: xx.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = xx.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = xx.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Ex.rotation ?? 0, this.flip = Ex.flip ?? !1, this.timestamp = Ex.timestamp, this.duration = Ex.duration ?? 0, this.colorSpace = xx.getColorSpace()
        }
        this.encodeOptions = Ex?.encodeOptions ?? {}, this.pixelAspectRatio = (0, Kx.bd)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), cx?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, Kx.K)(null !== this._data), this._data instanceof Tx ? new Px(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Gx(this._data) ? new Px(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, Kx.K)(this._layout), new Px(this._data, {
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
        })) : new Px(this._data, {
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
        this._closed || (cx?.unregister(this), this._data instanceof Tx ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Gx(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (Rx(xx), this._closed) throw new Error("VideoSample is closed.");
        if (null == (xx.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Gx(this._data)) return this._data.allocationSize(xx);
        return bx(this, xx).allocationSize
      }
      async copyTo(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, Kx.Ab)(xx)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (Rx(Ex), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Ex.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, Kx.K)(null !== this._data), Gx(this._data)) return this._data.copyTo(xx, Ex);
        if (Ex.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Ex.format)) {
          if (!(this._data instanceof Tx)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Hx = this.toVideoFrame(),
              Kx = await Hx.copyTo(xx, Ex);
            return Hx.close(), Kx
          } {
            const Hx = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const Kx = vx(Hx, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Ex.colorSpace ?? "srgb"), !1);
              if (!(Kx instanceof Px)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Kx.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${Kx.format}' instead.`);
              return await Kx.copyTo(xx, Ex)
            } catch (hx) {
              Hx.error = hx, Hx.hasError = !0
            } finally {
              Bx(Hx)
            }
          }
        }
        const Hx = bx(this, Ex);
        (0, Kx.K)(this.format);
        const rx = (0, Kx.rd)(xx);
        if (rx.byteLength < Hx.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Hx.allocationSize}, Available: ${rx.byteLength}`);
        const ox = Ax(this.format);
        let fx;
        if (this._data instanceof Tx) {
          let xx = this._data.getDataPlanes();
          if ((0, Kx.Sb)(xx) && (xx = await xx), !Array.isArray(xx) || xx.some((xx => !(xx.data instanceof Uint8Array) || !Number.isInteger(xx.stride) || xx.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          fx = xx
        } else if (this._data instanceof Uint8Array)(0, Kx.K)(this._layout), (0, Kx.K)(this._layout.length === ox.length), fx = this._layout.map(((xx, Ex) => {
          const Hx = Math.ceil(this.codedHeight / ox[Ex].heightDivisor);
          return {
            data: this._data.subarray(xx.offset, xx.offset + xx.stride * Hx),
            stride: xx.stride
          }
        }));
        else {
          const xx = this._data.getContext("2d");
          (0, Kx.K)(xx);
          const Ex = xx.getImageData(0, 0, this.codedWidth, this.codedHeight);
          fx = [{
            data: (0, Kx.rd)(Ex.data),
            stride: 4 * this.codedWidth
          }]
        }
        const cx = [],
          px = ox.length;
        for (let Kx = 0; Kx < px; Kx++) {
          const xx = Hx.computedLayouts[Kx],
            Ex = fx[Kx].stride,
            vx = fx[Kx].data;
          let Bx = xx.sourceTop * Ex;
          Bx += xx.sourceLeftBytes;
          let ox = xx.destinationOffset;
          const Tx = xx.sourceWidthBytes,
            px = {
              offset: ox,
              stride: xx.destinationStride
            };
          for (let Hx = 0; Hx < xx.sourceHeight; Hx++) {
            if (Bx + Tx > vx.byteLength) throw new Error("Source buffer OOB read.");
            if (ox + Tx > rx.byteLength) throw new Error("Destination buffer OOB write.");
            const Hx = vx.subarray(Bx, Bx + Tx);
            rx.set(Hx, ox), Bx += Ex, ox += xx.destinationStride
          }
          cx.push(px)
        }
        if (void 0 !== Ex.format) {
          const xx = this.format.startsWith("RGB") !== Ex.format.startsWith("RGB"),
            Kx = this.format.includes("X") && Ex.format.includes("A");
          if (xx || Kx)
            for (let Ex = 0; Ex < Hx.allocationSize; Ex += 4) {
              if (xx) {
                const xx = rx[Ex],
                  Hx = rx[Ex + 2];
                rx[Ex] = Hx, rx[Ex + 2] = xx
              }
              Kx && (rx[Ex + 3] = 255)
            }
        }
        return cx
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Kx.K)(null !== this._data), this._data instanceof Tx) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const xx = this._data.getDataPlanes();
          if ((0, Kx.Sb)(xx)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Ex = xx.reduce(((xx, Ex) => xx + Ex.data.byteLength), 0),
            Hx = new Uint8Array(Ex);
          let rx = 0;
          const vx = [];
          for (const Kx of xx) Hx.set(Kx.data, rx), vx.push(rx), rx += Kx.data.byteLength;
          return new VideoFrame(Hx, {
            format: this.format,
            layout: xx.map(((xx, Ex) => ({
              offset: vx[Ex],
              stride: xx.stride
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
        return Gx(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, Kx.K)(this._layout), new VideoFrame(this._data, {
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
      draw(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
        let cx = 0,
          Tx = 0,
          px = this.displayWidth,
          hx = this.displayHeight,
          Px = 0,
          Zx = 0,
          jx = this.displayWidth,
          Yx = this.displayHeight;
        if (void 0 !== vx ? (cx = Ex, Tx = Hx, px = Kx, hx = rx, Px = vx, Zx = Bx, void 0 !== ox ? (jx = ox, Yx = fx) : (jx = px, Yx = hx)) : (Px = Ex, Zx = Hx, void 0 !== Kx && (jx = Kx, Yx = rx)), !("undefined" !== typeof CanvasRenderingContext2D && xx instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && xx instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(cx)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Tx)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(px) || px < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(hx) || hx < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Px)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Zx)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(jx) || jx < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Yx) || Yx < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: cx,
          sy: Tx,
          sWidth: px,
          sHeight: hx
        } = this._unmapSourceRegion(cx, Tx, px, hx, this.rotation, this.flip));
        const Sx = this.toCanvasImageSource();
        xx.save();
        const dx = Px + jx / 2,
          Gx = Zx + Yx / 2;
        xx.translate(dx, Gx), this.flip && xx.scale(-1, 1), xx.rotate(this.rotation * Math.PI / 180);
        const ux = this.rotation % 180 === 0 ? 1 : jx / Yx;
        xx.scale(1 / ux, ux), xx.drawImage(Sx, cx, Tx, px, hx, -jx / 2, -Yx / 2, jx, Yx), xx.restore()
      }
      drawWithFit(xx, Ex) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && xx instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && xx instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Ex || "object" !== typeof Ex) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Ex.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Ex.rotation && ![0, 90, 180, 270].includes(Ex.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Ex.flip && "boolean" !== typeof Ex.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Ex.crop && ax(Ex.crop, "options.");
        const Hx = xx.canvas.width,
          Kx = xx.canvas.height,
          rx = Ex.rotation ?? this.rotation,
          vx = Ex.flip ?? this.flip,
          [Bx, ox] = rx % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let fx, cx, Tx, px, hx = Ex.crop;
        hx && (hx = ux(hx, Bx, ox));
        const {
          sx: Px,
          sy: Zx,
          sWidth: jx,
          sHeight: Yx
        } = this._unmapSourceRegion(Ex.crop?.left ?? 0, Ex.crop?.top ?? 0, Ex.crop?.width ?? Bx, Ex.crop?.height ?? ox, rx, vx);
        if ("fill" === Ex.fit) fx = 0, cx = 0, Tx = Hx, px = Kx;
        else {
          const [xx, rx] = Ex.crop ? [Ex.crop.width, Ex.crop.height] : [Bx, ox], vx = "contain" === Ex.fit ? Math.min(Hx / xx, Kx / rx) : Math.max(Hx / xx, Kx / rx);
          Tx = xx * vx, px = rx * vx, fx = (Hx - Tx) / 2, cx = (Kx - px) / 2
        }
        xx.save();
        const Sx = rx % 180 === 0 ? 1 : Tx / px;
        xx.translate(Hx / 2, Kx / 2), vx && xx.scale(-1, 1), xx.rotate(rx * Math.PI / 180), xx.scale(1 / Sx, Sx), xx.translate(-Hx / 2, -Kx / 2), xx.drawImage(this.toCanvasImageSource(), Px, Zx, jx, Yx, fx, cx, Tx, px), xx.restore()
      }
      _unmapSourceRegion(xx, Ex, Hx, Kx, rx, vx) {
        if (vx) {
          xx = (rx % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - xx - Hx
        }
        return 90 === rx ? [xx, Ex, Hx, Kx] = [Ex, this.squarePixelHeight - xx - Hx, Kx, Hx] : 180 === rx ? [xx, Ex] = [this.squarePixelWidth - xx - Hx, this.squarePixelHeight - Ex - Kx] : 270 === rx && ([xx, Ex, Hx, Kx] = [this.squarePixelWidth - Ex - Kx, xx, Kx, Hx]), {
          sx: xx,
          sy: Ex,
          sWidth: Hx,
          sHeight: Kx
        }
      }
      _drawWithFitAndMipmapping(xx, Ex, Hx) {
        const Kx = xx.width,
          rx = xx.height,
          [vx, Bx] = Hx.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          ox = Hx.crop ? Hx.crop.width : vx,
          fx = Hx.crop ? Hx.crop.height : Bx;
        let cx = 0;
        2 * Kx < ox && 2 * rx < fx && (cx = Math.floor(Math.log2(Math.min(ox / Kx, fx / rx))));
        const Tx = Kx * 2 ** cx,
          px = rx * 2 ** cx,
          {
            canvas: hx,
            context: Px,
            isNew: Zx
          } = cx > 0 ? Sx(Tx, px) : {
            canvas: xx,
            context: Ex,
            isNew: Hx.targetIsFresh
          };
        Px.imageSmoothingQuality = "high", Hx.fillBlack ? (Px.fillStyle = "black", Px.fillRect(0, 0, Tx, px)) : Zx || Px.clearRect(0, 0, Tx, px), this.drawWithFit(Px, {
          fit: Hx.fit,
          rotation: Hx.rotation,
          flip: Hx.flip,
          crop: Hx.crop
        }), Px.globalCompositeOperation = "copy";
        for (let jx = cx; jx > 1; jx--) {
          const xx = Kx * 2 ** jx,
            Ex = rx * 2 ** jx;
          Px.drawImage(hx, 0, 0, xx, Ex, 0, 0, xx / 2, Ex / 2)
        }
        Px.globalCompositeOperation = "source-over", cx > 0 && (Ex.imageSmoothingQuality = "high", Ex.globalCompositeOperation = "copy", Ex.drawImage(hx, 0, 0, 2 * Kx, 2 * rx, 0, 0, Kx, rx), Ex.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, Kx.K)(null !== this._data), this._data instanceof Tx || this._data instanceof Uint8Array) {
          const xx = this.toVideoFrame();
          return queueMicrotask((() => xx.close())), xx
        }
        return this._data
      }
      async transform(xx) {
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.width && (!Number.isInteger(xx.width) || xx.width <= 0)) throw new TypeError("options.width, when provided, must be a positive integer.");
        if (void 0 !== xx.height && (!Number.isInteger(xx.height) || xx.height <= 0)) throw new TypeError("options.height, when provided, must be a positive integer.");
        if (void 0 !== xx.roundDimensionsTo && (!Number.isInteger(xx.roundDimensionsTo) || xx.roundDimensionsTo <= 0)) throw new TypeError("options.roundDimensionsTo, when provided, must be a positive integer.");
        if (void 0 !== xx.fit && !["fill", "contain", "cover"].includes(xx.fit)) throw new TypeError('options.fit, when provided, must be one of "fill", "contain", or "cover".');
        if (void 0 !== xx.width && void 0 !== xx.height && void 0 === xx.fit) throw new TypeError("When both options.width and options.height are provided, options.fit must also be provided.");
        if (void 0 !== xx.rotate && ![0, 90, 180, 270].includes(xx.rotate)) throw new TypeError("options.rotate, when provided, must be 0, 90, 180 or 270.");
        if (void 0 !== xx.flip && "boolean" !== typeof xx.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        if (void 0 !== xx.crop && ax(xx.crop, "options."), void 0 !== xx.alpha && !["keep", "discard"].includes(xx.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Ex,
          flip: Hx
        } = (0, Kx.fb)(this.rotation, this.flip, xx.rotate ?? 0, xx.flip ?? !1), [rx, vx] = Ex % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let Bx = xx.crop;
        Bx && (Bx = ux(Bx, rx, vx));
        const ox = Bx ? Bx.width : rx,
          fx = Bx ? Bx.height : vx,
          cx = ox / fx;
        let Tx, px;
        void 0 !== xx.width && void 0 === xx.height ? (Tx = xx.width, px = Tx / cx) : void 0 === xx.width && void 0 !== xx.height ? (px = xx.height, Tx = px * cx) : void 0 !== xx.width && void 0 !== xx.height ? (Tx = xx.width, px = xx.height) : (Tx = ox, px = fx), Tx = (0, Kx.Pc)(Tx, xx.roundDimensionsTo ?? 1), px = (0, Kx.Pc)(px, xx.roundDimensionsTo ?? 1);
        const hx = {
          width: Tx,
          height: px,
          fit: xx.fit ?? "fill",
          rotation: Ex,
          flip: Hx,
          crop: Bx ?? {
            left: 0,
            top: 0,
            width: rx,
            height: vx
          },
          alpha: xx.alpha ?? "keep"
        };
        for (const Px of Zx) {
          let xx = Px(this, hx);
          if ((0, Kx.Sb)(xx) && (xx = await xx), null !== xx) return xx
        }
        const {
          canvas: jx,
          context: Yx,
          isNew: dx
        } = Sx(hx.width, hx.height);
        return this._drawWithFitAndMipmapping(jx, Yx, {
          fit: hx.fit,
          rotation: hx.rotation,
          flip: hx.flip,
          crop: hx.crop,
          targetIsFresh: dx,
          fillBlack: "discard" === hx.alpha
        }), new Px(jx, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: 0,
          flip: !1
        })
      }
      setRotation(xx) {
        if (![0, 90, 180, 270].includes(xx)) throw new TypeError("newRotation must be 0, 90, 180, or 270.");
        this.rotation = xx
      }
      setFlip(xx) {
        if ("boolean" !== typeof xx) throw new TypeError("newFlip must be a boolean.");
        this.flip = xx
      }
      setTimestamp(xx) {
        if (!Number.isFinite(xx)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = xx
      }
      setDuration(xx) {
        if (!Number.isFinite(xx) || xx < 0) throw new TypeError("newDuration must be a non-negative number.");
        this.duration = xx
      }
      setEncodeOptions(xx) {
        if (!xx || "object" !== typeof xx) throw new TypeError("newEncodeOptions must be an object.");
        this.encodeOptions = xx
      } [Symbol.dispose]() {
        this.close()
      }
    }
    const Zx = [],
      jx = [];
    let Yx = 0;
    const Sx = (xx, Ex) => {
      for (const Kx of jx)
        if (Kx.canvas.width === xx && Kx.canvas.height === Ex) return Kx.age = Yx++, {
          canvas: Kx.canvas,
          context: Kx.context,
          isNew: !1
        };
      let Hx;
      if ("undefined" !== typeof OffscreenCanvas) Hx = new OffscreenCanvas(xx, Ex);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Hx = document.createElement("canvas"), Hx.width = xx, Hx.height = Ex
      }
      const rx = Hx.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!rx) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return jx.length >= 3 && jx.splice((0, Kx.G)(jx, (xx => xx.age)), 1), jx.push({
        canvas: Hx,
        context: rx,
        age: Yx++
      }), {
        canvas: Hx,
        context: rx,
        isNew: !0
      }
    };
    class dx {
      constructor(xx) {
        if (void 0 !== xx) {
          if (!xx || "object" !== typeof xx) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Ex = Object.keys(Kx.g);
          if (null != xx.primaries && !Ex.includes(xx.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Ex.join(", ")}.`);
          const Hx = Object.keys(Kx.y);
          if (null != xx.transfer && !Hx.includes(xx.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Hx.join(", ")}.`);
          const rx = Object.keys(Kx.r);
          if (null != xx.matrix && !rx.includes(xx.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${rx.join(", ")}.`);
          if (null != xx.fullRange && "boolean" !== typeof xx.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
        }
        this.primaries = xx?.primaries ?? null, this.transfer = xx?.transfer ?? null, this.matrix = xx?.matrix ?? null, this.fullRange = xx?.fullRange ?? null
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
    const Gx = xx => "undefined" !== typeof VideoFrame && xx instanceof VideoFrame,
      ux = (xx, Ex, Hx) => {
        const rx = Math.min(xx.left, Ex),
          vx = Math.min(xx.top, Hx),
          Bx = Math.min(xx.width, Ex - rx),
          ox = Math.min(xx.height, Hx - vx);
        return (0, Kx.K)(Bx >= 0), (0, Kx.K)(ox >= 0), {
          left: rx,
          top: vx,
          width: Bx,
          height: ox
        }
      },
      ax = (xx, Ex) => {
        if (!xx || "object" !== typeof xx) throw new TypeError(Ex + "crop, when provided, must be an object.");
        if (!Number.isInteger(xx.left) || xx.left < 0) throw new TypeError(Ex + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(xx.top) || xx.top < 0) throw new TypeError(Ex + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(xx.width) || xx.width < 0) throw new TypeError(Ex + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(xx.height) || xx.height < 0) throw new TypeError(Ex + "crop.height must be a non-negative integer.")
      },
      Rx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.colorSpace && !["display-p3", "srgb"].includes(xx.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== xx.format && "string" !== typeof xx.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== xx.layout) {
          if (!Array.isArray(xx.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Ex of xx.layout) {
            if (!Ex || "object" !== typeof Ex) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Ex.offset) || Ex.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Ex.stride) || Ex.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
          }
        }
        if (void 0 !== xx.rect) {
          if (!xx.rect || "object" !== typeof xx.rect) throw new TypeError("options.rect, when provided, must be an object.");
          if (void 0 !== xx.rect.x && (!Number.isInteger(xx.rect.x) || xx.rect.x < 0)) throw new TypeError("options.rect.x, when provided, must be a non-negative integer.");
          if (void 0 !== xx.rect.y && (!Number.isInteger(xx.rect.y) || xx.rect.y < 0)) throw new TypeError("options.rect.y, when provided, must be a non-negative integer.");
          if (void 0 !== xx.rect.width && (!Number.isInteger(xx.rect.width) || xx.rect.width < 0)) throw new TypeError("options.rect.width, when provided, must be a non-negative integer.");
          if (void 0 !== xx.rect.height && (!Number.isInteger(xx.rect.height) || xx.rect.height < 0)) throw new TypeError("options.rect.height, when provided, must be a non-negative integer.")
        }
      },
      tx = (xx, Ex, Hx) => {
        const Kx = Ax(xx),
          rx = [];
        let vx = 0;
        for (const Bx of Kx) {
          const xx = Math.ceil(Ex / Bx.widthDivisor),
            Kx = Math.ceil(Hx / Bx.heightDivisor),
            ox = xx * Bx.sampleBytes,
            fx = ox * Kx;
          rx.push({
            offset: vx,
            stride: ox
          }), vx += fx
        }
        return rx
      },
      Ax = xx => {
        const Ex = (xx, Ex, Hx, Kx, rx) => {
          const vx = [{
            sampleBytes: xx,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Ex,
            widthDivisor: Hx,
            heightDivisor: Kx
          }, {
            sampleBytes: Ex,
            widthDivisor: Hx,
            heightDivisor: Kx
          }];
          return rx && vx.push({
            sampleBytes: xx,
            widthDivisor: 1,
            heightDivisor: 1
          }), vx
        };
        switch (xx) {
          case "I420":
            return Ex(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Ex(2, 2, 2, 2, !1);
          case "I420A":
            return Ex(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Ex(2, 2, 2, 2, !0);
          case "I422":
            return Ex(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Ex(2, 2, 2, 1, !1);
          case "I422A":
            return Ex(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Ex(2, 2, 2, 1, !0);
          case "I444":
            return Ex(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Ex(2, 2, 1, 1, !1);
          case "I444A":
            return Ex(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Ex(2, 2, 1, 1, !0);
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
            (0, Kx.J)(xx), (0, Kx.K)(!1)
        }
      },
      bx = (xx, Ex) => {
        const Hx = {
            left: 0,
            top: 0,
            width: xx.codedWidth,
            height: xx.codedHeight
          },
          Kx = Ex.rect,
          rx = Qx(Hx, Kx, xx.codedWidth, xx.codedHeight, xx.format),
          vx = Ex.layout;
        let Bx;
        if (Ex.format && Ex.format !== xx.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Ex.format)) throw new Error("NotSupportedError: Invalid destination format.");
          Bx = Ex.format
        } else Bx = xx.format;
        return wx(rx, Bx, vx)
      },
      Qx = (xx, Ex, Hx, Kx, rx) => {
        const vx = {
          ...xx
        };
        if (void 0 !== Ex) {
          if (0 === Ex.width || 0 === Ex.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Ex.x || 0) + (Ex.width || 0) > Hx) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Ex.y || 0) + (Ex.height || 0) > Kx) throw new TypeError("visibleRect exceeds codedHeight.");
          vx.x = Ex.x || 0, vx.y = Ex.y || 0, vx.width = Ex.width || 0, vx.height = Ex.height || 0
        }
        if (!nx(rx, vx)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return vx
      },
      nx = (xx, Ex) => {
        if (null === xx) return !0;
        const Hx = Ax(xx);
        for (let Kx = 0; Kx < Hx.length; Kx++) {
          const xx = Hx[Kx],
            rx = xx.widthDivisor,
            vx = xx.heightDivisor;
          if ((Ex.x || 0) % rx !== 0) return !1;
          if ((Ex.y || 0) % vx !== 0) return !1
        }
        return !0
      },
      wx = (xx, Ex, Hx) => {
        const Kx = Ax(Ex),
          rx = Kx.length;
        if (void 0 !== Hx && Hx.length !== rx) throw new TypeError(`Layout must have ${rx} planes.`);
        let vx = 0;
        const Bx = [],
          ox = [];
        for (let fx = 0; fx < rx; fx++) {
          const Ex = Kx[fx],
            rx = Ex.sampleBytes,
            cx = Ex.widthDivisor,
            Tx = Ex.heightDivisor,
            px = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (px.sourceTop = Math.ceil(Math.trunc(xx.y || 0) / Tx), px.sourceHeight = Math.ceil(Math.trunc(xx.height || 0) / Tx), px.sourceLeftBytes = Math.floor(Math.trunc(xx.x || 0) / cx) * rx, px.sourceWidthBytes = Math.floor(Math.trunc(xx.width || 0) / cx) * rx, void 0 !== Hx) {
            const xx = Hx[fx];
            if (xx.stride < px.sourceWidthBytes) throw new TypeError(`Stride for plane ${fx} is too small.`);
            px.destinationOffset = xx.offset, px.destinationStride = xx.stride
          } else px.destinationOffset = vx, px.destinationStride = px.sourceWidthBytes;
          const hx = px.destinationStride * px.sourceHeight + px.destinationOffset;
          if (hx > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          ox.push(hx), vx = Math.max(vx, hx);
          for (let xx = 0; xx < fx; xx++) {
            const Ex = Bx[xx];
            if (!(ox[fx] <= Ex.destinationOffset || ox[xx] <= px.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          Bx.push(px)
        }
        return {
          allocationSize: vx,
          computedLayouts: Bx
        }
      },
      Dx = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Fx {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Xx {
      get microsecondTimestamp() {
        return Math.trunc(Kx.u * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(Kx.u * this.duration)
      }
      constructor(xx) {
        if (this._closed = !1, lx(xx)) {
          if (null === xx.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = xx, this.format = xx.format, this.sampleRate = xx.sampleRate, this.numberOfFrames = xx.numberOfFrames, this.numberOfChannels = xx.numberOfChannels, this.timestamp = xx.timestamp / 1e6, this.duration = xx.numberOfFrames / xx.sampleRate
        } else if (xx instanceof Fx) {
          if (this._data = xx, xx._referenceCount++, this.format = xx.getFormat(), !Dx.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = xx.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = xx.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = xx.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = xx.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!xx || "object" !== typeof xx) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!Dx.has(xx.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(xx.sampleRate) || xx.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(xx.numberOfChannels) || 0 === xx.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(xx?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Ex = xx.data.byteLength / (qx(xx.format) * xx.numberOfChannels);
          if (!Number.isInteger(Ex)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Hx;
          if (this.format = xx.format, this.sampleRate = xx.sampleRate, this.numberOfFrames = Ex, this.numberOfChannels = xx.numberOfChannels, this.timestamp = xx.timestamp, this.duration = Ex / xx.sampleRate, xx.data instanceof ArrayBuffer) Hx = new Uint8Array(xx.data);
          else {
            if (!ArrayBuffer.isView(xx.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Hx = new Uint8Array(xx.data.buffer, xx.data.byteOffset, xx.data.byteLength)
          }
          const Kx = this.numberOfFrames * this.numberOfChannels * qx(this.format);
          if (Hx.byteLength < Kx) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Hx
        }
        cx?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(xx) {
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (!Number.isInteger(xx.planeIndex) || xx.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== xx.format && !Dx.has(xx.format)) throw new TypeError("Invalid format.");
        if (void 0 !== xx.frameOffset && (!Number.isInteger(xx.frameOffset) || xx.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== xx.frameCount && (!Number.isInteger(xx.frameCount) || xx.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Ex = xx.format ?? this.format,
          Hx = xx.frameOffset ?? 0;
        if (Hx >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const Kx = void 0 !== xx.frameCount ? xx.frameCount : this.numberOfFrames - Hx;
        if (Kx > this.numberOfFrames - Hx) throw new RangeError("frameCount out of range");
        const rx = qx(Ex),
          vx = gx(Ex);
        if (vx && xx.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!vx && 0 !== xx.planeIndex) throw new RangeError("planeIndex out of range");
        return (vx ? Kx : Kx * this.numberOfChannels) * rx
      }
      copyTo(xx, Ex) {
        if (!(0, Kx.Ab)(xx)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Ex || "object" !== typeof Ex) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Ex.planeIndex) || Ex.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Ex.format && !Dx.has(Ex.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Ex.frameOffset && (!Number.isInteger(Ex.frameOffset) || Ex.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Ex.frameCount && (!Number.isInteger(Ex.frameCount) || Ex.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Hx,
          frameCount: rx,
          frameOffset: vx
        } = Ex;
        let {
          planeIndex: Bx
        } = Ex, ox = this.format;
        const fx = Hx ?? this.format;
        if (!fx) throw new Error("Destination format not determined");
        const cx = this.numberOfFrames,
          Tx = this.numberOfChannels,
          px = vx ?? 0;
        if (px >= cx) throw new RangeError("frameOffset out of range");
        const hx = void 0 !== rx ? rx : cx - px;
        if (hx > cx - px) throw new RangeError("frameCount out of range");
        const Px = qx(fx),
          Zx = gx(fx);
        if (Zx && Bx >= Tx) throw new RangeError("planeIndex out of range");
        if (!Zx && 0 !== Bx) throw new RangeError("planeIndex out of range");
        const jx = (Zx ? hx : hx * Tx) * Px;
        if (xx.byteLength < jx) throw new RangeError("Destination buffer is too small");
        const Yx = (0, Kx.od)(xx),
          Sx = Ix(fx);
        if (lx(this._data)) {
          if ((0, Kx.Xb)() && Tx > 2 && fx !== ox) return void Ux(this._data, Yx, ox, fx, Tx, Bx, px, hx);
          try {
            return void this._data.copyTo(xx, {
              planeIndex: Bx,
              frameOffset: px,
              frameCount: hx,
              format: fx
            })
          } catch (tx) {
            if ("f32-planar" === fx) throw tx;
            ox = "f32-planar"
          }
        }
        const dx = Vx(ox),
          Gx = qx(ox),
          ux = gx(ox);
        let ax;
        if (this._data instanceof Fx) {
          const xx = xx => {
            const Ex = this._data.getDataPlane(xx);
            if (!(Ex instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Hx = cx * Gx * (ux ? 1 : Tx);
            if (Ex.byteLength !== Hx) throw new TypeError(`Data plane ${xx} has invalid size. Expected exactly ${Hx} bytes, got ${Ex.byteLength} bytes.`);
            return Ex
          };
          if (ux)
            if (Zx) ax = xx(Bx), Bx = 0;
            else {
              ax = new Uint8Array(cx * Gx * Tx);
              for (let Ex = 0; Ex < Tx; Ex++) {
                const Hx = xx(Ex);
                ax.set(Hx, Ex * cx * Gx)
              }
            }
          else ax = xx(0)
        } else if (this._data instanceof Uint8Array) ax = this._data;
        else if ((0, Kx.K)("f32-planar" === ox), Zx) ax = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: Bx
        })), this._data.copyTo(ax, {
          format: "f32-planar",
          planeIndex: Bx
        }), Bx = 0;
        else {
          ax = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Tx);
          for (let xx = 0; xx < Tx; xx++) this._data.copyTo(ax.subarray(xx * cx * Gx, (xx + 1) * cx * Gx), {
            format: "f32-planar",
            planeIndex: xx
          })
        }
        const Rx = (0, Kx.od)(ax);
        for (let Kx = 0; Kx < hx; Kx++)
          if (Zx) {
            let xx;
            xx = ux ? (Bx * cx + (Kx + px)) * Gx : ((Kx + px) * Tx + Bx) * Gx;
            Sx(Yx, Kx * Px, dx(Rx, xx))
          } else
            for (let xx = 0; xx < Tx; xx++) {
              let Ex;
              Ex = ux ? (xx * cx + (Kx + px)) * Gx : ((Kx + px) * Tx + xx) * Gx;
              Sx(Yx, (Kx * Tx + xx) * Px, dx(Rx, Ex))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Fx) {
          const xx = new Xx(this._data);
          return xx.setTimestamp(this.timestamp), xx
        }
        if (lx(this._data)) {
          const xx = new Xx(this._data.clone());
          return xx.setTimestamp(this.timestamp), xx
        }
        return new Xx({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(xx) || xx < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Ex) || Ex < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (xx > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Ex > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Ex < xx) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Hx = Ex - xx,
          Kx = qx(this.format);
        let rx;
        if (gx(this.format)) {
          const Ex = Hx * Kx;
          if (rx = new Uint8Array(Ex * this.numberOfChannels), Hx > 0)
            for (let Kx = 0; Kx < this.numberOfChannels; Kx++) this.copyTo(rx.subarray(Kx * Ex, (Kx + 1) * Ex), {
              planeIndex: Kx,
              format: this.format,
              frameOffset: xx,
              frameCount: Hx
            })
        } else rx = new Uint8Array(Hx * this.numberOfChannels * Kx), Hx > 0 && this.copyTo(rx, {
          planeIndex: 0,
          format: this.format,
          frameOffset: xx,
          frameCount: Hx
        });
        return new Xx({
          data: rx,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + xx / this.sampleRate
        })
      }
      close() {
        this._closed || (cx?.unregister(this), this._data instanceof Fx ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : lx(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Fx ? this._createAudioDataFromData() : lx(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (gx(this.format)) {
          const xx = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Ex = new ArrayBuffer(xx * this.numberOfChannels);
          for (let Hx = 0; Hx < this.numberOfChannels; Hx++) this.copyTo(new Uint8Array(Ex, Hx * xx, xx), {
            planeIndex: Hx,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Ex
          })
        } {
          const xx = new ArrayBuffer(this.allocationSize({
            planeIndex: 0,
            format: this.format
          }));
          return this.copyTo(xx, {
            planeIndex: 0,
            format: this.format
          }), new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: xx
          })
        }
      }
      toAudioBuffer() {
        if (this._closed) throw new Error("AudioSample is closed.");
        const xx = new AudioBuffer({
            numberOfChannels: this.numberOfChannels,
            length: this.numberOfFrames,
            sampleRate: this.sampleRate
          }),
          Ex = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Hx = 0; Hx < this.numberOfChannels; Hx++) this.copyTo(Ex, {
          planeIndex: Hx,
          format: "f32-planar"
        }), xx.copyToChannel(Ex, Hx);
        return xx
      }
      setTimestamp(xx) {
        if (!Number.isFinite(xx)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = xx
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(xx, Ex) {
        if (!(xx instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Hx = xx.numberOfChannels,
          Kx = xx.sampleRate,
          rx = xx.length,
          vx = Math.floor(24e4 / Hx);
        let Bx = 0,
          ox = rx;
        for (; ox > 0;) {
          const rx = Math.min(vx, ox),
            fx = new Float32Array(Hx * rx);
          for (let Ex = 0; Ex < Hx; Ex++) xx.copyFromChannel(fx.subarray(Ex * rx, (Ex + 1) * rx), Ex, Bx);
          yield new Xx({
            format: "f32-planar",
            sampleRate: Kx,
            numberOfFrames: rx,
            numberOfChannels: Hx,
            timestamp: Ex + Bx / Kx,
            data: fx
          }), Bx += rx, ox -= rx
        }
      }
      static fromAudioBuffer(xx, Ex) {
        if (!(xx instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Hx = xx.numberOfChannels,
          Kx = xx.sampleRate,
          rx = xx.length,
          vx = Math.floor(24e4 / Hx);
        let Bx = 0,
          ox = rx;
        const fx = [];
        for (; ox > 0;) {
          const rx = Math.min(vx, ox),
            cx = new Float32Array(Hx * rx);
          for (let Ex = 0; Ex < Hx; Ex++) xx.copyFromChannel(cx.subarray(Ex * rx, (Ex + 1) * rx), Ex, Bx);
          const Tx = new Xx({
            format: "f32-planar",
            sampleRate: Kx,
            numberOfFrames: rx,
            numberOfChannels: Hx,
            timestamp: Ex + Bx / Kx,
            data: cx
          });
          fx.push(Tx), Bx += rx, ox -= rx
        }
        return fx
      }
    }
    const qx = xx => {
        switch (xx) {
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
      gx = xx => {
        switch (xx) {
          case "u8-planar":
          case "s16-planar":
          case "s32-planar":
          case "f32-planar":
            return !0;
          default:
            return !1
        }
      },
      Vx = xx => {
        switch (xx) {
          case "u8":
          case "u8-planar":
            return (xx, Ex) => (xx.getUint8(Ex) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (xx, Ex) => xx.getInt16(Ex, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (xx, Ex) => xx.getInt32(Ex, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (xx, Ex) => xx.getFloat32(Ex, !0)
        }
      },
      Ix = xx => {
        switch (xx) {
          case "u8":
          case "u8-planar":
            return (xx, Ex, Hx) => xx.setUint8(Ex, (0, Kx.Z)(Math.round(128 * Hx) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (xx, Ex, Hx) => xx.setInt16(Ex, (0, Kx.Z)(Math.round(32768 * Hx), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (xx, Ex, Hx) => xx.setInt32(Ex, (0, Kx.Z)(Math.round(2147483648 * Hx), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (xx, Ex, Hx) => xx.setFloat32(Ex, Hx, !0)
        }
      },
      lx = xx => "undefined" !== typeof AudioData && xx instanceof AudioData,
      yx = xx => {
        switch (xx) {
          case "u8-planar":
            return "u8";
          case "s16-planar":
            return "s16";
          case "s32-planar":
            return "s32";
          case "f32-planar":
            return "f32";
          default:
            return xx
        }
      },
      Ux = (xx, Ex, Hx, rx, vx, Bx, ox, fx) => {
        const cx = Vx(Hx),
          Tx = Ix(rx),
          px = qx(Hx),
          hx = qx(rx),
          Px = gx(Hx);
        if (gx(rx))
          if (Px) {
            const rx = new ArrayBuffer(fx * px),
              vx = (0, Kx.od)(rx);
            xx.copyTo(rx, {
              planeIndex: Bx,
              frameOffset: ox,
              frameCount: fx,
              format: Hx
            });
            for (let xx = 0; xx < fx; xx++) {
              Tx(Ex, xx * hx, cx(vx, xx * px))
            }
          } else {
            const rx = new ArrayBuffer(fx * vx * px),
              Px = (0, Kx.od)(rx);
            xx.copyTo(rx, {
              planeIndex: 0,
              frameOffset: ox,
              frameCount: fx,
              format: Hx
            });
            for (let xx = 0; xx < fx; xx++) {
              Tx(Ex, xx * hx, cx(Px, (xx * vx + Bx) * px))
            }
          }
        else if (Px) {
          const rx = new ArrayBuffer(fx * px),
            Bx = (0, Kx.od)(rx);
          for (let Kx = 0; Kx < vx; Kx++) {
            xx.copyTo(rx, {
              planeIndex: Kx,
              frameOffset: ox,
              frameCount: fx,
              format: Hx
            });
            for (let xx = 0; xx < fx; xx++) {
              Tx(Ex, (xx * vx + Kx) * hx, cx(Bx, xx * px))
            }
          }
        } else {
          const rx = new ArrayBuffer(fx * vx * px),
            Bx = (0, Kx.od)(rx);
          xx.copyTo(rx, {
            planeIndex: 0,
            frameOffset: ox,
            frameCount: fx,
            format: Hx
          });
          for (let xx = 0; xx < fx; xx++)
            for (let Hx = 0; Hx < vx; Hx++) {
              const Kx = xx * vx + Hx;
              Tx(Ex, Kx * hx, cx(Bx, Kx * px))
            }
        }
      },
      kx = (xx, Ex) => {
        const Hx = xx.allocationSize({
            format: Ex,
            planeIndex: 0
          }),
          Kx = new ArrayBuffer(Hx);
        return xx.copyTo(Kx, {
          format: Ex,
          planeIndex: 0
        }), new Xx({
          data: Kx,
          format: Ex,
          numberOfChannels: xx.numberOfChannels,
          sampleRate: xx.sampleRate,
          timestamp: xx.timestamp,
          duration: xx.duration
        })
      }
  },
  41205: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx,
      g: () => cx,
      i: () => vx,
      j: () => fx
    });
    const Kx = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      rx = /^WEBVTT(.|\n)*?\n{2}/,
      vx = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class Bx {
      constructor(xx) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = xx
      }
      parse(xx) {
        let Ex;
        if (xx = xx.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Kx.lastIndex = 0, !this.preambleText) {
          if (!rx.test(xx)) throw new Error("WebVTT preamble incorrect.");
          Ex = Kx.exec(xx);
          const Hx = xx.slice(0, Ex?.index ?? xx.length).trimEnd();
          if (!Hx) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Hx, Ex && (xx = xx.slice(Ex.index), Kx.lastIndex = 0)
        }
        for (; Ex = Kx.exec(xx);) {
          const Hx = xx.slice(0, Ex.index),
            rx = Ex[1],
            vx = Ex.index + Ex[0].length,
            Bx = xx.indexOf("\n", vx) + 1,
            ox = xx.slice(vx, Bx).trim();
          let cx = xx.indexOf("\n\n", vx); - 1 === cx && (cx = xx.length);
          const Tx = fx(Ex[2]),
            px = fx(Ex[3]) - Tx,
            hx = xx.slice(Bx, cx).trim();
          xx = xx.slice(cx).trimStart(), Kx.lastIndex = 0;
          const Px = {
              timestamp: Tx / 1e3,
              duration: px / 1e3,
              text: hx,
              identifier: rx,
              settings: ox,
              notes: Hx
            },
            Zx = {};
          this.preambleEmitted || (Zx.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Px, Zx)
        }
      }
    }
    const ox = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      fx = xx => {
        const Ex = ox.exec(xx);
        if (!Ex) throw new Error("Expected match.");
        return 36e5 * Number(Ex[1] || "0") + 6e4 * Number(Ex[2]) + 1e3 * Number(Ex[3]) + Number(Ex[4])
      },
      cx = xx => {
        const Ex = Math.floor(xx / 36e5),
          Hx = Math.floor(xx % 36e5 / 6e4),
          Kx = Math.floor(xx % 6e4 / 1e3),
          rx = xx % 1e3;
        return Ex.toString().padStart(2, "0") + ":" + Hx.toString().padStart(2, "0") + ":" + Kx.toString().padStart(2, "0") + "." + rx.toString().padStart(3, "0")
      }
  },
  41213: (xx, Ex, Hx) => {
    var Kx;
    Hx.d(Ex, {
      b: () => cx,
      f: () => Tx,
      g: () => hx,
      j: () => Bx
    });
    var rx = Hx(41222),
      vx = Hx(41168);
    "undefined" !== typeof(Kx || (Kx = Hx.t(rx, 2))) && (Kx || (Kx = Hx.t(rx, 2)));
    class Bx extends vx.m {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(xx) {
        !1 !== this._monotonicity && (this._monotonicity = xx)
      }
      _dispatchWrite(xx, Ex) {
        this.onwrite?.(xx, Ex), this._emit("write", {
          start: xx,
          end: Ex
        })
      }
      slice(xx) {
        if (!Number.isInteger(xx) || xx < 0) throw new TypeError("offset must be a non-negative integer.");
        return new px(this, xx)
      }
    }
    const ox = 65536,
      fx = 2 ** 32;
    class cx extends Bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !xx || "object" !== typeof xx) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== xx.onFinalize && "function" !== typeof xx.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = xx, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(ox, {
            maxByteLength: fx
          })
        } catch {
          this._buffer = new ArrayBuffer(ox), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(ox);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(xx) {
        let Ex = this._buffer.byteLength;
        for (; Ex < xx;) Ex *= 2;
        if (Ex !== this._buffer.byteLength) {
          if (Ex > fx) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Ex);
          else {
            const xx = new ArrayBuffer(Ex),
              Hx = new Uint8Array(xx);
            Hx.set(this._bytes, 0), this._buffer = xx, this._bytes = Hx
          }
        }
      }
      _start() {}
      _write(xx, Ex) {
        this._ensureSize(Ex + xx.byteLength), this._bytes.set(xx, Ex), this._maxPos = Math.max(this._maxPos, Ex + xx.byteLength), this._dispatchWrite(Ex, Ex + xx.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(xx, Ex) {
        return this._bytes.slice(xx, Ex)
      }
    }
    class Tx extends Bx {
      _start() {}
      _write(xx, Ex) {
        this._dispatchWrite(Ex, Ex + xx.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class px extends Bx {
      constructor(xx, Ex) {
        super(), this._baseTarget = xx, this._offset = Ex
      }
      _start() {}
      _write(xx, Ex) {
        this._baseTarget._write(xx, this._offset + Ex), this._dispatchWrite(Ex, Ex + xx.byteLength)
      }
      _flush() {
        return this._baseTarget._flush()
      }
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
      _setMonotonicity(xx) {
        super._setMonotonicity(xx), this._baseTarget._setMonotonicity(xx)
      }
    }
    class hx {
      constructor(xx, Ex) {
        if (this.rootPath = xx, this.getTarget = Ex, "string" !== typeof xx) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Ex) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  41203: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Kx
    });
    const Kx = "Mediabunny v1.61.3"
  },
  41209: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx
    });
    var Kx = Hx(41168);
    class rx {
      constructor(xx, Ex) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, xx._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = xx, xx._setMonotonicity(Ex), xx._writerAcquired = !0
      }
      start() {
        (0, Kx.K)(!this.started), this.target._start(), this.started = !0
      }
      write(xx) {
        (0, Kx.K)(this.started && !this.finalized), this.maybeTrackWrites(xx), this.target._write(xx, this.pos), this.pos += xx.byteLength
      }
      seek(xx) {
        this.pos = xx
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, Kx.K)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, Kx.K)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(xx) {
        if (!this.trackedWrites) return;
        let Ex = this.getPos();
        if (Ex < this.trackedStart) {
          if (Ex + xx.byteLength <= this.trackedStart) return;
          xx = xx.subarray(this.trackedStart - Ex), Ex = 0
        }
        const Hx = Ex + xx.byteLength - this.trackedStart;
        let Kx = this.trackedWrites.byteLength;
        for (; Kx < Hx;) Kx *= 2;
        if (Kx !== this.trackedWrites.byteLength) {
          const xx = new Uint8Array(Kx);
          xx.set(this.trackedWrites, 0), this.trackedWrites = xx
        }
        this.trackedWrites.set(xx, Ex - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Ex + xx.byteLength)
      }
      startTrackingWrites() {
        this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
      }
      stopTrackingWrites() {
        if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
        const xx = {
          data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
          start: this.trackedStart,
          end: this.trackedEnd
        };
        return this.trackedWrites = null, xx
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);