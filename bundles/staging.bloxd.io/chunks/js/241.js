/*! For license information please see 2goem.241.58788b90.chunk.js.LICENSE.txt */
export const id = 241;
export const ids = [241];
export const modules = {
  42166: (xx, Hx, Ox) => {
    function rx() {
      return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
    }

    function Kx(xx) {
      return xx instanceof Uint8Array && (!rx() || !Buffer.isBuffer(xx))
    }

    function hx(xx) {
      return xx instanceof ArrayBuffer
    }

    function cx(xx) {
      return !!rx() && Buffer.isBuffer(xx)
    }
    var Jx = Ox(42168).c,
      tx = Ox(42173).b,
      Sx = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
    Hx.b = function(xx) {
      if (!Kx(xx) && !hx(xx) && !cx(xx)) throw new TypeError(Sx);
      var Hx = !1,
        Ox = !1;
      Kx(xx) ? Hx = !0 : hx(xx) && (Ox = !0, xx = new Uint8Array(xx));
      var rx, Jx, Dx, ox = new tx(xx),
        ix = ox.maxCompressedLength();
      if (Hx ? (rx = new Uint8Array(ix), Dx = ox.compressToBuffer(rx)) : Ox ? (rx = new ArrayBuffer(ix), Jx = new Uint8Array(rx), Dx = ox.compressToBuffer(Jx)) : (rx = Buffer.alloc(ix), Dx = ox.compressToBuffer(rx)), !rx.slice) {
        var Xx = new Uint8Array(Array.prototype.slice.call(rx, 0, Dx));
        if (Hx) return Xx;
        if (Ox) return Xx.buffer;
        throw new Error("Not implemented")
      }
      return rx.slice(0, Dx)
    }
  },
  42173: (xx, Hx) => {
    var Ox = new Array(15);

    function rx(xx, Hx) {
      return 506832829 * xx >>> Hx
    }

    function Kx(xx, Hx) {
      return xx[Hx] + (xx[Hx + 1] << 8) + (xx[Hx + 2] << 16) + (xx[Hx + 3] << 24)
    }

    function hx(xx, Hx, Ox) {
      return xx[Hx] === xx[Ox] && xx[Hx + 1] === xx[Ox + 1] && xx[Hx + 2] === xx[Ox + 2] && xx[Hx + 3] === xx[Ox + 3]
    }

    function cx(xx, Hx, Ox, rx, Kx) {
      return Ox <= 60 ? (rx[Kx] = Ox - 1 << 2, Kx += 1) : Ox < 256 ? (rx[Kx] = 240, rx[Kx + 1] = Ox - 1, Kx += 2) : (rx[Kx] = 244, rx[Kx + 1] = Ox - 1 & 255, rx[Kx + 2] = Ox - 1 >>> 8, Kx += 3),
        function(xx, Hx, Ox, rx, Kx) {
          var hx;
          for (hx = 0; hx < Kx; hx++) Ox[rx + hx] = xx[Hx + hx]
        }(xx, Hx, rx, Kx, Ox), Kx + Ox
    }

    function Jx(xx, Hx, Ox, rx) {
      return rx < 12 && Ox < 2048 ? (xx[Hx] = 1 + (rx - 4 << 2) + (Ox >>> 8 << 5), xx[Hx + 1] = 255 & Ox, Hx + 2) : (xx[Hx] = 2 + (rx - 1 << 2), xx[Hx + 1] = 255 & Ox, xx[Hx + 2] = Ox >>> 8, Hx + 3)
    }

    function tx(xx, Hx, Ox, rx) {
      for (; rx >= 68;) Hx = Jx(xx, Hx, Ox, 64), rx -= 64;
      return rx > 64 && (Hx = Jx(xx, Hx, Ox, 60), rx -= 60), Jx(xx, Hx, Ox, rx)
    }

    function Sx(xx, Hx, Jx, Sx, Dx) {
      for (var ox = 1; 1 << ox <= Jx && ox <= 14;) ox += 1;
      var ix = 32 - (ox -= 1);
      "undefined" === typeof Ox[ox] && (Ox[ox] = new Uint16Array(1 << ox));
      var Xx, Ix = Ox[ox];
      for (Xx = 0; Xx < Ix.length; Xx++) Ix[Xx] = 0;
      var jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx = Hx + Jx,
        ux = Hx,
        dx = Hx,
        Gx = !0;
      if (Jx >= 15)
        for (jx = Fx - 15, Ax = rx(Kx(xx, Hx += 1), ix); Gx;) {
          ax = 32, fx = Hx;
          do {
            if (Nx = Ax, Px = ax >>> 5, ax += 1, fx = (Hx = fx) + Px, Hx > jx) {
              Gx = !1;
              break
            }
            Ax = rx(Kx(xx, fx), ix), Tx = ux + Ix[Nx], Ix[Nx] = Hx - ux
          } while (!hx(xx, Hx, Tx));
          if (!Gx) break;
          Dx = cx(xx, dx, Hx - dx, Sx, Dx);
          do {
            for (zx = Hx, Wx = 4; Hx + Wx < Fx && xx[Hx + Wx] === xx[Tx + Wx];) Wx += 1;
            if (Hx += Wx, Dx = tx(Sx, Dx, zx - Tx, Wx), dx = Hx, Hx >= jx) {
              Gx = !1;
              break
            }
            Ix[rx(Kx(xx, Hx - 1), ix)] = Hx - 1 - ux, Tx = ux + Ix[Yx = rx(Kx(xx, Hx), ix)], Ix[Yx] = Hx - ux
          } while (hx(xx, Hx, Tx));
          if (!Gx) break;
          Ax = rx(Kx(xx, Hx += 1), ix)
        }
      return dx < Fx && (Dx = cx(xx, dx, Fx - dx, Sx, Dx)), Dx
    }

    function Dx(xx) {
      this.array = xx
    }
    Dx.prototype.maxCompressedLength = function() {
      var xx = this.array.length;
      return 32 + xx + Math.floor(xx / 6)
    }, Dx.prototype.compressToBuffer = function(xx) {
      var Hx, Ox = this.array,
        rx = Ox.length,
        Kx = 0,
        hx = 0;
      for (hx = function(xx, Hx, Ox) {
          do {
            Hx[Ox] = 127 & xx, (xx >>>= 7) > 0 && (Hx[Ox] += 128), Ox += 1
          } while (xx > 0);
          return Ox
        }(rx, xx, hx); Kx < rx;) hx = Sx(Ox, Kx, Hx = Math.min(rx - Kx, 65536), xx, hx), Kx += Hx;
      return hx
    }, Hx.b = Dx
  },
  42168: (xx, Hx) => {
    var Ox = [0, 255, 65535, 16777215, 4294967295];

    function rx(xx, Hx, Ox, rx, Kx) {
      var hx;
      for (hx = 0; hx < Kx; hx++) Ox[rx + hx] = xx[Hx + hx]
    }

    function Kx(xx, Hx, Ox, rx) {
      var Kx;
      for (Kx = 0; Kx < rx; Kx++) xx[Hx + Kx] = xx[Hx - Ox + Kx]
    }

    function hx(xx) {
      this.array = xx, this.pos = 0
    }
    hx.prototype.readUncompressedLength = function() {
      for (var xx, Hx, Ox = 0, rx = 0; rx < 32 && this.pos < this.array.length;) {
        if (xx = this.array[this.pos], this.pos += 1, (Hx = 127 & xx) << rx >>> rx !== Hx) return -1;
        if (Ox |= Hx << rx, xx < 128) return Ox;
        rx += 7
      }
      return -1
    }, hx.prototype.uncompressToBuffer = function(xx) {
      for (var Hx, hx, cx, Jx, tx = this.array, Sx = tx.length, Dx = this.pos, ox = 0; Dx < tx.length;)
        if (Hx = tx[Dx], Dx += 1, 0 === (3 & Hx)) {
          if ((hx = 1 + (Hx >>> 2)) > 60) {
            if (Dx + 3 >= Sx) return !1;
            cx = hx - 60, hx = 1 + ((hx = tx[Dx] + (tx[Dx + 1] << 8) + (tx[Dx + 2] << 16) + (tx[Dx + 3] << 24)) & Ox[cx]), Dx += cx
          }
          if (Dx + hx > Sx) return !1;
          rx(tx, Dx, xx, ox, hx), Dx += hx, ox += hx
        } else {
          switch (3 & Hx) {
            case 1:
              hx = 4 + (Hx >>> 2 & 7), Jx = tx[Dx] + (Hx >>> 5 << 8), Dx += 1;
              break;
            case 2:
              if (Dx + 1 >= Sx) return !1;
              hx = 1 + (Hx >>> 2), Jx = tx[Dx] + (tx[Dx + 1] << 8), Dx += 2;
              break;
            case 3:
              if (Dx + 3 >= Sx) return !1;
              hx = 1 + (Hx >>> 2), Jx = tx[Dx] + (tx[Dx + 1] << 8) + (tx[Dx + 2] << 16) + (tx[Dx + 3] << 24), Dx += 4
          }
          if (0 === Jx || Jx > ox) return !1;
          Kx(xx, ox, Jx, hx), ox += hx
        } return !0
    }, Hx.c = hx
  },
  38213: xx => {
    xx.exports = function(xx, Hx, Ox, rx) {
      var Kx = self || window;
      try {
        try {
          var hx;
          try {
            hx = new Kx.Blob([xx])
          } catch (Sx) {
            (hx = new(Kx.BlobBuilder || Kx.WebKitBlobBuilder || Kx.MozBlobBuilder || Kx.MSBlobBuilder)).append(xx), hx = hx.getBlob()
          }
          var cx = Kx.URL || Kx.webkitURL,
            Jx = cx.createObjectURL(hx),
            tx = new Kx[Hx](Jx, Ox);
          return cx.revokeObjectURL(Jx), tx
        } catch (Sx) {
          return new Kx[Hx]("data:application/javascript,".concat(encodeURIComponent(xx)), Ox)
        }
      } catch (Sx) {
        if (!rx) throw Error("Inline worker is not supported");
        return new Kx[Hx](rx, Ox)
      }
    }
  },
  42278: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      f: () => Kx,
      h: () => Sx,
      i: () => Xx,
      l: () => cx,
      p: () => Ix
    });
    var rx = Ox(42280);
    const Kx = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
      hx = [-1, 1, 2, 3, 4, 5, 6, 8],
      cx = xx => {
        if (!xx || xx.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
        const Hx = new rx.b(xx),
          Ox = Jx(Hx),
          {
            frequencyIndex: Kx,
            sampleRate: cx
          } = tx(Hx),
          Sx = Hx.readBits(4);
        let Dx = null;
        Sx >= 1 && Sx <= 7 && (Dx = hx[Sx]);
        let ox = Ox,
          ix = !1,
          Xx = cx;
        if (5 === Ox || 29 === Ox) ix = 29 === Ox, Xx = tx(Hx).sampleRate, ox = Jx(Hx), 22 === ox && Hx.skipBits(4);
        else
          for (; Hx.getBitsLeft() > 15;) {
            const xx = Hx.pos;
            if (695 === Hx.readBits(11)) {
              5 === Jx(Hx) && Hx.readBits(1) && (Xx = tx(Hx).sampleRate, Hx.getBitsLeft() > 11 && 1352 === Hx.readBits(11) && (ix = !!Hx.readBits(1)));
              break
            }
            Hx.pos = xx + 1
          }
        return null !== Dx && Dx > 1 && (ix = !1), {
          objectType: Ox,
          coreObjectType: ox,
          frequencyIndex: Kx,
          channelConfiguration: Sx,
          outputSampleRate: Xx,
          outputNumberOfChannels: ix && 1 === Dx ? 2 : Dx
        }
      },
      Jx = xx => {
        const Hx = xx.readBits(5);
        return 31 === Hx ? 32 + xx.readBits(6) : Hx
      },
      tx = xx => {
        const Hx = xx.readBits(4);
        return 15 === Hx ? {
          frequencyIndex: Hx,
          sampleRate: xx.readBits(24)
        } : {
          frequencyIndex: Hx,
          sampleRate: Hx < Kx.length ? Kx[Hx] : null
        }
      },
      Sx = xx => {
        const Hx = 5 === xx.objectType || 29 === xx.objectType,
          Ox = 29 === xx.objectType,
          Kx = Hx ? xx.outputSampleRate / 2 : xx.outputSampleRate,
          cx = Ox ? 1 : xx.outputNumberOfChannels,
          Jx = hx.indexOf(cx);
        if (-1 === Jx) throw new TypeError(`Unsupported number of channels: ${xx.outputNumberOfChannels}`);
        let tx = 16;
        xx.objectType >= 32 && (tx += 6), 15 === ix(Kx) && (tx += 24), Hx && (tx += 9, 15 === ix(xx.outputSampleRate) && (tx += 24));
        const Sx = Math.ceil(tx / 8),
          Xx = new Uint8Array(Sx),
          Ix = new rx.b(Xx);
        return Dx(Ix, xx.objectType), ox(Ix, Kx), Ix.writeBits(4, Jx), Hx && (ox(Ix, xx.outputSampleRate), Dx(Ix, 2)), Ix.writeBits(3, 0), Xx
      },
      Dx = (xx, Hx) => {
        Hx < 32 ? xx.writeBits(5, Hx) : (xx.writeBits(5, 31), xx.writeBits(6, Hx - 32))
      },
      ox = (xx, Hx) => {
        const Ox = ix(Hx);
        xx.writeBits(4, Ox), 15 === Ox && xx.writeBits(24, Hx)
      },
      ix = xx => {
        const Hx = Kx.indexOf(xx);
        return -1 === Hx ? 15 : Hx
      },
      Xx = xx => {
        const Hx = new Uint8Array(7),
          Ox = new rx.b(Hx),
          {
            coreObjectType: Kx,
            frequencyIndex: hx,
            channelConfiguration: cx
          } = xx,
          Jx = Kx - 1;
        return Ox.writeBits(12, 4095), Ox.writeBits(1, 0), Ox.writeBits(2, 0), Ox.writeBits(1, 1), Ox.writeBits(2, Jx), Ox.writeBits(4, hx), Ox.writeBits(1, 0), Ox.writeBits(3, cx), Ox.writeBits(1, 0), Ox.writeBits(1, 0), Ox.writeBits(1, 0), Ox.writeBits(1, 0), Ox.skipBits(13), Ox.writeBits(11, 2047), Ox.writeBits(2, 0), {
          header: Hx,
          bitstream: Ox
        }
      },
      Ix = (xx, Hx) => {
        xx.pos = 30, xx.writeBits(13, Hx)
      }
  },
  42280: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx
    });
    class rx {
      constructor(xx) {
        this.bytes = xx, this.pos = 0
      }
      seekToByte(xx) {
        this.pos = 8 * xx
      }
      readBit() {
        const xx = Math.floor(this.pos / 8),
          Hx = this.bytes[xx] ?? 0,
          Ox = 7 - (7 & this.pos),
          rx = (Hx & 1 << Ox) >> Ox;
        return this.pos++, rx
      }
      readBits(xx) {
        if (1 === xx) return this.readBit();
        let Hx = 0;
        for (let Ox = 0; Ox < xx; Ox++) Hx <<= 1, Hx |= this.readBit();
        return Hx
      }
      writeBits(xx, Hx) {
        const Ox = this.pos + xx;
        for (let rx = this.pos; rx < Ox; rx++) {
          const xx = Math.floor(rx / 8);
          let Kx = this.bytes[xx];
          const hx = 7 - (7 & rx);
          Kx &= ~(1 << hx), Kx |= (Hx & 1 << Ox - rx - 1) >> Ox - rx - 1 << hx, this.bytes[xx] = Kx
        }
        this.pos = Ox
      }
      copyBits(xx, Hx) {
        let Ox = 0;
        for (; Ox < xx - 7; Ox += 8) this.writeBits(8, Hx.readBits(8));
        const rx = xx - Ox;
        rx > 0 && this.writeBits(rx, Hx.readBits(rx))
      }
      readAlignedByte() {
        if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
        const xx = this.pos / 8,
          Hx = this.bytes[xx] ?? 0;
        return this.pos += 8, Hx
      }
      skipBits(xx) {
        this.pos += xx
      }
      getBitsLeft() {
        return 8 * this.bytes.length - this.pos
      }
      clone() {
        const xx = new rx(this.bytes);
        return xx.pos = this.pos, xx
      }
    }
  },
  42291: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => vx,
      f: () => tx,
      j: () => xH,
      l: () => Cx,
      o: () => Sx,
      r: () => Lx,
      u: () => IH,
      w: () => Ax,
      x: () => fx,
      y: () => kx,
      B: () => Px,
      C: () => ex,
      F: () => gx,
      L: () => qx,
      J: () => Tx,
      P: () => dx,
      T: () => Ix,
      X: () => ux,
      _: () => Rx,
      bb: () => ix,
      cb: () => Xx,
      eb: () => yx,
      fb: () => oH,
      gb: () => OH,
      hb: () => Zx,
      jb: () => Vx,
      lb: () => Bx,
      nb: () => ax,
      ob: () => lx
    });
    var rx = Ox(42287),
      Kx = Ox(42266),
      hx = Ox(42296);
    const cx = [48e3, 44100, 32e3],
      Jx = [24e3, 22050, 16e3];
    var tx, Sx, Dx = Ox(42280),
      ox = Ox(42299);
    ! function(xx) {
      xx[xx.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", xx[xx.SLICE_DPA = 2] = "SLICE_DPA", xx[xx.SLICE_DPB = 3] = "SLICE_DPB", xx[xx.SLICE_DPC = 4] = "SLICE_DPC", xx[xx.IDR = 5] = "IDR", xx[xx.SEI = 6] = "SEI", xx[xx.SPS = 7] = "SPS", xx[xx.PPS = 8] = "PPS", xx[xx.AUD = 9] = "AUD", xx[xx.SPS_EXT = 13] = "SPS_EXT"
    }(tx || (tx = {})),
    function(xx) {
      xx[xx.RASL_N = 8] = "RASL_N", xx[xx.RASL_R = 9] = "RASL_R", xx[xx.BLA_W_LP = 16] = "BLA_W_LP", xx[xx.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", xx[xx.VPS_NUT = 32] = "VPS_NUT", xx[xx.SPS_NUT = 33] = "SPS_NUT", xx[xx.PPS_NUT = 34] = "PPS_NUT", xx[xx.AUD_NUT = 35] = "AUD_NUT", xx[xx.PREFIX_SEI_NUT = 39] = "PREFIX_SEI_NUT", xx[xx.SUFFIX_SEI_NUT = 40] = "SUFFIX_SEI_NUT"
    }(Sx || (Sx = {}));
    const ix = function*(xx) {
        let Hx = 0,
          Ox = -1;
        for (; Hx < xx.length - 2;) {
          const rx = xx.indexOf(0, Hx);
          if (-1 === rx || rx >= xx.length - 2) break;
          Hx = rx;
          let Kx = 0;
          Hx + 3 < xx.length && 0 === xx[Hx + 1] && 0 === xx[Hx + 2] && 1 === xx[Hx + 3] ? Kx = 4 : 0 === xx[Hx + 1] && 1 === xx[Hx + 2] && (Kx = 3), 0 !== Kx ? (-1 !== Ox && Hx > Ox && (yield {
            offset: Ox,
            length: Hx - Ox
          }), Ox = Hx + Kx, Hx = Ox) : Hx++
        } - 1 !== Ox && Ox < xx.length && (yield {
          offset: Ox,
          length: xx.length - Ox
        })
      },
      Xx = function*(xx, Hx) {
        let Ox = 0;
        const rx = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
        for (; Ox + Hx <= xx.length;) {
          let xx;
          1 === Hx ? xx = rx.getUint8(Ox) : 2 === Hx ? xx = rx.getUint16(Ox, !1) : 3 === Hx ? xx = (0, Kx.kb)(rx, Ox, !1) : ((0, Kx.I)(4 === Hx), xx = rx.getUint32(Ox, !1)), Ox += Hx, yield {
            offset: Ox,
            length: xx
          }, Ox += xx
        }
      },
      Ix = xx => 31 & xx,
      jx = xx => {
        const Hx = [],
          Ox = xx.length;
        for (let rx = 0; rx < Ox; rx++) rx + 2 < Ox && 0 === xx[rx] && 0 === xx[rx + 1] && 3 === xx[rx + 2] ? (Hx.push(0, 0), rx += 2) : Hx.push(xx[rx]);
        return new Uint8Array(Hx)
      },
      Nx = new Uint8Array([0, 0, 0, 1]),
      Ax = xx => {
        const Hx = xx.reduce(((xx, Hx) => xx + Nx.byteLength + Hx.byteLength), 0),
          Ox = new Uint8Array(Hx);
        let rx = 0;
        for (const Kx of xx) Ox.set(Nx, rx), rx += Nx.byteLength, Ox.set(Kx, rx), rx += Kx.byteLength;
        return Ox
      },
      fx = (xx, Hx) => {
        const Ox = xx.reduce(((xx, Ox) => xx + Hx + Ox.byteLength), 0),
          rx = new Uint8Array(Ox);
        let hx = 0;
        for (const cx of xx) {
          const xx = new DataView(rx.buffer, rx.byteOffset, rx.byteLength);
          switch (Hx) {
            case 1:
              xx.setUint8(hx, cx.byteLength);
              break;
            case 2:
              xx.setUint16(hx, cx.byteLength, !1);
              break;
            case 3:
              (0, Kx.Vc)(xx, hx, cx.byteLength, !1);
              break;
            case 4:
              xx.setUint32(hx, cx.byteLength, !1)
          }
          hx += Hx, rx.set(cx, hx), hx += cx.byteLength
        }
        return rx
      },
      Tx = xx => {
        try {
          const Hx = [],
            Ox = [],
            rx = [];
          for (const Kx of ix(xx)) {
            const hx = xx.subarray(Kx.offset, Kx.offset + Kx.length),
              cx = Ix(hx[0]);
            cx === tx.SPS ? Hx.push(hx) : cx === tx.PPS ? Ox.push(hx) : cx === tx.SPS_EXT && rx.push(hx)
          }
          if (0 === Hx.length) return null;
          if (0 === Ox.length) return null;
          const hx = Hx[0],
            cx = Wx(hx);
          (0, Kx.I)(null !== cx);
          const Jx = 100 === cx.profileIdc || 110 === cx.profileIdc || 122 === cx.profileIdc || 144 === cx.profileIdc;
          return {
            configurationVersion: 1,
            avcProfileIndication: cx.profileIdc,
            profileCompatibility: cx.constraintFlags,
            avcLevelIndication: cx.levelIdc,
            lengthSizeMinusOne: 3,
            sequenceParameterSets: Hx,
            pictureParameterSets: Ox,
            chromaFormat: Jx ? cx.chromaFormatIdc : null,
            bitDepthLumaMinus8: Jx ? cx.bitDepthLumaMinus8 : null,
            bitDepthChromaMinus8: Jx ? cx.bitDepthChromaMinus8 : null,
            sequenceParameterSetExt: Jx ? rx : null
          }
        } catch (Hx) {
          return hx.d._error("Error building AVC Decoder Configuration Record:", Hx), null
        }
      },
      ax = xx => {
        const Hx = [];
        Hx.push(xx.configurationVersion), Hx.push(xx.avcProfileIndication), Hx.push(xx.profileCompatibility), Hx.push(xx.avcLevelIndication), Hx.push(252 | 3 & xx.lengthSizeMinusOne), Hx.push(224 | 31 & xx.sequenceParameterSets.length);
        for (const Ox of xx.sequenceParameterSets) {
          const xx = Ox.byteLength;
          Hx.push(xx >> 8), Hx.push(255 & xx);
          for (let rx = 0; rx < xx; rx++) Hx.push(Ox[rx])
        }
        Hx.push(xx.pictureParameterSets.length);
        for (const Ox of xx.pictureParameterSets) {
          const xx = Ox.byteLength;
          Hx.push(xx >> 8), Hx.push(255 & xx);
          for (let rx = 0; rx < xx; rx++) Hx.push(Ox[rx])
        }
        if ((100 === xx.avcProfileIndication || 110 === xx.avcProfileIndication || 122 === xx.avcProfileIndication || 144 === xx.avcProfileIndication) && null !== xx.chromaFormat) {
          (0, Kx.I)(null !== xx.bitDepthLumaMinus8), (0, Kx.I)(null !== xx.bitDepthChromaMinus8), (0, Kx.I)(null !== xx.sequenceParameterSetExt), Hx.push(252 | 3 & xx.chromaFormat), Hx.push(248 | 7 & xx.bitDepthLumaMinus8), Hx.push(248 | 7 & xx.bitDepthChromaMinus8), Hx.push(xx.sequenceParameterSetExt.length);
          for (const Ox of xx.sequenceParameterSetExt) {
            const xx = Ox.byteLength;
            Hx.push(xx >> 8), Hx.push(255 & xx);
            for (let rx = 0; rx < xx; rx++) Hx.push(Ox[rx])
          }
        }
        return new Uint8Array(Hx)
      },
      Px = xx => {
        try {
          const Hx = (0, Kx.kd)(xx);
          let Ox = 0;
          const rx = Hx.getUint8(Ox++),
            hx = Hx.getUint8(Ox++),
            cx = Hx.getUint8(Ox++),
            Jx = Hx.getUint8(Ox++),
            tx = 3 & Hx.getUint8(Ox++),
            Sx = 31 & Hx.getUint8(Ox++),
            Dx = [];
          for (let Kx = 0; Kx < Sx; Kx++) {
            const rx = Hx.getUint16(Ox, !1);
            Ox += 2, Dx.push(xx.subarray(Ox, Ox + rx)), Ox += rx
          }
          const ox = Hx.getUint8(Ox++),
            ix = [];
          for (let Kx = 0; Kx < ox; Kx++) {
            const rx = Hx.getUint16(Ox, !1);
            Ox += 2, ix.push(xx.subarray(Ox, Ox + rx)), Ox += rx
          }
          const Xx = {
            configurationVersion: rx,
            avcProfileIndication: hx,
            profileCompatibility: cx,
            avcLevelIndication: Jx,
            lengthSizeMinusOne: tx,
            sequenceParameterSets: Dx,
            pictureParameterSets: ix,
            chromaFormat: null,
            bitDepthLumaMinus8: null,
            bitDepthChromaMinus8: null,
            sequenceParameterSetExt: null
          };
          if ((100 === hx || 110 === hx || 122 === hx || 144 === hx) && Ox + 4 <= xx.length) {
            const rx = 3 & Hx.getUint8(Ox++),
              Kx = 7 & Hx.getUint8(Ox++),
              hx = 7 & Hx.getUint8(Ox++),
              cx = Hx.getUint8(Ox++);
            Xx.chromaFormat = rx, Xx.bitDepthLumaMinus8 = Kx, Xx.bitDepthChromaMinus8 = hx;
            const Jx = [];
            for (let tx = 0; tx < cx; tx++) {
              const rx = Hx.getUint16(Ox, !1);
              Ox += 2, Jx.push(xx.subarray(Ox, Ox + rx)), Ox += rx
            }
            Xx.sequenceParameterSetExt = Jx
          }
          return Xx
        } catch (Hx) {
          return hx.d._error("Error deserializing AVC Decoder Configuration Record:", Hx), null
        }
      },
      zx = {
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
      Wx = xx => {
        try {
          const Hx = jx(xx),
            Ox = new Dx.b(Hx);
          Ox.skipBits(1), Ox.skipBits(2);
          if (7 !== Ox.readBits(5)) return null;
          const hx = Ox.readAlignedByte(),
            cx = Ox.readAlignedByte(),
            Jx = Ox.readAlignedByte();
          (0, Kx.pc)(Ox);
          let tx = 1,
            Sx = 0,
            ox = 0,
            ix = 0;
          if (100 === hx || 110 === hx || 122 === hx || 244 === hx || 44 === hx || 83 === hx || 86 === hx || 118 === hx || 128 === hx) {
            tx = (0, Kx.pc)(Ox), 3 === tx && (ix = Ox.readBits(1)), Sx = (0, Kx.pc)(Ox), ox = (0, Kx.pc)(Ox), Ox.skipBits(1);
            if (Ox.readBits(1))
              for (let xx = 0; xx < (3 !== tx ? 8 : 12); xx++) {
                if (Ox.readBits(1)) {
                  const Hx = xx < 6 ? 16 : 64;
                  let rx = 8,
                    hx = 8;
                  for (let xx = 0; xx < Hx; xx++) {
                    if (0 !== hx) {
                      hx = (rx + (0, Kx.sc)(Ox) + 256) % 256
                    }
                    rx = 0 === hx ? rx : hx
                  }
                }
              }
          }(0, Kx.pc)(Ox);
          const Xx = (0, Kx.pc)(Ox);
          if (0 === Xx)(0, Kx.pc)(Ox);
          else if (1 === Xx) {
            Ox.skipBits(1), (0, Kx.sc)(Ox), (0, Kx.sc)(Ox);
            const xx = (0, Kx.pc)(Ox);
            for (let Hx = 0; Hx < xx; Hx++)(0, Kx.sc)(Ox)
          }(0, Kx.pc)(Ox), Ox.skipBits(1);
          const Ix = (0, Kx.pc)(Ox),
            Nx = (0, Kx.pc)(Ox),
            Ax = 16 * (Ix + 1),
            fx = 16 * (Nx + 1);
          let Tx = Ax,
            ax = fx;
          const Px = Ox.readBits(1);
          Px || Ox.skipBits(1), Ox.skipBits(1);
          if (Ox.readBits(1)) {
            const xx = (0, Kx.pc)(Ox),
              Hx = (0, Kx.pc)(Ox),
              rx = (0, Kx.pc)(Ox),
              hx = (0, Kx.pc)(Ox);
            let cx, Jx;
            if (0 === (0 === ix ? tx : 0)) cx = 1, Jx = 2 - Px;
            else {
              cx = 3 === tx ? 1 : 2, Jx = (1 === tx ? 2 : 1) * (2 - Px)
            }
            Tx -= cx * (xx + Hx), ax -= Jx * (rx + hx)
          }
          let Wx = 2,
            Fx = 2,
            ux = 2,
            dx = 0,
            Gx = {
              num: 1,
              den: 1
            },
            bx = null,
            Mx = null,
            Qx = null,
            mx = null;
          const sx = Ox.pos;
          if (Ox.readBits(1)) {
            if (Ox.readBits(1)) {
              const xx = Ox.readBits(8);
              if (255 === xx) Gx = {
                num: Ox.readBits(16),
                den: Ox.readBits(16)
              };
              else {
                const Hx = zx[xx];
                Hx && (Gx = Hx)
              }
            }
            Ox.readBits(1) && Ox.skipBits(1);
            if (Ox.readBits(1)) {
              Ox.skipBits(3), dx = Ox.readBits(1);
              Ox.readBits(1) && (Wx = Ox.readBits(8), Fx = Ox.readBits(8), ux = Ox.readBits(8))
            }
            Ox.readBits(1) && ((0, Kx.pc)(Ox), (0, Kx.pc)(Ox));
            Ox.readBits(1) && (Ox.skipBits(32), Ox.skipBits(32), Ox.skipBits(1));
            const xx = Ox.readBits(1);
            xx && Yx(Ox);
            const Hx = Ox.readBits(1);
            Hx && Yx(Ox), (xx || Hx) && Ox.skipBits(1), Ox.skipBits(1), Qx = Ox.pos, mx = Ox.readBits(1), mx && (Ox.skipBits(1), (0, Kx.pc)(Ox), (0, Kx.pc)(Ox), (0, Kx.pc)(Ox), (0, Kx.pc)(Ox), bx = (0, Kx.pc)(Ox), Mx = (0, Kx.pc)(Ox))
          }
          if (null === bx) {
            (0, Kx.I)(null === Mx);
            if (44 !== hx && 86 !== hx && 100 !== hx && 110 !== hx && 122 !== hx && 244 !== hx || !(16 & cx)) {
              const xx = Ix + 1,
                Hx = (2 - Px) * (Nx + 1),
                Ox = rx.f.find((xx => xx.level >= Jx)) ?? (0, Kx.Ub)(rx.f),
                hx = Math.min(Math.floor(Ox.maxDpbMbs / (xx * Hx)), 16);
              bx = hx, Mx = hx
            } else bx = 0, Mx = 0
          }
          return (0, Kx.I)(null !== Mx), {
            emulationUnpreventedBytes: Hx,
            profileIdc: hx,
            constraintFlags: cx,
            levelIdc: Jx,
            frameMbsOnlyFlag: Px,
            chromaFormatIdc: tx,
            bitDepthLumaMinus8: Sx,
            bitDepthChromaMinus8: ox,
            codedWidth: Ax,
            codedHeight: fx,
            displayWidth: Tx,
            displayHeight: ax,
            pixelAspectRatio: Gx,
            colourPrimaries: Wx,
            matrixCoefficients: ux,
            transferCharacteristics: Fx,
            fullRangeFlag: dx,
            numReorderFrames: bx,
            maxDecFrameBuffering: Mx,
            vuiParametersFlagBitOffset: sx,
            bitstreamRestrictionFlagBitOffset: Qx,
            bitstreamRestrictionFlag: mx
          }
        } catch (Hx) {
          return hx.d._error("Error parsing AVC SPS:", Hx), null
        }
      },
      Yx = xx => {
        const Hx = (0, Kx.pc)(xx);
        xx.skipBits(4), xx.skipBits(4);
        for (let Ox = 0; Ox <= Hx; Ox++)(0, Kx.pc)(xx), (0, Kx.pc)(xx), xx.skipBits(1);
        xx.skipBits(5), xx.skipBits(5), xx.skipBits(5), xx.skipBits(5)
      },
      Fx = (xx, Hx) => {
        if (Hx.description) {
          const Ox = 3 & (0, Kx.md)(Hx.description)[21];
          return Xx(xx, Ox + 1)
        }
        return ix(xx)
      },
      ux = xx => xx >> 1 & 63,
      dx = xx => {
        try {
          const Hx = [],
            Ox = [],
            rx = [],
            cx = [];
          for (const Kx of ix(xx)) {
            const hx = xx.subarray(Kx.offset, Kx.offset + Kx.length),
              Jx = ux(hx[0]);
            Jx === Sx.VPS_NUT ? Hx.push(hx) : Jx === Sx.SPS_NUT ? Ox.push(hx) : Jx === Sx.PPS_NUT ? rx.push(hx) : Jx !== Sx.PREFIX_SEI_NUT && Jx !== Sx.SUFFIX_SEI_NUT || cx.push(hx)
          }
          if (0 === Ox.length || 0 === rx.length) return null;
          const Jx = (xx => {
            try {
              const Hx = new Dx.b(jx(xx));
              Hx.skipBits(16), Hx.readBits(4);
              const Ox = Hx.readBits(3),
                rx = Hx.readBits(1),
                {
                  general_profile_space: hx,
                  general_tier_flag: cx,
                  general_profile_idc: Jx,
                  general_profile_compatibility_flags: tx,
                  general_constraint_indicator_flags: Sx,
                  general_level_idc: ox
                } = Gx(Hx, Ox);
              (0, Kx.pc)(Hx);
              const ix = (0, Kx.pc)(Hx);
              let Xx = 0;
              3 === ix && (Xx = Hx.readBits(1));
              const Ix = (0, Kx.pc)(Hx),
                Nx = (0, Kx.pc)(Hx);
              let Ax = Ix,
                fx = Nx;
              if (Hx.readBits(1)) {
                const xx = (0, Kx.pc)(Hx),
                  Ox = (0, Kx.pc)(Hx),
                  rx = (0, Kx.pc)(Hx),
                  hx = (0, Kx.pc)(Hx);
                let cx = 1,
                  Jx = 1;
                const tx = 0 === Xx ? ix : 0;
                1 === tx ? (cx = 2, Jx = 2) : 2 === tx && (cx = 2, Jx = 1), Ax -= (xx + Ox) * cx, fx -= (rx + hx) * Jx
              }
              const Tx = (0, Kx.pc)(Hx),
                ax = (0, Kx.pc)(Hx);
              (0, Kx.pc)(Hx);
              const Px = Hx.readBits(1);
              let zx = 0;
              for (let xx = Px ? 0 : Ox; xx <= Ox; xx++)(0, Kx.pc)(Hx), zx = (0, Kx.pc)(Hx), (0, Kx.pc)(Hx);
              (0, Kx.pc)(Hx), (0, Kx.pc)(Hx), (0, Kx.pc)(Hx), (0, Kx.pc)(Hx), (0, Kx.pc)(Hx), (0, Kx.pc)(Hx), Hx.readBits(1) && Hx.readBits(1) && bx(Hx), Hx.skipBits(1), Hx.skipBits(1), Hx.readBits(1) && (Hx.skipBits(4), Hx.skipBits(4), (0, Kx.pc)(Hx), (0, Kx.pc)(Hx), Hx.skipBits(1));
              const Wx = (0, Kx.pc)(Hx);
              if (Mx(Hx, Wx), Hx.readBits(1)) {
                const xx = (0, Kx.pc)(Hx);
                for (let Ox = 0; Ox < xx; Ox++)(0, Kx.pc)(Hx), Hx.skipBits(1)
              }
              Hx.skipBits(1), Hx.skipBits(1);
              let Yx = 2,
                Fx = 2,
                ux = 2,
                dx = 0,
                Qx = 0,
                sx = {
                  num: 1,
                  den: 1
                };
              if (Hx.readBits(1)) {
                const xx = mx(Hx, Ox);
                sx = xx.pixelAspectRatio, Yx = xx.colourPrimaries, Fx = xx.transferCharacteristics, ux = xx.matrixCoefficients, dx = xx.fullRangeFlag, Qx = xx.minSpatialSegmentationIdc
              }
              return {
                displayWidth: Ax,
                displayHeight: fx,
                pixelAspectRatio: sx,
                colourPrimaries: Yx,
                transferCharacteristics: Fx,
                matrixCoefficients: ux,
                fullRangeFlag: dx,
                maxDecFrameBuffering: zx + 1,
                spsMaxSubLayersMinus1: Ox,
                spsTemporalIdNestingFlag: rx,
                generalProfileSpace: hx,
                generalTierFlag: cx,
                generalProfileIdc: Jx,
                generalProfileCompatibilityFlags: tx,
                generalConstraintIndicatorFlags: Sx,
                generalLevelIdc: ox,
                chromaFormatIdc: ix,
                bitDepthLumaMinus8: Tx,
                bitDepthChromaMinus8: ax,
                minSpatialSegmentationIdc: Qx
              }
            } catch (Hx) {
              return hx.d._error("Error parsing HEVC SPS:", Hx), null
            }
          })(Ox[0]);
          if (!Jx) return null;
          let tx = 0;
          if (rx.length > 0) {
            const xx = rx[0],
              Hx = new Dx.b(jx(xx));
            Hx.skipBits(16), (0, Kx.pc)(Hx), (0, Kx.pc)(Hx), Hx.skipBits(1), Hx.skipBits(1), Hx.skipBits(3), Hx.skipBits(1), Hx.skipBits(1), (0, Kx.pc)(Hx), (0, Kx.pc)(Hx), (0, Kx.sc)(Hx), Hx.skipBits(1), Hx.skipBits(1), Hx.readBits(1) && (0, Kx.pc)(Hx), (0, Kx.sc)(Hx), (0, Kx.sc)(Hx), Hx.skipBits(1), Hx.skipBits(1), Hx.skipBits(1), Hx.skipBits(1);
            const Ox = Hx.readBits(1),
              hx = Hx.readBits(1);
            tx = Ox || hx ? Ox && !hx ? 2 : !Ox && hx ? 3 : 0 : 0
          }
          const ox = [...Hx.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Sx.VPS_NUT,
            nalUnits: Hx
          }] : [], ...Ox.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Sx.SPS_NUT,
            nalUnits: Ox
          }] : [], ...rx.length ? [{
            arrayCompleteness: 1,
            nalUnitType: Sx.PPS_NUT,
            nalUnits: rx
          }] : [], ...cx.length ? [{
            arrayCompleteness: 1,
            nalUnitType: ux(cx[0][0]),
            nalUnits: cx
          }] : []];
          return {
            configurationVersion: 1,
            generalProfileSpace: Jx.generalProfileSpace,
            generalTierFlag: Jx.generalTierFlag,
            generalProfileIdc: Jx.generalProfileIdc,
            generalProfileCompatibilityFlags: Jx.generalProfileCompatibilityFlags,
            generalConstraintIndicatorFlags: Jx.generalConstraintIndicatorFlags,
            generalLevelIdc: Jx.generalLevelIdc,
            minSpatialSegmentationIdc: Jx.minSpatialSegmentationIdc,
            parallelismType: tx,
            chromaFormatIdc: Jx.chromaFormatIdc,
            bitDepthLumaMinus8: Jx.bitDepthLumaMinus8,
            bitDepthChromaMinus8: Jx.bitDepthChromaMinus8,
            avgFrameRate: 0,
            constantFrameRate: 0,
            numTemporalLayers: Jx.spsMaxSubLayersMinus1 + 1,
            temporalIdNested: Jx.spsTemporalIdNestingFlag,
            lengthSizeMinusOne: 3,
            arrays: ox
          }
        } catch (Hx) {
          return hx.d._error("Error building HEVC Decoder Configuration Record:", Hx), null
        }
      },
      Gx = (xx, Hx) => {
        const Ox = xx.readBits(2),
          rx = xx.readBits(1),
          Kx = xx.readBits(5);
        let hx = 0;
        for (let Dx = 0; Dx < 32; Dx++) hx = hx << 1 | xx.readBits(1);
        const cx = new Uint8Array(6);
        for (let Dx = 0; Dx < 6; Dx++) cx[Dx] = xx.readBits(8);
        const Jx = xx.readBits(8),
          tx = [],
          Sx = [];
        for (let Dx = 0; Dx < Hx; Dx++) tx.push(xx.readBits(1)), Sx.push(xx.readBits(1));
        if (Hx > 0)
          for (let Dx = Hx; Dx < 8; Dx++) xx.skipBits(2);
        for (let Dx = 0; Dx < Hx; Dx++) tx[Dx] && xx.skipBits(88), Sx[Dx] && xx.skipBits(8);
        return {
          general_profile_space: Ox,
          general_tier_flag: rx,
          general_profile_idc: Kx,
          general_profile_compatibility_flags: hx,
          general_constraint_indicator_flags: cx,
          general_level_idc: Jx
        }
      },
      bx = xx => {
        for (let Hx = 0; Hx < 4; Hx++)
          for (let Ox = 0; Ox < (3 === Hx ? 2 : 6); Ox++) {
            if (xx.readBits(1)) {
              const Ox = Math.min(64, 1 << 4 + (Hx << 1));
              Hx > 1 && (0, Kx.sc)(xx);
              for (let Hx = 0; Hx < Ox; Hx++)(0, Kx.sc)(xx)
            } else(0, Kx.pc)(xx)
          }
      },
      Mx = (xx, Hx) => {
        const Ox = [];
        for (let rx = 0; rx < Hx; rx++) Ox[rx] = Qx(xx, rx, Hx, Ox)
      },
      Qx = (xx, Hx, Ox, rx) => {
        let hx = 0,
          cx = 0,
          Jx = 0;
        if (0 !== Hx && (cx = xx.readBits(1)), cx) {
          if (Hx === Ox) {
            Jx = Hx - ((0, Kx.pc)(xx) + 1)
          } else Jx = Hx - 1;
          xx.readBits(1), (0, Kx.pc)(xx);
          const cx = rx[Jx] ?? 0;
          for (let Hx = 0; Hx <= cx; Hx++) {
            xx.readBits(1) || xx.readBits(1)
          }
          hx = rx[Jx]
        } else {
          const Hx = (0, Kx.pc)(xx),
            Ox = (0, Kx.pc)(xx);
          for (let rx = 0; rx < Hx; rx++)(0, Kx.pc)(xx), xx.readBits(1);
          for (let rx = 0; rx < Ox; rx++)(0, Kx.pc)(xx), xx.readBits(1);
          hx = Hx + Ox
        }
        return hx
      },
      mx = (xx, Hx) => {
        let Ox = 2,
          rx = 2,
          hx = 2,
          cx = 0,
          Jx = 0,
          tx = {
            num: 1,
            den: 1
          };
        if (xx.readBits(1)) {
          const Hx = xx.readBits(8);
          if (255 === Hx) tx = {
            num: xx.readBits(16),
            den: xx.readBits(16)
          };
          else {
            const xx = zx[Hx];
            xx && (tx = xx)
          }
        }
        return xx.readBits(1) && xx.readBits(1), xx.readBits(1) && (xx.readBits(3), cx = xx.readBits(1), xx.readBits(1) && (Ox = xx.readBits(8), rx = xx.readBits(8), hx = xx.readBits(8))), xx.readBits(1) && ((0, Kx.pc)(xx), (0, Kx.pc)(xx)), xx.readBits(1), xx.readBits(1), xx.readBits(1), xx.readBits(1) && ((0, Kx.pc)(xx), (0, Kx.pc)(xx), (0, Kx.pc)(xx), (0, Kx.pc)(xx)), xx.readBits(1) && (xx.readBits(32), xx.readBits(32), xx.readBits(1) && (0, Kx.pc)(xx), xx.readBits(1) && sx(xx, !0, Hx)), xx.readBits(1) && (xx.readBits(1), xx.readBits(1), xx.readBits(1), Jx = (0, Kx.pc)(xx), (0, Kx.pc)(xx), (0, Kx.pc)(xx), (0, Kx.pc)(xx), (0, Kx.pc)(xx)), {
          pixelAspectRatio: tx,
          colourPrimaries: Ox,
          transferCharacteristics: rx,
          matrixCoefficients: hx,
          fullRangeFlag: cx,
          minSpatialSegmentationIdc: Jx
        }
      },
      sx = (xx, Hx, Ox) => {
        let rx = !1,
          hx = !1,
          cx = !1;
        Hx && (rx = 1 === xx.readBits(1), hx = 1 === xx.readBits(1), (rx || hx) && (cx = 1 === xx.readBits(1), cx && (xx.readBits(8), xx.readBits(5), xx.readBits(1), xx.readBits(5)), xx.readBits(4), xx.readBits(4), cx && xx.readBits(4), xx.readBits(5), xx.readBits(5), xx.readBits(5)));
        for (let Jx = 0; Jx <= Ox; Jx++) {
          let Hx = !0;
          1 === xx.readBits(1) || (Hx = 1 === xx.readBits(1));
          let Ox = !1;
          Hx ? (0, Kx.pc)(xx) : Ox = 1 === xx.readBits(1);
          let Jx = 1;
          if (!Ox) {
            Jx = (0, Kx.pc)(xx) + 1
          }
          rx && nx(xx, Jx, cx), hx && nx(xx, Jx, cx)
        }
      },
      nx = (xx, Hx, Ox) => {
        for (let rx = 0; rx < Hx; rx++)(0, Kx.pc)(xx), (0, Kx.pc)(xx), Ox && ((0, Kx.pc)(xx), (0, Kx.pc)(xx)), xx.readBits(1)
      },
      lx = xx => {
        const Hx = [];
        Hx.push(xx.configurationVersion), Hx.push((3 & xx.generalProfileSpace) << 6 | (1 & xx.generalTierFlag) << 5 | 31 & xx.generalProfileIdc), Hx.push(xx.generalProfileCompatibilityFlags >>> 24 & 255), Hx.push(xx.generalProfileCompatibilityFlags >>> 16 & 255), Hx.push(xx.generalProfileCompatibilityFlags >>> 8 & 255), Hx.push(255 & xx.generalProfileCompatibilityFlags), Hx.push(...xx.generalConstraintIndicatorFlags), Hx.push(255 & xx.generalLevelIdc), Hx.push(240 | xx.minSpatialSegmentationIdc >> 8 & 15), Hx.push(255 & xx.minSpatialSegmentationIdc), Hx.push(252 | 3 & xx.parallelismType), Hx.push(252 | 3 & xx.chromaFormatIdc), Hx.push(248 | 7 & xx.bitDepthLumaMinus8), Hx.push(248 | 7 & xx.bitDepthChromaMinus8), Hx.push(xx.avgFrameRate >> 8 & 255), Hx.push(255 & xx.avgFrameRate), Hx.push((3 & xx.constantFrameRate) << 6 | (7 & xx.numTemporalLayers) << 3 | (1 & xx.temporalIdNested) << 2 | 3 & xx.lengthSizeMinusOne), Hx.push(255 & xx.arrays.length);
        for (const Ox of xx.arrays) {
          Hx.push((1 & Ox.arrayCompleteness) << 7 | 63 & Ox.nalUnitType), Hx.push(Ox.nalUnits.length >> 8 & 255), Hx.push(255 & Ox.nalUnits.length);
          for (const xx of Ox.nalUnits) {
            Hx.push(xx.length >> 8 & 255), Hx.push(255 & xx.length);
            for (let Ox = 0; Ox < xx.length; Ox++) Hx.push(xx[Ox])
          }
        }
        return new Uint8Array(Hx)
      },
      ex = xx => {
        try {
          const Hx = (0, Kx.kd)(xx);
          let Ox = 0;
          const rx = Hx.getUint8(Ox++),
            hx = Hx.getUint8(Ox++),
            cx = hx >> 6 & 3,
            Jx = hx >> 5 & 1,
            tx = 31 & hx,
            Sx = Hx.getUint32(Ox, !1);
          Ox += 4;
          const Dx = xx.subarray(Ox, Ox + 6);
          Ox += 6;
          const ox = Hx.getUint8(Ox++),
            ix = (15 & Hx.getUint8(Ox++)) << 8 | Hx.getUint8(Ox++),
            Xx = 3 & Hx.getUint8(Ox++),
            Ix = 3 & Hx.getUint8(Ox++),
            jx = 7 & Hx.getUint8(Ox++),
            Nx = 7 & Hx.getUint8(Ox++),
            Ax = Hx.getUint16(Ox, !1);
          Ox += 2;
          const fx = Hx.getUint8(Ox++),
            Tx = fx >> 6 & 3,
            ax = fx >> 3 & 7,
            Px = fx >> 2 & 1,
            zx = 3 & fx,
            Wx = Hx.getUint8(Ox++),
            Yx = [];
          for (let Kx = 0; Kx < Wx; Kx++) {
            const rx = Hx.getUint8(Ox++),
              Kx = rx >> 7 & 1,
              hx = 63 & rx,
              cx = Hx.getUint16(Ox, !1);
            Ox += 2;
            const Jx = [];
            for (let tx = 0; tx < cx; tx++) {
              const rx = Hx.getUint16(Ox, !1);
              Ox += 2, Jx.push(xx.subarray(Ox, Ox + rx)), Ox += rx
            }
            Yx.push({
              arrayCompleteness: Kx,
              nalUnitType: hx,
              nalUnits: Jx
            })
          }
          return {
            configurationVersion: rx,
            generalProfileSpace: cx,
            generalTierFlag: Jx,
            generalProfileIdc: tx,
            generalProfileCompatibilityFlags: Sx,
            generalConstraintIndicatorFlags: Dx,
            generalLevelIdc: ox,
            minSpatialSegmentationIdc: ix,
            parallelismType: Xx,
            chromaFormatIdc: Ix,
            bitDepthLumaMinus8: jx,
            bitDepthChromaMinus8: Nx,
            avgFrameRate: Ax,
            constantFrameRate: Tx,
            numTemporalLayers: ax,
            temporalIdNested: Px,
            lengthSizeMinusOne: zx,
            arrays: Yx
          }
        } catch (Hx) {
          return hx.d._error("Error deserializing HEVC Decoder Configuration Record:", Hx), null
        }
      };
    var px;
    ! function(xx) {
      xx[xx.audAllowed = 0] = "audAllowed", xx[xx.beforeFirstVcl = 1] = "beforeFirstVcl", xx[xx.afterFirstVcl = 2] = "afterFirstVcl", xx[xx.eoBitstreamAllowed = 3] = "eoBitstreamAllowed", xx[xx.noMoreDataAllowed = 4] = "noMoreDataAllowed"
    }(px || (px = {}));
    const Ex = {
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
      Rx = xx => {
        const Hx = new Dx.b(xx);
        if (2 !== Hx.readBits(2)) return null;
        const Ox = Hx.readBits(1),
          hx = (Hx.readBits(1) << 1) + Ox;
        3 === hx && Hx.skipBits(1);
        if (1 === Hx.readBits(1)) return null;
        if (0 !== Hx.readBits(1)) return null;
        Hx.skipBits(2);
        if (4817730 !== Hx.readBits(24)) return null;
        let cx = 8;
        if (hx >= 2) {
          cx = Hx.readBits(1) ? 12 : 10
        }
        const Jx = Hx.readBits(3);
        let tx = 0,
          Sx = 0;
        if (7 !== Jx) {
          if (Sx = Hx.readBits(1), 1 === hx || 3 === hx) {
            const xx = Hx.readBits(1),
              Ox = Hx.readBits(1);
            tx = xx || Ox ? xx && !Ox ? 2 : 1 : 3, Hx.skipBits(1)
          } else tx = 1
        } else tx = 3, Sx = 1;
        const ox = (Hx.readBits(16) + 1) * (Hx.readBits(16) + 1);
        let ix = (0, Kx.Ub)(rx.v).level;
        for (const Kx of rx.v)
          if (ox <= Kx.maxPictureSize) {
            ix = Kx.level;
            break
          } const Xx = Ex[Jx];
        return {
          profile: hx,
          level: ix,
          bitDepth: cx,
          chromaSubsampling: tx,
          videoFullRangeFlag: Sx,
          colourPrimaries: Xx?.colourPrimaries ?? 2,
          transferCharacteristics: Xx?.transferCharacteristics ?? 2,
          matrixCoefficients: Xx?.matrixCoefficients ?? 2
        }
      },
      Ux = function*(xx) {
        const Hx = new Dx.b(xx),
          Ox = () => {
            let xx = 0;
            for (let Ox = 0; Ox < 8; Ox++) {
              const rx = Hx.readAlignedByte();
              if (xx += (127 & rx) * 2 ** (7 * Ox), !(128 & rx)) break;
              if (7 === Ox && 128 & rx) return null
            }
            return xx > 2 ** 32 - 1 ? null : xx
          };
        for (; Hx.getBitsLeft() >= 8;) {
          Hx.skipBits(1);
          const rx = Hx.readBits(4),
            hx = Hx.readBits(1),
            cx = Hx.readBits(1);
          let Jx;
          if (Hx.skipBits(1), hx && Hx.skipBits(8), cx) {
            const xx = Ox();
            if (null === xx) return;
            Jx = xx
          } else Jx = Math.floor(Hx.getBitsLeft() / 8);
          (0, Kx.I)(Hx.pos % 8 === 0), yield {
            type: rx,
            data: xx.subarray(Hx.pos / 8, Hx.pos / 8 + Jx)
          }, Hx.skipBits(8 * Jx)
        }
      },
      qx = xx => {
        for (const {
            type: Hx,
            data: Ox
          }
          of Ux(xx)) {
          if (1 !== Hx) continue;
          const xx = new Dx.b(Ox),
            rx = xx.readBits(3),
            Kx = (xx.readBits(1), xx.readBits(1));
          let hx = 0,
            cx = 0,
            Jx = 0;
          if (Kx) hx = xx.readBits(5);
          else {
            let Hx = 0;
            if (xx.readBits(1)) {
              xx.skipBits(32), xx.skipBits(32);
              if (xx.readBits(1)) {
                let Hx = 0;
                for (; Hx < 32 && !xx.readBits(1);) Hx++;
                Hx < 32 && xx.skipBits(Hx)
              }
              Hx = xx.readBits(1), Hx && (Jx = xx.readBits(5), xx.skipBits(32), xx.skipBits(5), xx.skipBits(5))
            }
            const Ox = xx.readBits(1),
              rx = xx.readBits(5);
            for (let Kx = 0; Kx <= rx; Kx++) {
              xx.skipBits(12);
              const rx = xx.readBits(5);
              if (0 === Kx && (hx = rx), rx > 7) {
                const Hx = xx.readBits(1);
                0 === Kx && (cx = Hx)
              }
              if (Hx) {
                if (xx.readBits(1)) {
                  const Hx = Jx + 1;
                  xx.skipBits(Hx), xx.skipBits(Hx), xx.skipBits(1)
                }
              }
              if (Ox) {
                xx.readBits(1) && xx.skipBits(4)
              }
            }
          }
          const tx = xx.readBits(4),
            Sx = xx.readBits(4),
            ox = tx + 1;
          xx.skipBits(ox);
          const ix = Sx + 1;
          xx.skipBits(ix);
          let Xx = 0;
          if (Xx = Kx ? 0 : xx.readBits(1), Xx && (xx.skipBits(4), xx.skipBits(3)), xx.skipBits(1), xx.skipBits(1), xx.skipBits(1), !Kx) {
            xx.skipBits(1), xx.skipBits(1), xx.skipBits(1), xx.skipBits(1);
            const Hx = xx.readBits(1);
            Hx && (xx.skipBits(1), xx.skipBits(1));
            let Ox = 0;
            if (Ox = xx.readBits(1) ? 2 : xx.readBits(1), Ox > 0) {
              xx.readBits(1) || xx.skipBits(1)
            }
            Hx && xx.skipBits(3)
          }
          xx.skipBits(1), xx.skipBits(1), xx.skipBits(1);
          const Ix = xx.readBits(1);
          let jx = 8;
          if (2 === rx && Ix) {
            jx = xx.readBits(1) ? 12 : 10
          } else rx <= 2 && (jx = Ix ? 10 : 8);
          let Nx = 0;
          1 !== rx && (Nx = xx.readBits(1));
          let Ax = 2,
            fx = 2,
            Tx = 2;
          xx.readBits(1) && (Ax = xx.readBits(8), fx = xx.readBits(8), Tx = xx.readBits(8));
          let ax = 0,
            Px = 1,
            zx = 1,
            Wx = 0;
          return Nx ? ax = xx.readBits(1) : 1 === Ax && 13 === fx && 0 === Tx ? (ax = 1, Px = 0, zx = 0) : (ax = xx.readBits(1), 0 === rx ? (Px = 1, zx = 1) : 1 === rx ? (Px = 0, zx = 0) : 12 === jx ? (Px = xx.readBits(1), zx = Px ? xx.readBits(1) : 0) : (Px = 1, zx = 0), Px && zx && (Wx = xx.readBits(2))), {
            profile: rx,
            level: hx,
            tier: cx,
            bitDepth: jx,
            monochrome: Nx,
            chromaSubsamplingX: Px,
            chromaSubsamplingY: zx,
            chromaSamplePosition: Wx,
            videoFullRangeFlag: ax,
            colourPrimaries: Ax,
            transferCharacteristics: fx,
            matrixCoefficients: Tx
          }
        }
        return null
      },
      Lx = xx => 2 !== xx.colourPrimaries || 2 !== xx.transferCharacteristics || 2 !== xx.matrixCoefficients,
      Vx = xx => {
        const Hx = (0, Kx.kd)(xx),
          Ox = Hx.getUint8(9),
          rx = Hx.getUint16(10, !0),
          hx = Hx.getUint32(12, !0),
          cx = Hx.getInt16(16, !0),
          Jx = Hx.getUint8(18);
        let tx = null;
        return Jx && (tx = xx.subarray(19, 21 + Ox)), {
          outputChannelCount: Ox,
          preSkip: rx,
          inputSampleRate: hx,
          outputGain: cx,
          channelMappingFamily: Jx,
          channelMappingTable: tx
        }
      },
      wx = [480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 1920, 2880, 480, 960, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960, 120, 240, 480, 960],
      Bx = xx => {
        const Hx = xx[0] >> 3,
          Ox = 3 & xx[0];
        let rx;
        return rx = 0 === Ox ? 1 : 1 === Ox || 2 === Ox ? 2 : 63 & xx[1], {
          durationInSamples: wx[Hx] * rx
        }
      },
      Zx = xx => {
        if (xx.length < 7) throw new Error("Setup header is too short.");
        if (5 !== xx[0]) throw new Error("Wrong packet type in Setup header.");
        if ("vorbis" !== String.fromCharCode(...xx.slice(1, 7))) throw new Error("Invalid packet signature in Setup header.");
        const Hx = xx.length,
          Ox = new Uint8Array(Hx);
        for (let Dx = 0; Dx < Hx; Dx++) Ox[Dx] = xx[Hx - 1 - Dx];
        const rx = new Dx.b(Ox);
        let Kx = 0;
        for (; rx.getBitsLeft() > 97;)
          if (1 === rx.readBits(1)) {
            Kx = rx.pos;
            break
          } if (0 === Kx) throw new Error("Invalid Setup header: framing bit not found.");
        let hx = 0,
          cx = !1,
          Jx = 0;
        for (; rx.getBitsLeft() >= 97;) {
          const xx = rx.pos,
            Hx = rx.readBits(8),
            Ox = rx.readBits(16),
            Kx = rx.readBits(16);
          if (Hx > 63 || 0 !== Ox || 0 !== Kx) {
            rx.pos = xx;
            break
          }
          if (rx.skipBits(1), hx++, hx > 64) break;
          rx.clone().readBits(6) + 1 === hx && (cx = !0, Jx = hx)
        }
        if (!cx) throw new Error("Invalid Setup header: mode header not found.");
        if (Jx > 63) throw new Error(`Unsupported mode count: ${Jx}.`);
        const tx = Jx;
        rx.pos = 0, rx.skipBits(Kx);
        const Sx = Array(tx).fill(0);
        for (let Dx = tx - 1; Dx >= 0; Dx--) rx.skipBits(40), Sx[Dx] = rx.readBits(1);
        return {
          modeBlockflags: Sx
        }
      },
      gx = (xx, Hx, Ox) => {
        switch (xx) {
          case "avc":
            for (const xx of ((xx, Hx) => {
                if (Hx.description) {
                  const Ox = 3 & (0, Kx.md)(Hx.description)[4];
                  return Xx(xx, Ox + 1)
                }
                return ix(xx)
              })(Ox, Hx)) {
              const Hx = Ox[xx.offset],
                rx = Ix(Hx);
              if (rx >= tx.NON_IDR_SLICE && rx <= tx.SLICE_DPC) return "delta";
              if (rx === tx.IDR) return "key";
              if (rx === tx.SEI && !(0, Kx.tb)()) {
                const Hx = Ox.subarray(xx.offset, xx.offset + xx.length),
                  rx = jx(Hx);
                let hx = 1;
                do {
                  let xx = 0;
                  for (;;) {
                    const Hx = rx[hx++];
                    if (void 0 === Hx) break;
                    if (xx += Hx, Hx < 255) break
                  }
                  let Hx = 0;
                  for (;;) {
                    const xx = rx[hx++];
                    if (void 0 === xx) break;
                    if (Hx += xx, xx < 255) break
                  }
                  if (xx === 6) {
                    const xx = new Dx.b(rx);
                    xx.pos = 8 * hx;
                    const Hx = (0, Kx.pc)(xx),
                      Ox = xx.readBits(1);
                    if (0 === Hx && 1 === Ox) return "key"
                  }
                  hx += Hx
                } while (hx < rx.length - 1)
              }
            }
            return "delta";
          case "hevc":
            for (const xx of Fx(Ox, Hx)) {
              const Hx = ux(Ox[xx.offset]);
              if (Hx < Sx.BLA_W_LP) return "delta";
              if (Hx <= Sx.RSV_IRAP_VCL23) return "key"
            }
            return "delta";
          case "vp8":
            return 0 === (1 & Ox[0]) ? "key" : "delta";
          case "vp9": {
            const xx = new Dx.b(Ox);
            if (2 !== xx.readBits(2)) return null;
            const Hx = xx.readBits(1);
            3 === (xx.readBits(1) << 1) + Hx && xx.skipBits(1);
            if (xx.readBits(1)) return null;
            return 0 === xx.readBits(1) ? "key" : "delta"
          }
          case "av1": {
            let xx = !1;
            for (const {
                type: Hx,
                data: rx
              }
              of Ux(Ox))
              if (1 === Hx) {
                const Hx = new Dx.b(rx);
                Hx.skipBits(4), xx = !!Hx.readBits(1)
              } else if (3 === Hx || 6 === Hx || 7 === Hx) {
              if (xx) return "key";
              const Hx = new Dx.b(rx);
              if (Hx.readBits(1)) return null;
              return 0 === Hx.readBits(2) ? "key" : "delta"
            }
            return null
          }
          case "prores":
            return "key";
          default:
            (0, Kx.H)(xx), (0, Kx.I)(!1)
        }
      };
    var Cx;
    ! function(xx) {
      xx[xx.STREAMINFO = 0] = "STREAMINFO", xx[xx.VORBIS_COMMENT = 4] = "VORBIS_COMMENT", xx[xx.PICTURE = 6] = "PICTURE"
    }(Cx || (Cx = {}));
    const kx = (xx, Hx, Ox) => {
        const rx = [xx],
          hx = Kx.cd.encode(ox.c);
        let cx = new Uint8Array(4 + hx.length),
          Jx = new DataView(cx.buffer);
        Jx.setUint32(0, hx.length, !0), cx.set(hx, 4), rx.push(cx);
        const tx = [],
          Sx = (xx, Hx) => {
            const Ox = `${xx}=${Hx}`,
              hx = Kx.cd.encode(Ox);
            cx = new Uint8Array(4 + hx.length), Jx = new DataView(cx.buffer), Jx.setUint32(0, hx.length, !0), cx.set(hx, 4), rx.push(cx), tx.push(xx)
          };
        for (const {
            key: ox,
            value: jx
          }
          of(0, Kx.Tb)(Hx)) switch (ox) {
          case "title":
            Sx("TITLE", jx);
            break;
          case "description":
            Sx("DESCRIPTION", jx);
            break;
          case "artist":
            Sx("ARTIST", jx);
            break;
          case "album":
            Sx("ALBUM", jx);
            break;
          case "albumArtist":
            Sx("ALBUMARTIST", jx);
            break;
          case "genre":
            Sx("GENRE", jx);
            break;
          case "date":
            Sx("DATE", jx.toISOString().slice(0, 10));
            break;
          case "comment":
            Sx("COMMENT", jx);
            break;
          case "lyrics":
            Sx("LYRICS", jx);
            break;
          case "trackNumber":
            Sx("TRACKNUMBER", jx.toString());
            break;
          case "tracksTotal":
            Sx("TRACKTOTAL", jx.toString());
            break;
          case "discNumber":
            Sx("DISCNUMBER", jx.toString());
            break;
          case "discsTotal":
            Sx("DISCTOTAL", jx.toString());
            break;
          case "beatsPerMinute":
            Sx("BPM", jx.toString());
            break;
          case "images":
            if (!Ox) break;
            for (const xx of jx) {
              const Hx = "coverFront" === xx.kind ? 3 : "coverBack" === xx.kind ? 4 : 0,
                Ox = new Uint8Array(xx.mimeType.length);
              for (let Kx = 0; Kx < xx.mimeType.length; Kx++) Ox[Kx] = xx.mimeType.charCodeAt(Kx);
              const rx = Kx.cd.encode(xx.description ?? ""),
                hx = new Uint8Array(8 + Ox.length + 4 + rx.length + 16 + 4 + xx.data.length),
                cx = (0, Kx.kd)(hx);
              cx.setUint32(0, Hx, !1), cx.setUint32(4, Ox.length, !1), hx.set(Ox, 8), cx.setUint32(8 + Ox.length, rx.length, !1), hx.set(rx, 12 + Ox.length), cx.setUint32(28 + Ox.length + rx.length, xx.data.length, !1), hx.set(xx.data, 32 + Ox.length + rx.length);
              Sx("METADATA_BLOCK_PICTURE", (0, Kx.N)(hx))
            }
            break;
          case "raw":
            break;
          default:
            (0, Kx.H)(ox)
        }
        if (Hx.raw)
          for (const Kx in Hx.raw) {
            const xx = Hx.raw[Kx] ?? Hx.raw[Kx.toLowerCase()];
            if ("vendor" !== Kx && null != xx && !tx.includes(Kx))
              if ("string" === typeof xx) Sx(Kx, xx);
              else if (Array.isArray(xx)) {
              if (xx.every((xx => "string" === typeof xx)))
                for (const Hx of xx) Sx(Kx, Hx)
            }
          }
        const Dx = new Uint8Array(4);
        (0, Kx.kd)(Dx).setUint32(0, tx.length, !0), rx.splice(2, 0, Dx);
        const ix = rx.reduce(((xx, Hx) => xx + Hx.length), 0),
          Xx = new Uint8Array(ix);
        let Ix = 0;
        for (const Kx of rx) Xx.set(Kx, Ix), Ix += Kx.length;
        return Xx
      },
      yx = xx => {
        if (xx.length < 7) return null;
        if (11 !== xx[0] || 119 !== xx[1]) return null;
        const Hx = new Dx.b(xx);
        Hx.skipBits(16), Hx.skipBits(16);
        const Ox = Hx.readBits(2);
        if (3 === Ox) return null;
        const rx = Hx.readBits(6),
          Kx = Hx.readBits(5);
        if (Kx > 8) return null;
        const hx = Hx.readBits(3),
          cx = Hx.readBits(3);
        0 !== (1 & cx) && 1 !== cx && Hx.skipBits(2), 0 !== (4 & cx) && Hx.skipBits(2), 2 === cx && Hx.skipBits(2);
        return {
          fscod: Ox,
          bsid: Kx,
          bsmod: hx,
          acmod: cx,
          lfeon: Hx.readBits(1),
          bitRateCode: Math.floor(rx / 2)
        }
      },
      vx = new Uint8Array([5, 4, 65, 67, 45, 51]),
      xH = new Uint8Array([5, 4, 69, 65, 67, 51]),
      HH = [1, 2, 3, 6],
      OH = xx => {
        if (xx.length < 6) return null;
        if (11 !== xx[0] || 119 !== xx[1]) return null;
        const Hx = new Dx.b(xx);
        Hx.skipBits(16);
        const Ox = Hx.readBits(2);
        if (Hx.skipBits(3), 0 !== Ox && 2 !== Ox) return null;
        const rx = Hx.readBits(11),
          Kx = Hx.readBits(2);
        let hx, tx = 0;
        3 === Kx ? (tx = Hx.readBits(2), hx = 3) : hx = Hx.readBits(2);
        const Sx = Hx.readBits(3),
          ox = Hx.readBits(1),
          ix = Hx.readBits(5);
        if (ix < 11 || ix > 16) return null;
        const Xx = HH[hx];
        let Ix;
        Ix = Kx < 3 ? cx[Kx] / 1e3 : Jx[tx] / 1e3;
        return {
          dataRate: Math.round((rx + 1) * Ix / (16 * Xx)),
          substreams: [{
            fscod: Kx,
            fscod2: tx,
            bsid: ix,
            bsmod: 0,
            acmod: Sx,
            lfeon: ox,
            numDepSub: 0,
            chanLoc: 0
          }]
        }
      },
      rH = [0, 8e3, 16e3, 32e3, 0, 0, 11025, 22050, 44100, 0, 0, 12e3, 24e3, 48e3, 96e3, 192e3],
      KH = [32e3, 56e3, 64e3, 96e3, 112e3, 128e3, 192e3, 224e3, 256e3, 32e4, 384e3, 448e3, 512e3, 576e3, 64e4, 768e3, 96e4, 1024e3, 1152e3, 128e4, 1344e3, 1408e3, 1411200, 1472e3, 1536e3, 192e4, 2048e3, 3072e3, 384e4, 0, 0, 0],
      hH = [16, 16, 20, 20, 0, 24, 24, 0],
      cH = [1, 2, 2, 2, 2, 3, 3, 4, 4, 5, 6, 6, 6, 7, 8, 8],
      JH = [1, 2, 2, 2, 2, 3, 18, 19, 6, 7, 518, 323, 83, 519, 582, 535],
      tH = [32e3, 44100, 48e3, 0],
      SH = [8e3, 16e3, 32e3, 64e3, 128e3, 22050, 44100, 88200, 176400, 352800, 12e3, 24e3, 48e3, 96e3, 192e3, 384e3],
      DH = [512, 1024, 2048, 4096],
      oH = xx => {
        const Hx = iH(xx),
          Ox = (0, Kx.kd)(xx);
        let rx = Hx ? 4 * Math.ceil(Hx.frameSize / 4) : 0,
          hx = null;
        for (; rx + 4 <= xx.length && 1683496997 === Ox.getUint32(rx);) {
          const Hx = XH(xx.subarray(rx));
          if (!Hx) break;
          hx ??= Hx, rx += Hx.frameSize
        }
        if (Hx) return {
          frameSize: hx ? rx : Hx.frameSize,
          sampleRate: Hx.sampleRate,
          numberOfChannels: Hx.numberOfChannels,
          sampleCount: Hx.sampleCount,
          channelLayout: Hx.channelLayout,
          pcmResolution: Hx.pcmResolution,
          bitRate: Hx.bitRate,
          core: Hx,
          hasExtensions: null !== hx
        };
        if (!hx?.asset) return null;
        const {
          asset: cx
        } = hx;
        return {
          frameSize: rx,
          sampleRate: cx.sampleRate,
          numberOfChannels: cx.numberOfChannels,
          sampleCount: cx.sampleCount,
          channelLayout: cx.channelLayout,
          pcmResolution: cx.pcmResolution,
          bitRate: 0,
          core: null,
          hasExtensions: !0
        }
      },
      iH = xx => {
        if (xx.length < 18) return null;
        if (127 !== xx[0] || 254 !== xx[1] || 128 !== xx[2] || 1 !== xx[3]) return null;
        const Hx = new Dx.b(xx);
        if (Hx.skipBits(32), Hx.skipBits(1), 31 !== Hx.readBits(5)) return null;
        const Ox = Hx.readBits(1),
          rx = Hx.readBits(7) + 1;
        if (rx % 8 !== 0) return null;
        const Kx = Hx.readBits(14) + 1;
        if (Kx < 96) return null;
        const hx = Hx.readBits(6);
        if (hx >= cH.length) return null;
        const cx = rH[Hx.readBits(4)];
        if (0 === cx) return null;
        const Jx = KH[Hx.readBits(5)];
        if (0 !== Hx.readBits(1)) return null;
        Hx.skipBits(4), Hx.skipBits(5);
        const tx = Hx.readBits(2);
        if (3 === tx) return null;
        Hx.skipBits(1), Ox && Hx.skipBits(16), Hx.skipBits(7);
        const Sx = hH[Hx.readBits(3)];
        if (0 === Sx) return null;
        const ox = 0 !== tx;
        return {
          frameSize: Kx,
          sampleRate: cx,
          numberOfChannels: cH[hx] + (ox ? 1 : 0),
          sampleCount: 32 * rx,
          channelLayout: JH[hx] | (ox ? 8 : 0),
          amode: hx,
          lfePresent: ox,
          bitRate: Jx,
          pcmResolution: Sx
        }
      },
      XH = xx => {
        if (xx.length < 10) return null;
        if (100 !== xx[0] || 88 !== xx[1] || 32 !== xx[2] || 37 !== xx[3]) return null;
        const Hx = new Dx.b(xx);
        Hx.skipBits(32), Hx.skipBits(8);
        const Ox = Hx.readBits(2),
          rx = Hx.readBits(1),
          hx = 8 + 4 * rx,
          cx = 16 + 4 * rx;
        Hx.skipBits(hx);
        const Jx = Hx.readBits(cx) + 1,
          tx = {
            frameSize: Jx,
            asset: null
          };
        if (!Hx.readBits(1)) return tx;
        const Sx = tH[Hx.readBits(2)],
          ox = 512 * (Hx.readBits(3) + 1);
        Hx.readBits(1) && Hx.skipBits(36);
        const ix = Hx.readBits(3) + 1,
          Xx = Hx.readBits(3) + 1,
          Ix = [];
        for (let Kx = 0; Kx < ix; Kx++) Ix.push(Hx.readBits(Ox + 1));
        for (const Dx of Ix) Hx.skipBits(8 * (0, Kx.jc)(Dx));
        if (Hx.readBits(1)) {
          Hx.skipBits(2);
          const xx = Hx.readBits(2) + 1 << 2,
            Ox = Hx.readBits(2) + 1;
          Hx.skipBits(Ox * xx)
        }
        for (let Kx = 0; Kx < Xx; Kx++) Hx.skipBits(cx);
        Hx.skipBits(9), Hx.skipBits(3), Hx.readBits(1) && Hx.skipBits(4), Hx.readBits(1) && Hx.skipBits(24), Hx.readBits(1) && Hx.skipBits(8 * (Hx.readBits(10) + 1));
        const jx = Hx.readBits(5) + 1,
          Nx = SH[Hx.readBits(4)],
          Ax = Hx.readBits(8) + 1;
        let fx = 0;
        if (Hx.readBits(1) && (Ax > 2 && Hx.skipBits(1), Ax > 6 && Hx.skipBits(1), Hx.readBits(1))) {
          const xx = Hx.readBits(2) + 1 << 2;
          fx = Hx.readBits(xx)
        }
        return 0 === Sx || Hx.getBitsLeft() < 0 ? tx : {
          frameSize: Jx,
          asset: {
            sampleRate: Nx,
            numberOfChannels: Ax,
            sampleCount: Math.round(ox * Nx / Sx),
            channelLayout: fx,
            pcmResolution: jx
          }
        }
      },
      IH = xx => {
        const Hx = new Uint8Array(20),
          Ox = (0, Kx.kd)(Hx);
        Ox.setUint32(0, xx.sampleRate), Ox.setUint32(4, xx.bitRate), Ox.setUint32(8, xx.bitRate), Hx[12] = xx.pcmResolution;
        const rx = xx.core && !xx.hasExtensions ? 1 : 0,
          hx = new Dx.b(Hx);
        return hx.seekToByte(13), hx.writeBits(2, Math.max(DH.indexOf(xx.sampleCount), 0)), hx.writeBits(5, rx), hx.writeBits(1, xx.core?.lfePresent ? 1 : 0), hx.writeBits(6, xx.core?.amode ?? 0), hx.writeBits(14, xx.core ? xx.core.frameSize - 1 : 0), hx.writeBits(1, 0), hx.writeBits(3, 0), hx.writeBits(16, xx.channelLayout), hx.writeBits(1, 0), hx.writeBits(1, 0), hx.writeBits(1, 0), hx.writeBits(5, 0), Hx
      }
  },
  42287: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      A: () => Tx,
      B: () => zx,
      C: () => Px,
      E: () => ax,
      F: () => bx,
      J: () => Gx,
      N: () => dx,
      R: () => ux,
      T: () => px,
      U: () => Ex,
      W: () => lx,
      d: () => tx,
      f: () => Dx,
      h: () => Jx,
      k: () => Yx,
      n: () => cx,
      r: () => Sx,
      u: () => hx,
      v: () => ix,
      y: () => Wx
    });
    var rx = Ox(42291),
      Kx = Ox(42266);
    const hx = ["avc", "hevc", "vp9", "av1", "vp8", "prores"],
      cx = ["pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", "pcm-u8", "pcm-s8", "ulaw", "alaw"],
      Jx = ["aac", "opus", "mp3", "vorbis", "flac", "ac3", "eac3", "dts"],
      tx = [...Jx, ...cx],
      Sx = ["webvtt"],
      Dx = [{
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
      ox = [{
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
      ix = [{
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
      Xx = [{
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
      Ix = ".01.01.01.01.00",
      jx = ".0.110.01.01.01.0",
      Nx = ["ap4x", "ap4h", "apch", "apcn", "apcs", "apco"],
      Ax = ["dtsc", "dtsh", "dtsl", "dtse"],
      fx = [{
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
      Tx = (xx, Hx, Ox, rx, hx) => {
        if ("avc" === xx) {
          const xx = 100,
            hx = Math.ceil(Hx / 16) * Math.ceil(Ox / 16),
            cx = Dx.find((xx => hx <= xx.maxMacroblocks && rx <= xx.maxBitrate)) ?? (0, Kx.Ub)(Dx),
            Jx = cx ? cx.level : 0;
          return `avc1.${xx.toString(16).padStart(2,"0")}${"00"}${Jx.toString(16).padStart(2,"0")}`
        }
        if ("hevc" === xx) {
          const xx = "",
            hx = 1,
            cx = "6",
            Jx = Hx * Ox,
            tx = ox.find((xx => Jx <= xx.maxPictureSize && rx <= xx.maxBitrate)) ?? (0, Kx.Ub)(ox),
            Sx = "B0";
          return `hev1.${xx}${hx}.${cx}.${tx.tier}${tx.level}.${Sx}`
        }
        if ("vp8" === xx) return "vp8";
        if ("vp9" === xx) {
          const xx = Hx * Ox,
            hx = "08";
          return `vp09.${"00"}.${(ix.find((Hx=>xx<=Hx.maxPictureSize&&rx<=Hx.maxBitrate))??(0,Kx.Ub)(ix)).level.toString().padStart(2,"0")}.${hx}`
        }
        if ("av1" === xx) {
          const xx = 0,
            hx = Hx * Ox,
            cx = Xx.find((xx => hx <= xx.maxPictureSize && rx <= xx.maxBitrate)) ?? (0, Kx.Ub)(Xx),
            Jx = "08";
          return `av01.${xx}.${cx.level.toString().padStart(2,"0")}${cx.tier}.${Jx}`
        }
        if ("prores" === xx) {
          const xx = 2073600,
            Kx = Math.pow(Hx * Ox / xx, .95),
            cx = fx.filter((xx => xx.alpha === hx));
          let Jx = cx[0].fourCc,
            tx = 1 / 0;
          for (const {
              fourCc: Hx,
              bitrate: Ox
            }
            of cx) {
            const xx = Math.abs(Ox * Kx - rx);
            xx < tx && (tx = xx, Jx = Hx)
          }
          return Jx
        }
        throw (0, Kx.H)(xx), new TypeError(`Unhandled codec '${String(xx)}'.`)
      },
      ax = xx => {
        const Hx = xx.split(".");
        return [1, 1, Number(Hx[1]), 2, 1, Number(Hx[2]), 3, 1, Number(Hx[3]), 4, 1, Hx[4] ? Number(Hx[4]) : 1]
      },
      Px = xx => {
        const Hx = xx.split("."),
          Ox = Number(Hx[1]),
          rx = Hx[2],
          Kx = (Ox << 5) + Number(rx.slice(0, -1)),
          hx = "H" === rx.slice(-1) ? 1 : 0,
          cx = Number(Hx[3]);
        return [129, Kx, (hx << 7) + ((8 === cx ? 0 : 1) << 6) + ((12 === cx ? 1 : 0) << 5) + ((Hx[4] ? Number(Hx[4]) : 0) << 4) + ((Hx[5] ? Number(Hx[5][0]) : 1) << 3) + ((Hx[5] ? Number(Hx[5][1]) : 1) << 2) + (Hx[5] ? Number(Hx[5][2]) : 0), 0]
      },
      zx = xx => {
        const {
          codec: Hx,
          codecDescription: Ox,
          colorSpace: hx,
          avcCodecInfo: cx,
          hevcCodecInfo: Jx,
          vp9CodecInfo: tx,
          av1CodecInfo: Sx,
          proresFormat: Dx
        } = xx;
        if ("avc" === Hx) {
          if ((0, Kx.I)(null !== xx.avcType), cx) {
            const Hx = new Uint8Array([cx.avcProfileIndication, cx.profileCompatibility, cx.avcLevelIndication]);
            return `avc${xx.avcType}.${(0,Kx.O)(Hx)}`
          }
          if (!Ox || Ox.byteLength < 4) throw new TypeError("AVC decoder description is not provided or is not at least 4 bytes long.");
          return `avc${xx.avcType}.${(0,Kx.O)(Ox.subarray(1,4))}`
        }
        if ("hevc" === Hx) {
          let xx, Hx, rx, hx, cx, tx;
          if (Jx) xx = Jx.generalProfileSpace, Hx = Jx.generalProfileIdc, rx = (0, Kx.vc)(Jx.generalProfileCompatibilityFlags), hx = Jx.generalTierFlag, cx = Jx.generalLevelIdc, tx = [...Jx.generalConstraintIndicatorFlags];
          else {
            if (!Ox || Ox.byteLength < 23) throw new TypeError("HEVC decoder description is not provided or is not at least 23 bytes long.");
            const Jx = (0, Kx.kd)(Ox),
              Sx = Jx.getUint8(1);
            xx = Sx >> 6 & 3, Hx = 31 & Sx, rx = (0, Kx.vc)(Jx.getUint32(2)), hx = Sx >> 5 & 1, cx = Jx.getUint8(12), tx = [];
            for (let xx = 0; xx < 6; xx++) tx.push(Jx.getUint8(6 + xx))
          }
          let Sx = "hev1.";
          for (Sx += ["", "A", "B", "C"][xx] + Hx, Sx += ".", Sx += rx.toString(16).toUpperCase(), Sx += ".", Sx += 0 === hx ? "L" : "H", Sx += cx; tx.length > 0 && 0 === tx[tx.length - 1];) tx.pop();
          return tx.length > 0 && (Sx += ".", Sx += tx.map((xx => xx.toString(16).toUpperCase())).join(".")), Sx
        }
        if ("vp8" === Hx) return "vp8";
        if ("vp9" === Hx) {
          if (!tx) {
            const Hx = xx.width * xx.height;
            let Ox = (0, Kx.Ub)(ix).level;
            for (const xx of ix)
              if (Hx <= xx.maxPictureSize) {
                Ox = xx.level;
                break
              } return `vp09.00.${Ox.toString().padStart(2,"0")}.08`
          }
          let Hx = `vp09.${tx.profile.toString().padStart(2,"0")}.${tx.level.toString().padStart(2,"0")}.${tx.bitDepth.toString().padStart(2,"0")}.${tx.chromaSubsampling.toString().padStart(2,"0")}`;
          return Hx += `.${tx.colourPrimaries.toString().padStart(2,"0")}.${tx.transferCharacteristics.toString().padStart(2,"0")}.${tx.matrixCoefficients.toString().padStart(2,"0")}.${tx.videoFullRangeFlag.toString().padStart(2,"0")}`, Hx.endsWith(Ix) && (Hx = Hx.slice(0, -15)), Hx
        }
        if ("av1" === Hx) {
          if (!Sx) {
            const Hx = xx.width * xx.height;
            let Ox = (0, Kx.Ub)(ix).level;
            for (const xx of ix)
              if (Hx <= xx.maxPictureSize) {
                Ox = xx.level;
                break
              } return `av01.0.${Ox.toString().padStart(2,"0")}M.08`
          }
          const Hx = Sx.profile,
            Ox = Sx.level.toString().padStart(2, "0"),
            cx = Sx.tier ? "H" : "M",
            Jx = Sx.bitDepth.toString().padStart(2, "0"),
            tx = Sx.monochrome ? "1" : "0",
            Dx = 100 * Sx.chromaSubsamplingX + 10 * Sx.chromaSubsamplingY + 1 * (Sx.chromaSubsamplingX && Sx.chromaSubsamplingY ? Sx.chromaSamplePosition : 0);
          let ox, Xx, Ix, Nx;
          (0, rx.r)(Sx) ? (ox = Sx.colourPrimaries, Xx = Sx.transferCharacteristics, Ix = Sx.matrixCoefficients, Nx = Sx.videoFullRangeFlag) : (ox = hx?.primaries ? Kx.f[hx.primaries] : 1, Xx = hx?.transfer ? Kx.v[hx.transfer] : 1, Ix = hx?.matrix ? Kx.l[hx.matrix] : 1, Nx = hx?.fullRange ? 1 : 0);
          let Ax = `av01.${Hx}.${Ox}${cx}.${Jx}`;
          return Ax += `.${tx}.${Dx.toString().padStart(3,"0")}`, Ax += `.${ox.toString().padStart(2,"0")}`, Ax += `.${Xx.toString().padStart(2,"0")}`, Ax += `.${Ix.toString().padStart(2,"0")}`, Ax += `.${Nx}`, Ax.endsWith(jx) && (Ax = Ax.slice(0, -17)), Ax
        }
        if ("prores" === Hx) return Dx ?? "apch";
        throw null !== Hx && (0, Kx.H)(Hx), new TypeError(`Unhandled codec '${Hx}'.`)
      },
      Wx = (xx, Hx, Ox) => {
        if ("aac" === xx) return Hx >= 2 && Ox <= 24e3 ? "mp4a.40.29" : Ox <= 24e3 ? "mp4a.40.5" : "mp4a.40.2";
        if ("mp3" === xx) return "mp3";
        if ("opus" === xx) return "opus";
        if ("vorbis" === xx) return "vorbis";
        if ("flac" === xx) return "flac";
        if ("ac3" === xx) return "ac-3";
        if ("eac3" === xx) return "ec-3";
        if ("dts" === xx) return "dtsc";
        if (cx.includes(xx)) return xx;
        throw new TypeError(`Unhandled codec '${xx}'.`)
      },
      Yx = 48e3,
      Fx = /^pcm-([usf])(\d+)(be)?$/,
      ux = xx => {
        if ((0, Kx.I)(cx.includes(xx)), "ulaw" === xx) return {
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
        const Hx = Fx.exec(xx);
        let Ox;
        (0, Kx.I)(Hx), Ox = "u" === Hx[1] ? "unsigned" : "s" === Hx[1] ? "signed" : "float";
        return {
          dataType: Ox,
          sampleSize: Number(Hx[2]) / 8,
          littleEndian: "be" !== Hx[3],
          silentValue: "pcm-u8" === xx ? 128 : 0
        }
      },
      dx = xx => xx.startsWith("avc1") || xx.startsWith("avc3") ? "avc" : xx.startsWith("hev1") || xx.startsWith("hvc1") ? "hevc" : "vp8" === xx ? "vp8" : xx.startsWith("vp09") ? "vp9" : xx.startsWith("av01") ? "av1" : Nx.includes(xx) ? "prores" : "mp3" === xx || "mp4a.69" === xx || "mp4a.6B" === xx || "mp4a.6b" === xx || "mp4a.40.34" === xx ? "mp3" : xx.startsWith("mp4a.40.") || "mp4a.67" === xx ? "aac" : "opus" === xx || "Opus" === xx ? "opus" : "vorbis" === xx ? "vorbis" : "flac" === xx ? "flac" : "ac-3" === xx || "ac3" === xx ? "ac3" : "ec-3" === xx || "eac3" === xx ? "eac3" : Ax.includes(xx) ? "dts" : "ulaw" === xx ? "ulaw" : "alaw" === xx ? "alaw" : Fx.test(xx) ? xx : "webvtt" === xx ? "webvtt" : null,
      Gx = xx => "avc" === xx ? {
        avc: {
          format: "avc"
        }
      } : "hevc" === xx ? {
        hevc: {
          format: "hevc"
        }
      } : {},
      bx = xx => "aac" === xx ? {
        aac: {
          format: "aac"
        }
      } : "opus" === xx ? {
        opus: {
          format: "opus"
        }
      } : {},
      Mx = ["avc1", "avc3", "hev1", "hvc1", "vp8", "vp09", "av01", ...Nx],
      Qx = /^(avc1|avc3)\.[0-9a-fA-F]{6}$/,
      mx = /^(hev1|hvc1)\.(?:[ABC]?\d+)\.[0-9a-fA-F]{1,8}\.[LH]\d+(?:\.[0-9a-fA-F]{1,2}){0,6}$/,
      sx = /^vp09(?:\.\d{2}){3}(?:(?:\.\d{2}){5})?$/,
      nx = /^av01\.\d\.\d{2}[MH]\.\d{2}(?:\.\d\.\d{3}\.\d{2}\.\d{2}\.\d{2}\.\d)?$/,
      lx = (xx, Hx) => {
        if (!xx) throw new TypeError("Video chunk metadata must be provided.");
        if ("object" !== typeof xx) throw new TypeError("Video chunk metadata must be an object.");
        if (!xx.decoderConfig) throw new TypeError("Video chunk metadata must include a decoder configuration.");
        if ("object" !== typeof xx.decoderConfig) throw new TypeError("Video chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof xx.decoderConfig.codec) throw new TypeError("Video chunk metadata decoder configuration must specify a codec string.");
        if (!Mx.some((Hx => xx.decoderConfig.codec.startsWith(Hx)))) throw new TypeError("Video chunk metadata decoder configuration codec string must be a valid video codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(xx.decoderConfig.codedWidth) || xx.decoderConfig.codedWidth <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedWidth (positive integer).");
        if (!Number.isInteger(xx.decoderConfig.codedHeight) || xx.decoderConfig.codedHeight <= 0) throw new TypeError("Video chunk metadata decoder configuration must specify a valid codedHeight (positive integer).");
        if (void 0 !== xx.decoderConfig.displayAspectWidth && (!Number.isInteger(xx.decoderConfig.displayAspectWidth) || xx.decoderConfig.displayAspectWidth <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectWidth, when defined, must be a positive integer.");
        if (void 0 !== xx.decoderConfig.displayAspectHeight && (!Number.isInteger(xx.decoderConfig.displayAspectHeight) || xx.decoderConfig.displayAspectHeight <= 0)) throw new TypeError("Video chunk metadata decoder configuration displayAspectHeight, when defined, must be a positive integer.");
        if (void 0 !== xx.decoderConfig.displayAspectWidth !== (void 0 !== xx.decoderConfig.displayAspectHeight)) throw new TypeError("Video chunk metadata decoder configuration must specify both displayAspectWidth and displayAspectHeight, or neither.");
        if (void 0 !== xx.decoderConfig.description && !(0, Kx.pb)(xx.decoderConfig.description)) throw new TypeError("Video chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
        if (void 0 !== xx.decoderConfig.colorSpace) {
          const {
            colorSpace: Hx
          } = xx.decoderConfig;
          if ("object" !== typeof Hx) throw new TypeError("Video chunk metadata decoder configuration colorSpace, when provided, must be an object.");
          const Ox = Object.keys(Kx.f);
          if (null != Hx.primaries && !Ox.includes(Hx.primaries)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace primaries, when defined, must be one of ${Ox.join(", ")}.`);
          const rx = Object.keys(Kx.v);
          if (null != Hx.transfer && !rx.includes(Hx.transfer)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace transfer, when defined, must be one of ${rx.join(", ")}.`);
          const hx = Object.keys(Kx.l);
          if (null != Hx.matrix && !hx.includes(Hx.matrix)) throw new TypeError(`Video chunk metadata decoder configuration colorSpace matrix, when defined, must be one of ${hx.join(", ")}.`);
          if (null != Hx.fullRange && "boolean" !== typeof Hx.fullRange) throw new TypeError("Video chunk metadata decoder configuration colorSpace fullRange, when defined, must be a boolean.")
        }
        if (xx.decoderConfig.codec.startsWith("avc1") || xx.decoderConfig.codec.startsWith("avc3")) {
          if (!Qx.test(xx.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for AVC must be a valid AVC codec string as specified in Section 3.4 of RFC 6381.")
        } else if (xx.decoderConfig.codec.startsWith("hev1") || xx.decoderConfig.codec.startsWith("hvc1")) {
          if (!mx.test(xx.decoderConfig.codec)) throw new TypeError("Video chunk metadata decoder configuration codec string for HEVC must be a valid HEVC codec string as specified in Section E.3 of ISO 14496-15.")
        } else if (xx.decoderConfig.codec.startsWith("vp8")) {
          if ("vp8" !== xx.decoderConfig.codec) throw new TypeError('Video chunk metadata decoder configuration codec string for VP8 must be "vp8".')
        } else if (xx.decoderConfig.codec.startsWith("vp09")) {
          if (!sx.test(xx.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for VP9 must be a valid VP9 codec string as specified in Section "Codecs Parameter String" of https://www.webmproject.org/vp9/mp4/.')
        } else if (xx.decoderConfig.codec.startsWith("av01")) {
          if (!nx.test(xx.decoderConfig.codec)) throw new TypeError('Video chunk metadata decoder configuration codec string for AV1 must be a valid AV1 codec string as specified in Section "Codecs Parameter String" of https://aomediacodec.github.io/av1-isobmff/.')
        } else if (Nx.some((Hx => xx.decoderConfig.codec.startsWith(Hx))) && !Nx.some((Hx => xx.decoderConfig.codec === Hx))) throw new TypeError(`Video chunk metadata decoder configuration codec string for ProRes must be one of the valid ProRes four-character codes: ${Nx.join(", ")}.`);
        if (null !== Hx && dx(xx.decoderConfig.codec) !== Hx) throw new TypeError(`Video chunk metadata decoder configuration codec string '${xx.decoderConfig.codec}' does not fit to the track codec '${Hx}'.`)
      },
      ex = ["mp4a", "mp3", "opus", "vorbis", "flac", "ulaw", "alaw", "pcm", "ac-3", "ec-3", "dts"],
      px = (xx, Hx) => {
        if (!xx) throw new TypeError("Audio chunk metadata must be provided.");
        if ("object" !== typeof xx) throw new TypeError("Audio chunk metadata must be an object.");
        if (!xx.decoderConfig) throw new TypeError("Audio chunk metadata must include a decoder configuration.");
        if ("object" !== typeof xx.decoderConfig) throw new TypeError("Audio chunk metadata decoder configuration must be an object.");
        if ("string" !== typeof xx.decoderConfig.codec) throw new TypeError("Audio chunk metadata decoder configuration must specify a codec string.");
        if (!ex.some((Hx => xx.decoderConfig.codec.startsWith(Hx)))) throw new TypeError("Audio chunk metadata decoder configuration codec string must be a valid audio codec string as specified in the Mediabunny Codec Registry.");
        if (!Number.isInteger(xx.decoderConfig.sampleRate) || xx.decoderConfig.sampleRate <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid sampleRate (positive integer).");
        if (!Number.isInteger(xx.decoderConfig.numberOfChannels) || xx.decoderConfig.numberOfChannels <= 0) throw new TypeError("Audio chunk metadata decoder configuration must specify a valid numberOfChannels (positive integer).");
        if (void 0 !== xx.decoderConfig.description && !(0, Kx.pb)(xx.decoderConfig.description)) throw new TypeError("Audio chunk metadata decoder configuration description, when defined, must be an ArrayBuffer or an ArrayBuffer view.");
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
          const Hx = 42;
          if (!xx.decoderConfig.description || xx.decoderConfig.description.byteLength < Hx) throw new TypeError("Audio chunk metadata decoder configuration for FLAC must include a description, which is expected to adhere to the format described in https://www.w3.org/TR/webcodecs-flac-codec-registration/.")
        } else if (xx.decoderConfig.codec.startsWith("ac-3") || xx.decoderConfig.codec.startsWith("ac3")) {
          if ("ac-3" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for AC-3 must be "ac-3".')
        } else if (xx.decoderConfig.codec.startsWith("ec-3") || xx.decoderConfig.codec.startsWith("eac3")) {
          if ("ec-3" !== xx.decoderConfig.codec) throw new TypeError('Audio chunk metadata decoder configuration codec string for EC-3 must be "ec-3".')
        } else if (xx.decoderConfig.codec.startsWith("dts")) {
          if (!Ax.includes(xx.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for DTS must be one of the following four-character codes: ${Ax.join(", ")}.`)
        } else if ((xx.decoderConfig.codec.startsWith("pcm") || xx.decoderConfig.codec.startsWith("ulaw") || xx.decoderConfig.codec.startsWith("alaw")) && !cx.includes(xx.decoderConfig.codec)) throw new TypeError(`Audio chunk metadata decoder configuration codec string for PCM must be one of the supported PCM codecs (${cx.join(", ")}).`);
        if (null !== Hx && dx(xx.decoderConfig.codec) !== Hx) throw new TypeError(`Audio chunk metadata decoder configuration codec string '${xx.decoderConfig.codec}' does not fit to the track codec '${Hx}'.`)
      },
      Ex = xx => {
        if (!xx) throw new TypeError("Subtitle metadata must be provided.");
        if ("object" !== typeof xx) throw new TypeError("Subtitle metadata must be an object.");
        if (!xx.config) throw new TypeError("Subtitle metadata must include a config object.");
        if ("object" !== typeof xx.config) throw new TypeError("Subtitle metadata config must be an object.");
        if ("string" !== typeof xx.config.description) throw new TypeError("Subtitle metadata config description must be a string.")
      }
  },
  42336: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => ix,
      e: () => ox,
      i: () => Ax,
      k: () => tx,
      m: () => fx,
      p: () => Sx,
      q: () => cx
    });
    var rx = Ox(42287),
      Kx = Ox(42266),
      hx = Ox(42343);
    new Map, new Map;
    const cx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("Encoding config must be an object.");
        if (!rx.u.includes(xx.codec)) throw new TypeError(`Invalid video codec '${xx.codec}'. Must be one of: ${rx.u.join(", ")}.`);
        const Hx = xx.bitrate;
        if (void 0 === xx.quality && void 0 === Hx) throw new TypeError("config.quality must be provided.");
        if (void 0 !== xx.quality && void 0 !== Hx) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== xx.quality && !(xx.quality instanceof ix)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Hx && !(Hx instanceof ix) && (!Number.isInteger(Hx) || Hx <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
          if (void 0 !== xx.transform.crop && (0, hx.k)(xx.transform.crop, "config.transform."), void 0 !== xx.transform.process && "function" !== typeof xx.transform.process) throw new TypeError("config.transform.process, when provided, must be a function.");
          if (void 0 !== xx.transform.frameRate && (!Number.isFinite(xx.transform.frameRate) || xx.transform.frameRate <= 0)) throw new TypeError("config.transform.frameRate, when provided, must be a finite positive number.");
          if (void 0 !== xx.transform.force && "boolean" !== typeof xx.transform.force) throw new TypeError("config.transform.force, when provided, must be a boolean.")
        }
        if (void 0 !== xx.onEncodedPacket && "function" !== typeof xx.onEncodedPacket) throw new TypeError("config.onEncodedPacket, when provided, must be a function.");
        if (void 0 !== xx.onEncoderConfig && "function" !== typeof xx.onEncoderConfig) throw new TypeError("config.onEncoderConfig, when provided, must be a function.");
        if (void 0 !== xx.onEncodedSample && "function" !== typeof xx.onEncodedSample) throw new TypeError("config.onEncodedSample, when provided, must be a function.");
        Jx(xx.codec, xx)
      },
      Jx = (xx, Hx) => {
        if (!Hx || "object" !== typeof Hx) throw new TypeError("Encoding options must be an object.");
        if (void 0 !== Hx.alpha && !["discard", "keep"].includes(Hx.alpha)) throw new TypeError("options.alpha, when provided, must be 'discard' or 'keep'.");
        const Ox = Hx.bitrateMode;
        if (void 0 !== Ox && !["constant", "variable"].includes(Ox)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Hx.latencyMode && !["quality", "realtime"].includes(Hx.latencyMode)) throw new TypeError("latencyMode, when provided, must be 'quality' or 'realtime'.");
        if (void 0 !== Hx.fullCodecString && "string" !== typeof Hx.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Hx.fullCodecString && (0, rx.N)(Hx.fullCodecString) !== xx) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${xx}).`);
        if (void 0 !== Hx.hardwareAcceleration && !["no-preference", "prefer-hardware", "prefer-software"].includes(Hx.hardwareAcceleration)) throw new TypeError("hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.");
        if (void 0 !== Hx.scalabilityMode && "string" !== typeof Hx.scalabilityMode) throw new TypeError("scalabilityMode, when provided, must be a string.");
        if (void 0 !== Hx.contentHint && "string" !== typeof Hx.contentHint) throw new TypeError("contentHint, when provided, must be a string.")
      },
      tx = xx => {
        const Hx = xx.bitrateMode,
          Ox = xx.quality._toVideoRateControl(xx.codec, xx.width, xx.height, Hx),
          hx = (Hx, Ox, Kx) => ({
            codec: xx.fullCodecString ?? (0, rx.A)(xx.codec, xx.width, xx.height, Kx, "keep" === xx.alpha),
            width: xx.width,
            height: xx.height,
            displayWidth: xx.squarePixelWidth,
            displayHeight: xx.squarePixelHeight,
            bitrate: Hx,
            bitrateMode: Ox,
            alpha: xx.alpha ?? "discard",
            framerate: xx.framerate,
            latencyMode: xx.latencyMode,
            hardwareAcceleration: xx.hardwareAcceleration,
            scalabilityMode: xx.scalabilityMode,
            contentHint: xx.contentHint,
            ...(0, rx.J)(xx.codec)
          }),
          cx = [];
        return null !== Ox.quantizer && cx.push({
          config: hx(void 0, "quantizer", Ox.bitrate),
          quantizer: Ox.quantizer
        }), "quantizer" !== Ox.bitrateMode && cx.push({
          config: hx(Ox.bitrate, Ox.bitrateMode, Ox.bitrate),
          quantizer: null
        }), (0, Kx.I)(cx.length > 0), cx
      },
      Sx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("Encoding config must be an object.");
        if (!rx.d.includes(xx.codec)) throw new TypeError(`Invalid audio codec '${xx.codec}'. Must be one of: ${rx.d.join(", ")}.`);
        const Hx = xx.bitrate;
        if (void 0 === xx.quality && void 0 === Hx && !rx.n.includes(xx.codec) && "flac" !== xx.codec) throw new TypeError("config.quality must be provided for compressed audio codecs.");
        if (void 0 !== xx.quality && void 0 !== Hx) throw new TypeError("config.quality and config.bitrate cannot both be provided.");
        if (void 0 !== xx.quality && !(xx.quality instanceof ix)) throw new TypeError("config.quality, when provided, must be a Quality.");
        if (void 0 !== Hx && !(Hx instanceof ix) && (!Number.isInteger(Hx) || Hx <= 0)) throw new TypeError("config.bitrate, when provided, must be a positive integer or a quality.");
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
        Dx(xx.codec, xx)
      },
      Dx = (xx, Hx) => {
        if (!Hx || "object" !== typeof Hx) throw new TypeError("Encoding options must be an object.");
        const Ox = Hx.bitrateMode;
        if (void 0 !== Ox && !["constant", "variable"].includes(Ox)) throw new TypeError("bitrateMode, when provided, must be 'constant' or 'variable'.");
        if (void 0 !== Hx.fullCodecString && "string" !== typeof Hx.fullCodecString) throw new TypeError("fullCodecString, when provided, must be a string.");
        if (void 0 !== Hx.fullCodecString && (0, rx.N)(Hx.fullCodecString) !== xx) throw new TypeError(`fullCodecString, when provided, must be a string that matches the specified codec (${xx}).`)
      },
      ox = xx => {
        const Hx = xx.bitrateMode;
        return {
          codec: xx.fullCodecString ?? (0, rx.y)(xx.codec, xx.numberOfChannels, xx.sampleRate),
          numberOfChannels: xx.numberOfChannels,
          sampleRate: xx.sampleRate,
          bitrate: xx.quality?._toAudioBitrate(xx.codec),
          bitrateMode: xx.quality?._bitrateMode ?? Hx,
          ...(0, rx.F)(xx.codec)
        }
      };
    class ix {
      constructor(xx) {
        if ("number" !== typeof xx && "string" !== typeof xx || (xx = {
            quality: xx
          }), !xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.bitrateMode && !["constant", "variable"].includes(xx.bitrateMode)) throw new TypeError("options.bitrateMode, when provided, must be 'constant' or 'variable'.");
        if ("quality" in xx) {
          if ("string" === typeof xx.quality ? !(xx.quality in Xx) : "number" !== typeof xx.quality || Number.isNaN(xx.quality)) throw new TypeError("options.quality must be a number, or one of 'very-low', 'low', 'medium', 'high' or 'very-high'.");
          if (void 0 !== xx.preferBitrate && "boolean" !== typeof xx.preferBitrate) throw new TypeError("options.preferBitrate, when provided, must be a boolean.");
          if ("bitrate" in xx || "quantizer" in xx) throw new TypeError("options.quality cannot be combined with options.bitrate or options.quantizer.");
          this._quality = "string" === typeof xx.quality ? Xx[xx.quality] : xx.quality, this._preferBitrate = xx.preferBitrate ?? !1, this._bitrate = void 0, this._quantizer = void 0
        } else {
          if (void 0 !== xx.bitrate && (!Number.isInteger(xx.bitrate) || xx.bitrate <= 0)) throw new TypeError("options.bitrate, when provided, must be a positive integer.");
          if (void 0 !== xx.quantizer && (!Number.isInteger(xx.quantizer) || xx.quantizer < 0)) throw new TypeError("options.quantizer, when provided, must be a non-negative integer.");
          if (void 0 === xx.bitrate && void 0 === xx.quantizer) throw new TypeError("At least one of options.bitrate or options.quantizer must be set.");
          if ("preferBitrate" in xx) throw new TypeError("options.preferBitrate can only be combined with options.quality.");
          this._quality = void 0, this._preferBitrate = !1, this._bitrate = xx.bitrate, this._quantizer = xx.quantizer
        }
        this._bitrateMode = xx.bitrateMode
      }
      _toVideoRateControl(xx, Hx, Ox, rx) {
        const hx = Ix[xx];
        let cx, Jx = null,
          tx = this._bitrateMode ?? rx ?? "variable";
        if (void 0 !== this._quantizer) {
          if (hx)
            if (this._quantizer < hx.min || this._quantizer > hx.max) {
              if (void 0 === this._bitrate) throw new Error(`Quantizer ${this._quantizer} is out of range for codec '${xx}'; must be between ${hx.min} and ${hx.max}.`)
            } else Jx = this._quantizer, void 0 === this._bitrate && (tx = "quantizer");
          else if (void 0 === this._bitrate) throw new Error(`Codec '${xx}' does not support quantizer-based encoding. Provide a bitrate in the Quality to define a fallback.`)
        } else void 0 === this._bitrate && hx && !this._preferBitrate && ((0, Kx.I)(void 0 !== this._quality), Jx = (0, Kx.S)(Math.round((0, Kx.Xb)(hx.worst, hx.best, this._quality)), hx.min, hx.max));
        if (void 0 !== this._bitrate) cx = this._bitrate;
        else {
          let rx = this._quality;
          void 0 === rx && ((0, Kx.I)(null !== Jx && hx), rx = (0, Kx.S)((Jx - hx.worst) / (hx.best - hx.worst), 0, 1)), cx = Nx(xx, Hx, Ox, jx(rx))
        }
        return {
          quantizer: Jx,
          bitrate: cx,
          bitrateMode: tx
        }
      }
      _toVideoBitrate(xx, Hx, Ox) {
        return void 0 !== this._bitrate ? this._bitrate : ((0, Kx.I)(void 0 !== this._quality), Nx(xx, Hx, Ox, jx(this._quality)))
      }
      _toAudioBitrate(xx) {
        if (rx.n.includes(xx) || "flac" === xx) return;
        if (void 0 !== this._bitrate) return this._bitrate;
        if (void 0 === this._quality) throw new Error("This Quality defines neither a quality level nor a bitrate and therefore cannot be used for audio encoding.");
        const Hx = jx(this._quality),
          Ox = {
            aac: 128e3,
            opus: 64e3,
            mp3: 16e4,
            vorbis: 64e3,
            ac3: 384e3,
            eac3: 192e3,
            dts: 768e3
          } [xx];
        if (!Ox) throw new Error(`Unhandled codec: ${xx}`);
        let Kx = Ox * Hx;
        if ("aac" === xx) {
          Kx = [96e3, 128e3, 16e4, 192e3].reduce(((xx, Hx) => Math.abs(Hx - Kx) < Math.abs(xx - Kx) ? Hx : xx))
        } else if ("opus" === xx || "vorbis" === xx) Kx = Math.max(6e3, Kx);
        else if ("mp3" === xx) {
          Kx = [8e3, 16e3, 24e3, 32e3, 4e4, 48e3, 64e3, 8e4, 96e3, 112e3, 128e3, 16e4, 192e3, 224e3, 256e3, 32e4].reduce(((xx, Hx) => Math.abs(Hx - Kx) < Math.abs(xx - Kx) ? Hx : xx))
        }
        return 1e3 * Math.round(Kx / 1e3)
      }
    }
    const Xx = {
        "very-low": 0,
        low: .25,
        medium: .5,
        high: .75,
        "very-high": 1
      },
      Ix = {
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
      Nx = (xx, Hx, Ox, rx) => {
        const Kx = Hx * Ox,
          hx = 3e6,
          cx = hx * Math.pow(Kx / 2073600, .95) * {
            avc: 1,
            hevc: .6,
            vp9: .6,
            av1: .4,
            vp8: 1.2,
            prores: 73.33333333333333
          } [xx] * rx;
        return 1e3 * Math.ceil(cx / 1e3)
      },
      Ax = (xx, Hx) => "avc" === xx ? {
        avc: {
          quantizer: Hx
        }
      } : "hevc" === xx ? {
        hevc: {
          quantizer: Hx
        }
      } : "vp9" === xx ? {
        vp9: {
          quantizer: Hx
        }
      } : "av1" === xx ? {
        av1: {
          quantizer: Hx
        }
      } : void(0, Kx.I)(!1),
      fx = (xx, Hx) => void 0 !== xx ? xx : void 0 !== Hx ? Hx instanceof ix ? Hx : new ix({
        bitrate: Hx
      }) : void 0
  },
  42296: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx, Kx = Ox(42266);
    ! function(xx) {
      xx[xx.Silent = 0] = "Silent", xx[xx.Errors = 1] = "Errors", xx[xx.Warnings = 2] = "Warnings", xx[xx.Info = 3] = "Info"
    }(rx || (rx = {}));
    class hx {
      constructor() {}
      static get level() {
        return hx._level
      }
      static set level(xx) {
        if (xx !== rx.Silent && xx !== rx.Errors && xx !== rx.Warnings && xx !== rx.Info) throw new TypeError("Invalid log level. Use one of the values of the LogLevel enum.");
        hx._level = xx
      }
      static get _emitter() {
        return hx._emitterInstance ??= new Kx.j
      }
      static on(xx, Hx, Ox) {
        return hx._emitter.on(xx, Hx, Ox)
      }
      static _error() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        hx._emitter._emit("error", Hx), hx._level >= rx.Errors && console.error(...Hx)
      }
      static _warn() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        hx._emitter._emit("warn", Hx), hx._level >= rx.Warnings && console.warn(...Hx)
      }
      static _info() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        hx._emitter._emit("info", Hx), hx._level >= rx.Info && console.info(...Hx)
      }
    }
    hx._level = rx.Info, hx._emitterInstance = null
  },
  42350: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Sx,
      i: () => Dx,
      k: () => tx,
      o: () => ox,
      q: () => cx
    });
    Ox(42278);
    var rx = Ox(42287);
    Ox(42266), Ox(42306);
    var Kx = Ox(42329);
    Ox(42343), Ox(42336);
    Ox(42291), Ox(42296), "function" === typeof SuppressedError && SuppressedError;
    class hx {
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
    class cx extends hx {
      constructor(xx) {
        if (super(), !rx.u.includes(xx)) throw new TypeError(`Invalid video codec '${xx}'. Must be one of: ${rx.u.join(", ")}.`);
        this._codec = xx
      }
    }
    const Jx = (xx, Hx) => {
      if (xx.metadata.hasOnlyKeyPackets && "key" !== Hx.type) throw new Error("Cannot add non-key packets to a hasOnlyKeyPackets video track.")
    };
    class tx extends cx {
      constructor(xx) {
        super(xx)
      }
      add(xx, Hx) {
        if (!(xx instanceof Kx.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (xx.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Hx && (!Hx || "object" !== typeof Hx)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), Jx(this._connectedTrack, xx), this._connectedTrack.output._muxer.addEncodedVideoPacket(this._connectedTrack, xx, Hx)
      }
    }
    class Sx extends hx {
      constructor(xx) {
        if (super(), !rx.d.includes(xx)) throw new TypeError(`Invalid audio codec '${xx}'. Must be one of: ${rx.d.join(", ")}.`);
        this._codec = xx
      }
    }
    class Dx extends Sx {
      constructor(xx) {
        super(xx)
      }
      add(xx, Hx) {
        if (!(xx instanceof Kx.c)) throw new TypeError("packet must be an EncodedPacket.");
        if (xx.isMetadataOnly) throw new TypeError("Metadata-only packets cannot be added.");
        if (void 0 !== Hx && (!Hx || "object" !== typeof Hx)) throw new TypeError("meta, when provided, must be an object.");
        return this._ensureValidAdd(), this._connectedTrack.output._muxer.addEncodedAudioPacket(this._connectedTrack, xx, Hx)
      }
    }
    class ox extends hx {
      constructor(xx) {
        if (super(), !rx.r.includes(xx)) throw new TypeError(`Invalid subtitle codec '${xx}'. Must be one of: ${rx.r.join(", ")}.`);
        this._codec = xx
      }
    }
  },
  42270: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      d: () => tx,
      f: () => Kx,
      j: () => Jx,
      l: () => cx,
      o: () => Sx
    });
    var rx = Ox(42266);
    class Kx {
      constructor(xx, Hx) {
        if (this.data = xx, this.mimeType = Hx, !(xx instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("string" !== typeof Hx) throw new TypeError("mimeType must be a string.")
      }
    }
    class hx {
      constructor(xx, Hx, Ox, rx) {
        if (this.data = xx, this.mimeType = Hx, this.name = Ox, this.description = rx, !(xx instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if (void 0 !== Hx && "string" !== typeof Hx) throw new TypeError("mimeType, when provided, must be a string.");
        if (void 0 !== Ox && "string" !== typeof Ox) throw new TypeError("name, when provided, must be a string.");
        if (void 0 !== rx && "string" !== typeof rx) throw new TypeError("description, when provided, must be a string.")
      }
    }
    const cx = xx => {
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
          for (const Hx of xx.images) {
            if (!Hx || "object" !== typeof Hx) throw new TypeError("Each image in tags.images must be an object.");
            if (!(Hx.data instanceof Uint8Array)) throw new TypeError("Each image.data must be a Uint8Array.");
            if ("string" !== typeof Hx.mimeType) throw new TypeError("Each image.mimeType must be a string.");
            if (!["coverFront", "coverBack", "unknown"].includes(Hx.kind)) throw new TypeError("Each image.kind must be 'coverFront', 'coverBack', or 'unknown'.")
          }
        }
        if (void 0 !== xx.comment && "string" !== typeof xx.comment) throw new TypeError("tags.comment, when provided, must be a string.");
        if (void 0 !== xx.raw) {
          if (!xx.raw || "object" !== typeof xx.raw) throw new TypeError("tags.raw, when provided, must be an object.");
          for (const Hx of Object.values(xx.raw))
            if (null !== Hx && "string" !== typeof Hx && (!Array.isArray(Hx) || !Hx.every((xx => "string" === typeof xx))) && !(Hx instanceof Uint8Array) && !(Hx instanceof Kx) && !(Hx instanceof hx) && !(0, rx.Jb)(Hx)) throw new TypeError("Each value in tags.raw must be a string, string array, Uint8Array, RichImageData, AttachedFile, Record<string, string>, or null.")
        }
      },
      Jx = xx => void 0 === xx.title && void 0 === xx.description && void 0 === xx.artist && void 0 === xx.album && void 0 === xx.albumArtist && void 0 === xx.trackNumber && void 0 === xx.tracksTotal && void 0 === xx.discNumber && void 0 === xx.discsTotal && void 0 === xx.genre && void 0 === xx.beatsPerMinute && void 0 === xx.date && void 0 === xx.lyrics && (!xx.images || 0 === xx.images.length) && void 0 === xx.comment && (void 0 === xx.raw || 0 === Object.keys(xx.raw).length),
      tx = {
        default: !0,
        primary: !0,
        forced: !1,
        original: !1,
        commentary: !1,
        hearingImpaired: !1,
        visuallyImpaired: !1
      },
      Sx = xx => {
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
  42266: (xx, Hx, Ox) => {
    function rx(xx) {
      if (!xx) throw new Error("Assertion failed.")
    }
    Ox.d(Hx, {
      C: () => Cx,
      Cb: () => Gx,
      Dc: () => yx,
      E: () => uH,
      Eb: () => fx,
      G: () => FH,
      H: () => Ux,
      Hc: () => kx,
      I: () => rx,
      Ib: () => WH,
      Jb: () => qH,
      Kc: () => Xx,
      Lc: () => eH,
      M: () => px,
      N: () => aH,
      Nb: () => NH,
      O: () => lx,
      Ob: () => Ax,
      Pc: () => Vx,
      R: () => tx,
      Rb: () => tH,
      S: () => Bx,
      Sb: () => YH,
      Sc: () => wx,
      Tb: () => fH,
      Ub: () => Nx,
      Vc: () => Lx,
      W: () => pH,
      Xb: () => Zx,
      Yb: () => XH,
      Yc: () => dH,
      Z: () => AH,
      _: () => mx,
      _b: () => gx,
      _c: () => ux,
      ac: () => Ix,
      bb: () => jx,
      cd: () => dx,
      d: () => nx,
      db: () => hH,
      eb: () => Sx,
      ec: () => cx,
      f: () => bx,
      fb: () => Rx,
      gd: () => RH,
      i: () => cH,
      ib: () => vx,
      ic: () => zH,
      j: () => UH,
      jc: () => HH,
      k: () => Jx,
      kb: () => qx,
      kd: () => Wx,
      l: () => Qx,
      lb: () => xH,
      lc: () => Ex,
      md: () => zx,
      ob: () => TH,
      p: () => hx,
      pb: () => sx,
      pc: () => Tx,
      pd: () => PH,
      s: () => KH,
      sc: () => ax,
      tb: () => iH,
      td: () => GH,
      ub: () => IH,
      ud: () => EH,
      v: () => Mx,
      vc: () => ex,
      xb: () => DH,
      y: () => Fx,
      yb: () => rH,
      yd: () => Px,
      zc: () => ox
    });
    const Kx = Math.PI / 180,
      hx = 180 / Math.PI,
      cx = xx => {
        const Hx = (xx % 360 + 360) % 360;
        if (0 === Hx || 90 === Hx || 180 === Hx || 270 === Hx) return Hx;
        throw new Error(`Invalid rotation ${xx}.`)
      },
      Jx = [1, 0, 0, 0, 1, 0, 0, 0, 1],
      tx = (xx, Hx, Ox) => {
        const [rx, Kx, , hx, cx] = xx, Jx = Math.abs(rx) * Hx + Math.abs(hx) * Ox, tx = Math.abs(Kx) * Hx + Math.abs(cx) * Ox;
        return Ix(Ix(ix(-Hx / 2, -Ox / 2), xx), ix(Jx / 2, tx / 2))
      },
      Sx = xx => {
        const [Hx, Ox] = xx, rx = Math.atan2(Ox, Dx(xx) ? -Hx : Hx);
        return cx(kx(rx * hx, 90))
      },
      Dx = xx => {
        const [Hx, Ox, , rx, Kx] = xx;
        return Hx * Kx - Ox * rx < 0
      },
      ox = xx => {
        const Hx = xx * Kx,
          Ox = Math.round(Math.cos(Hx)),
          rx = Math.round(Math.sin(Hx));
        return [Ox, rx, 0, -rx, Ox, 0, 0, 0, 1]
      },
      ix = (xx, Hx) => [1, 0, 0, 0, 1, 0, xx, Hx, 1],
      Xx = (xx, Hx) => [xx, 0, 0, 0, Hx, 0, 0, 0, 1],
      Ix = (xx, Hx) => {
        const Ox = new Array(9);
        for (let rx = 0; rx < 3; rx++)
          for (let Kx = 0; Kx < 3; Kx++) Ox[3 * rx + Kx] = xx[3 * rx] * Hx[Kx] + xx[3 * rx + 1] * Hx[3 + Kx] + xx[3 * rx + 2] * Hx[6 + Kx];
        return Ox
      },
      jx = (xx, Hx, Ox, rx) => ({
        rotation: cx(xx + (Hx ? -Ox : Ox)),
        flip: Hx !== rx
      }),
      Nx = xx => xx && xx[xx.length - 1],
      Ax = xx => xx >= 0 && xx < 2 ** 32,
      fx = xx => xx >= -(2 ** 31) && xx < 2 ** 31,
      Tx = xx => {
        let Hx = 0;
        for (; 0 === xx.readBits(1) && Hx < 32;) Hx++;
        if (Hx >= 32) throw new Error("Invalid exponential-Golomb code.");
        return (1 << Hx) - 1 + xx.readBits(Hx)
      },
      ax = xx => {
        const Hx = Tx(xx);
        return 0 === (1 & Hx) ? -(Hx >> 1) : Hx + 1 >> 1
      },
      Px = (xx, Hx, Ox, rx) => {
        for (let Kx = Hx; Kx < Ox; Kx++) {
          const Hx = Math.floor(Kx / 8);
          let hx = xx[Hx];
          const cx = 7 - (7 & Kx);
          hx &= ~(1 << cx), hx |= (rx & 1 << Ox - Kx - 1) >> Ox - Kx - 1 << cx, xx[Hx] = hx
        }
      },
      zx = xx => xx.constructor === Uint8Array ? xx : ArrayBuffer.isView(xx) ? new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength) : new Uint8Array(xx),
      Wx = xx => xx.constructor === DataView ? xx : ArrayBuffer.isView(xx) ? new DataView(xx.buffer, xx.byteOffset, xx.byteLength) : new DataView(xx),
      Yx = "undefined" !== typeof globalThis.TextEncoder ? globalThis.TextEncoder : class {
        constructor() {
          this.encoding = "utf-8"
        }
        encode() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
          const Hx = new Uint8Array(3 * xx.length);
          let Ox = 0;
          for (let rx = 0; rx < xx.length; rx++) {
            let Kx = xx.charCodeAt(rx);
            if (Kx < 128) Hx[Ox++] = Kx;
            else if (Kx < 2048) Hx[Ox++] = 192 | Kx >> 6, Hx[Ox++] = 128 | 63 & Kx;
            else if (Kx < 55296 || Kx > 57343) Hx[Ox++] = 224 | Kx >> 12, Hx[Ox++] = 128 | Kx >> 6 & 63, Hx[Ox++] = 128 | 63 & Kx;
            else {
              const hx = rx + 1 < xx.length ? xx.charCodeAt(rx + 1) : 0;
              Kx < 56320 && hx >= 56320 && hx <= 57343 ? (Kx = 65536 + (Kx - 55296 << 10) + (hx - 56320), rx++, Hx[Ox++] = 240 | Kx >> 18, Hx[Ox++] = 128 | Kx >> 12 & 63, Hx[Ox++] = 128 | Kx >> 6 & 63, Hx[Ox++] = 128 | 63 & Kx) : (Hx[Ox++] = 239, Hx[Ox++] = 191, Hx[Ox++] = 189)
            }
          }
          return Hx.slice(0, Ox)
        }
      },
      Fx = "undefined" !== typeof globalThis.TextDecoder ? globalThis.TextDecoder : class {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "utf-8";
          const Hx = xx.trim().toLowerCase();
          if ("utf-8" === Hx || "utf8" === Hx || "unicode-1-1-utf-8" === Hx) this.encoding = "utf-8";
          else if ("utf-16le" === Hx || "utf-16" === Hx) this.encoding = "utf-16le";
          else {
            if ("utf-16be" !== Hx) throw new RangeError(`The encoding label provided ('${xx}') is invalid.`);
            this.encoding = "utf-16be"
          }
        }
        decode(xx) {
          const Hx = xx ? zx(xx) : new Uint8Array(0),
            Ox = [];
          if ("utf-8" === this.encoding) {
            let xx = Hx.length >= 3 && 239 === Hx[0] && 187 === Hx[1] && 191 === Hx[2] ? 3 : 0;
            for (; xx < Hx.length;) {
              const rx = Hx[xx];
              if (rx < 128) {
                Ox.push(rx), xx++;
                continue
              }
              let Kx, hx;
              if (rx >= 194 && rx < 224) Kx = 1, hx = 31 & rx;
              else if (rx >= 224 && rx < 240) Kx = 2, hx = 15 & rx;
              else {
                if (!(rx >= 240 && rx < 245)) {
                  Ox.push(65533), xx++;
                  continue
                }
                Kx = 3, hx = 7 & rx
              }
              let cx = 224 === rx ? 160 : 240 === rx ? 144 : 128,
                Jx = 237 === rx ? 159 : 244 === rx ? 143 : 191,
                tx = 1;
              for (; tx <= Kx; tx++) {
                const Ox = xx + tx < Hx.length ? Hx[xx + tx] : 0;
                if (Ox < cx || Ox > Jx) break;
                hx = hx << 6 | 63 & Ox, cx = 128, Jx = 191
              }
              xx += tx, tx <= Kx ? Ox.push(65533) : hx >= 65536 ? (hx -= 65536, Ox.push(55296 | hx >> 10, 56320 | 1023 & hx)) : Ox.push(hx)
            }
          } else {
            const xx = "utf-16le" === this.encoding,
              rx = xx ? 255 : 254,
              Kx = xx ? 254 : 255;
            let hx = Hx.length >= 2 && Hx[0] === rx && Hx[1] === Kx ? 2 : 0;
            for (; hx + 1 < Hx.length;) {
              const rx = xx ? Hx[hx] | Hx[hx + 1] << 8 : Hx[hx] << 8 | Hx[hx + 1];
              if (hx += 2, rx >= 55296 && rx <= 56319) {
                const Kx = hx + 1 < Hx.length ? xx ? Hx[hx] | Hx[hx + 1] << 8 : Hx[hx] << 8 | Hx[hx + 1] : -1;
                Kx >= 56320 && Kx <= 57343 ? (Ox.push(rx, Kx), hx += 2) : Ox.push(65533)
              } else rx >= 56320 && rx <= 57343 ? Ox.push(65533) : Ox.push(rx)
            }
            hx < Hx.length && Ox.push(65533)
          }
          let rx = "";
          for (let Kx = 0; Kx < Ox.length; Kx += 8192) rx += String.fromCharCode(...Ox.slice(Kx, Kx + 8192));
          return rx
        }
      },
      ux = new Fx,
      dx = new Yx,
      Gx = xx => {
        for (let Hx = 0; Hx < xx.length; Hx++) {
          if (xx.charCodeAt(Hx) > 255) return !1
        }
        return !0
      },
      bx = {
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        bt2020: 9,
        smpte432: 12
      },
      Mx = {
        bt709: 1,
        smpte170m: 6,
        linear: 8,
        "iec61966-2-1": 13,
        pq: 16,
        hlg: 18
      },
      Qx = {
        rgb: 0,
        bt709: 1,
        bt470bg: 5,
        smpte170m: 6,
        "bt2020-ncl": 9
      },
      mx = xx => !xx || null == xx.primaries && null == xx.transfer && null == xx.matrix && null == xx.fullRange,
      sx = xx => xx instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && xx instanceof SharedArrayBuffer || ArrayBuffer.isView(xx);
    class nx {
      constructor() {
        this.currentPromise = Promise.resolve(), this.pending = 0
      }
      async acquire() {
        let xx;
        const Hx = new Promise((Hx => {
            let Ox = !1;
            xx = () => {
              Ox || (Hx(), this.pending--, Ox = !0)
            }
          })),
          Ox = this.currentPromise;
        return this.currentPromise = Hx, this.pending++, await Ox, xx
      }
    }
    const lx = xx => [...xx].map((xx => xx.toString(16).padStart(2, "0"))).join(""),
      ex = xx => (xx = (xx = (xx = (xx = (xx = xx >> 1 & 1431655765 | (1431655765 & xx) << 1) >> 2 & 858993459 | (858993459 & xx) << 2) >> 4 & 252645135 | (252645135 & xx) << 4) >> 8 & 16711935 | (16711935 & xx) << 8) >> 16 & 65535 | (65535 & xx) << 16) >>> 0,
      px = (xx, Hx, Ox) => {
        let rx = 0,
          Kx = xx.length - 1,
          hx = -1;
        for (; rx <= Kx;) {
          const cx = rx + (Kx - rx + 1) / 2 | 0;
          Ox(xx[cx]) <= Hx ? (hx = cx, rx = cx + 1) : Kx = cx - 1
        }
        return hx
      },
      Ex = () => {
        let xx, Hx;
        return {
          promise: new Promise(((Ox, rx) => {
            xx = Ox, Hx = rx
          })),
          resolve: xx,
          reject: Hx
        }
      },
      Rx = (xx, Hx) => {
        for (let Ox = xx.length - 1; Ox >= 0; Ox--)
          if (Hx(xx[Ox])) return Ox;
        return -1
      },
      Ux = xx => {
        throw new Error(`Unexpected value: ${xx}`)
      },
      qx = (xx, Hx, Ox) => {
        const rx = xx.getUint8(Hx),
          Kx = xx.getUint8(Hx + 1),
          hx = xx.getUint8(Hx + 2);
        return Ox ? rx | Kx << 8 | hx << 16 : rx << 16 | Kx << 8 | hx
      },
      Lx = (xx, Hx, Ox, rx) => {
        Ox >>>= 0, Ox &= 16777215, rx ? (xx.setUint8(Hx, 255 & Ox), xx.setUint8(Hx + 1, Ox >>> 8 & 255), xx.setUint8(Hx + 2, Ox >>> 16 & 255)) : (xx.setUint8(Hx, Ox >>> 16 & 255), xx.setUint8(Hx + 1, Ox >>> 8 & 255), xx.setUint8(Hx + 2, 255 & Ox))
      },
      Vx = (xx, Hx, Ox, rx) => {
        (Ox = Bx(Ox, -8388608, 8388607)) < 0 && (Ox = Ox + 16777216 & 16777215), Lx(xx, Hx, Ox, rx)
      },
      wx = (xx, Hx, Ox, rx) => {
        rx ? (xx.setUint32(Hx + 0, Ox, !0), xx.setInt32(Hx + 4, Math.floor(Ox / 2 ** 32), !0)) : (xx.setInt32(Hx + 0, Math.floor(Ox / 2 ** 32), !0), xx.setUint32(Hx + 4, Ox, !0))
      },
      Bx = (xx, Hx, Ox) => Math.max(Hx, Math.min(Ox, xx)),
      Zx = (xx, Hx, Ox) => xx + (Hx - xx) * Ox,
      gx = (xx, Hx) => xx - Math.floor(xx / Hx) * Hx,
      Cx = "und",
      kx = (xx, Hx) => Math.round(xx / Hx) * Hx,
      yx = (xx, Hx) => Math.round(xx * Hx) / Hx,
      vx = (xx, Hx) => Math.floor(xx * Hx) / Hx,
      xH = xx => {
        let Hx = 0;
        for (; xx;) Hx++, xx >>= 1;
        return Hx
      },
      HH = xx => {
        let Hx = 0;
        for (; 0 !== xx;) xx &= xx - 1, Hx++;
        return Hx
      },
      OH = /^[a-z]{3}$/,
      rH = xx => OH.test(xx),
      KH = 1e6 * (1 + Number.EPSILON),
      hH = (xx, Hx) => {
        const Ox = xx < 0 ? -1 : 1;
        let rx = 0,
          Kx = 1,
          hx = 1,
          cx = 0,
          Jx = xx = Math.abs(xx);
        for (;;) {
          const xx = Math.floor(Jx),
            tx = xx * hx + rx,
            Sx = xx * cx + Kx;
          if (Sx > Hx) return {
            num: Ox * hx,
            den: cx
          };
          if (rx = hx, Kx = cx, hx = tx, cx = Sx, Jx = 1 / (Jx - xx), !isFinite(Jx)) break
        }
        return {
          num: Ox * hx,
          den: cx
        }
      };
    class cH {
      constructor() {
        this.currentPromise = Promise.resolve()
      }
      call(xx) {
        return this.currentPromise = this.currentPromise.then(xx)
      }
    }
    let JH = null;
    const tH = () => null !== JH ? JH : JH = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
    let SH = null;
    const DH = () => null !== SH ? SH : SH = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
    let oH = null;
    const iH = () => null !== oH ? oH : oH = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
    const XH = xx => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${xx} is not available in this environment.` : `${xx} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`,
      IH = xx => xx instanceof DOMException && "QuotaExceededError" === xx.name && /reclaimed/i.test(xx.message),
      jH = (async () => {})().constructor,
      NH = xx => xx instanceof jH || xx instanceof Promise || "function" === typeof xx?.then,
      AH = (xx, Hx) => -1 !== xx ? xx : Hx,
      fH = function*(xx) {
        for (const Hx in xx) {
          const Ox = xx[Hx];
          void 0 !== Ox && (yield {
            key: Hx,
            value: Ox
          })
        }
      },
      TH = xx => {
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
      aH = xx => {
        let Hx = "";
        for (let Ox = 0; Ox < xx.length; Ox++) Hx += String.fromCharCode(xx[Ox]);
        return btoa(Hx)
      },
      PH = (xx, Hx) => {
        if (xx.length !== Hx.length) return !1;
        for (let Ox = 0; Ox < xx.length; Ox++)
          if (xx[Ox] !== Hx[Ox]) return !1;
        return !0
      },
      zH = () => {
        Symbol.dispose ??= Symbol("Symbol.dispose")
      },
      WH = xx => "number" === typeof xx && !Number.isNaN(xx),
      YH = (xx, Hx) => {
        if (Hx.includes("://")) return Hx;
        if (xx.includes("://")) {
          const Hx = xx.indexOf("?"); - 1 !== Hx && (xx = xx.slice(0, Hx))
        }
        let Ox;
        if (Hx.startsWith("/")) {
          const rx = xx.indexOf("://");
          if (-1 === rx) Ox = Hx;
          else {
            const Kx = xx.indexOf("/", rx + 3);
            Ox = -1 === Kx ? xx + Hx : xx.slice(0, Kx) + Hx
          }
        } else {
          const rx = xx.lastIndexOf("/");
          Ox = -1 === rx ? Hx : xx.slice(0, rx + 1) + Hx
        }
        let rx = "";
        const Kx = Ox.indexOf("://");
        if (-1 !== Kx) {
          const xx = Ox.indexOf("/", Kx + 3); - 1 !== xx && (rx = Ox.slice(0, xx), Ox = Ox.slice(xx))
        }
        const hx = Ox.split("/"),
          cx = [];
        for (const Jx of hx) ".." === Jx ? cx.pop() : "." !== Jx && cx.push(Jx);
        return rx + cx.join("/")
      },
      FH = (xx, Hx) => {
        let Ox = -1,
          rx = 1 / 0;
        for (let Kx = 0; Kx < xx.length; Kx++) {
          const hx = Hx(xx[Kx]);
          hx < rx && (rx = hx, Ox = Kx)
        }
        return Ox
      },
      uH = (xx, Hx) => {
        let Ox = -1,
          rx = -1 / 0;
        for (let Kx = 0; Kx < xx.length; Kx++) {
          const hx = Hx(xx[Kx]);
          hx > rx && (rx = hx, Ox = Kx)
        }
        return Ox
      },
      dH = xx => {
        rx(Number.isInteger(xx.num)), rx(Number.isInteger(xx.den)), rx(0 !== xx.den);
        let Hx = Math.abs(xx.num),
          Ox = Math.abs(xx.den);
        for (; 0 !== Ox;) {
          const xx = Hx % Ox;
          Hx = Ox, Ox = xx
        }
        const Kx = Hx || 1;
        return {
          num: xx.num / Kx,
          den: xx.den / Kx
        }
      },
      GH = (xx, Hx) => {
        if ("object" !== typeof xx || !xx) throw new TypeError(`${Hx} must be an object.`);
        if (!Number.isInteger(xx.left) || xx.left < 0) throw new TypeError(`${Hx}.left must be a non-negative integer.`);
        if (!Number.isInteger(xx.top) || xx.top < 0) throw new TypeError(`${Hx}.top must be a non-negative integer.`);
        if (!Number.isInteger(xx.width) || xx.width < 0) throw new TypeError(`${Hx}.width must be a non-negative integer.`);
        if (!Number.isInteger(xx.height) || xx.height < 0) throw new TypeError(`${Hx}.height must be a non-negative integer.`)
      };
    let bH, MH = 1;
    const QH = new Map,
      mH = new Map,
      sH = () => "undefined" === typeof window,
      nH = () => {
        const xx = new Map,
          Hx = new Map;
        self.onmessage = Ox => {
          const rx = Ox.data;
          switch (rx.type) {
            case "set-timeout": {
              const Hx = setTimeout((() => {
                xx.delete(rx.timerId), self.postMessage({
                  type: "fire",
                  timerId: rx.timerId
                })
              }), rx.delay);
              xx.set(rx.timerId, Hx)
            }
            break;
            case "set-interval": {
              const xx = setInterval((() => {
                self.postMessage({
                  type: "fire",
                  timerId: rx.timerId
                })
              }), rx.delay);
              Hx.set(rx.timerId, xx)
            }
            break;
            case "clear-timeout": {
              const Hx = xx.get(rx.timerId);
              void 0 !== Hx && (clearTimeout(Hx), xx.delete(rx.timerId))
            }
            break;
            case "clear-interval": {
              const xx = Hx.get(rx.timerId);
              void 0 !== xx && (clearInterval(xx), Hx.delete(rx.timerId))
            }
          }
        }
      },
      lH = () => {
        if (bH) return bH;
        const xx = `(${nH.toString()})();`,
          Hx = URL.createObjectURL(new Blob([xx], {
            type: "text/javascript"
          }));
        return bH = new Worker(Hx), URL.revokeObjectURL(Hx), bH.onmessage = xx => {
          const Hx = xx.data,
            Ox = QH.get(Hx.timerId);
          if (Ox) return QH.delete(Hx.timerId), void Ox();
          const rx = mH.get(Hx.timerId);
          rx && rx()
        }, bH
      },
      eH = (xx, Hx) => {
        if (sH()) return {
          id: setInterval(xx, Hx)
        };
        const Ox = MH++;
        return mH.set(Ox, (() => {
          xx()
        })), lH().postMessage({
          type: "set-interval",
          timerId: Ox,
          delay: Hx
        }), {
          id: Ox
        }
      },
      pH = xx => {
        sH() ? clearInterval(xx.id) : (rx("number" === typeof xx.id), mH.delete(xx.id), lH().postMessage({
          type: "clear-interval",
          timerId: xx.id
        }))
      },
      EH = xx => new Promise((Hx => setTimeout(Hx, xx))),
      RH = xx => Array.isArray(xx) ? xx : [xx];
    class UH {
      constructor() {
        this._listeners = new Map
      }
      on(xx, Hx, Ox) {
        this._listeners.has(xx) || this._listeners.set(xx, new Set);
        const rx = {
          Go: Hx,
          once: Ox?.once ?? !1
        };
        return this._listeners.get(xx).add(rx), () => {
          this._listeners.get(xx)?.delete(rx)
        }
      }
      _emit() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        const [rx, Kx] = Hx, hx = this._listeners.get(rx);
        if (hx)
          for (const Jx of hx) {
            try {
              Jx.Go(Kx)
            } catch (cx) {
              console.error(cx)
            }
            Jx.once && hx.delete(Jx)
          }
      }
    }
    const qH = xx => null !== xx && "object" === typeof xx && Object.getPrototypeOf(xx) === Object.prototype && Object.values(xx).every((xx => "string" === typeof xx))
  },
  42272: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => lO,
      g: () => eO,
      j: () => nO,
      k: () => mO,
      n: () => EO
    });
    var rx = Ox(42278),
      Kx = Ox(42287);
    var hx;
    ! function(xx) {
      xx[xx.FrameCount = 1] = "FrameCount", xx[xx.FileSize = 2] = "FileSize", xx[xx.Toc = 4] = "Toc"
    }(hx || (hx = {}));
    var cx = Ox(42296),
      Jx = Ox(42266);
    class tx {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.bytes = xx, this.view = Hx, this.offset = Ox, this.start = rx, this.end = Kx, this.bufferPos = rx - Ox
      }
      static tempFromBytes(xx) {
        return new tx(xx, (0, Jx.kd)(xx), 0, 0, xx.length)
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
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.end - xx;
        if (xx < this.start || xx + Hx > this.end) throw new RangeError("Slicing outside of original slice.");
        return new tx(this.bytes, this.view, this.offset, xx, xx + Hx)
      }
    }
    const Sx = (xx, Hx) => {
        if (xx.filePos < xx.start || xx.filePos + Hx > xx.end) throw new RangeError(`Tried reading [${xx.filePos}, ${xx.filePos+Hx}), but slice is [${xx.start}, ${xx.end}). This is likely an internal error, please report it alongside the file that caused it.`)
      },
      Dx = (xx, Hx) => {
        Sx(xx, Hx);
        const Ox = xx.bytes.subarray(xx.bufferPos, xx.bufferPos + Hx);
        return xx.bufferPos += Hx, Ox
      };
    var ox, ix;
    ! function(xx) {
      xx[xx.Unsynchronisation = 128] = "Unsynchronisation", xx[xx.ExtendedHeader = 64] = "ExtendedHeader", xx[xx.ExperimentalIndicator = 32] = "ExperimentalIndicator", xx[xx.Footer = 16] = "Footer"
    }(ox || (ox = {})),
    function(xx) {
      xx[xx.ISO_8859_1 = 0] = "ISO_8859_1", xx[xx.UTF_16_WITH_BOM = 1] = "UTF_16_WITH_BOM", xx[xx.UTF_16_BE_NO_BOM = 2] = "UTF_16_BE_NO_BOM", xx[xx.UTF_8 = 3] = "UTF_8"
    }(ix || (ix = {}));
    var Xx = Ox(42270);
    class Ix {
      constructor(xx) {
        this.mutex = new Jx.d, this.trackTimestampInfo = new WeakMap, this.output = xx
      }
      onTrackClose(xx) {}
      validateTimestamp(xx, Hx, Ox) {
        let rx = this.trackTimestampInfo.get(xx);
        if (rx) {
          if (Ox && (rx.maxTimestampBeforeLastKeyPacket = rx.maxTimestamp), null !== rx.maxTimestampBeforeLastKeyPacket && Hx < rx.maxTimestampBeforeLastKeyPacket) throw new Error(`Timestamps cannot be smaller than the largest timestamp of the previous GOP (a GOP begins with a key packet and ends right before the next key packet). Got ${Hx}s, but largest timestamp is ${rx.maxTimestampBeforeLastKeyPacket}s.`);
          rx.maxTimestamp = Math.max(rx.maxTimestamp, Hx)
        } else {
          if (!Ox) throw new Error("First packet must be a key packet.");
          rx = {
            maxTimestamp: Hx,
            maxTimestampBeforeLastKeyPacket: null
          }, this.trackTimestampInfo.set(xx, rx)
        }
      }
    }
    var jx = Ox(42291),
      Nx = Ox(42280);
    var Ax = Ox(42306),
      fx = Ox(42299);
    class Tx {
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
        for (let Hx = 0; Hx < xx.length; Hx++) this.helperView.setUint8(Hx % 8, xx.charCodeAt(Hx)), Hx % 8 === 7 && this.writer.write(this.helper);
        xx.length % 8 !== 0 && this.writer.write(this.helper.subarray(0, xx.length % 8))
      }
      writeBox(xx) {
        if (this.offsets.set(xx, this.writer.getPos()), xx.contents && !xx.children) this.writeBoxHeader(xx, xx.size ?? xx.contents.byteLength + 8), this.writer.write(xx.contents);
        else {
          const Hx = this.writer.getPos();
          if (this.writeBoxHeader(xx, 0), xx.contents && this.writer.write(xx.contents), xx.children)
            for (const Kx of xx.children) Kx && this.writeBox(Kx);
          const Ox = this.writer.getPos(),
            rx = xx.size ?? Ox - Hx;
          this.writer.seek(Hx), this.writeBoxHeader(xx, rx), this.writer.seek(Ox)
        }
      }
      writeBoxHeader(xx, Hx) {
        this.writeU32(xx.largeSize ? 1 : Hx), this.writeAscii(xx.type), xx.largeSize && this.writeU64(Hx)
      }
      measureBoxHeader(xx) {
        return 8 + (xx.largeSize ? 8 : 0)
      }
      patchBox(xx) {
        const Hx = this.offsets.get(xx);
        (0, Jx.I)(void 0 !== Hx);
        const Ox = this.writer.getPos();
        this.writer.seek(Hx), this.writeBox(xx), this.writer.seek(Ox)
      }
      measureBox(xx) {
        if (xx.contents && !xx.children) {
          return this.measureBoxHeader(xx) + xx.contents.byteLength
        } {
          let Hx = this.measureBoxHeader(xx);
          if (xx.contents && (Hx += xx.contents.byteLength), xx.children)
            for (const Ox of xx.children) Ox && (Hx += this.measureBox(Ox));
          return Hx
        }
      }
    }
    const ax = new Uint8Array(8),
      Px = new DataView(ax.buffer),
      zx = xx => [(xx % 256 + 256) % 256],
      Wx = xx => (Px.setUint16(0, xx, !1), [ax[0], ax[1]]),
      Yx = xx => (Px.setInt16(0, xx, !1), [ax[0], ax[1]]),
      Fx = xx => (Px.setUint32(0, xx, !1), [ax[1], ax[2], ax[3]]),
      ux = xx => (Px.setUint32(0, xx, !1), [ax[0], ax[1], ax[2], ax[3]]),
      dx = xx => (Px.setInt32(0, xx, !1), [ax[0], ax[1], ax[2], ax[3]]),
      Gx = xx => (Px.setUint32(0, Math.floor(xx / 2 ** 32), !1), Px.setUint32(4, xx, !1), [ax[0], ax[1], ax[2], ax[3], ax[4], ax[5], ax[6], ax[7]]),
      bx = xx => (Px.setInt32(0, Math.floor(xx / 2 ** 32), !1), Px.setUint32(4, xx, !1), [ax[0], ax[1], ax[2], ax[3], ax[4], ax[5], ax[6], ax[7]]),
      Mx = xx => (Px.setInt16(0, 256 * xx, !1), [ax[0], ax[1]]),
      Qx = xx => (Px.setInt32(0, 65536 * xx, !1), [ax[0], ax[1], ax[2], ax[3]]),
      mx = xx => (Px.setInt32(0, 2 ** 30 * xx, !1), [ax[0], ax[1], ax[2], ax[3]]),
      sx = (xx, Hx) => {
        const Ox = [];
        let rx = xx;
        do {
          let xx = 127 & rx;
          rx >>= 7, Ox.length > 0 && (xx |= 128), Ox.push(xx), void 0 !== Hx && Hx--
        } while (rx > 0 || Hx);
        return Ox.reverse()
      },
      nx = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = Array(xx.length).fill(null).map(((Hx, Ox) => xx.charCodeAt(Ox)));
        return Hx && Ox.push(0), Ox
      },
      lx = xx => [Qx(xx[0]), Qx(xx[1]), mx(xx[2]), Qx(xx[3]), Qx(xx[4]), mx(xx[5]), Qx(xx[6]), Qx(xx[7]), mx(xx[8])],
      ex = (xx, Hx, Ox) => ({
        type: xx,
        contents: Hx && new Uint8Array(Hx.flat(10)),
        children: Ox
      }),
      px = (xx, Hx, Ox, rx, Kx) => ex(xx, [zx(Hx), Fx(Ox), rx ?? []], Kx),
      Ex = () => ex("styp", [nx("iso5"), ux(0), nx("iso5"), nx("iso6"), nx("mp41"), nx("cmfc"), nx("dash")]),
      Rx = (xx, Hx) => {
        const Ox = Math.max(0, xx.minWrittenTimestamp);
        let rx = Math.max(0, xx.maxWrittenEndTimestamp - Ox);
        return Number.isFinite(rx) || (rx = 0), px("sidx", 1, 0, [ux(1), ux(DO), Gx(iO(Ox, DO)), Gx(0), Wx(0), Wx(1), ux(2147483647 & Hx), ux(iO(rx, DO)), ux(0)])
      },
      Ux = xx => ({
        type: "mdat",
        largeSize: xx
      }),
      qx = xx => ex("moov", void 0, [Lx(xx.creationTime, xx.trackDatas), ...xx.trackDatas.map((Hx => Vx(Hx, xx.creationTime))), xx.isFragmented ? MH(xx.trackDatas) : null, wH(xx)]),
      Lx = (xx, Hx) => {
        const Ox = Math.max(0, ...Hx.map((xx => Math.max(0, iO(XO(xx), DO) + iO(xx.startTimestampOffset ?? 0, DO))))),
          rx = Math.max(0, ...Hx.map((xx => xx.track.id))) + 1,
          Kx = !(0, Jx.Ob)(xx) || !(0, Jx.Ob)(Ox),
          hx = Kx ? Gx : ux;
        return px("mvhd", +Kx, 0, [hx(xx), hx(xx), ux(DO), hx(Ox), Qx(1), Mx(1), Array(10).fill(0), lx(Jx.k), Array(24).fill(0), ux(rx)])
      },
      Vx = (xx, Hx) => {
        const Ox = oO(xx),
          rx = null !== xx.startTimestampOffset && 0 !== xx.startTimestampOffset;
        return ex("trak", void 0, [wx(xx, Hx), rx ? Bx(xx) : null, Zx(xx, Hx), void 0 !== Ox.name ? ex("udta", void 0, [ex("name", [...Jx.cd.encode(Ox.name)])]) : null])
      },
      wx = (xx, Hx) => {
        const Ox = Math.max(0, iO(XO(xx), DO) + iO(xx.startTimestampOffset ?? 0, DO)),
          rx = !(0, Jx.Ob)(Hx) || !(0, Jx.Ob)(Ox),
          Kx = rx ? Gx : ux;
        let hx;
        if ("video" === xx.type && xx.track.metadata.transformationMatrix) hx = xx.track.metadata.transformationMatrix;
        else if ("video" === xx.type) {
          const {
            rotation: Hx,
            flip: Ox
          } = xx.track.metadata, rx = (0, Jx.ac)((0, Jx.zc)(Hx ?? 0), (0, Jx.Kc)(Ox ? -1 : 1, 1));
          hx = (0, Jx.R)(rx, xx.info.width, xx.info.height)
        } else hx = Jx.k;
        let cx = 2;
        !1 !== xx.track.metadata.disposition?.default && (cx |= 1);
        const tx = "video" === xx.type ? 0 : "audio" === xx.type ? 1 : "subtitle" === xx.type ? 2 : (0, Jx.H)(xx);
        return px("tkhd", +rx, cx, [Kx(Hx), Kx(Hx), ux(xx.track.id), ux(0), Kx(Ox), Array(8).fill(0), Wx(0), Wx(tx), Mx("audio" === xx.type ? 1 : 0), Wx(0), lx(hx), Qx("video" === xx.type ? xx.info.width : 0), Qx("video" === xx.type ? xx.info.height : 0)])
      },
      Bx = xx => {
        const Hx = xx.startTimestampOffset;
        if ((0, Jx.I)(null !== Hx), Hx > 0) {
          const Ox = iO(Hx, DO),
            rx = iO(XO(xx), DO),
            Kx = !(0, Jx.Ob)(Ox) || !(0, Jx.Ob)(rx),
            hx = Kx ? Gx : ux,
            cx = Kx ? bx : dx;
          return ex("edts", void 0, [px("elst", Kx ? 1 : 0, 0, [ux(2), hx(Ox), cx(-1), Qx(1), hx(rx), cx(0), Qx(1)])])
        } {
          const Ox = iO(-Hx, xx.timescale),
            rx = Math.max(0, iO(XO(xx), DO) + iO(Hx, DO)),
            Kx = !(0, Jx.Eb)(Ox) || !(0, Jx.Ob)(rx),
            hx = Kx ? Gx : ux,
            cx = Kx ? bx : dx;
          return ex("edts", void 0, [px("elst", Kx ? 1 : 0, 0, [ux(1), hx(rx), cx(Ox), Qx(1)])])
        }
      },
      Zx = (xx, Hx) => ex("mdia", void 0, [gx(xx, Hx), yx(!0, Cx[xx.type], kx[xx.type]), vx(xx)]),
      gx = (xx, Hx) => {
        const Ox = iO(XO(xx), xx.timescale),
          rx = !(0, Jx.Ob)(Hx) || !(0, Jx.Ob)(Ox),
          Kx = rx ? Gx : ux;
        return px("mdhd", +rx, 0, [Kx(Hx), Kx(Hx), ux(xx.timescale), Kx(Ox), Wx(cO(xx.track.metadata.languageCode ?? Jx.C)), Wx(0)])
      },
      Cx = {
        video: "vide",
        audio: "soun",
        subtitle: "text"
      },
      kx = {
        video: "MediabunnyVideoHandler",
        audio: "MediabunnySoundHandler",
        subtitle: "MediabunnyTextHandler"
      },
      yx = function(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "\0\0\0\0";
        return px("hdlr", 0, 0, [xx ? nx("mhlr") : ux(0), nx(Hx), nx(rx), ux(0), ux(0), nx(Ox, !0)])
      },
      vx = xx => ex("minf", void 0, [xH[xx.type](), HH(), KH(xx)]),
      xH = {
        video: () => px("vmhd", 0, 1, [Wx(0), Wx(0), Wx(0), Wx(0)]),
        audio: () => px("smhd", 0, 0, [Wx(0), Wx(0)]),
        subtitle: () => px("nmhd", 0, 0)
      },
      HH = () => ex("dinf", void 0, [OH()]),
      OH = () => px("dref", 0, 0, [ux(1)], [rH()]),
      rH = () => px("url ", 0, 1),
      KH = xx => {
        const Hx = xx.compositionTimeOffsetTable.length > 1 || xx.compositionTimeOffsetTable.some((xx => 0 !== xx.sampleCompositionTimeOffset));
        return ex("stbl", void 0, [hH(xx), WH(xx), Hx ? GH(xx) : null, Hx ? bH(xx) : null, FH(xx), uH(xx), dH(xx), YH(xx)])
      },
      hH = xx => {
        let Hx;
        if ("video" === xx.type) Hx = cH(xO(xx.track.source._codec, xx.info.decoderConfig.codec), xx);
        else if ("audio" === xx.type) {
          const Ox = OO(xx.track.source._codec, xx.info.decoderConfig.codec, xx.muxer.isQuickTime);
          (0, Jx.I)(Ox), Hx = oH(Ox, xx)
        } else "subtitle" === xx.type && (Hx = zH(KO[xx.track.source._codec], xx));
        return (0, Jx.I)(Hx), px("stsd", 0, 0, [ux(1)], [Hx])
      },
      cH = (xx, Hx) => ex(xx, [Array(6).fill(0), Wx(1), Wx(0), Wx(0), Array(12).fill(0), Wx(Hx.info.width), Wx(Hx.info.height), ux(4718592), ux(4718592), ux(0), Wx(1), zx(fx.c.length), nx(fx.c), Array(31 - fx.c.length).fill(0), Wx(Hx.info.hasAlphaChannel ? 32 : 24), Yx(65535)], [HO[Hx.track.source._codec]?.(Hx) ?? null, tH(Hx), (0, Jx._)(Hx.info.decoderConfig.colorSpace) ? null : SH(Hx), JH(Hx)]),
      JH = xx => 0 === xx.avgBitrate && 0 === xx.maxBitrate ? null : ex("btrt", [ux(0), ux(xx.maxBitrate), ux(xx.avgBitrate)]),
      tH = xx => xx.info.pixelAspectRatio.num === xx.info.pixelAspectRatio.den ? null : ex("pasp", [ux(xx.info.pixelAspectRatio.num), ux(xx.info.pixelAspectRatio.den)]),
      SH = xx => {
        const Hx = xx.info.decoderConfig.colorSpace;
        return ex("colr", [nx(xx.muxer.isQuickTime ? "nclc" : "nclx"), Wx(null != Hx?.primaries ? Jx.f[Hx.primaries] : 2), Wx(null != Hx?.transfer ? Jx.v[Hx.transfer] : 2), Wx(null != Hx?.matrix ? Jx.l[Hx.matrix] : 2), xx.muxer.isQuickTime ? [] : zx((Hx?.fullRange ? 1 : 0) << 7)])
      },
      DH = xx => {
        if (!xx.info.decoderConfig) return null;
        const Hx = xx.info.decoderConfig,
          Ox = Hx.codec.split("."),
          rx = Number(Ox[1]),
          Kx = Number(Ox[2]),
          hx = (Number(Ox[3]) << 4) + ((Ox[4] ? Number(Ox[4]) : 1) << 1) + (Ox[8] ? Number(Ox[8]) : Number(Hx.colorSpace?.fullRange ?? 0)),
          cx = Ox[5] ? Number(Ox[5]) : Hx.colorSpace?.primaries ? Jx.f[Hx.colorSpace.primaries] : 1,
          tx = Ox[6] ? Number(Ox[6]) : Hx.colorSpace?.transfer ? Jx.v[Hx.colorSpace.transfer] : 1,
          Sx = Ox[7] ? Number(Ox[7]) : Hx.colorSpace?.matrix ? Jx.l[Hx.colorSpace.matrix] : 1;
        return px("vpcC", 1, 0, [zx(rx), zx(Kx), zx(hx), zx(cx), zx(tx), zx(Sx), Wx(0)])
      },
      oH = (xx, Hx) => {
        let Ox, rx = 0,
          hx = 16;
        const cx = Kx.n.includes(Hx.track.source._codec);
        if (cx) {
          const xx = Hx.track.source._codec,
            {
              sampleSize: Ox
            } = (0, Kx.R)(xx);
          hx = 8 * Ox, hx > 16 && (rx = 1)
        }
        if (Hx.muxer.isQuickTime && (rx = 1), 0 === rx) Ox = [Array(6).fill(0), Wx(1), Wx(rx), Wx(0), ux(0), Wx(Hx.info.numberOfChannels), Wx(hx), Wx(0), Wx(0), Wx(Hx.info.sampleRate < 65536 ? Hx.info.sampleRate : 0), Wx(0)];
        else {
          const xx = cx ? 0 : -2;
          Ox = [Array(6).fill(0), Wx(1), Wx(rx), Wx(0), ux(0), Wx(Hx.info.numberOfChannels), Wx(Math.min(hx, 16)), Yx(xx), Wx(0), Wx(Hx.info.sampleRate < 65536 ? Hx.info.sampleRate : 0), Wx(0), cx ? [ux(1), ux(hx / 8), ux(Hx.info.numberOfChannels * hx / 8)] : [ux(0), ux(0), ux(0)], ux(2)]
        }
        return ex(xx, Ox, [rO(Hx.track.source._codec, Hx.muxer.isQuickTime)?.(Hx) ?? null, JH(Hx)])
      },
      iH = xx => {
        let Hx;
        switch (xx.track.source._codec) {
          case "aac":
            Hx = 64;
            break;
          case "mp3":
            Hx = 107;
            break;
          case "vorbis":
            Hx = 221;
            break;
          default:
            throw new Error(`Unhandled audio codec: ${xx.track.source._codec}`)
        }
        let Ox = [...zx(Hx), ...zx(21), ...Fx(0), ...ux(xx.maxBitrate), ...ux(xx.avgBitrate)];
        if (xx.info.decoderConfig.description) {
          const Hx = (0, Jx.md)(xx.info.decoderConfig.description);
          Ox = [...Ox, ...zx(5), ...sx(Hx.byteLength), ...Hx]
        }
        return Ox = [...Wx(1), ...zx(0), ...zx(4), ...sx(Ox.length), ...Ox, ...zx(6), ...zx(1), ...zx(2)], Ox = [...zx(3), ...sx(Ox.length), ...Ox], px("esds", 0, 0, Ox)
      },
      XH = xx => ex("wave", void 0, [IH(xx), jH(xx), ex("\0\0\0\0")]),
      IH = xx => ex("frma", [nx(OO(xx.track.source._codec, xx.info.decoderConfig.codec, xx.muxer.isQuickTime))]),
      jH = xx => {
        const {
          littleEndian: Hx
        } = (0, Kx.R)(xx.track.source._codec);
        return ex("enda", [Wx(+Hx)])
      },
      NH = xx => {
        let Hx = xx.info.numberOfChannels,
          Ox = 3840,
          rx = xx.info.sampleRate,
          Kx = 0,
          hx = 0,
          cx = new Uint8Array(0);
        const tx = xx.info.decoderConfig?.description;
        if (tx) {
          (0, Jx.I)(tx.byteLength >= 18);
          const xx = (0, Jx.md)(tx),
            Sx = (0, jx.jb)(xx);
          Hx = Sx.outputChannelCount, Ox = Sx.preSkip, rx = Sx.inputSampleRate, Kx = Sx.outputGain, hx = Sx.channelMappingFamily, Sx.channelMappingTable && (cx = Sx.channelMappingTable)
        }
        return ex("dOps", [zx(0), zx(Hx), Wx(Ox), ux(rx), Yx(Kx), zx(hx), ...cx])
      },
      AH = xx => {
        const Hx = xx.info.decoderConfig?.description;
        (0, Jx.I)(Hx);
        const Ox = (0, Jx.md)(Hx);
        return px("dfLa", 0, 0, [...Ox.subarray(4)])
      },
      fH = xx => {
        const {
          littleEndian: Hx,
          sampleSize: Ox
        } = (0, Kx.R)(xx.track.source._codec);
        return px("pcmC", 0, 0, [zx(+Hx), zx(8 * Ox)])
      },
      TH = xx => {
        (0, Jx.I)(xx.info.primingPacket);
        const Hx = (0, jx.eb)(xx.info.primingPacket.data);
        if (!Hx) throw new Error("Couldn't extract AC-3 frame info from the audio packet. Ensure the packets contain valid AC-3 sync frames (as specified in ETSI TS 102 366).");
        const Ox = new Uint8Array(3),
          rx = new Nx.b(Ox);
        return rx.writeBits(2, Hx.fscod), rx.writeBits(5, Hx.bsid), rx.writeBits(3, Hx.bsmod), rx.writeBits(3, Hx.acmod), rx.writeBits(1, Hx.lfeon), rx.writeBits(5, Hx.bitRateCode), rx.writeBits(5, 0), ex("dac3", [...Ox])
      },
      aH = xx => {
        (0, Jx.I)(xx.info.primingPacket);
        const Hx = (0, jx.gb)(xx.info.primingPacket.data);
        if (!Hx) throw new Error("Couldn't extract E-AC-3 frame info from the audio packet. Ensure the packets contain valid E-AC-3 sync frames (as specified in ETSI TS 102 366).");
        let Ox = 16;
        for (const cx of Hx.substreams) Ox += 23, cx.numDepSub > 0 ? Ox += 9 : Ox += 1;
        const rx = Math.ceil(Ox / 8),
          Kx = new Uint8Array(rx),
          hx = new Nx.b(Kx);
        hx.writeBits(13, Hx.dataRate), hx.writeBits(3, Hx.substreams.length - 1);
        for (const cx of Hx.substreams) hx.writeBits(2, cx.fscod), hx.writeBits(5, cx.bsid), hx.writeBits(1, 0), hx.writeBits(1, 0), hx.writeBits(3, cx.bsmod), hx.writeBits(3, cx.acmod), hx.writeBits(1, cx.lfeon), hx.writeBits(3, 0), hx.writeBits(4, cx.numDepSub), cx.numDepSub > 0 ? hx.writeBits(9, cx.chanLoc) : hx.writeBits(1, 0);
        return ex("dec3", [...Kx])
      },
      PH = xx => {
        (0, Jx.I)(xx.info.primingPacket);
        const Hx = (0, jx.fb)(xx.info.primingPacket.data);
        if (!Hx) throw new Error("Couldn't extract DTS frame info from the audio packet. Ensure the packets contain valid DTS frames as specified in ETSI TS 102 114.");
        return ex("ddts", [...(0, jx.u)(Hx)])
      },
      zH = (xx, Hx) => ex(xx, [Array(6).fill(0), Wx(1)], [hO[Hx.track.source._codec](Hx), JH(Hx)]),
      WH = xx => px("stts", 0, 0, [ux(xx.timeToSampleTable.length), xx.timeToSampleTable.map((xx => [ux(xx.sampleCount), ux(xx.sampleDelta)]))]),
      YH = xx => {
        if (xx.samples.every((xx => "key" === xx.type))) return null;
        const Hx = [...xx.samples.entries()].filter((xx => {
          let [, Hx] = xx;
          return "key" === Hx.type
        }));
        return px("stss", 0, 0, [ux(Hx.length), Hx.map((xx => {
          let [Hx] = xx;
          return ux(Hx + 1)
        }))])
      },
      FH = xx => px("stsc", 0, 0, [ux(xx.compactlyCodedChunkTable.length), xx.compactlyCodedChunkTable.map((xx => [ux(xx.firstChunk), ux(xx.samplesPerChunk), ux(1)]))]),
      uH = xx => {
        if ("audio" === xx.type && xx.info.requiresPcmTransformation) {
          const {
            sampleSize: Hx
          } = (0, Kx.R)(xx.track.source._codec);
          return px("stsz", 0, 0, [ux(Hx * xx.info.numberOfChannels), ux(xx.samples.reduce(((Hx, Ox) => Hx + iO(Ox.duration, xx.timescale)), 0))])
        }
        return px("stsz", 0, 0, [ux(0), ux(xx.samples.length), xx.samples.map((xx => ux(xx.size)))])
      },
      dH = xx => xx.finalizedChunks.length > 0 && (0, Jx.Ub)(xx.finalizedChunks).offset >= 2 ** 32 ? px("co64", 0, 0, [ux(xx.finalizedChunks.length), xx.finalizedChunks.map((xx => Gx(xx.offset)))]) : px("stco", 0, 0, [ux(xx.finalizedChunks.length), xx.finalizedChunks.map((xx => ux(xx.offset)))]),
      GH = xx => px("ctts", 1, 0, [ux(xx.compositionTimeOffsetTable.length), xx.compositionTimeOffsetTable.map((xx => [ux(xx.sampleCount), dx(xx.sampleCompositionTimeOffset)]))]),
      bH = xx => {
        let Hx = 1 / 0,
          Ox = -1 / 0,
          rx = 1 / 0,
          Kx = -1 / 0;
        (0, Jx.I)(xx.compositionTimeOffsetTable.length > 0), (0, Jx.I)(xx.samples.length > 0);
        for (let cx = 0; cx < xx.compositionTimeOffsetTable.length; cx++) {
          const rx = xx.compositionTimeOffsetTable[cx];
          Hx = Math.min(Hx, rx.sampleCompositionTimeOffset), Ox = Math.max(Ox, rx.sampleCompositionTimeOffset)
        }
        for (let cx = 0; cx < xx.samples.length; cx++) {
          const Hx = xx.samples[cx];
          rx = Math.min(rx, iO(Hx.timestamp, xx.timescale)), Kx = Math.max(Kx, iO(Hx.timestamp + Hx.duration, xx.timescale))
        }
        const hx = Math.max(-Hx, 0);
        return Kx >= 2 ** 31 ? null : px("cslg", 0, 0, [dx(hx), dx(Hx), dx(Ox), dx(rx), dx(Kx)])
      },
      MH = xx => ex("mvex", void 0, xx.map(QH)),
      QH = xx => px("trex", 0, 0, [ux(xx.track.id), ux(1), ux(0), ux(0), ux(0)]),
      mH = (xx, Hx) => ex("moof", void 0, [sH(xx), ...Hx.map(lH)]),
      sH = xx => px("mfhd", 0, 0, [ux(xx)]),
      nH = xx => {
        let Hx = 0,
          Ox = 0;
        const rx = "delta" === xx.type;
        return Ox |= +rx, Hx |= rx ? 1 : 2, Hx << 24 | Ox << 16
      },
      lH = xx => ex("traf", void 0, [eH(xx), pH(xx), EH(xx)]),
      eH = xx => {
        (0, Jx.I)(xx.currentChunk);
        let Hx = 0;
        Hx |= 8, Hx |= 16, Hx |= 32, Hx |= 131072;
        const Ox = xx.currentChunk.samples[1] ?? xx.currentChunk.samples[0],
          rx = {
            duration: Ox.timescaleUnitsToNextSample,
            size: Ox.size,
            flags: nH(Ox)
          };
        return px("tfhd", 0, 131128, [ux(xx.track.id), ux(rx.duration), ux(rx.size), ux(rx.flags)])
      },
      pH = xx => ((0, Jx.I)(xx.currentChunk), px("tfdt", 1, 0, [Gx(iO(xx.currentChunk.startTimestamp, xx.timescale))])),
      EH = xx => {
        (0, Jx.I)(xx.currentChunk);
        const Hx = xx.currentChunk.samples.map((xx => xx.timescaleUnitsToNextSample)),
          Ox = xx.currentChunk.samples.map((xx => xx.size)),
          rx = xx.currentChunk.samples.map(nH),
          Kx = xx.currentChunk.samples.map((Hx => iO(Hx.timestamp - Hx.decodeTimestamp, xx.timescale))),
          hx = new Set(Hx),
          cx = new Set(Ox),
          tx = new Set(rx),
          Sx = new Set(Kx),
          Dx = 2 === tx.size && rx[0] !== rx[1],
          ox = hx.size > 1,
          ix = cx.size > 1,
          Xx = !Dx && tx.size > 1,
          Ix = Sx.size > 1 || [...Sx].some((xx => 0 !== xx));
        let jx = 0;
        return jx |= 1, jx |= 4 * +Dx, jx |= 256 * +ox, jx |= 512 * +ix, jx |= 1024 * +Xx, jx |= 2048 * +Ix, px("trun", 1, jx, [ux(xx.currentChunk.samples.length), ux(xx.currentChunk.offset - xx.currentChunk.moofOffset || 0), Dx ? ux(rx[0]) : [], xx.currentChunk.samples.map(((xx, hx) => [ox ? ux(Hx[hx]) : [], ix ? ux(Ox[hx]) : [], Xx ? ux(rx[hx]) : [], Ix ? dx(Kx[hx]) : []]))])
      },
      RH = xx => px("tfra", 1, 0, [ux(xx.track.id), ux(63), ux(xx.finalizedChunks.length), xx.finalizedChunks.map((Hx => [Gx(iO(Hx.samples[0].timestamp, xx.timescale)), Gx(Hx.moofOffset), ux(Hx.trafIndex + 1), ux(1), ux(1)]))]),
      UH = () => px("mfro", 0, 0, [ux(0)]),
      qH = () => ex("vtte"),
      LH = (xx, Hx, Ox, rx, Kx) => ex("vttc", void 0, [null !== Kx ? ex("vsid", [dx(Kx)]) : null, null !== Ox ? ex("iden", [...Jx.cd.encode(Ox)]) : null, null !== Hx ? ex("ctim", [...Jx.cd.encode((0, Ax.e)(Hx))]) : null, null !== rx ? ex("sttg", [...Jx.cd.encode(rx)]) : null, ex("payl", [...Jx.cd.encode(xx)])]),
      VH = xx => ex("vtta", [...Jx.cd.encode(xx)]),
      wH = xx => {
        const Hx = [],
          Ox = xx.format._options.metadataFormat ?? "auto",
          rx = xx.output._metadataTags;
        if ("mdir" === Ox || "auto" === Ox && !xx.isQuickTime) {
          const xx = kH(rx);
          xx && Hx.push(xx)
        } else if ("mdta" === Ox) {
          const xx = yH(rx);
          xx && Hx.push(xx)
        } else("udta" === Ox || "auto" === Ox && xx.isQuickTime) && BH(Hx, xx.output._metadataTags);
        return 0 === Hx.length ? null : ex("udta", void 0, Hx)
      },
      BH = (xx, Hx) => {
        for (const {
            key: Ox,
            value: rx
          }
          of(0, Jx.Tb)(Hx)) switch (Ox) {
          case "title":
            xx.push(ZH("\xa9nam", rx));
            break;
          case "description":
            xx.push(ZH("\xa9des", rx));
            break;
          case "artist":
            xx.push(ZH("\xa9ART", rx));
            break;
          case "album":
            xx.push(ZH("\xa9alb", rx));
            break;
          case "albumArtist":
            xx.push(ZH("albr", rx));
            break;
          case "genre":
            xx.push(ZH("\xa9gen", rx));
            break;
          case "date":
            xx.push(ZH("\xa9day", rx.toISOString().slice(0, 10)));
            break;
          case "comment":
            xx.push(ZH("\xa9cmt", rx));
            break;
          case "lyrics":
            xx.push(ZH("\xa9lyr", rx));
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
            (0, Jx.H)(Ox)
        }
        if (Hx.raw)
          for (const Ox in Hx.raw) {
            const rx = Hx.raw[Ox];
            null == rx || 4 !== Ox.length || xx.some((xx => xx.type === Ox)) || ("string" === typeof rx ? xx.push(ZH(Ox, rx)) : rx instanceof Uint8Array && xx.push(ex(Ox, Array.from(rx))))
          }
      },
      ZH = (xx, Hx) => {
        const Ox = Jx.cd.encode(Hx);
        return ex(xx, [Wx(Ox.length), Wx(cO("und")), Array.from(Ox)])
      },
      gH = {
        "image/jpeg": 13,
        "image/png": 14,
        "image/bmp": 27
      },
      CH = (xx, Hx) => {
        const Ox = [];
        for (const {
            key: rx,
            value: Kx
          }
          of(0, Jx.Tb)(xx)) switch (rx) {
          case "title":
            Ox.push({
              key: Hx ? "title" : "\xa9nam",
              value: vH(Kx)
            });
            break;
          case "description":
            Ox.push({
              key: Hx ? "description" : "\xa9des",
              value: vH(Kx)
            });
            break;
          case "artist":
            Ox.push({
              key: Hx ? "artist" : "\xa9ART",
              value: vH(Kx)
            });
            break;
          case "album":
            Ox.push({
              key: Hx ? "album" : "\xa9alb",
              value: vH(Kx)
            });
            break;
          case "albumArtist":
            Ox.push({
              key: Hx ? "album_artist" : "aART",
              value: vH(Kx)
            });
            break;
          case "comment":
            Ox.push({
              key: Hx ? "comment" : "\xa9cmt",
              value: vH(Kx)
            });
            break;
          case "genre":
            Ox.push({
              key: Hx ? "genre" : "\xa9gen",
              value: vH(Kx)
            });
            break;
          case "beatsPerMinute":
            Hx || Ox.push({
              key: "tmpo",
              value: ex("data", [ux(21), ux(0), Wx(Kx)])
            });
            break;
          case "lyrics":
            Ox.push({
              key: Hx ? "lyrics" : "\xa9lyr",
              value: vH(Kx)
            });
            break;
          case "date":
            Ox.push({
              key: Hx ? "date" : "\xa9day",
              value: vH(Kx.toISOString().slice(0, 10))
            });
            break;
          case "images":
            for (const xx of Kx) "coverFront" === xx.kind && Ox.push({
              key: "covr",
              value: ex("data", [ux(gH[xx.mimeType] ?? 0), ux(0), Array.from(xx.data)])
            });
            break;
          case "trackNumber":
            if (Hx) {
              const Hx = void 0 !== xx.tracksTotal ? `${Kx}/${xx.tracksTotal}` : Kx.toString();
              Ox.push({
                key: "track",
                value: vH(Hx)
              })
            } else Ox.push({
              key: "trkn",
              value: ex("data", [ux(0), ux(0), Wx(0), Wx(Kx), Wx(xx.tracksTotal ?? 0), Wx(0)])
            });
            break;
          case "discNumber":
            Hx || Ox.push({
              key: "disc",
              value: ex("data", [ux(0), ux(0), Wx(0), Wx(Kx), Wx(xx.discsTotal ?? 0), Wx(0)])
            });
            break;
          case "tracksTotal":
          case "discsTotal":
          case "raw":
            break;
          default:
            (0, Jx.H)(rx)
        }
        if (xx.raw)
          for (const rx in xx.raw) {
            const Kx = xx.raw[rx];
            null == Kx || !Hx && 4 !== rx.length || Ox.some((xx => xx.key === rx)) || ("string" === typeof Kx ? Ox.push({
              key: rx,
              value: vH(Kx)
            }) : Kx instanceof Uint8Array ? Ox.push({
              key: rx,
              value: ex("data", [ux(0), ux(0), Array.from(Kx)])
            }) : Kx instanceof Xx.f && Ox.push({
              key: rx,
              value: ex("data", [ux(gH[Kx.mimeType] ?? 0), ux(0), Array.from(Kx.data)])
            }))
          }
        return Ox
      },
      kH = xx => {
        const Hx = CH(xx, !1);
        return 0 === Hx.length ? null : px("meta", 0, 0, void 0, [yx(!1, "mdir", "", "appl"), ex("ilst", void 0, Hx.map((xx => ex(xx.key, void 0, [xx.value]))))])
      },
      yH = xx => {
        const Hx = CH(xx, !0);
        return 0 === Hx.length ? null : ex("meta", void 0, [yx(!1, "mdta", ""), px("keys", 0, 0, [ux(Hx.length)], Hx.map((xx => ex("mdta", [...Jx.cd.encode(xx.key)])))), ex("ilst", void 0, Hx.map(((xx, Hx) => {
          const Ox = String.fromCharCode(...ux(Hx + 1));
          return ex(Ox, void 0, [xx.value])
        })))])
      },
      vH = xx => ex("data", [ux(1), ux(0), ...Jx.cd.encode(xx)]),
      xO = (xx, Hx) => {
        switch (xx) {
          case "avc":
            return Hx.startsWith("avc3") ? "avc3" : "avc1";
          case "hevc":
            return "hvc1";
          case "vp8":
            return "vp08";
          case "vp9":
            return "vp09";
          case "av1":
            return "av01";
          case "prores":
            return Hx
        }
      },
      HO = {
        avc: xx => xx.info.decoderConfig && ex("avcC", [...(0, Jx.md)(xx.info.decoderConfig.description)]),
        hevc: xx => xx.info.decoderConfig && ex("hvcC", [...(0, Jx.md)(xx.info.decoderConfig.description)]),
        vp8: DH,
        vp9: DH,
        av1: xx => ex("av1C", (0, Kx.C)(xx.info.decoderConfig.codec)),
        prores: null
      },
      OO = (xx, Hx, Ox) => {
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
            return Hx
        }
        if (Ox) switch (xx) {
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
      rO = (xx, Hx) => {
        switch (xx) {
          case "aac":
          case "mp3":
          case "vorbis":
            return iH;
          case "opus":
            return NH;
          case "flac":
            return AH;
          case "ac3":
            return TH;
          case "eac3":
            return aH;
          case "dts":
            return PH
        }
        if (Hx) switch (xx) {
          case "pcm-s24":
          case "pcm-s24be":
          case "pcm-s32":
          case "pcm-s32be":
          case "pcm-f32":
          case "pcm-f32be":
          case "pcm-f64":
          case "pcm-f64be":
            return XH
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
            return fH
        }
        return null
      },
      KO = {
        webvtt: "wvtt"
      },
      hO = {
        webvtt: xx => ex("vttC", [...Jx.cd.encode(xx.info.config.description)])
      },
      cO = xx => {
        (0, Jx.I)(3 === xx.length);
        let Hx = 0;
        for (let Ox = 0; Ox < 3; Ox++) Hx <<= 5, Hx += xx.charCodeAt(Ox) - 96;
        return Hx
      };
    var JO = Ox(42314),
      tO = Ox(42321);
    const SO = xx => {
        const Hx = xx.filePos,
          Ox = Dx(xx, 9),
          rx = new Nx.b(Ox);
        if (4095 !== rx.readBits(12)) return null;
        rx.skipBits(1);
        if (0 !== rx.readBits(2)) return null;
        const Kx = rx.readBits(1),
          hx = rx.readBits(2) + 1,
          cx = rx.readBits(4);
        if (15 === cx) return null;
        rx.skipBits(1);
        const Jx = rx.readBits(3);
        if (0 === Jx) throw new Error("ADTS frames with channel configuration 0 are not supported.");
        rx.skipBits(1), rx.skipBits(1), rx.skipBits(1), rx.skipBits(1);
        const tx = rx.readBits(13);
        rx.skipBits(11);
        const Sx = rx.readBits(2) + 1;
        if (1 !== Sx) throw new Error("ADTS frames with more than one AAC frame are not supported.");
        let ox = null;
        return 1 === Kx ? xx.filePos -= 2 : ox = rx.readBits(16), {
          objectType: hx,
          samplingFrequencyIndex: cx,
          channelConfiguration: Jx,
          frameLength: tx,
          numberOfAacFrames: Sx,
          crcCheck: ox,
          startPos: Hx
        }
      },
      DO = 57600,
      oO = xx => {
        const Hx = {},
          Ox = xx.track;
        return void 0 !== Ox.metadata.name && (Hx.name = Ox.metadata.name), Hx
      },
      iO = function(xx, Hx) {
        const Ox = xx * Hx;
        return !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Math.round(Ox) : Ox
      },
      XO = xx => {
        if (0 === xx.samples.length) return 0;
        let Hx = 1 / 0,
          Ox = -1 / 0;
        for (let rx = 0; rx < xx.samples.length; rx++) {
          const Kx = xx.samples[rx];
          Kx.timestamp < Hx && (Hx = Kx.timestamp), Kx.timestamp + Kx.duration > Ox && (Ox = Kx.timestamp + Kx.duration)
        }
        return Hx === 1 / 0 ? 0 : Ox - Hx
      };
    class IO extends Ix {
      constructor(xx, Hx) {
        super(xx), this.writer = null, this.boxWriter = null, this.initWriter = null, this.initBoxWriter = null, this.auxTarget = new tO.c, this.auxWriter = new JO.c(this.auxTarget, !1), this.auxBoxWriter = new Tx(this.auxWriter), this.mdat = null, this.ftypSize = null, this.trackDatas = [], this.allTracksKnown = (0, Jx.lc)(), this.creationTime = Math.floor(Date.now() / 1e3) + 2082844800, this.finalizedChunks = [], this.wroteFragmentedHeader = !1, this.nextFragmentNumber = 1, this.maxWrittenTimestamp = -1 / 0, this.minWrittenTimestamp = 1 / 0, this.maxWrittenEndTimestamp = -1 / 0, this.segmentHeaderSize = null, this.format = Hx, this.formatOptions = {
          ...Hx._options
        }, this.isQuickTime = Hx instanceof eO, this.isCmaf = Hx instanceof lO, this.minimumFragmentDuration = this.formatOptions.minimumFragmentDuration ?? (Hx instanceof lO ? 1 / 0 : 1), this.auxWriter.start()
      }
      async start() {
        const xx = await this.mutex.acquire();
        if (this.isCmaf ? (this.fastStart = "fragmented", this.isFragmented = !0) : (this.writer = await this.output._getRootWriter((xx => void 0 !== this.formatOptions.fastStart ? "fragmented" === this.formatOptions.fastStart : xx instanceof tO.c)), this.boxWriter = new Tx(this.writer), this.fastStart = this.formatOptions.fastStart ?? (this.writer.target instanceof tO.c && "in-memory"), this.isFragmented = "fragmented" === this.fastStart), this.isCmaf) {
          if (!this.output._hasInitTarget()) throw new Error("CMAF outputs require the initTarget field in OutputOptions to be set; the init segment will be written to it.");
          const xx = await this.output._getInitTarget(),
            Hx = new JO.c(xx, !0);
          Hx.start(), this.initWriter = Hx, this.initBoxWriter = new Tx(Hx)
        }
        const Hx = this.output.tracks.some((xx => xx.isVideoTrack() && "avc" === xx.source._codec));
        {
          const xx = this.initBoxWriter ?? this.boxWriter;
          if ((0, Jx.I)(xx), this.formatOptions.onFtyp && xx.writer.startTrackingWrites(), xx.writeBox((xx => {
              const Hx = 512;
              return xx.isQuickTime ? ex("ftyp", [nx("qt  "), ux(Hx), nx("qt  ")]) : xx.fragmented ? xx.cmaf ? ex("ftyp", [nx("iso5"), ux(Hx), nx("iso5"), nx("iso6"), nx("mp41"), nx("cmfc"), nx("dash")]) : ex("ftyp", [nx("iso5"), ux(Hx), nx("iso5"), nx("iso6"), nx("mp41")]) : ex("ftyp", [nx("isom"), ux(Hx), nx("isom"), xx.holdsAvc ? nx("avc1") : [], nx("mp41")])
            })({
              isQuickTime: this.isQuickTime,
              holdsAvc: Hx,
              fragmented: this.isFragmented,
              cmaf: this.isCmaf
            })), this.formatOptions.onFtyp) {
            const {
              data: Hx,
              start: Ox
            } = xx.writer.stopTrackingWrites();
            this.formatOptions.onFtyp(Hx, Ox)
          }
          this.ftypSize = xx.writer.getPos(), this.isCmaf && await this.initWriter.flush()
        }
        if ("in-memory" === this.fastStart);
        else if ("reserve" === this.fastStart) {
          for (const Ox of this.output.tracks)
            if (void 0 === Ox.metadata.maximumPacketCount) throw new Error("All tracks must specify maximumPacketCount in their metadata when using fastStart: 'reserve'.")
        } else this.isFragmented || ((0, Jx.I)(this.writer), (0, Jx.I)(this.boxWriter), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Ux(!0), this.boxWriter.writeBox(this.mdat));
        await (this.writer?.flush());
        for (const Ox of this.output.tracks) Ox.isVideoTrack() && Ox.metadata.decoderConfig ? this.getVideoTrackData(Ox, Ox.metadata.primingPacket ?? null, {
          decoderConfig: Ox.metadata.decoderConfig
        }) : Ox.isAudioTrack() && Ox.metadata.decoderConfig && this.getAudioTrackData(Ox, Ox.metadata.primingPacket ?? null, {
          decoderConfig: Ox.metadata.decoderConfig
        });
        xx()
      }
      allTracksAreKnown() {
        for (const xx of this.output.tracks)
          if (!xx.source._closed && !this.trackDatas.some((Hx => Hx.track === xx))) return !1;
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
          let Hx = (xx.hasVideo ? "video/" : xx.hasAudio ? "audio/" : "application/") + (xx.isQuickTime ? "quicktime" : "mp4");
          xx.codecStrings.length > 0 && (Hx += `; codecs="${[...new Set(xx.codecStrings)].join(", ")}"`);
          return Hx
        })({
          isQuickTime: this.isQuickTime,
          hasVideo: this.trackDatas.some((xx => "video" === xx.type)),
          hasAudio: this.trackDatas.some((xx => "audio" === xx.type)),
          codecStrings: xx
        })
      }
      getVideoTrackData(xx, Hx, Ox) {
        const rx = this.trackDatas.find((Hx => Hx.track === xx));
        if (rx) return rx;
        (0, Kx.W)(Ox, xx.source._codec), (0, Jx.I)(Ox), (0, Jx.I)(Ox.decoderConfig);
        const hx = {
          ...Ox.decoderConfig
        };
        (0, Jx.I)(void 0 !== hx.codedWidth), (0, Jx.I)(void 0 !== hx.codedHeight);
        let cx = !1;
        if ("avc" !== xx.source._codec || hx.description) {
          if ("hevc" === xx.source._codec && !hx.description) {
            if (!Hx) throw new Error("No HEVC description provided; you must therefore provide a priming packet.");
            const xx = (0, jx.P)(Hx.data);
            if (!xx) throw new Error("Couldn't extract an HEVCDecoderConfigurationRecord from the HEVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.265) when not providing a description, or provide a description (must be an HEVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in HEVC format.");
            hx.description = (0, jx.ob)(xx), cx = !0
          }
        } else {
          if (!Hx) throw new Error("No AVC description provided; you must therefore provide a priming packet.");
          const xx = (0, jx.J)(Hx.data);
          if (!xx) throw new Error("Couldn't extract an AVCDecoderConfigurationRecord from the AVC packet. Make sure the packets are in Annex B format (as specified in ITU-T-REC-H.264) when not providing a description, or provide a description (must be an AVCDecoderConfigurationRecord as specified in ISO 14496-15) and ensure the packets are in AVCC format.");
          hx.description = (0, jx.nb)(xx), cx = !0
        }
        const tx = (0, Jx.db)(1 / (xx.metadata.frameRate ?? DO), 1e6).den,
          Sx = hx.displayAspectWidth,
          Dx = hx.displayAspectHeight,
          ox = void 0 === Sx || void 0 === Dx ? {
            num: 1,
            den: 1
          } : (0, Jx.Yc)({
            num: Sx * hx.codedHeight,
            den: Dx * hx.codedWidth
          }),
          ix = "ap4h" === hx.codec || "ap4x" === hx.codec,
          Xx = {
            muxer: this,
            track: xx,
            type: "video",
            info: {
              width: hx.codedWidth,
              height: hx.codedHeight,
              pixelAspectRatio: ox,
              decoderConfig: hx,
              requiresAnnexBTransformation: cx,
              hasAlphaChannel: ix
            },
            timescale: tx,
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
        return this.trackDatas.push(Xx), this.trackDatas.sort(((xx, Hx) => xx.track.id - Hx.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Xx
      }
      getAudioTrackData(xx, Hx, Ox) {
        const hx = this.trackDatas.find((Hx => Hx.track === xx));
        if (hx) return hx;
        (0, Kx.T)(Ox, xx.source._codec), (0, Jx.I)(Ox), (0, Jx.I)(Ox.decoderConfig);
        const cx = {
          ...Ox.decoderConfig
        };
        let Sx = !1;
        if ("aac" === xx.source._codec && !cx.description) {
          if (!Hx) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const xx = SO(tx.tempFromBytes(Hx.data));
          if (!xx) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Ox = rx.f[xx.samplingFrequencyIndex],
            Kx = rx.d[xx.channelConfiguration];
          if (void 0 === Ox || void 0 === Kx) throw new Error("Invalid ADTS frame header.");
          cx.description = (0, rx.h)({
            objectType: xx.objectType,
            outputSampleRate: Ox,
            outputNumberOfChannels: Kx
          }), Sx = !0
        }
        if (!Hx) {
          if ("ac3" === xx.source._codec || "eac3" === xx.source._codec) throw new Error("AC-3/E-AC-3 require a priming packet.");
          if ("dts" === xx.source._codec) throw new Error("DTS requires a priming packet.")
        }
        const Dx = {
          muxer: this,
          track: xx,
          type: "audio",
          info: {
            numberOfChannels: Ox.decoderConfig.numberOfChannels,
            sampleRate: Ox.decoderConfig.sampleRate,
            decoderConfig: cx,
            requiresPcmTransformation: !this.isFragmented && Kx.n.includes(xx.source._codec),
            expectedNextPcmPacketTimestamp: null,
            requiresAdtsStripping: Sx,
            primingPacket: Hx
          },
          timescale: cx.sampleRate,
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
        return this.trackDatas.push(Dx), this.trackDatas.sort(((xx, Hx) => xx.track.id - Hx.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Dx
      }
      getSubtitleTrackData(xx, Hx) {
        const Ox = this.trackDatas.find((Hx => Hx.track === xx));
        if (Ox) return Ox;
        (0, Kx.U)(Hx), (0, Jx.I)(Hx), (0, Jx.I)(Hx.config);
        const rx = {
          muxer: this,
          track: xx,
          type: "subtitle",
          info: {
            config: Hx.config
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
        return this.trackDatas.push(rx), this.trackDatas.sort(((xx, Hx) => xx.track.id - Hx.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), rx
      }
      async addEncodedVideoPacket(xx, Hx, Ox) {
        const rx = await this.mutex.acquire();
        try {
          const rx = this.getVideoTrackData(xx, Hx, Ox);
          let Kx = Hx.data;
          if (rx.info.requiresAnnexBTransformation) {
            const xx = [...(0, jx.bb)(Kx)].map((xx => Kx.subarray(xx.offset, xx.offset + xx.length)));
            if (0 === xx.length) throw new Error("Failed to transform packet data. Make sure all packets are provided in Annex B format, as specified in ITU-T-REC-H.264 and ITU-T-REC-H.265.");
            Kx = (0, jx.x)(xx, 4)
          }
          this.validateTimestamp(rx.track, Hx.timestamp, "key" === Hx.type);
          const hx = this.createSampleForTrack(rx, Kx, Hx.timestamp, Hx.duration, Hx.type);
          await this.registerSample(rx, hx)
        } finally {
          rx()
        }
      }
      async addEncodedAudioPacket(xx, Hx, Ox) {
        const rx = await this.mutex.acquire();
        try {
          const rx = this.getAudioTrackData(xx, Hx, Ox);
          let hx = Hx.data;
          if (rx.info.requiresAdtsStripping) {
            const xx = SO(tx.tempFromBytes(hx));
            if (!xx) throw new Error("Expected ADTS frame, didn't get one.");
            const Hx = null === xx.crcCheck ? 7 : 9;
            hx = hx.subarray(Hx)
          }
          this.validateTimestamp(rx.track, Hx.timestamp, "key" === Hx.type);
          let cx = Hx.timestamp,
            Jx = Hx.duration;
          if (rx.info.requiresPcmTransformation) {
            const xx = (0, Kx.R)(rx.info.decoderConfig.codec).sampleSize * rx.info.numberOfChannels;
            if (Jx = hx.byteLength / xx / rx.info.sampleRate, null !== rx.info.expectedNextPcmPacketTimestamp) {
              const xx = cx - rx.info.expectedNextPcmPacketTimestamp;
              if (xx < .01) cx = rx.info.expectedNextPcmPacketTimestamp;
              else {
                const Hx = await this.padWithSilence(rx, rx.info.expectedNextPcmPacketTimestamp, xx);
                cx = rx.info.expectedNextPcmPacketTimestamp + Hx
              }
            }
            rx.info.expectedNextPcmPacketTimestamp = cx + Jx
          }
          const Sx = this.createSampleForTrack(rx, hx, cx, Jx, Hx.type);
          await this.registerSample(rx, Sx)
        } finally {
          rx()
        }
      }
      async padWithSilence(xx, Hx, Ox) {
        const rx = iO(Ox, xx.timescale);
        if (Ox = rx / xx.timescale, rx > 0) {
          const {
            sampleSize: hx,
            silentValue: cx
          } = (0, Kx.R)(xx.info.decoderConfig.codec), Jx = rx * xx.info.numberOfChannels, tx = new Uint8Array(hx * Jx).fill(cx), Sx = this.createSampleForTrack(xx, new Uint8Array(tx.buffer), Hx, Ox, "key");
          await this.registerSample(xx, Sx)
        }
        return Ox
      }
      async addSubtitleCue(xx, Hx, Ox) {
        const rx = await this.mutex.acquire();
        try {
          const rx = this.getSubtitleTrackData(xx, Ox);
          this.validateTimestamp(rx.track, Hx.timestamp, !0), "webvtt" === xx.source._codec && (rx.cueQueue.push(Hx), await this.processWebVTTCues(rx, Hx.timestamp))
        } finally {
          rx()
        }
      }
      async processWebVTTCues(xx, Hx) {
        for (; xx.cueQueue.length > 0;) {
          xx.lastCueEndTimestamp ??= Math.min(0, xx.cueQueue[0].timestamp);
          const Ox = new Set([]);
          for (const Sx of xx.cueQueue)(0, Jx.I)(Sx.timestamp <= Hx), (0, Jx.I)(xx.lastCueEndTimestamp <= Sx.timestamp + Sx.duration), Ox.add(Math.max(Sx.timestamp, xx.lastCueEndTimestamp)), Ox.add(Sx.timestamp + Sx.duration);
          const rx = [...Ox].sort(((xx, Hx) => xx - Hx)),
            Kx = rx[0],
            hx = rx[1] ?? Kx;
          if (Hx < hx) break;
          if (xx.lastCueEndTimestamp < Kx) {
            this.auxWriter.seek(0);
            const Hx = qH();
            this.auxBoxWriter.writeBox(Hx);
            const Ox = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
              rx = this.createSampleForTrack(xx, Ox, xx.lastCueEndTimestamp, Kx - xx.lastCueEndTimestamp, "key");
            await this.registerSample(xx, rx), xx.lastCueEndTimestamp = Kx
          }
          this.auxWriter.seek(0);
          for (let Hx = 0; Hx < xx.cueQueue.length; Hx++) {
            const Ox = xx.cueQueue[Hx];
            if (Ox.timestamp >= hx) break;
            Ax.h.lastIndex = 0;
            const rx = Ax.h.test(Ox.text),
              cx = Ox.timestamp + Ox.duration;
            let Jx = xx.cueToSourceId.get(Ox);
            if (void 0 === Jx && hx < cx && (Jx = xx.nextSourceId++, xx.cueToSourceId.set(Ox, Jx)), Ox.notes) {
              const xx = VH(Ox.notes);
              this.auxBoxWriter.writeBox(xx)
            }
            const tx = LH(Ox.text, rx ? Kx : null, Ox.identifier ?? null, Ox.settings ?? null, Jx ?? null);
            this.auxBoxWriter.writeBox(tx), cx === hx && xx.cueQueue.splice(Hx--, 1)
          }
          const cx = this.auxTarget._getSlice(0, this.auxWriter.getPos()),
            tx = this.createSampleForTrack(xx, cx, Kx, hx - Kx, "key");
          await this.registerSample(xx, tx), xx.lastCueEndTimestamp = hx
        }
      }
      createSampleForTrack(xx, Hx, Ox, rx, Kx) {
        return {
          timestamp: Ox,
          decodeTimestamp: Ox,
          duration: rx,
          data: Hx,
          size: Hx.byteLength,
          type: Kx,
          timescaleUnitsToNextSample: iO(rx, xx.timescale)
        }
      }
      processTimestamps(xx, Hx) {
        if (0 === xx.timestampProcessingQueue.length) return;
        if ("audio" === xx.type && xx.info.requiresPcmTransformation) {
          (0, Jx.I)(!this.isFragmented), xx.startTimestampOffset ??= xx.timestampProcessingQueue[0].timestamp;
          let Hx = 0;
          for (let Ox = 0; Ox < xx.timestampProcessingQueue.length; Ox++) {
            const rx = xx.timestampProcessingQueue[Ox];
            Hx += iO(rx.duration, xx.timescale)
          }
          if (0 === xx.timeToSampleTable.length) xx.timeToSampleTable.push({
            sampleCount: Hx,
            sampleDelta: 1
          });
          else {
            (0, Jx.Ub)(xx.timeToSampleTable).sampleCount += Hx
          }
          return void(xx.timestampProcessingQueue.length = 0)
        }
        const Ox = xx.timestampProcessingQueue.map((xx => xx.timestamp)).sort(((xx, Hx) => xx - Hx));
        this.isFragmented ? xx.startTimestampOffset ??= Math.min(Ox[0], 0) : xx.startTimestampOffset ??= Ox[0];
        for (let rx = 0; rx < xx.timestampProcessingQueue.length; rx++) {
          const Hx = xx.timestampProcessingQueue[rx];
          Hx.decodeTimestamp = Ox[rx];
          const Kx = iO(Hx.timestamp - Hx.decodeTimestamp, xx.timescale),
            hx = iO(Hx.duration, xx.timescale);
          if (null !== xx.lastTimescaleUnits) {
            (0, Jx.I)(xx.lastSample);
            const Ox = iO(Hx.decodeTimestamp, xx.timescale, !1),
              rx = Math.round(Ox - xx.lastTimescaleUnits);
            if ((0, Jx.I)(rx >= 0), xx.lastTimescaleUnits += rx, xx.lastSample.timescaleUnitsToNextSample = rx, !this.isFragmented) {
              let Hx = (0, Jx.Ub)(xx.timeToSampleTable);
              if ((0, Jx.I)(Hx), 1 === Hx.sampleCount) {
                Hx.sampleDelta = rx;
                const Ox = xx.timeToSampleTable[xx.timeToSampleTable.length - 2];
                Ox && Ox.sampleDelta === rx && (Ox.sampleCount++, xx.timeToSampleTable.pop(), Hx = Ox)
              } else Hx.sampleDelta !== rx && (Hx.sampleCount--, xx.timeToSampleTable.push(Hx = {
                sampleCount: 1,
                sampleDelta: rx
              }));
              Hx.sampleDelta === hx ? Hx.sampleCount++ : xx.timeToSampleTable.push({
                sampleCount: 1,
                sampleDelta: hx
              });
              const Ox = (0, Jx.Ub)(xx.compositionTimeOffsetTable);
              (0, Jx.I)(Ox), Ox.sampleCompositionTimeOffset === Kx ? Ox.sampleCount++ : xx.compositionTimeOffsetTable.push({
                sampleCount: 1,
                sampleCompositionTimeOffset: Kx
              })
            }
          } else xx.lastTimescaleUnits = iO(Hx.decodeTimestamp, xx.timescale, !1), this.isFragmented || (xx.timeToSampleTable.push({
            sampleCount: 1,
            sampleDelta: hx
          }), xx.compositionTimeOffsetTable.push({
            sampleCount: 1,
            sampleCompositionTimeOffset: Kx
          }));
          xx.lastSample = Hx
        }
        if (xx.timestampProcessingQueue.length = 0, (0, Jx.I)(xx.lastSample), (0, Jx.I)(null !== xx.lastTimescaleUnits), void 0 !== Hx && 0 === xx.lastSample.timescaleUnitsToNextSample) {
          (0, Jx.I)("key" === Hx.type);
          const Ox = iO(Hx.timestamp, xx.timescale, !1),
            rx = Math.round(Ox - xx.lastTimescaleUnits);
          xx.lastSample.timescaleUnitsToNextSample = rx
        }
      }
      async registerSample(xx, Hx) {
        "key" === Hx.type && this.processTimestamps(xx, Hx), xx.timestampProcessingQueue.push(Hx), this.isFragmented ? (xx.sampleQueue.push(Hx), await this.interleaveSamples()) : "reserve" === this.fastStart ? await this.registerSampleFastStartReserve(xx, Hx) : await this.addSampleToTrack(xx, Hx)
      }
      async addSampleToTrack(xx, Hx) {
        if (!this.isFragmented && (xx.samples.push(Hx), "reserve" === this.fastStart)) {
          const Hx = xx.track.metadata.maximumPacketCount;
          if ((0, Jx.I)(void 0 !== Hx), xx.samples.length > Hx) throw new Error(`Track #${xx.track.id} has already reached the maximum packet count (${Hx}). Either add less packets or increase the maximum packet count.`)
        }
        let Ox = !1;
        if (xx.currentChunk) {
          xx.currentChunk.startTimestamp = Math.min(xx.currentChunk.startTimestamp, Hx.timestamp);
          const rx = Hx.timestamp - xx.currentChunk.startTimestamp;
          if (this.isFragmented) {
            const Kx = this.trackDatas.every((Ox => {
              if (xx === Ox) return "key" === Hx.type;
              const rx = Ox.sampleQueue[0];
              return rx ? "key" === rx.type : Ox.closed
            }));
            rx >= this.minimumFragmentDuration && Kx && Hx.timestamp > this.maxWrittenTimestamp && (Ox = !0, await this.finalizeFragment())
          } else Ox = rx >= .5
        } else Ox = !0;
        Ox && (xx.currentChunk && await this.finalizeCurrentChunk(xx), xx.currentChunk = {
          startTimestamp: Hx.timestamp,
          samples: [],
          offset: null,
          moofOffset: null,
          trafIndex: null
        }), (0, Jx.I)(xx.currentChunk), xx.currentChunk.samples.push(Hx), this.isFragmented && (this.maxWrittenTimestamp = Math.max(this.maxWrittenTimestamp, Hx.timestamp), this.maxWrittenEndTimestamp = Math.max(this.maxWrittenEndTimestamp, Hx.timestamp + Hx.duration), this.minWrittenTimestamp = Math.min(this.minWrittenTimestamp, Hx.timestamp))
      }
      async finalizeCurrentChunk(xx) {
        if ((0, Jx.I)(!this.isFragmented), (0, Jx.I)(this.writer), !xx.currentChunk) return;
        xx.finalizedChunks.push(xx.currentChunk), this.finalizedChunks.push(xx.currentChunk);
        let Hx = xx.currentChunk.samples.length;
        if ("audio" === xx.type && xx.info.requiresPcmTransformation && (Hx = xx.currentChunk.samples.reduce(((Hx, Ox) => Hx + iO(Ox.duration, xx.timescale)), 0)), 0 !== xx.compactlyCodedChunkTable.length && (0, Jx.Ub)(xx.compactlyCodedChunkTable).samplesPerChunk === Hx || xx.compactlyCodedChunkTable.push({
            firstChunk: xx.finalizedChunks.length,
            samplesPerChunk: Hx
          }), "in-memory" !== this.fastStart) {
          xx.currentChunk.offset = this.writer.getPos();
          for (const Hx of xx.currentChunk.samples)(0, Jx.I)(Hx.data), this.writer.write(Hx.data), Hx.data = null;
          await this.writer.flush()
        } else xx.currentChunk.offset = 0
      }
      async interleaveSamples() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if ((0, Jx.I)(this.isFragmented), xx || this.allTracksAreKnown()) xx: for (;;) {
          let Hx = null,
            Ox = 1 / 0;
          for (const Kx of this.trackDatas) {
            if (!xx && 0 === Kx.sampleQueue.length && !Kx.closed) break xx;
            Kx.sampleQueue.length > 0 && Kx.sampleQueue[0].timestamp < Ox && (Hx = Kx, Ox = Kx.sampleQueue[0].timestamp)
          }
          if (!Hx) break;
          const rx = Hx.sampleQueue.shift();
          await this.addSampleToTrack(Hx, rx)
        }
      }
      async finalizeFragment() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : !this.isCmaf;
        if ((0, Jx.I)(this.isFragmented), !this.wroteFragmentedHeader) {
          this.wroteFragmentedHeader = !0;
          const xx = this.initBoxWriter ?? this.boxWriter;
          (0, Jx.I)(xx), this.formatOptions.onMoov && xx.writer.startTrackingWrites(), this.ensureOneEnabledTrack();
          const Hx = qx(this);
          if (xx.writeBox(Hx), this.formatOptions.onMoov) {
            const {
              data: Hx,
              start: Ox
            } = xx.writer.stopTrackingWrites();
            this.formatOptions.onMoov(Hx, Ox)
          }
          if (this.isCmaf) {
            (0, Jx.I)(this.initWriter), await this.initWriter.flush(), await this.initWriter.finalize(), this.writer = await this.output._getRootWriter(!0), this.boxWriter = new Tx(this.writer);
            const xx = this.boxWriter.measureBox(Ex()),
              Hx = this.boxWriter.measureBox(Rx(this, 0));
            this.segmentHeaderSize = xx + Hx, this.writer.seek(this.segmentHeaderSize)
          }
        }(0, Jx.I)(this.writer), (0, Jx.I)(this.boxWriter);
        const Hx = this.trackDatas.filter((xx => xx.currentChunk));
        if (0 === Hx.length) return void(xx && await this.writer.flush());
        const Ox = this.nextFragmentNumber++,
          rx = mH(Ox, Hx),
          Kx = this.writer.getPos(),
          hx = Kx + this.boxWriter.measureBox(rx);
        let cx = hx + 8,
          tx = 1 / 0;
        for (let Xx = 0; Xx < Hx.length; Xx++) {
          const xx = Hx[Xx];
          (0, Jx.I)(xx.currentChunk), (0, Jx.I)(null !== xx.startTimestampOffset), xx.currentChunk.offset = cx, xx.currentChunk.moofOffset = Kx, xx.currentChunk.trafIndex = Xx, xx.currentChunk.startTimestamp -= xx.startTimestampOffset;
          for (const Hx of xx.currentChunk.samples) cx += Hx.size, Hx.timestamp -= xx.startTimestampOffset, Hx.decodeTimestamp -= xx.startTimestampOffset;
          tx = Math.min(tx, xx.currentChunk.startTimestamp)
        }
        const Sx = cx - hx,
          Dx = Sx >= 2 ** 32;
        if (Dx)
          for (const Jx of Hx) Jx.currentChunk.offset += 8;
        this.formatOptions.onMoof && this.writer.startTrackingWrites();
        const ox = mH(Ox, Hx);
        if (this.boxWriter.writeBox(ox), this.formatOptions.onMoof) {
          const {
            data: xx,
            start: Hx
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMoof(xx, Hx, tx)
        }(0, Jx.I)(this.writer.getPos() === hx), this.formatOptions.onMdat && this.writer.startTrackingWrites();
        const ix = Ux(Dx);
        ix.size = Sx, this.boxWriter.writeBox(ix), this.writer.seek(hx + (Dx ? 16 : 8));
        for (const Jx of Hx)
          for (const xx of Jx.currentChunk.samples) this.writer.write(xx.data), xx.data = null;
        if (this.formatOptions.onMdat) {
          const {
            data: xx,
            start: Hx
          } = this.writer.stopTrackingWrites();
          this.formatOptions.onMdat(xx, Hx)
        }
        for (const Jx of Hx) Jx.finalizedChunks.push(Jx.currentChunk), this.finalizedChunks.push(Jx.currentChunk), Jx.currentChunk = null;
        xx && await this.writer.flush()
      }
      async registerSampleFastStartReserve(xx, Hx) {
        this.allTracksAreKnown() ? (this.mdat || await this.createFastStartReserveMdat(), await this.addSampleToTrack(xx, Hx)) : xx.sampleQueue.push(Hx)
      }
      async createFastStartReserveMdat() {
        (0, Jx.I)(this.writer), (0, Jx.I)(this.boxWriter), this.ensureOneEnabledTrack();
        const xx = qx(this),
          Hx = this.boxWriter.measureBox(xx) + this.computeSampleTableSizeUpperBound() + 4096;
        (0, Jx.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize + Hx), this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat = Ux(!0), this.boxWriter.writeBox(this.mdat);
        for (const Ox of this.trackDatas) {
          for (const xx of Ox.sampleQueue) await this.addSampleToTrack(Ox, xx);
          Ox.sampleQueue.length = 0
        }
      }
      computeSampleTableSizeUpperBound() {
        (0, Jx.I)("reserve" === this.fastStart);
        let xx = 0;
        for (const Hx of this.trackDatas) {
          const Ox = Hx.track.metadata.maximumPacketCount;
          (0, Jx.I)(void 0 !== Ox), xx += 8 * Math.ceil(2 / 3 * Ox), xx += 4 * Ox, xx += 8 * Math.ceil(2 / 3 * Ox), xx += 12 * Math.ceil(2 / 3 * Ox), xx += 4 * Ox, xx += 8 * Ox
        }
        return xx
      }
      async onTrackClose(xx) {
        const Hx = await this.mutex.acquire(),
          Ox = this.trackDatas.find((Hx => Hx.track === xx));
        Ox && (Ox.closed = !0, "subtitle" === Ox.type && "webvtt" === xx.source._codec && await this.processWebVTTCues(Ox, 1 / 0), this.processTimestamps(Ox)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), this.isFragmented && await this.interleaveSamples(), Hx()
      }
      ensureOneEnabledTrack() {
        for (const xx of ["video", "audio", "subtitle"]) {
          const Hx = this.trackDatas.filter((Hx => Hx.type === xx));
          if (0 === Hx.length) continue;
          if (!Hx.some((xx => !1 !== xx.track.metadata.disposition?.default))) {
            const xx = Hx[0];
            xx.track.metadata.disposition = {
              ...xx.track.metadata.disposition,
              default: !0
            }
          }
        }
      }
      async forceFragmentFinalization() {
        (0, Jx.I)(this.isFragmented);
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
        for (const Ox of this.trackDatas) Ox.closed = !0, "subtitle" === Ox.type && "webvtt" === Ox.track.source._codec && await this.processWebVTTCues(Ox, 1 / 0), this.processTimestamps(Ox);
        if (this.isFragmented) await this.interleaveSamples(!0), await this.finalizeFragment(!1);
        else
          for (const Ox of this.trackDatas) {
            await this.finalizeCurrentChunk(Ox);
            const xx = XO(Ox);
            if (xx > 0) {
              let Hx = 0;
              for (const xx of Ox.samples) Hx += xx.size;
              Ox.avgBitrate = Math.round(8 * Hx / xx)
            } else Ox.avgBitrate = 0;
            let Hx = 0,
              rx = 0,
              Kx = 0;
            for (let hx = 0; hx < Ox.samples.length; hx++) {
              const xx = Ox.samples[hx];
              for (rx += xx.size; xx.decodeTimestamp - Ox.samples[Hx].decodeTimestamp >= 1;) rx -= Ox.samples[Hx].size, Hx++;
              Kx = Math.max(Kx, rx)
            }
            if (Ox.maxBitrate = 8 * Kx, null !== Ox.startTimestampOffset)
              for (let hx = 0; hx < Ox.samples.length; hx++) {
                const xx = Ox.samples[hx];
                xx.timestamp -= Ox.startTimestampOffset, xx.decodeTimestamp -= Ox.startTimestampOffset
              }
          }
        if ((0, Jx.I)(this.writer), (0, Jx.I)(this.boxWriter), "in-memory" === this.fastStart) {
          let xx;
          this.mdat = Ux(!1);
          for (let Ox = 0; Ox < 2; Ox++) {
            const Hx = qx(this),
              Ox = this.boxWriter.measureBox(Hx);
            xx = this.boxWriter.measureBox(this.mdat);
            let rx = this.writer.getPos() + Ox + xx;
            for (const Kx of this.finalizedChunks) {
              Kx.offset = rx;
              for (const {
                  data: Hx
                }
                of Kx.samples)(0, Jx.I)(Hx), rx += Hx.byteLength, xx += Hx.byteLength
            }
            if (rx < 2 ** 32) break;
            xx >= 2 ** 32 && (this.mdat.largeSize = !0)
          }
          this.formatOptions.onMoov && this.writer.startTrackingWrites();
          const Hx = qx(this);
          if (this.boxWriter.writeBox(Hx), this.formatOptions.onMoov) {
            const {
              data: xx,
              start: Hx
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(xx, Hx)
          }
          this.formatOptions.onMdat && this.writer.startTrackingWrites(), this.mdat.size = xx, this.boxWriter.writeBox(this.mdat);
          for (const Ox of this.finalizedChunks)
            for (const xx of Ox.samples)(0, Jx.I)(xx.data), this.writer.write(xx.data), xx.data = null;
          if (this.formatOptions.onMdat) {
            const {
              data: xx,
              start: Hx
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(xx, Hx)
          }
        } else if (this.isFragmented)
          if (this.isCmaf) {
            const xx = null !== this.segmentHeaderSize ? this.writer.getPos() - this.segmentHeaderSize : 0;
            this.writer.seek(0), this.boxWriter.writeBox(Ex()), this.boxWriter.writeBox(Rx(this, xx))
          } else {
            const xx = this.writer.getPos(),
              Ox = (Hx = this.trackDatas, ex("mfra", void 0, [...Hx.map(RH), UH()]));
            this.boxWriter.writeBox(Ox);
            const rx = this.writer.getPos() - xx;
            this.writer.seek(this.writer.getPos() - 4), this.boxWriter.writeU32(rx)
          }
        else {
          (0, Jx.I)(this.mdat);
          const xx = this.boxWriter.offsets.get(this.mdat);
          (0, Jx.I)(void 0 !== xx);
          const Hx = this.writer.getPos() - xx;
          if (this.mdat.size = Hx, this.mdat.largeSize = Hx >= 2 ** 32, this.boxWriter.patchBox(this.mdat), this.formatOptions.onMdat) {
            const {
              data: xx,
              start: Hx
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMdat(xx, Hx)
          }
          const Ox = qx(this);
          if ("reserve" === this.fastStart) {
            (0, Jx.I)(null !== this.ftypSize), this.writer.seek(this.ftypSize), this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Ox);
            const xx = this.boxWriter.offsets.get(this.mdat) - this.writer.getPos();
            this.boxWriter.writeBox({
              type: "free",
              size: xx
            })
          } else this.formatOptions.onMoov && this.writer.startTrackingWrites(), this.boxWriter.writeBox(Ox);
          if (this.formatOptions.onMoov) {
            const {
              data: xx,
              start: Hx
            } = this.writer.stopTrackingWrites();
            this.formatOptions.onMoov(xx, Hx)
          }
        }
        var Hx;
        xx()
      }
    }
    class jO {
      constructor(xx) {
        this.value = xx
      }
    }
    class NO {
      constructor(xx) {
        this.value = xx
      }
    }
    class AO {
      constructor(xx) {
        this.value = xx
      }
    }
    class fO {
      constructor(xx) {
        this.value = xx
      }
    }
    var TO;
    ! function(xx) {
      xx[xx.EBML = 440786851] = "EBML", xx[xx.EBMLVersion = 17030] = "EBMLVersion", xx[xx.EBMLReadVersion = 17143] = "EBMLReadVersion", xx[xx.EBMLMaxIDLength = 17138] = "EBMLMaxIDLength", xx[xx.EBMLMaxSizeLength = 17139] = "EBMLMaxSizeLength", xx[xx.DocType = 17026] = "DocType", xx[xx.DocTypeVersion = 17031] = "DocTypeVersion", xx[xx.DocTypeReadVersion = 17029] = "DocTypeReadVersion", xx[xx.Void = 236] = "Void", xx[xx.Segment = 408125543] = "Segment", xx[xx.SeekHead = 290298740] = "SeekHead", xx[xx.Seek = 19899] = "Seek", xx[xx.SeekID = 21419] = "SeekID", xx[xx.SeekPosition = 21420] = "SeekPosition", xx[xx.Duration = 17545] = "Duration", xx[xx.Info = 357149030] = "Info", xx[xx.TimestampScale = 2807729] = "TimestampScale", xx[xx.MuxingApp = 19840] = "MuxingApp", xx[xx.WritingApp = 22337] = "WritingApp", xx[xx.Tracks = 374648427] = "Tracks", xx[xx.TrackEntry = 174] = "TrackEntry", xx[xx.TrackNumber = 215] = "TrackNumber", xx[xx.TrackUID = 29637] = "TrackUID", xx[xx.TrackType = 131] = "TrackType", xx[xx.FlagEnabled = 185] = "FlagEnabled", xx[xx.FlagDefault = 136] = "FlagDefault", xx[xx.FlagForced = 21930] = "FlagForced", xx[xx.FlagOriginal = 21934] = "FlagOriginal", xx[xx.FlagHearingImpaired = 21931] = "FlagHearingImpaired", xx[xx.FlagVisualImpaired = 21932] = "FlagVisualImpaired", xx[xx.FlagCommentary = 21935] = "FlagCommentary", xx[xx.FlagLacing = 156] = "FlagLacing", xx[xx.Name = 21358] = "Name", xx[xx.Language = 2274716] = "Language", xx[xx.LanguageBCP47 = 2274717] = "LanguageBCP47", xx[xx.CodecID = 134] = "CodecID", xx[xx.CodecPrivate = 25506] = "CodecPrivate", xx[xx.CodecDelay = 22186] = "CodecDelay", xx[xx.SeekPreRoll = 22203] = "SeekPreRoll", xx[xx.DefaultDuration = 2352003] = "DefaultDuration", xx[xx.Video = 224] = "Video", xx[xx.PixelWidth = 176] = "PixelWidth", xx[xx.PixelHeight = 186] = "PixelHeight", xx[xx.DisplayWidth = 21680] = "DisplayWidth", xx[xx.DisplayHeight = 21690] = "DisplayHeight", xx[xx.DisplayUnit = 21682] = "DisplayUnit", xx[xx.AlphaMode = 21440] = "AlphaMode", xx[xx.Audio = 225] = "Audio", xx[xx.SamplingFrequency = 181] = "SamplingFrequency", xx[xx.Channels = 159] = "Channels", xx[xx.BitDepth = 25188] = "BitDepth", xx[xx.SimpleBlock = 163] = "SimpleBlock", xx[xx.BlockGroup = 160] = "BlockGroup", xx[xx.Block = 161] = "Block", xx[xx.BlockAdditions = 30113] = "BlockAdditions", xx[xx.BlockMore = 166] = "BlockMore", xx[xx.BlockAdditional = 165] = "BlockAdditional", xx[xx.BlockAddID = 238] = "BlockAddID", xx[xx.BlockDuration = 155] = "BlockDuration", xx[xx.ReferenceBlock = 251] = "ReferenceBlock", xx[xx.Cluster = 524531317] = "Cluster", xx[xx.Timestamp = 231] = "Timestamp", xx[xx.Cues = 475249515] = "Cues", xx[xx.CuePoint = 187] = "CuePoint", xx[xx.CueTime = 179] = "CueTime", xx[xx.CueTrackPositions = 183] = "CueTrackPositions", xx[xx.CueTrack = 247] = "CueTrack", xx[xx.CueClusterPosition = 241] = "CueClusterPosition", xx[xx.Colour = 21936] = "Colour", xx[xx.MatrixCoefficients = 21937] = "MatrixCoefficients", xx[xx.TransferCharacteristics = 21946] = "TransferCharacteristics", xx[xx.Primaries = 21947] = "Primaries", xx[xx.Range = 21945] = "Range", xx[xx.Projection = 30320] = "Projection", xx[xx.ProjectionType = 30321] = "ProjectionType", xx[xx.ProjectionPoseYaw = 30323] = "ProjectionPoseYaw", xx[xx.ProjectionPosePitch = 30324] = "ProjectionPosePitch", xx[xx.ProjectionPoseRoll = 30325] = "ProjectionPoseRoll", xx[xx.Attachments = 423732329] = "Attachments", xx[xx.AttachedFile = 24999] = "AttachedFile", xx[xx.FileDescription = 18046] = "FileDescription", xx[xx.FileName = 18030] = "FileName", xx[xx.FileMediaType = 18016] = "FileMediaType", xx[xx.FileData = 18012] = "FileData", xx[xx.FileUID = 18094] = "FileUID", xx[xx.Chapters = 272869232] = "Chapters", xx[xx.Tags = 307544935] = "Tags", xx[xx.Tag = 29555] = "Tag", xx[xx.Targets = 25536] = "Targets", xx[xx.TargetTypeValue = 26826] = "TargetTypeValue", xx[xx.TargetType = 25546] = "TargetType", xx[xx.TagTrackUID = 25541] = "TagTrackUID", xx[xx.TagEditionUID = 25545] = "TagEditionUID", xx[xx.TagChapterUID = 25540] = "TagChapterUID", xx[xx.TagAttachmentUID = 25542] = "TagAttachmentUID", xx[xx.SimpleTag = 26568] = "SimpleTag", xx[xx.TagName = 17827] = "TagName", xx[xx.TagLanguage = 17530] = "TagLanguage", xx[xx.TagString = 17543] = "TagString", xx[xx.TagBinary = 17541] = "TagBinary", xx[xx.ContentEncodings = 28032] = "ContentEncodings", xx[xx.ContentEncoding = 25152] = "ContentEncoding", xx[xx.ContentEncodingOrder = 20529] = "ContentEncodingOrder", xx[xx.ContentEncodingScope = 20530] = "ContentEncodingScope", xx[xx.ContentCompression = 20532] = "ContentCompression", xx[xx.ContentCompAlgo = 16980] = "ContentCompAlgo", xx[xx.ContentCompSettings = 16981] = "ContentCompSettings", xx[xx.ContentEncryption = 20533] = "ContentEncryption"
    }(TO || (TO = {}));
    TO.EBML, TO.Segment, TO.SeekHead, TO.Info, TO.Cluster, TO.Tracks, TO.Cues, TO.Attachments, TO.Chapters, TO.Tags;
    const aO = xx => xx < 256 ? 1 : xx < 65536 ? 2 : xx < 1 << 24 ? 3 : xx < 2 ** 32 ? 4 : xx < 2 ** 40 ? 5 : 6,
      PO = xx => xx < 256n ? 1 : xx < 65536n ? 2 : xx < 1n << 24n ? 3 : xx < 1n << 32n ? 4 : xx < 1n << 40n ? 5 : xx < 1n << 48n ? 6 : xx < 1n << 56n ? 7 : 8,
      zO = xx => xx >= -64 && xx < 64 ? 1 : xx >= -8192 && xx < 8192 ? 2 : xx >= -1048576 && xx < 1 << 20 ? 3 : xx >= -(1 << 27) && xx < 1 << 27 ? 4 : xx >= -(2 ** 34) && xx < 2 ** 34 ? 5 : 6;
    class WO {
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
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aO(xx),
          Ox = 0;
        switch (Hx) {
          case 6:
            this.helperView.setUint8(Ox++, xx / 2 ** 40 | 0);
          case 5:
            this.helperView.setUint8(Ox++, xx / 2 ** 32 | 0);
          case 4:
            this.helperView.setUint8(Ox++, xx >> 24);
          case 3:
            this.helperView.setUint8(Ox++, xx >> 16);
          case 2:
            this.helperView.setUint8(Ox++, xx >> 8);
          case 1:
            this.helperView.setUint8(Ox++, xx);
            break;
          default:
            throw new Error("Bad unsigned int size " + Hx)
        }
        this.writer.write(this.helper.subarray(0, Ox))
      }
      writeUnsignedBigInt(xx) {
        let Hx = 0;
        for (let Ox = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PO(xx)) - 1; Ox >= 0; Ox--) this.helperView.setUint8(Hx++, Number(xx >> BigInt(8 * Ox) & 0xffn));
        this.writer.write(this.helper.subarray(0, Hx))
      }
      writeSignedInt(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO(xx);
        xx < 0 && (xx += 2 ** (8 * Hx)), this.writeUnsignedInt(xx, Hx)
      }
      writeVarInt(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (xx => {
            if (xx < 127) return 1;
            if (xx < 16383) return 2;
            if (xx < 2097151) return 3;
            if (xx < 268435455) return 4;
            if (xx < 2 ** 35 - 1) return 5;
            if (xx < 2 ** 42 - 1) return 6;
            throw new Error("EBML varint size not supported " + xx)
          })(xx),
          Ox = 0;
        switch (Hx) {
          case 1:
            this.helperView.setUint8(Ox++, 128 | xx);
            break;
          case 2:
            this.helperView.setUint8(Ox++, 64 | xx >> 8), this.helperView.setUint8(Ox++, xx);
            break;
          case 3:
            this.helperView.setUint8(Ox++, 32 | xx >> 16), this.helperView.setUint8(Ox++, xx >> 8), this.helperView.setUint8(Ox++, xx);
            break;
          case 4:
            this.helperView.setUint8(Ox++, 16 | xx >> 24), this.helperView.setUint8(Ox++, xx >> 16), this.helperView.setUint8(Ox++, xx >> 8), this.helperView.setUint8(Ox++, xx);
            break;
          case 5:
            this.helperView.setUint8(Ox++, 8 | xx / 2 ** 32 & 7), this.helperView.setUint8(Ox++, xx >> 24), this.helperView.setUint8(Ox++, xx >> 16), this.helperView.setUint8(Ox++, xx >> 8), this.helperView.setUint8(Ox++, xx);
            break;
          case 6:
            this.helperView.setUint8(Ox++, 4 | xx / 2 ** 40 & 3), this.helperView.setUint8(Ox++, xx / 2 ** 32 | 0), this.helperView.setUint8(Ox++, xx >> 24), this.helperView.setUint8(Ox++, xx >> 16), this.helperView.setUint8(Ox++, xx >> 8), this.helperView.setUint8(Ox++, xx);
            break;
          default:
            throw new Error("Bad EBML varint size " + Hx)
        }
        this.writer.write(this.helper.subarray(0, Ox))
      }
      writeAsciiString(xx) {
        this.writer.write(new Uint8Array(xx.split("").map((xx => xx.charCodeAt(0)))))
      }
      writeEBML(xx) {
        if (null !== xx)
          if (xx instanceof Uint8Array) this.writer.write(xx);
          else if (Array.isArray(xx))
          for (const Hx of xx) this.writeEBML(Hx);
        else if (this.offsets.set(xx, this.writer.getPos()), this.writeUnsignedInt(xx.id), Array.isArray(xx.data)) {
          const Hx = this.writer.getPos(),
            Ox = -1 === xx.size ? 1 : xx.size ?? 4; - 1 === xx.size ? this.writeByte(255) : this.writer.seek(this.writer.getPos() + Ox);
          const rx = this.writer.getPos();
          if (this.dataOffsets.set(xx, rx), this.writeEBML(xx.data), -1 !== xx.size) {
            const xx = this.writer.getPos() - rx,
              Kx = this.writer.getPos();
            this.writer.seek(Hx), this.writeVarInt(xx, Ox), this.writer.seek(Kx)
          }
        } else if ("number" === typeof xx.data) {
          const Hx = xx.size ?? aO(xx.data);
          this.writeVarInt(Hx), this.writeUnsignedInt(xx.data, Hx)
        } else if ("bigint" === typeof xx.data) {
          const Hx = xx.size ?? PO(xx.data);
          this.writeVarInt(Hx), this.writeUnsignedBigInt(xx.data, Hx)
        } else if ("string" === typeof xx.data) this.writeVarInt(xx.data.length), this.writeAsciiString(xx.data);
        else if (xx.data instanceof Uint8Array) this.writeVarInt(xx.data.byteLength, xx.size), this.writer.write(xx.data);
        else if (xx.data instanceof jO) this.writeVarInt(4), this.writeFloat32(xx.data.value);
        else if (xx.data instanceof NO) this.writeVarInt(8), this.writeFloat64(xx.data.value);
        else if (xx.data instanceof AO) {
          const Hx = xx.size ?? zO(xx.data.value);
          this.writeVarInt(Hx), this.writeSignedInt(xx.data.value, Hx)
        } else if (xx.data instanceof fO) {
          const Hx = Jx.cd.encode(xx.data.value);
          this.writeVarInt(Hx.length), this.writer.write(Hx)
        } else(0, Jx.H)(xx.data)
      }
    }
    const YO = {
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
    const FO = {
      video: 1,
      audio: 2,
      subtitle: 17
    };
    class uO extends Ix {
      constructor(xx, Hx) {
        super(xx), this.trackDatas = [], this.allTracksKnown = (0, Jx.lc)(), this.segment = null, this.segmentInfo = null, this.seekHead = null, this.tracksElement = null, this.tagsElement = null, this.attachmentsElement = null, this.segmentDuration = null, this.cues = null, this.currentCluster = null, this.currentClusterStartMsTimestamp = null, this.currentClusterMaxMsTimestamp = null, this.trackDatasInCurrentCluster = new Map, this.startTimestamp = 1 / 0, this.endTimestamp = -1 / 0, this.warnedAboutTooNegativeTimestamp = !1, this.format = Hx
      }
      async start() {
        const xx = await this.mutex.acquire();
        this.writer = await this.output._getRootWriter(!!this.format._options.appendOnly), this.ebmlWriter = new WO(this.writer), this.writeEBMLHeader(), this.createSegmentInfo(), this.createCues(), await this.writer.flush();
        for (const Hx of this.output.tracks) Hx.isVideoTrack() && Hx.metadata.decoderConfig ? this.getVideoTrackData(Hx, Hx.metadata.primingPacket ?? null, {
          decoderConfig: Hx.metadata.decoderConfig
        }) : Hx.isAudioTrack() && Hx.metadata.decoderConfig && this.getAudioTrackData(Hx, Hx.metadata.primingPacket ?? null, {
          decoderConfig: Hx.metadata.decoderConfig
        });
        xx()
      }
      writeEBMLHeader() {
        this.format._options.onEbmlHeader && this.writer.startTrackingWrites();
        const xx = {
          id: TO.EBML,
          data: [{
            id: TO.EBMLVersion,
            data: 1
          }, {
            id: TO.EBMLReadVersion,
            data: 1
          }, {
            id: TO.EBMLMaxIDLength,
            data: 4
          }, {
            id: TO.EBMLMaxSizeLength,
            data: 8
          }, {
            id: TO.DocType,
            data: this.format instanceof EO ? "webm" : "matroska"
          }, {
            id: TO.DocTypeVersion,
            data: 4
          }, {
            id: TO.DocTypeReadVersion,
            data: 2
          }]
        };
        if (this.ebmlWriter.writeEBML(xx), this.format._options.onEbmlHeader) {
          const {
            data: xx,
            start: Hx
          } = this.writer.stopTrackingWrites();
          this.format._options.onEbmlHeader(xx, Hx)
        }
      }
      maybeCreateSeekHead(xx) {
        if (this.format._options.appendOnly) return;
        const Hx = new Uint8Array([28, 83, 187, 107]),
          Ox = new Uint8Array([21, 73, 169, 102]),
          rx = new Uint8Array([22, 84, 174, 107]),
          Kx = new Uint8Array([25, 65, 164, 105]),
          hx = new Uint8Array([18, 84, 195, 103]),
          cx = {
            id: TO.SeekHead,
            data: [{
              id: TO.Seek,
              data: [{
                id: TO.SeekID,
                data: Ox
              }, {
                id: TO.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.segmentInfo) - this.segmentDataOffset : 0
              }]
            }, {
              id: TO.Seek,
              data: [{
                id: TO.SeekID,
                data: rx
              }, {
                id: TO.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.tracksElement) - this.segmentDataOffset : 0
              }]
            }, this.attachmentsElement ? {
              id: TO.Seek,
              data: [{
                id: TO.SeekID,
                data: Kx
              }, {
                id: TO.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.attachmentsElement) - this.segmentDataOffset : 0
              }]
            } : null, this.tagsElement ? {
              id: TO.Seek,
              data: [{
                id: TO.SeekID,
                data: hx
              }, {
                id: TO.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.tagsElement) - this.segmentDataOffset : 0
              }]
            } : null, {
              id: TO.Seek,
              data: [{
                id: TO.SeekID,
                data: Hx
              }, {
                id: TO.SeekPosition,
                size: 5,
                data: xx ? this.ebmlWriter.offsets.get(this.cues) - this.segmentDataOffset : 0
              }]
            }]
          };
        this.seekHead = cx
      }
      createSegmentInfo() {
        const xx = {
          id: TO.Duration,
          data: new NO(0)
        };
        this.segmentDuration = xx;
        const Hx = {
          id: TO.Info,
          data: [{
            id: TO.TimestampScale,
            data: 1e6
          }, {
            id: TO.MuxingApp,
            data: fx.c
          }, {
            id: TO.WritingApp,
            data: fx.c
          }, this.format._options.appendOnly ? null : xx]
        };
        this.segmentInfo = Hx
      }
      createTracks() {
        const xx = {
          id: TO.Tracks,
          data: []
        };
        this.tracksElement = xx;
        for (const Hx of this.trackDatas) {
          let Ox = YO[Hx.track.source._codec];
          (0, Jx.I)(Ox), "audio" === Hx.type && "dts" === Hx.track.source._codec && ("dtse" === Hx.info.decoderConfig.codec ? Ox = "A_DTS/EXPRESS" : "dtsl" === Hx.info.decoderConfig.codec && (Ox = "A_DTS/LOSSLESS"));
          let rx = 0;
          if ("audio" === Hx.type && "opus" === Hx.track.source._codec) {
            rx = 8e7;
            const xx = Hx.info.decoderConfig.description;
            if (xx) {
              const Hx = (0, Jx.md)(xx),
                Ox = (0, jx.jb)(Hx);
              rx = Math.round(Ox.preSkip / Kx.k * 1e9)
            }
          }
          xx.data.push({
            id: TO.TrackEntry,
            data: [{
              id: TO.TrackNumber,
              data: Hx.track.id
            }, {
              id: TO.TrackUID,
              data: Hx.track.id
            }, {
              id: TO.TrackType,
              data: FO[Hx.type]
            }, !1 === Hx.track.metadata.disposition?.default ? {
              id: TO.FlagDefault,
              data: 0
            } : null, Hx.track.metadata.disposition?.forced ? {
              id: TO.FlagForced,
              data: 1
            } : null, Hx.track.metadata.disposition?.hearingImpaired ? {
              id: TO.FlagHearingImpaired,
              data: 1
            } : null, Hx.track.metadata.disposition?.visuallyImpaired ? {
              id: TO.FlagVisualImpaired,
              data: 1
            } : null, Hx.track.metadata.disposition?.original ? {
              id: TO.FlagOriginal,
              data: 1
            } : null, Hx.track.metadata.disposition?.commentary ? {
              id: TO.FlagCommentary,
              data: 1
            } : null, {
              id: TO.FlagLacing,
              data: 0
            }, {
              id: TO.Language,
              data: Hx.track.metadata.languageCode ?? Jx.C
            }, {
              id: TO.CodecID,
              data: Ox
            }, Hx.codecPrivate ? {
              id: TO.CodecPrivate,
              data: (0, Jx.md)(Hx.codecPrivate)
            } : null, rx > 0 ? {
              id: TO.SeekPreRoll,
              data: rx
            } : null, void 0 !== Hx.track.metadata.name ? {
              id: TO.Name,
              data: new fO(Hx.track.metadata.name)
            } : null, "video" === Hx.type ? this.videoSpecificTrackInfo(Hx) : null, "audio" === Hx.type ? this.audioSpecificTrackInfo(Hx) : null, "subtitle" === Hx.type ? this.subtitleSpecificTrackInfo(Hx) : null]
          })
        }
      }
      videoSpecificTrackInfo(xx) {
        const {
          frameRate: Hx,
          transformationMatrix: Ox
        } = xx.track.metadata, rx = [Hx ? {
          id: TO.DefaultDuration,
          data: 1e9 / Hx
        } : null];
        let Kx, hx, cx;
        if (Ox) {
          Kx = (0, Jx.eb)(Ox);
          const xx = (0, Jx.ac)((0, Jx.zc)(-Kx), Ox);
          hx = Math.sign(xx[0]), cx = Math.sign(xx[4]), -1 === cx && (cx = 1, hx = -hx, Kx = (0, Jx.ec)(Kx + 180))
        } else Kx = xx.track.metadata.rotation ?? 0, hx = xx.track.metadata.flip ? -1 : 1, cx = 1;
        const tx = Kx ? (0, Jx.ec)(-1 === hx ? Kx : -Kx) : 0,
          Sx = Math.round(Math.acos(hx) * Jx.p),
          Dx = Math.round(Math.acos(cx) * Jx.p),
          ox = !!xx.info.aspectRatio && xx.info.aspectRatio.num * xx.info.height !== xx.info.aspectRatio.den * xx.info.width,
          ix = xx.info.decoderConfig.colorSpace,
          Xx = {
            id: TO.Video,
            data: [{
              id: TO.PixelWidth,
              data: xx.info.width
            }, {
              id: TO.PixelHeight,
              data: xx.info.height
            }, ox ? {
              id: TO.DisplayWidth,
              data: xx.info.aspectRatio.num
            } : null, ox ? {
              id: TO.DisplayHeight,
              data: xx.info.aspectRatio.den
            } : null, ox ? {
              id: TO.DisplayUnit,
              data: 3
            } : null, xx.info.alphaMode ? {
              id: TO.AlphaMode,
              data: 1
            } : null, (0, Jx._)(ix) ? null : {
              id: TO.Colour,
              data: [{
                id: TO.MatrixCoefficients,
                data: null != ix?.matrix ? Jx.l[ix.matrix] : 2
              }, {
                id: TO.TransferCharacteristics,
                data: null != ix?.transfer ? Jx.v[ix.transfer] : 2
              }, {
                id: TO.Primaries,
                data: null != ix?.primaries ? Jx.f[ix.primaries] : 2
              }, {
                id: TO.Range,
                data: null != ix?.fullRange ? ix.fullRange ? 2 : 1 : 0
              }]
            }, tx || Sx || Dx ? {
              id: TO.Projection,
              data: [{
                id: TO.ProjectionType,
                data: 0
              }, Sx ? {
                id: TO.ProjectionPoseYaw,
                data: new jO(Sx)
              } : null, Dx ? {
                id: TO.ProjectionPosePitch,
                data: new jO(Dx)
              } : null, tx ? {
                id: TO.ProjectionPoseRoll,
                data: new jO((tx + 180) % 360 - 180)
              } : null]
            } : null]
          };
        return rx.push(Xx), rx
      }
      audioSpecificTrackInfo(xx) {
        const Hx = Kx.n.includes(xx.track.source._codec) ? (0, Kx.R)(xx.track.source._codec) : null;
        return [{
          id: TO.Audio,
          data: [{
            id: TO.SamplingFrequency,
            data: new jO(xx.info.sampleRate)
          }, {
            id: TO.Channels,
            data: xx.info.numberOfChannels
          }, Hx ? {
            id: TO.BitDepth,
            data: 8 * Hx.sampleSize
          } : null]
        }]
      }
      subtitleSpecificTrackInfo(xx) {
        return []
      }
      maybeCreateTags() {
        const xx = [],
          Hx = (Hx, Ox) => {
            xx.push({
              id: TO.SimpleTag,
              data: [{
                id: TO.TagName,
                data: new fO(Hx)
              }, "string" === typeof Ox ? {
                id: TO.TagString,
                data: new fO(Ox)
              } : {
                id: TO.TagBinary,
                data: Ox
              }]
            })
          },
          Ox = this.output._metadataTags,
          rx = new Set;
        for (const {
            key: Kx,
            value: hx
          }
          of(0, Jx.Tb)(Ox)) switch (Kx) {
          case "title":
            Hx("TITLE", hx), rx.add("TITLE");
            break;
          case "description":
            Hx("DESCRIPTION", hx), rx.add("DESCRIPTION");
            break;
          case "artist":
            Hx("ARTIST", hx), rx.add("ARTIST");
            break;
          case "album":
            Hx("ALBUM", hx), rx.add("ALBUM");
            break;
          case "albumArtist":
            Hx("ALBUM_ARTIST", hx), rx.add("ALBUM_ARTIST");
            break;
          case "genre":
            Hx("GENRE", hx), rx.add("GENRE");
            break;
          case "beatsPerMinute":
            Hx("BPM", hx.toString()), rx.add("BPM");
            break;
          case "comment":
            Hx("COMMENT", hx), rx.add("COMMENT");
            break;
          case "lyrics":
            Hx("LYRICS", hx), rx.add("LYRICS");
            break;
          case "date":
            Hx("DATE", hx.toISOString().slice(0, 10)), rx.add("DATE");
            break;
          case "trackNumber":
            Hx("PART_NUMBER", void 0 !== Ox.tracksTotal ? `${hx}/${Ox.tracksTotal}` : hx.toString()), rx.add("PART_NUMBER");
            break;
          case "discNumber":
            Hx("DISC", void 0 !== Ox.discsTotal ? `${hx}/${Ox.discsTotal}` : hx.toString()), rx.add("DISC");
            break;
          case "tracksTotal":
          case "discsTotal":
          case "images":
          case "raw":
            break;
          default:
            (0, Jx.H)(Kx)
        }
        if (Ox.raw)
          for (const Kx in Ox.raw) {
            const xx = Ox.raw[Kx];
            null == xx || rx.has(Kx) || ("string" === typeof xx || xx instanceof Uint8Array) && Hx(Kx, xx)
          }
        0 !== xx.length && (this.tagsElement = {
          id: TO.Tags,
          data: [{
            id: TO.Tag,
            data: [{
              id: TO.Targets,
              data: [{
                id: TO.TargetTypeValue,
                data: 50
              }, {
                id: TO.TargetType,
                data: "MOVIE"
              }]
            }, ...xx]
          }]
        })
      }
      maybeCreateAttachments() {
        const xx = this.output._metadataTags,
          Hx = [],
          Ox = new Set,
          rx = xx.images ?? [];
        for (const Kx of rx) {
          let xx, rx = Kx.name;
          if (void 0 === rx) {
            rx = ("coverFront" === Kx.kind ? "cover" : "coverBack" === Kx.kind ? "back" : "image") + ((0, Jx.ob)(Kx.mimeType) ?? "")
          }
          for (;;) {
            xx = 0n;
            for (let Hx = 0; Hx < 8; Hx++) xx <<= 8n, xx |= BigInt(Math.floor(256 * Math.random()));
            if (0n !== xx && !Ox.has(xx)) break
          }
          Ox.add(xx), Hx.push({
            id: TO.AttachedFile,
            data: [void 0 !== Kx.description ? {
              id: TO.FileDescription,
              data: new fO(Kx.description)
            } : null, {
              id: TO.FileName,
              data: new fO(rx)
            }, {
              id: TO.FileMediaType,
              data: Kx.mimeType
            }, {
              id: TO.FileData,
              data: Kx.data
            }, {
              id: TO.FileUID,
              data: xx
            }]
          })
        }
        for (const [Kx, hx] of Object.entries(xx.raw ?? {})) {
          if (!(hx instanceof Xx.c)) continue;
          /^\d+$/.test(Kx) && (rx.find((xx => xx.mimeType === hx.mimeType && (0, Jx.pd)(xx.data, hx.data))) || Hx.push({
            id: TO.AttachedFile,
            data: [void 0 !== hx.description ? {
              id: TO.FileDescription,
              data: new fO(hx.description)
            } : null, {
              id: TO.FileName,
              data: new fO(hx.name ?? "")
            }, {
              id: TO.FileMediaType,
              data: hx.mimeType ?? ""
            }, {
              id: TO.FileData,
              data: hx.data
            }, {
              id: TO.FileUID,
              data: BigInt(Kx)
            }]
          }))
        }
        0 !== Hx.length && (this.attachmentsElement = {
          id: TO.Attachments,
          data: Hx
        })
      }
      createSegment() {
        this.createTracks(), this.maybeCreateTags(), this.maybeCreateAttachments(), this.maybeCreateSeekHead(!1);
        const xx = {
          id: TO.Segment,
          size: this.format._options.appendOnly ? -1 : 6,
          data: [this.seekHead, this.segmentInfo, this.tracksElement, this.attachmentsElement, this.tagsElement]
        };
        if (this.segment = xx, this.format._options.onSegmentHeader && this.writer.startTrackingWrites(), this.ebmlWriter.writeEBML(xx), this.format._options.onSegmentHeader) {
          const {
            data: xx,
            start: Hx
          } = this.writer.stopTrackingWrites();
          this.format._options.onSegmentHeader(xx, Hx)
        }
      }
      createCues() {
        this.cues = {
          id: TO.Cues,
          data: []
        }
      }
      get segmentDataOffset() {
        return (0, Jx.I)(this.segment), this.ebmlWriter.dataOffsets.get(this.segment)
      }
      allTracksAreKnown() {
        for (const xx of this.output.tracks)
          if (!xx.source._closed && !this.trackDatas.some((Hx => Hx.track === xx))) return !1;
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
          let Hx = (xx.hasVideo ? "video/" : xx.hasAudio ? "audio/" : "application/") + (xx.isWebM ? "webm" : "x-matroska");
          xx.codecStrings.length > 0 && (Hx += `; codecs="${[...new Set(xx.codecStrings.filter(Boolean))].join(", ")}"`);
          return Hx
        })({
          isWebM: this.format instanceof EO,
          hasVideo: this.trackDatas.some((xx => "video" === xx.type)),
          hasAudio: this.trackDatas.some((xx => "audio" === xx.type)),
          codecStrings: xx
        })
      }
      getVideoTrackData(xx, Hx, Ox) {
        const rx = this.trackDatas.find((Hx => Hx.track === xx));
        if (rx) return rx;
        (0, Kx.W)(Ox, xx.source._codec), (0, Jx.I)(Ox), (0, Jx.I)(Ox.decoderConfig), (0, Jx.I)(void 0 !== Ox.decoderConfig.codedWidth), (0, Jx.I)(void 0 !== Ox.decoderConfig.codedHeight);
        const hx = Ox.decoderConfig.displayAspectWidth,
          cx = Ox.decoderConfig.displayAspectHeight,
          tx = void 0 === hx || void 0 === cx ? null : (0, Jx.Yc)({
            num: hx,
            den: cx
          }),
          Sx = {
            track: xx,
            type: "video",
            info: {
              width: Ox.decoderConfig.codedWidth,
              height: Ox.decoderConfig.codedHeight,
              aspectRatio: tx,
              decoderConfig: Ox.decoderConfig,
              alphaMode: xx.metadata.canBeTransparent || (Hx ? !!Hx.sideData.alpha : null)
            },
            chunkQueue: [],
            lastWrittenMsTimestamp: null,
            codecPrivate: Ox.decoderConfig.description ?? null,
            closed: !1
          };
        return "vp9" === xx.source._codec ? Sx.codecPrivate = new Uint8Array((0, Kx.E)(Sx.info.decoderConfig.codec)) : "av1" === xx.source._codec ? Sx.codecPrivate = new Uint8Array((0, Kx.C)(Sx.info.decoderConfig.codec)) : "prores" === xx.source._codec && (Sx.codecPrivate = Jx.cd.encode(Ox.decoderConfig.codec)), this.trackDatas.push(Sx), this.trackDatas.sort(((xx, Hx) => xx.track.id - Hx.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Sx
      }
      getAudioTrackData(xx, Hx, Ox) {
        const hx = this.trackDatas.find((Hx => Hx.track === xx));
        if (hx) return hx;
        (0, Kx.T)(Ox, xx.source._codec), (0, Jx.I)(Ox), (0, Jx.I)(Ox.decoderConfig);
        const cx = {
          ...Ox.decoderConfig
        };
        let Sx = !1;
        if ("aac" === xx.source._codec && !cx.description) {
          if (!Hx) throw new Error("No AAC description provided; you must therefore provide a priming packet.");
          const xx = SO(tx.tempFromBytes(Hx.data));
          if (!xx) throw new Error("Couldn't parse ADTS header from the AAC packet. Make sure the packets are in ADTS format (as specified in ISO 13818-7) when not providing a description, or provide a description (must be an AudioSpecificConfig as specified in ISO 14496-3) and ensure the packets are raw AAC data.");
          const Ox = rx.f[xx.samplingFrequencyIndex],
            Kx = rx.d[xx.channelConfiguration];
          if (void 0 === Ox || void 0 === Kx) throw new Error("Invalid ADTS frame header.");
          cx.description = (0, rx.h)({
            objectType: xx.objectType,
            outputSampleRate: Ox,
            outputNumberOfChannels: Kx
          }), Sx = !0
        }
        const Dx = {
          track: xx,
          type: "audio",
          info: {
            numberOfChannels: Ox.decoderConfig.numberOfChannels,
            sampleRate: Ox.decoderConfig.sampleRate,
            decoderConfig: cx,
            requiresAdtsStripping: Sx
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: cx.description ?? null,
          closed: !1
        };
        return this.trackDatas.push(Dx), this.trackDatas.sort(((xx, Hx) => xx.track.id - Hx.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), Dx
      }
      getSubtitleTrackData(xx, Hx) {
        const Ox = this.trackDatas.find((Hx => Hx.track === xx));
        if (Ox) return Ox;
        (0, Kx.U)(Hx), (0, Jx.I)(Hx), (0, Jx.I)(Hx.config);
        const rx = {
          track: xx,
          type: "subtitle",
          info: {
            config: Hx.config
          },
          chunkQueue: [],
          lastWrittenMsTimestamp: null,
          codecPrivate: Jx.cd.encode(Hx.config.description),
          closed: !1
        };
        return this.trackDatas.push(rx), this.trackDatas.sort(((xx, Hx) => xx.track.id - Hx.track.id)), this.allTracksAreKnown() && this.allTracksKnown.resolve(), rx
      }
      async addEncodedVideoPacket(xx, Hx, Ox) {
        const rx = await this.mutex.acquire();
        try {
          const rx = this.getVideoTrackData(xx, Hx, Ox);
          rx.info.alphaMode ??= !!Hx.sideData.alpha;
          let Kx = Hx.data;
          if ("prores" === xx.source._codec) {
            if (Kx.byteLength < 8) throw new Error("ProRes packet too small, expected at least 8 bytes.");
            Kx = Kx.subarray(8)
          }
          const hx = "key" === Hx.type;
          this.validateTimestamp(rx.track, Hx.timestamp, hx);
          let cx = Hx.timestamp,
            tx = Hx.duration;
          void 0 !== xx.metadata.frameRate && (cx = (0, Jx.Dc)(cx, xx.metadata.frameRate), tx = (0, Jx.Dc)(tx, xx.metadata.frameRate));
          const Sx = rx.info.alphaMode ? Hx.sideData.alpha ?? null : null,
            Dx = this.createInternalChunk(Kx, cx, tx, Hx.type, Sx);
          "vp9" === xx.source._codec && this.fixVP9ColorSpace(rx, Dx), rx.chunkQueue.push(Dx), await this.interleaveChunks()
        } finally {
          rx()
        }
      }
      async addEncodedAudioPacket(xx, Hx, Ox) {
        const rx = await this.mutex.acquire();
        try {
          const rx = this.getAudioTrackData(xx, Hx, Ox);
          let Kx = Hx.data;
          if (rx.info.requiresAdtsStripping) {
            const xx = SO(tx.tempFromBytes(Kx));
            if (!xx) throw new Error("Expected ADTS frame, didn't get one.");
            const Hx = null === xx.crcCheck ? 7 : 9;
            Kx = Kx.subarray(Hx)
          }
          const hx = "key" === Hx.type;
          this.validateTimestamp(rx.track, Hx.timestamp, hx);
          const cx = this.createInternalChunk(Kx, Hx.timestamp, Hx.duration, Hx.type);
          rx.chunkQueue.push(cx), await this.interleaveChunks()
        } finally {
          rx()
        }
      }
      async addSubtitleCue(xx, Hx, Ox) {
        const rx = await this.mutex.acquire();
        try {
          const rx = this.getSubtitleTrackData(xx, Ox);
          this.validateTimestamp(rx.track, Hx.timestamp, !0);
          let Kx = Hx.text;
          const hx = Math.round(1e3 * Hx.timestamp);
          Ax.h.lastIndex = 0, Kx = Kx.replace(Ax.h, (xx => {
            const Hx = (0, Ax.j)(xx.slice(1, -1)) - hx;
            return `<${(0,Ax.e)(Hx)}>`
          }));
          const cx = Jx.cd.encode(Kx),
            tx = `${Hx.settings??""}\n${Hx.identifier??""}\n${Hx.notes??""}`,
            Sx = this.createInternalChunk(cx, Hx.timestamp, Hx.duration, "key", tx.trim() ? Jx.cd.encode(tx) : null);
          rx.chunkQueue.push(Sx), await this.interleaveChunks()
        } finally {
          rx()
        }
      }
      async interleaveChunks() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (xx || this.allTracksAreKnown()) {
          xx: for (;;) {
            let Hx = null,
              Ox = 1 / 0;
            for (const Kx of this.trackDatas) {
              if (!xx && 0 === Kx.chunkQueue.length && !Kx.closed) break xx;
              Kx.chunkQueue.length > 0 && Kx.chunkQueue[0].timestamp < Ox && (Hx = Kx, Ox = Kx.chunkQueue[0].timestamp)
            }
            if (!Hx) break;
            const rx = Hx.chunkQueue.shift();
            this.writeBlock(Hx, rx)
          }
          xx || await this.writer.flush()
        }
      }
      fixVP9ColorSpace(xx, Hx) {
        if ("key" !== Hx.type) return;
        if (!xx.info.decoderConfig.colorSpace || !xx.info.decoderConfig.colorSpace.matrix) return;
        const Ox = new Nx.b(Hx.data);
        Ox.skipBits(2);
        const rx = Ox.readBits(1),
          Kx = (Ox.readBits(1) << 1) + rx;
        3 === Kx && Ox.skipBits(1);
        if (Ox.readBits(1)) return;
        if (0 !== Ox.readBits(1)) return;
        Ox.skipBits(2);
        if (4817730 !== Ox.readBits(24)) return;
        Kx >= 2 && Ox.skipBits(1);
        const hx = {
          rgb: 7,
          bt709: 2,
          bt470bg: 1,
          smpte170m: 3
        } [xx.info.decoderConfig.colorSpace.matrix];
        (0, Jx.yd)(Hx.data, Ox.pos, Ox.pos + 3, hx)
      }
      createInternalChunk(xx, Hx, Ox, rx) {
        return {
          data: xx,
          type: rx,
          timestamp: Hx,
          duration: Ox,
          additions: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
        }
      }
      writeBlock(xx, Hx) {
        this.segment || this.createSegment();
        const Ox = Math.round(1e3 * Hx.timestamp),
          rx = this.trackDatas.every((Ox => {
            if (xx === Ox) return "key" === Hx.type;
            const rx = Ox.chunkQueue[0];
            return rx ? "key" === rx.type : Ox.closed
          }));
        let Kx = !1;
        if (this.currentCluster) {
          (0, Jx.I)(null !== this.currentClusterStartMsTimestamp), (0, Jx.I)(null !== this.currentClusterMaxMsTimestamp);
          const xx = Ox - this.currentClusterStartMsTimestamp;
          Kx = rx && Ox > this.currentClusterMaxMsTimestamp && xx >= 1e3 * (this.format._options.minimumClusterDuration ?? 1) || xx > 32767
        } else Kx = !0;
        Kx && this.createNewCluster(Ox);
        const hx = Ox - this.currentClusterStartMsTimestamp;
        if (hx < -32768) {
          if (!this.warnedAboutTooNegativeTimestamp) {
            const xx = this.format instanceof EO ? "WebM" : "Matroska";
            cx.d._warn(`Packets had to be discarded because their timestamp is too negative to represent in ${xx}.`), this.warnedAboutTooNegativeTimestamp = !0
          }
          return
        }
        const tx = new Uint8Array(4),
          Sx = new DataView(tx.buffer);
        Sx.setUint8(0, 128 | xx.track.id), Sx.setInt16(1, hx, !1);
        const Dx = Math.round(1e3 * Hx.duration);
        if (!!Hx.additions || "subtitle" === xx.type) {
          const rx = {
            id: TO.BlockGroup,
            data: [{
              id: TO.Block,
              data: [tx, Hx.data]
            }, "delta" === Hx.type ? {
              id: TO.ReferenceBlock,
              data: new AO(xx.lastWrittenMsTimestamp - Ox)
            } : null, Hx.additions ? {
              id: TO.BlockAdditions,
              data: [{
                id: TO.BlockMore,
                data: [{
                  id: TO.BlockAddID,
                  data: 1
                }, {
                  id: TO.BlockAdditional,
                  data: Hx.additions
                }]
              }]
            } : null, Dx > 0 ? {
              id: TO.BlockDuration,
              data: Dx
            } : null]
          };
          this.ebmlWriter.writeEBML(rx)
        } else {
          Sx.setUint8(3, Number("key" === Hx.type) << 7);
          const xx = {
            id: TO.SimpleBlock,
            data: [tx, Hx.data]
          };
          this.ebmlWriter.writeEBML(xx)
        }
        this.startTimestamp = Math.min(this.startTimestamp, Ox), this.endTimestamp = Math.max(this.endTimestamp, Ox + Dx), xx.lastWrittenMsTimestamp = Ox, this.trackDatasInCurrentCluster.has(xx) || this.trackDatasInCurrentCluster.set(xx, {
          firstMsTimestamp: Ox
        }), this.currentClusterMaxMsTimestamp = Math.max(this.currentClusterMaxMsTimestamp, Ox)
      }
      createNewCluster(xx) {
        xx = Math.max(0, xx), this.currentCluster && this.finalizeCurrentCluster(), this.format._options.onCluster && this.writer.startTrackingWrites(), this.currentCluster = {
          id: TO.Cluster,
          size: this.format._options.appendOnly ? -1 : 5,
          data: [{
            id: TO.Timestamp,
            data: xx
          }]
        }, this.ebmlWriter.writeEBML(this.currentCluster), this.currentClusterStartMsTimestamp = xx, this.currentClusterMaxMsTimestamp = xx, this.trackDatasInCurrentCluster.clear()
      }
      finalizeCurrentCluster() {
        if ((0, Jx.I)(this.currentCluster), !this.format._options.appendOnly) {
          const xx = this.writer.getPos() - this.ebmlWriter.dataOffsets.get(this.currentCluster),
            Hx = this.writer.getPos();
          this.writer.seek(this.ebmlWriter.offsets.get(this.currentCluster) + 4), this.ebmlWriter.writeVarInt(xx, 5), this.writer.seek(Hx)
        }
        if (this.format._options.onCluster) {
          (0, Jx.I)(null !== this.currentClusterStartMsTimestamp);
          const {
            data: xx,
            start: Hx
          } = this.writer.stopTrackingWrites();
          this.format._options.onCluster(xx, Hx, this.currentClusterStartMsTimestamp / 1e3)
        }
        const xx = this.ebmlWriter.offsets.get(this.currentCluster) - this.segmentDataOffset,
          Hx = new Map;
        for (const [rx, {
            firstMsTimestamp: Kx
          }] of this.trackDatasInCurrentCluster) Hx.has(Kx) || Hx.set(Kx, []), Hx.get(Kx).push(rx);
        const Ox = [...Hx.entries()].sort(((xx, Hx) => xx[0] - Hx[0]));
        for (const [rx, Kx] of Ox)(0, Jx.I)(this.cues), this.cues.data.push({
          id: TO.CuePoint,
          data: [{
            id: TO.CueTime,
            data: Math.max(0, rx)
          }, ...Kx.map((Hx => ({
            id: TO.CueTrackPositions,
            data: [{
              id: TO.CueTrack,
              data: Hx.track.id
            }, {
              id: TO.CueClusterPosition,
              data: xx
            }]
          })))]
        })
      }
      async onTrackClose(xx) {
        const Hx = await this.mutex.acquire(),
          Ox = this.trackDatas.find((Hx => Hx.track === xx));
        Ox && (Ox.closed = !0), this.allTracksAreKnown() && this.allTracksKnown.resolve(), await this.interleaveChunks(), Hx()
      }
      async finalize() {
        const xx = await this.mutex.acquire();
        this.allTracksKnown.resolve();
        for (const Hx of this.trackDatas) Hx.closed = !0;
        if (this.segment || this.createSegment(), await this.interleaveChunks(!0), this.currentCluster && this.finalizeCurrentCluster(), (0, Jx.I)(this.cues), this.ebmlWriter.writeEBML(this.cues), !this.format._options.appendOnly) {
          const xx = this.writer.getPos() - this.segmentDataOffset;
          this.writer.seek(this.ebmlWriter.offsets.get(this.segment) + 4), this.ebmlWriter.writeVarInt(xx, 6);
          const Hx = this.startTimestamp === 1 / 0 ? 0 : this.endTimestamp;
          this.segmentDuration.data = new NO(Hx), this.writer.seek(this.ebmlWriter.offsets.get(this.segmentDuration)), this.ebmlWriter.writeEBML(this.segmentDuration), (0, Jx.I)(this.seekHead), this.writer.seek(this.ebmlWriter.offsets.get(this.seekHead)), this.maybeCreateSeekHead(!0), this.ebmlWriter.writeEBML(this.seekHead)
        }
        xx()
      }
    }
    const dO = new Uint32Array(256);
    for (let RO = 0; RO < 256; RO++) {
      let xx = RO << 24;
      for (let Hx = 0; Hx < 8; Hx++) xx = 2147483648 & xx ? xx << 1 ^ 79764919 : xx << 1;
      dO[RO] = xx >>> 0 & 4294967295
    }
    new Uint8Array([9, 240]), new Uint8Array([70, 1]);
    const GO = new Uint32Array(256);
    for (let RO = 0; RO < 256; RO++) {
      let xx = RO << 24;
      for (let Hx = 0; Hx < 8; Hx++) xx = 2147483648 & xx ? xx << 1 ^ 79764919 : xx << 1;
      GO[RO] = xx >>> 0 & 4294967295
    }
    const bO = xx => {
        let Hx = 4294967295;
        for (let Ox = 0; Ox < xx.length; Ox++) {
          const rx = xx[Ox];
          Hx = (Hx << 8 ^ GO[Hx >>> 24 ^ rx]) >>> 0
        }
        return Hx
      },
      MO = new Uint8Array(16);
    {
      const xx = (0, Jx.kd)(MO);
      MO[0] = 0, xx.setUint16(1, 45069, !1), xx.setUint16(3, 1, !1), MO[5] = 193, MO[6] = 0, MO[7] = 0, xx.setUint16(8, 1, !1), xx.setUint16(10, 61440, !1), xx.setUint32(12, bO(MO.subarray(0, 12)), !1)
    }
    var QO;
    Ox(42329);
    ! function(xx) {
      xx[xx.PCM = 1] = "PCM", xx[xx.IEEE_FLOAT = 3] = "IEEE_FLOAT", xx[xx.ALAW = 6] = "ALAW", xx[xx.MULAW = 7] = "MULAW", xx[xx.EXTENSIBLE = 65534] = "EXTENSIBLE"
    }(QO || (QO = {}));
    Ox(42336), Ox(42350), Ox(42257);
    class mO {
      get supportsVideoRotationMetadata() {
        return this.supportsVideoTransformationMetadata
      }
      getSupportedVideoCodecs() {
        return this.getSupportedCodecs().filter((xx => Kx.u.includes(xx)))
      }
      getSupportedAudioCodecs() {
        return this.getSupportedCodecs().filter((xx => Kx.d.includes(xx)))
      }
      getSupportedSubtitleCodecs() {
        return this.getSupportedCodecs().filter((xx => Kx.r.includes(xx)))
      }
      _codecUnsupportedHint(xx) {
        return ""
      }
      _isFragmentedIsobmff() {
        return !1
      }
    }
    class sO extends mO {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.fastStart && ![!1, "in-memory", "reserve", "fragmented"].includes(xx.fastStart)) throw new TypeError("options.fastStart, when provided, must be false, 'in-memory', 'reserve', or 'fragmented'.");
        if (void 0 !== xx.minimumFragmentDuration && (!(0, Jx.Ib)(xx.minimumFragmentDuration) || xx.minimumFragmentDuration < 0)) throw new TypeError("options.minimumFragmentDuration, when provided, must be a non-negative number.");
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
        return new IO(xx, this)
      }
      _isFragmentedIsobmff() {
        return "fragmented" === this._options.fastStart
      }
    }
    class nO extends sO {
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
        return [...Kx.u, ...Kx.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Kx.r]
      }
      _codecUnsupportedHint(xx) {
        return (new eO).getSupportedCodecs().includes(xx) ? " Switching to MOV will grant support for this codec." : ""
      }
    }
    class lO extends sO {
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
        return [...Kx.u, ...Kx.h, "pcm-s16", "pcm-s16be", "pcm-s24", "pcm-s24be", "pcm-s32", "pcm-s32be", "pcm-f32", "pcm-f32be", "pcm-f64", "pcm-f64be", ...Kx.r]
      }
    }
    class eO extends sO {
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
        return [...Kx.u, ...Kx.d]
      }
      _codecUnsupportedHint(xx) {
        return (new nO).getSupportedCodecs().includes(xx) ? " Switching to MP4 will grant support for this codec." : ""
      }
    }
    class pO extends mO {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.appendOnly && "boolean" !== typeof xx.appendOnly) throw new TypeError("options.appendOnly, when provided, must be a boolean.");
        if (void 0 !== xx.minimumClusterDuration && (!(0, Jx.Ib)(xx.minimumClusterDuration) || xx.minimumClusterDuration < 0)) throw new TypeError("options.minimumClusterDuration, when provided, must be a non-negative number.");
        if (void 0 !== xx.onEbmlHeader && "function" !== typeof xx.onEbmlHeader) throw new TypeError("options.onEbmlHeader, when provided, must be a function.");
        if (void 0 !== xx.onSegmentHeader && "function" !== typeof xx.onSegmentHeader) throw new TypeError("options.onHeader, when provided, must be a function.");
        if (void 0 !== xx.onCluster && "function" !== typeof xx.onCluster) throw new TypeError("options.onCluster, when provided, must be a function.");
        super(), this._options = xx
      }
      _createMuxer(xx) {
        return new uO(xx, this)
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
        return [...Kx.u, ...Kx.h, ...Kx.n.filter((xx => !["pcm-s8", "pcm-f32be", "pcm-f64be", "ulaw", "alaw"].includes(xx))), ...Kx.r]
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
    class EO extends pO {
      constructor(xx) {
        super(xx)
      }
      getSupportedCodecs() {
        return [...Kx.u.filter((xx => ["vp8", "vp9", "av1"].includes(xx))), ...Kx.d.filter((xx => ["opus", "vorbis"].includes(xx))), ...Kx.r]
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
        return (new pO).getSupportedCodecs().includes(xx) ? " Switching to MKV will grant support for this codec." : ""
      }
    }
  },
  42257: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Tx
    });
    var rx = Ox(42266),
      Kx = Ox(42270),
      hx = Ox(42272),
      cx = Ox(42350),
      Jx = Ox(42321),
      tx = Ox(42314),
      Sx = Ox(42296),
      Dx = Ox(42329),
      ox = Ox(42287);
    const ix = ["video", "audio", "subtitle"];
    class Xx {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.id = xx, this.output = Hx, this.type = Ox, this.source = rx, this.metadata = Kx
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
        if (!(xx instanceof Xx)) throw new TypeError("other must be an OutputTrack.");
        if (this === xx) return !1;
        const Hx = (0, rx.gd)(this.metadata.group),
          Ox = (0, rx.gd)(xx.metadata.group);
        for (const rx of Hx) {
          if (this.type !== xx.type && Ox.some((xx => rx === xx))) return !0;
          if (Ox.some((xx => rx._pairedGroups.has(xx)))) return !0
        }
        return !1
      }
    }
    class Ix extends Xx {
      constructor(xx, Hx, Ox, rx) {
        super(xx, Hx, "video", Ox, rx)
      }
    }
    class jx extends Xx {
      constructor(xx, Hx, Ox, rx) {
        super(xx, Hx, "audio", Ox, rx)
      }
    }
    class Nx extends Xx {
      constructor(xx, Hx, Ox, rx) {
        super(xx, Hx, "subtitle", Ox, rx)
      }
    }
    class Ax {
      constructor() {
        this._pairedGroups = new Set
      }
      pairWith(xx) {
        if (!(xx instanceof Ax)) throw new TypeError("other must be an OutputTrackGroup.");
        if (this === xx) throw new TypeError("Cannot pair a group with itself.");
        this._pairedGroups.add(xx), xx._pairedGroups.add(this)
      }
    }
    const fx = xx => {
      if (!xx || "object" !== typeof xx) throw new TypeError("metadata must be an object.");
      if (void 0 !== xx.languageCode && !(0, rx.yb)(xx.languageCode)) throw new TypeError("metadata.languageCode, when provided, must be a three-letter, ISO 639-2/T language code.");
      if (void 0 !== xx.name && "string" !== typeof xx.name) throw new TypeError("metadata.name, when provided, must be a string.");
      if (void 0 !== xx.disposition && (0, Kx.o)(xx.disposition), void 0 !== xx.maximumPacketCount && (!Number.isInteger(xx.maximumPacketCount) || xx.maximumPacketCount < 0)) throw new TypeError("metadata.maximumPacketCount, when provided, must be a non-negative integer.");
      if (void 0 !== xx.bitrate && (!Number.isFinite(xx.bitrate) || xx.bitrate < 0)) throw new TypeError("metadata.bitrate, when provided, must be a non-negative number.");
      if (void 0 !== xx.averageBitrate && (!Number.isFinite(xx.averageBitrate) || xx.averageBitrate < 0)) throw new TypeError("metadata.averageBitrate, when provided, must be a non-negative number.");
      if (void 0 !== xx.group && !(xx.group instanceof Ax) && (!Array.isArray(xx.group) || xx.group.some((xx => !(xx instanceof Ax))))) throw new TypeError("metadata.group, when provided, must be an OutputTrackGroup instance or an array of OutputTrackGroup instances.")
    };
    class Tx extends rx.j {
      get target() {
        const xx = "Output.target cannot be used when using PathedTarget with an async callback. Use the 'target' event instead.";
        if (this._rootTargetPromise) throw new TypeError(xx);
        const Hx = this._getRootTarget();
        if ((0, rx.Nb)(Hx)) throw new TypeError(xx);
        return Hx
      }
      constructor(xx) {
        if (super(), this.state = "pending", this.defaultTrackGroup = new Ax, this.tracks = [], this._onFinalize = null, this._unfinalizedTargets = new Set, this._rootWriterPromise = null, this._startPromise = null, this._cancelPromise = null, this._finalizePromise = null, this._mutex = new rx.d, this._metadataTags = {}, this._rootTarget = null, this._rootTargetPromise = null, this._firstMediaStreamTimestamp = null, !xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (!(xx.format instanceof hx.k)) throw new TypeError("options.format must be an OutputFormat.");
        if (!(xx.target instanceof Jx.i || xx.target instanceof Jx.h)) throw new TypeError("options.target must be a Target or a PathedTarget.");
        if (xx.target instanceof Jx.i && this._rememberTarget(xx.target), void 0 !== xx.initTarget && !(xx.initTarget instanceof Jx.i) && "function" !== typeof xx.initTarget) throw new Error("options.initTarget, when provided, must be a Target or a function that returns or resolves to a Target.");
        if (void 0 !== xx.onFinalize && "function" !== typeof xx.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        this.format = xx.format, this.Hi = xx.target, this._onFinalize = xx.onFinalize ?? null, this._initTarget = xx.initTarget ?? null, this._initTarget instanceof Jx.i && this._rememberTarget(this._initTarget), this._muxer = xx.format._createMuxer(this)
      }
      _getTargetValidated(xx) {
        (0, rx.I)(this.Hi instanceof Jx.h);
        const Hx = this.Hi.getTarget(xx),
          Ox = xx => {
            if (!(xx instanceof Jx.i)) throw new TypeError("getTarget must return a Target.");
            return xx
          };
        return (0, rx.Nb)(Hx) ? Hx.then(Ox) : Ox(Hx)
      }
      async _getTarget(xx) {
        (0, rx.I)(this.Hi instanceof Jx.h);
        const Hx = await this._getTargetValidated(xx);
        return this._emit("target", {
          target: Hx,
          request: xx,
          isRoot: xx.isRoot
        }), "canceled" === this.state ? await Hx._close() : this._rememberTarget(Hx), Hx
      }
      _rememberTarget(xx) {
        this._unfinalizedTargets.add(xx), xx.on("finalized", (() => this._unfinalizedTargets.delete(xx)), {
          once: !0
        })
      }
      async _getInitTarget() {
        if ((0, rx.I)(null !== this._initTarget), this._initTarget instanceof Jx.i) return this._initTarget;
        const xx = await this._initTarget();
        return "canceled" === this.state ? await xx._close() : this._rememberTarget(xx), xx
      }
      _hasInitTarget() {
        return null !== this._initTarget
      }
      _getRootTarget() {
        if (this._rootTarget) return this._rootTarget;
        if (this._rootTargetPromise) return this._rootTargetPromise;
        if (this.Hi instanceof Jx.i) return this._emit("target", {
          target: this.Hi,
          request: null,
          isRoot: !0
        }), this._rootTarget = this.Hi, this.Hi;
        const xx = {
            path: this.Hi.rootPath,
            isRoot: !0,
            mimeType: this.format.mimeType
          },
          Hx = this._getTargetValidated(xx),
          Ox = Hx => ("canceled" === this.state ? Hx._close() : this._rememberTarget(Hx), this._emit("target", {
            target: Hx,
            request: xx,
            isRoot: !0
          }), this._rootTarget = Hx, Hx);
        return (0, rx.Nb)(Hx) ? this._rootTargetPromise = Hx.then(Ox) : Ox(Hx)
      }
      _getRootWriter(xx) {
        return this._rootWriterPromise ??= (async () => {
          const Hx = await this._getRootTarget(),
            Ox = new tx.c(Hx, "boolean" === typeof xx ? xx : xx(Hx));
          return Ox.start(), Ox
        })()
      }
      addVideoTrack(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(xx instanceof cx.q)) throw new TypeError("source must be a VideoSource.");
        if (fx(Hx), void 0 !== Hx.rotation && ![0, 90, 180, 270].includes(Hx.rotation)) throw new TypeError(`Invalid video rotation: ${Hx.rotation}. Has to be 0, 90, 180 or 270.`);
        if (void 0 !== Hx.flip && "boolean" !== typeof Hx.flip) throw new TypeError("metadata.flip, when provided, must be a boolean.");
        if (void 0 !== Hx.transformationMatrix && (!Array.isArray(Hx.transformationMatrix) || 9 !== Hx.transformationMatrix.length || !Hx.transformationMatrix.every((xx => Number.isFinite(xx))))) throw new TypeError("metadata.transformationMatrix, when provided, must be an array of 9 finite numbers.");
        if (void 0 !== Hx.frameRate && (!Number.isFinite(Hx.frameRate) || Hx.frameRate <= 0)) throw new TypeError(`Invalid video frame rate: ${Hx.frameRate}. Must be a positive number.`);
        if (void 0 !== Hx.hasOnlyKeyPackets && "boolean" !== typeof Hx.hasOnlyKeyPackets) throw new TypeError("metadata.hasOnlyKeyPackets, when provided, must be a boolean.");
        if (void 0 !== Hx.canBeTransparent && "boolean" !== typeof Hx.canBeTransparent) throw new TypeError("metadata.canBeTransparent, when provided, must be a boolean.");
        if (void 0 !== Hx.decoderConfig && (0, ox.W)({
            decoderConfig: Hx.decoderConfig
          }, xx._codec), void 0 !== Hx.primingPacket) {
          if (!(Hx.primingPacket instanceof Dx.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Hx.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Ox = {
          ...Hx
        };
        return Ox.group ??= this.defaultTrackGroup, this._addTrack(new Ix(this.tracks.length + 1, this, xx, Ox))
      }
      addAudioTrack(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(xx instanceof cx.e)) throw new TypeError("source must be an AudioSource.");
        if (fx(Hx), void 0 !== Hx.decoderConfig && (0, ox.T)({
            decoderConfig: Hx.decoderConfig
          }, xx._codec), void 0 !== Hx.primingPacket) {
          if (!(Hx.primingPacket instanceof Dx.c)) throw new TypeError("metadata.primingPacket, when provided, must be an EncodedPacket.");
          if (void 0 === Hx.decoderConfig) throw new TypeError("metadata.primingPacket can only be provided alongside metadata.decoderConfig.")
        }
        const Ox = {
          ...Hx
        };
        return Ox.group ??= this.defaultTrackGroup, this._addTrack(new jx(this.tracks.length + 1, this, xx, Ox))
      }
      addSubtitleTrack(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(xx instanceof cx.o)) throw new TypeError("source must be a SubtitleSource.");
        fx(Hx);
        const Ox = {
          ...Hx
        };
        return Ox.group ??= this.defaultTrackGroup, this._addTrack(new Nx(this.tracks.length + 1, this, xx, Ox))
      }
      setMetadataTags(xx) {
        if ((0, Kx.l)(xx), "pending" !== this.state) throw new Error("Cannot set metadata tags after output has been started or canceled.");
        this._metadataTags = xx
      }
      _addTrack(xx) {
        if ("pending" !== this.state) throw new Error("Cannot add track after output has been started or canceled.");
        if (xx.source._connectedTrack) throw new Error("Source is already used for a track.");
        const Hx = this.format.getSupportedTrackCounts(),
          Ox = this.tracks.reduce(((Hx, Ox) => Hx + (Ox.type === xx.type ? 1 : 0)), 0),
          rx = Hx[xx.type].max;
        if (Ox === rx) throw new Error(0 === rx ? `${this.format._name} does not support ${xx.type} tracks.` : `${this.format._name} does not support more than ${rx} ${xx.type} track` + (1 === rx ? "" : "s") + ".");
        const Kx = Hx.total.max;
        if (this.tracks.length === Kx) throw new Error(`${this.format._name} does not support more than ${Kx} tracks` + (1 === Kx ? "" : "s") + " in total.");
        if (xx.isVideoTrack()) {
          const Hx = this.format.getSupportedVideoCodecs();
          if (0 === Hx.length) throw new Error(`${this.format._name} does not support video tracks.` + this.format._codecUnsupportedHint(xx.source._codec));
          if (!Hx.includes(xx.source._codec)) throw new Error(`Codec '${xx.source._codec}' cannot be contained within ${this.format._name}. Supported video codecs are: ${Hx.map((xx=>`'${xx}'`)).join(", ")}.` + this.format._codecUnsupportedHint(xx.source._codec))
        } else if (xx.isAudioTrack()) {
          const Hx = this.format.getSupportedAudioCodecs();
          if (0 === Hx.length) throw new Error(`${this.format._name} does not support audio tracks.` + this.format._codecUnsupportedHint(xx.source._codec));
          if (!Hx.includes(xx.source._codec)) throw new Error(`Codec '${xx.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Hx.map((xx=>`'${xx}'`)).join(", ")}.` + this.format._codecUnsupportedHint(xx.source._codec))
        } else if (xx.isSubtitleTrack()) {
          const Hx = this.format.getSupportedSubtitleCodecs();
          if (0 === Hx.length) throw new Error(`${this.format._name} does not support subtitle tracks.` + this.format._codecUnsupportedHint(xx.source._codec));
          if (!Hx.includes(xx.source._codec)) throw new Error(`Codec '${xx.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Hx.map((xx=>`'${xx}'`)).join(", ")}.` + this.format._codecUnsupportedHint(xx.source._codec))
        }
        return this.tracks.push(xx), xx.source._connectedTrack = xx, xx
      }
      hasEnoughTracks() {
        const xx = this.format.getSupportedTrackCounts();
        for (const Ox of ix) {
          if (this.tracks.reduce(((xx, Hx) => xx + (Hx.type === Ox ? 1 : 0)), 0) < xx[Ox].min) return !1
        }
        const Hx = xx.total.min;
        return !(this.tracks.length < Hx)
      }
      async start() {
        const xx = this.format.getSupportedTrackCounts();
        for (const Ox of ix) {
          const Hx = this.tracks.reduce(((xx, Hx) => xx + (Hx.type === Ox ? 1 : 0)), 0),
            rx = xx[Ox].min;
          if (Hx < rx) throw new Error(rx === xx[Ox].max ? `${this.format._name} requires exactly ${rx} ${Ox} track${1===rx?"":"s"}.` : `${this.format._name} requires at least ${rx} ${Ox} track${1===rx?"":"s"}.`)
        }
        const Hx = xx.total.min;
        if (this.tracks.length < Hx) throw new Error(Hx === xx.total.max ? `${this.format._name} requires exactly ${Hx} track` + (1 === Hx ? "" : "s") + "." : `${this.format._name} requires at least ${Hx} track` + (1 === Hx ? "" : "s") + ".");
        if ("canceled" === this.state) throw new Error("Output has been canceled.");
        return this._startPromise ? (Sx.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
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
        })() : void("finalized" === this.state && Sx.d._warn("Output has already been finalized."))
      }
      async finalize() {
        if ("pending" === this.state) throw new Error("Cannot finalize before starting.");
        if ("canceled" === this.state) throw new Error("Cannot finalize after canceling.");
        return this._finalizePromise ? (Sx.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
          this.state = "finalizing";
          const xx = await this._mutex.acquire();
          try {
            const xx = this.tracks.map((xx => xx.source._flushOrWaitForOngoingClose(!1)));
            if (await Promise.all(xx), await this._muxer.finalize(), this._rootWriterPromise) {
              const xx = await this._rootWriterPromise;
              xx.finalized || (await xx.flush(), await xx.finalize())
            }
            this._onFinalize && await this._onFinalize(), this.state = "finalized"
          } catch (Hx) {
            throw this.state = "canceled", Hx
          } finally {
            await Promise.all([...this._unfinalizedTargets].map((xx => xx._close().catch((() => {}))))), this._unfinalizedTargets.clear(), xx()
          }
        })()
      }
    }
  },
  42329: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      f: () => Kx
    });
    var rx = Ox(42266);
    const Kx = new Uint8Array(0);
    class hx {
      constructor(xx, Hx, Ox, rx) {
        let hx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
          cx = arguments.length > 5 ? arguments[5] : void 0,
          Jx = arguments.length > 6 ? arguments[6] : void 0;
        if (this.data = xx, this.type = Hx, this.timestamp = Ox, this.duration = rx, this.sequenceNumber = hx, xx === Kx && void 0 === cx) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
        if (void 0 === cx && (cx = xx.byteLength), !(xx instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
        if ("key" !== Hx && "delta" !== Hx) throw new TypeError('type must be either "key" or "delta".');
        if (!Number.isFinite(Ox)) throw new TypeError("timestamp must be a number.");
        if (!Number.isFinite(rx) || rx < 0) throw new TypeError("duration must be a non-negative number.");
        if (!Number.isFinite(hx)) throw new TypeError("sequenceNumber must be a number.");
        if (!Number.isInteger(cx) || cx < 0) throw new TypeError("byteLength must be a non-negative integer.");
        if (void 0 !== Jx && ("object" !== typeof Jx || !Jx)) throw new TypeError("sideData, when provided, must be an object.");
        if (void 0 !== Jx?.alpha && !(Jx.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
        if (void 0 !== Jx?.alphaByteLength && (!Number.isInteger(Jx.alphaByteLength) || Jx.alphaByteLength < 0)) throw new TypeError("sideData.alphaByteLength, when provided, must be a non-negative integer.");
        this.byteLength = cx, this.sideData = Jx ?? {}, this.sideData.alpha && void 0 === this.sideData.alphaByteLength && (this.sideData.alphaByteLength = this.sideData.alpha.byteLength)
      }
      get isMetadataOnly() {
        return this.data === Kx
      }
      get microsecondTimestamp() {
        return Math.trunc(rx.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(rx.s * this.duration)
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
      static fromEncodedChunk(xx, Hx) {
        if (!(xx instanceof EncodedVideoChunk || xx instanceof EncodedAudioChunk)) throw new TypeError("chunk must be an EncodedVideoChunk or EncodedAudioChunk.");
        const Ox = new Uint8Array(xx.byteLength);
        return xx.copyTo(Ox), new hx(Ox, xx.type, xx.timestamp / 1e6, (xx.duration ?? 0) / 1e6, void 0, void 0, Hx)
      }
      clone(xx) {
        if (void 0 !== xx && ("object" !== typeof xx || null === xx)) throw new TypeError("options, when provided, must be an object.");
        if (void 0 !== xx?.data && !(xx.data instanceof Uint8Array)) throw new TypeError("options.data, when provided, must be a Uint8Array.");
        if (void 0 !== xx?.type && "key" !== xx.type && "delta" !== xx.type) throw new TypeError('options.type, when provided, must be either "key" or "delta".');
        if (void 0 !== xx?.timestamp && !Number.isFinite(xx.timestamp)) throw new TypeError("options.timestamp, when provided, must be a number.");
        if (void 0 !== xx?.duration && !Number.isFinite(xx.duration)) throw new TypeError("options.duration, when provided, must be a number.");
        if (void 0 !== xx?.sequenceNumber && !Number.isFinite(xx.sequenceNumber)) throw new TypeError("options.sequenceNumber, when provided, must be a number.");
        if (void 0 !== xx?.sideData && ("object" !== typeof xx.sideData || null === xx.sideData)) throw new TypeError("options.sideData, when provided, must be an object.");
        return new hx(xx?.data ?? this.data, xx?.type ?? this.type, xx?.timestamp ?? this.timestamp, xx?.duration ?? this.duration, xx?.sequenceNumber ?? this.sequenceNumber, this.byteLength, xx?.sideData ?? this.sideData)
      }
    }
  },
  42343: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Qx,
      c: () => Xx,
      e: () => Rx,
      h: () => px,
      k: () => Px
    });
    var rx = Ox(42266),
      Kx = Ox(42296),
      hx = function(xx, Hx, Ox) {
        if (null !== Hx && void 0 !== Hx) {
          if ("object" !== typeof Hx && "function" !== typeof Hx) throw new TypeError("Object expected.");
          var rx, Kx;
          if (Ox) {
            if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
            rx = Hx[Symbol.asyncDispose]
          }
          if (void 0 === rx) {
            if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
            rx = Hx[Symbol.dispose], Ox && (Kx = rx)
          }
          if ("function" !== typeof rx) throw new TypeError("Object not disposable.");
          Kx && (rx = function() {
            try {
              Kx.call(this)
            } catch (xx) {
              return Promise.reject(xx)
            }
          }), xx.stack.push({
            value: Hx,
            dispose: rx,
            async: Ox
          })
        } else Ox && xx.stack.push({
          async: !0
        });
        return Hx
      },
      cx = function(xx) {
        return function(Hx) {
          function Ox(Ox) {
            Hx.error = Hx.hasError ? new xx(Ox, Hx.error, "An error was suppressed during disposal.") : Ox, Hx.hasError = !0
          }
          var rx, Kx = 0;
          return function xx() {
            for (; rx = Hx.stack.pop();) try {
              if (!rx.async && 1 === Kx) return Kx = 0, Hx.stack.push(rx), Promise.resolve().then(xx);
              if (rx.dispose) {
                var hx = rx.dispose.call(rx.value);
                if (rx.async) return Kx |= 2, Promise.resolve(hx).then(xx, (function(Hx) {
                  return Ox(Hx), xx()
                }))
              } else Kx |= 1
            } catch (cx) {
              Ox(cx)
            }
            if (1 === Kx) return Hx.hasError ? Promise.reject(Hx.error) : Promise.resolve();
            if (Hx.hasError) throw Hx.error
          }()
        }
      }("function" === typeof SuppressedError ? SuppressedError : function(xx, Hx, Ox) {
        var rx = new Error(Ox);
        return rx.name = "SuppressedError", rx.error = xx, rx.suppressed = Hx, rx
      });
    (0, rx.ic)();
    let Jx = -1 / 0,
      tx = -1 / 0,
      Sx = null;
    "undefined" !== typeof FinalizationRegistry && (Sx = new FinalizationRegistry((xx => {
      const Hx = performance.now();
      "video" === xx.type ? (Hx - Jx >= 1e3 && (Kx.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Jx = Hx), "undefined" !== typeof VideoFrame && xx.data instanceof VideoFrame && xx.data.close()) : (Hx - tx >= 1e3 && (Kx.d._error("An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them."), tx = Hx), "undefined" !== typeof AudioData && xx.data instanceof AudioData && xx.data.close())
    })));
    class Dx {
      constructor() {
        this._referenceCount = 0, this._lastAllocationBuffer = null
      }
    }
    const ox = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
      ix = new Set(ox);
    class Xx {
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
        return Math.trunc(rx.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(rx.s * this.duration)
      }
      get hasAlpha() {
        return this.format && this.format.includes("A")
      }
      constructor(xx, Hx) {
        if (this._closed = !1, xx instanceof ArrayBuffer || "undefined" !== typeof SharedArrayBuffer && xx instanceof SharedArrayBuffer || ArrayBuffer.isView(xx)) {
          if (!Hx || "object" !== typeof Hx) throw new TypeError("init must be an object.");
          if (void 0 === Hx.format || !ix.has(Hx.format)) throw new TypeError("init.format must be one of: " + ox.join(", "));
          if (!Number.isInteger(Hx.codedWidth) || Hx.codedWidth <= 0) throw new TypeError("init.codedWidth must be a positive integer.");
          if (!Number.isInteger(Hx.codedHeight) || Hx.codedHeight <= 0) throw new TypeError("init.codedHeight must be a positive integer.");
          if (void 0 !== Hx.rotation && ![0, 90, 180, 270].includes(Hx.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Hx.flip && "boolean" !== typeof Hx.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Hx.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Hx.duration && (!Number.isFinite(Hx.duration) || Hx.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Hx.layout) {
            if (!Array.isArray(Hx.layout)) throw new TypeError("init.layout, when provided, must be an array.");
            for (const xx of Hx.layout) {
              if (!xx || "object" !== typeof xx || Array.isArray(xx)) throw new TypeError("Each entry in init.layout must be an object.");
              if (!Number.isInteger(xx.offset) || xx.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
              if (!Number.isInteger(xx.stride) || xx.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
            }
          }
          if (void 0 !== Hx.visibleRect && (0, rx.td)(Hx.visibleRect, "init.visibleRect"), void 0 !== Hx.displayWidth && (!Number.isInteger(Hx.displayWidth) || Hx.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
          if (void 0 !== Hx.displayHeight && (!Number.isInteger(Hx.displayHeight) || Hx.displayHeight <= 0)) throw new TypeError("init.displayHeight, when provided, must be a positive integer.");
          if (void 0 !== Hx.displayWidth !== (void 0 !== Hx.displayHeight)) throw new TypeError("init.displayWidth and init.displayHeight must be either both provided or both omitted.");
          this.format = Hx.format, this.rotation = Hx.rotation ?? 0, this.flip = Hx.flip ?? !1, this.timestamp = Hx.timestamp, this.duration = Hx.duration ?? 0;
          const Ox = Hx.layout ?? Wx(Hx.format, Hx.codedWidth, Hx.codedHeight);
          let Kx = Hx.colorSpace ?? null;
          null === Kx && (Kx = "RGBA" === this.format || "RGBX" === this.format || "BGRA" === this.format || "BGRX" === this.format ? {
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
            left: Hx.visibleRect?.left ?? 0,
            top: Hx.visibleRect?.top ?? 0,
            width: Hx.visibleRect?.width ?? Hx.codedWidth,
            height: Hx.visibleRect?.height ?? Hx.codedHeight
          }, void 0 !== Hx.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Hx.displayWidth : Hx.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Hx.displayHeight : Hx.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squarePixelHeight = this.visibleRect.height), this._data = Hx._doNotCopy ? (0, rx.md)(xx) : (0, rx.md)(xx).slice(), this._layout = Ox, this.colorSpace = new fx(Kx)
        } else if ("undefined" !== typeof VideoFrame && xx instanceof VideoFrame) {
          if (void 0 !== Hx?.rotation && ![0, 90, 180, 270].includes(Hx.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Hx?.flip && "boolean" !== typeof Hx.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (void 0 !== Hx?.timestamp && !Number.isFinite(Hx?.timestamp)) throw new TypeError("init.timestamp, when provided, must be a number.");
          if (void 0 !== Hx?.duration && (!Number.isFinite(Hx.duration) || Hx.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          void 0 !== Hx?.visibleRect && (0, rx.td)(Hx.visibleRect, "init.visibleRect"), this._data = xx, this._layout = null, this.format = xx.format, this.visibleRect = {
            left: xx.visibleRect?.x ?? 0,
            top: xx.visibleRect?.y ?? 0,
            width: xx.visibleRect?.width ?? xx.codedWidth,
            height: xx.visibleRect?.height ?? xx.codedHeight
          }, this.rotation = Hx?.rotation ?? 0, this.flip = Hx?.flip ?? !1, this.squarePixelWidth = xx.displayWidth, this.squarePixelHeight = xx.displayHeight, this.timestamp = Hx?.timestamp ?? xx.timestamp / 1e6, this.duration = Hx?.duration ?? (xx.duration ?? 0) / 1e6, this.colorSpace = new fx(xx.colorSpace)
        } else if ("undefined" !== typeof HTMLImageElement && xx instanceof HTMLImageElement || "undefined" !== typeof SVGImageElement && xx instanceof SVGImageElement || "undefined" !== typeof ImageBitmap && xx instanceof ImageBitmap || "undefined" !== typeof HTMLVideoElement && xx instanceof HTMLVideoElement || "undefined" !== typeof HTMLCanvasElement && xx instanceof HTMLCanvasElement || "undefined" !== typeof OffscreenCanvas && xx instanceof OffscreenCanvas) {
          if (!Hx || "object" !== typeof Hx) throw new TypeError("init must be an object.");
          if (void 0 !== Hx.rotation && ![0, 90, 180, 270].includes(Hx.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Hx.flip && "boolean" !== typeof Hx.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Hx.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Hx.duration && (!Number.isFinite(Hx.duration) || Hx.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (void 0 !== Hx.visibleRect && (0, rx.td)(Hx.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new Xx(new VideoFrame(xx, {
            timestamp: Math.trunc(Hx.timestamp * rx.s),
            duration: Math.trunc((Hx.duration ?? 0) * rx.s) || void 0,
            visibleRect: Hx.visibleRect && {
              x: Hx.visibleRect.left,
              y: Hx.visibleRect.top,
              width: Hx.visibleRect.width,
              height: Hx.visibleRect.height
            }
          }), Hx);
          let Ox = 0,
            Kx = 0;
          if ("naturalWidth" in xx ? (Ox = xx.naturalWidth, Kx = xx.naturalHeight) : "videoWidth" in xx ? (Ox = xx.videoWidth, Kx = xx.videoHeight) : "width" in xx && (Ox = Number(xx.width), Kx = Number(xx.height)), !Ox || !Kx) throw new TypeError("Could not determine dimensions.");
          const hx = Hx.visibleRect ?? {
              left: 0,
              top: 0,
              width: Ox,
              height: Kx
            },
            cx = new OffscreenCanvas(hx.width, hx.height),
            Jx = cx.getContext("2d", {
              alpha: (0, rx.xb)(),
              willReadFrequently: !0
            });
          if (!Jx) throw new Error("OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.");
          Jx.drawImage(xx, -hx.left, -hx.top), this._data = cx, this._layout = null, this.format = "RGBX", this.visibleRect = {
            left: 0,
            top: 0,
            width: hx.width,
            height: hx.height
          }, this.squarePixelWidth = hx.width, this.squarePixelHeight = hx.height, this.rotation = Hx.rotation ?? 0, this.flip = Hx.flip ?? !1, this.timestamp = Hx.timestamp, this.duration = Hx.duration ?? 0, this.colorSpace = new fx({
            matrix: "rgb",
            primaries: "bt709",
            transfer: "iec61966-2-1",
            fullRange: !0
          })
        } else {
          if (!(xx instanceof Dx)) throw new TypeError("Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.");
          if (!Hx || "object" !== typeof Hx) throw new TypeError("init must be an object.");
          if (void 0 !== Hx.rotation && ![0, 90, 180, 270].includes(Hx.rotation)) throw new TypeError("init.rotation, when provided, must be 0, 90, 180, or 270.");
          if (void 0 !== Hx.flip && "boolean" !== typeof Hx.flip) throw new TypeError("init.flip, when provided, must be a boolean.");
          if (!Number.isFinite(Hx.timestamp)) throw new TypeError("init.timestamp must be a number.");
          if (void 0 !== Hx.duration && (!Number.isFinite(Hx.duration) || Hx.duration < 0)) throw new TypeError("init.duration, when provided, must be a non-negative number.");
          if (this._data = xx, xx._referenceCount++, this.format = xx.getFormat(), null !== this.format && !ox.includes(this.format)) throw new TypeError("getFormat() must return a VideoSamplePixelFormat or null.");
          if (this.visibleRect = {
              left: 0,
              top: 0,
              width: xx.getCodedWidth(),
              height: xx.getCodedHeight()
            }, !Number.isInteger(this.visibleRect.width) || this.visibleRect.width <= 0) throw new TypeError("getCodedWidth() must return a positive integer.");
          if (!Number.isInteger(this.visibleRect.height) || this.visibleRect.height <= 0) throw new TypeError("getCodedHeight() must return a positive integer.");
          if (this.squarePixelWidth = xx.getSquarePixelWidth(), !Number.isInteger(this.squarePixelWidth) || this.squarePixelWidth <= 0) throw new TypeError("getSquarePixelWidth() must return a positive integer.");
          if (this.squarePixelHeight = xx.getSquarePixelHeight(), !Number.isInteger(this.squarePixelHeight) || this.squarePixelHeight <= 0) throw new TypeError("getSquarePixelHeight() must return a positive integer.");
          this.rotation = Hx.rotation ?? 0, this.flip = Hx.flip ?? !1, this.timestamp = Hx.timestamp, this.duration = Hx.duration ?? 0, this.colorSpace = xx.getColorSpace()
        }
        this.encodeOptions = Hx?.encodeOptions ?? {}, this.pixelAspectRatio = (0, rx.Yc)({
          num: this.squarePixelWidth * this.codedHeight,
          den: this.squarePixelHeight * this.codedWidth
        }), Sx?.register(this, {
          type: "video",
          data: this._data
        }, this)
      }
      clone() {
        if (this._closed) throw new Error("VideoSample is closed.");
        return (0, rx.I)(null !== this._data), this._data instanceof Dx ? new Xx(this._data, {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : Tx(this._data) ? new Xx(this._data.clone(), {
          timestamp: this.timestamp,
          duration: this.duration,
          rotation: this.rotation,
          flip: this.flip,
          encodeOptions: this.encodeOptions
        }) : this._data instanceof Uint8Array ? ((0, rx.I)(this._layout), new Xx(this._data, {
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
        })) : new Xx(this._data, {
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
        this._closed || (Sx?.unregister(this), this._data instanceof Dx ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : Tx(this._data) ? this._data.close() : this._data = null, this._closed = !0)
      }
      allocationSize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (zx(xx), this._closed) throw new Error("VideoSample is closed.");
        if (null == (xx.format ?? this.format)) throw new Error("Cannot get allocation size when format is null.");
        if (Tx(this._data)) return this._data.allocationSize(xx);
        return Fx(this, xx).allocationSize
      }
      async copyTo(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!(0, rx.pb)(xx)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (zx(Hx), this._closed) throw new Error("VideoSample is closed.");
        if (null == (Hx.format ?? this.format)) throw new Error("Cannot copy video sample data when format is null.");
        if ((0, rx.I)(null !== this._data), Tx(this._data)) return this._data.copyTo(xx, Hx);
        if (Hx.format && !["RGBA", "RGBX", "BGRA", "BGRX"].includes(this.format) && ["RGBA", "RGBX", "BGRA", "BGRX"].includes(Hx.format)) {
          if (!(this._data instanceof Dx)) {
            if ("undefined" === typeof VideoFrame) throw new Error("For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.");
            const Ox = this.toVideoFrame(),
              rx = await Ox.copyTo(xx, Hx);
            return Ox.close(), rx
          } {
            const Ox = {
              stack: [],
              error: void 0,
              hasError: !1
            };
            try {
              const rx = hx(Ox, await this._data.toRgbSample({
                timestamp: this.timestamp,
                duration: this.duration,
                rotation: this.rotation,
                flip: this.flip
              }, Hx.colorSpace ?? "srgb"), !1);
              if (!(rx instanceof Xx)) throw new TypeError("toRgbSample() must return a VideoSample.");
              if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(rx.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${rx.format}' instead.`);
              return await rx.copyTo(xx, Hx)
            } catch (ix) {
              Ox.error = ix, Ox.hasError = !0
            } finally {
              cx(Ox)
            }
          }
        }
        const Ox = Fx(this, Hx);
        (0, rx.I)(this.format);
        const Kx = (0, rx.md)(xx);
        if (Kx.byteLength < Ox.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Ox.allocationSize}, Available: ${Kx.byteLength}`);
        const Jx = Yx(this.format);
        let tx;
        if (this._data instanceof Dx) {
          let xx = this._data.getDataPlanes();
          if ((0, rx.Nb)(xx) && (xx = await xx), !Array.isArray(xx) || xx.some((xx => !(xx.data instanceof Uint8Array) || !Number.isInteger(xx.stride) || xx.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.');
          tx = xx
        } else if (this._data instanceof Uint8Array)(0, rx.I)(this._layout), (0, rx.I)(this._layout.length === Jx.length), tx = this._layout.map(((xx, Hx) => {
          const Ox = Math.ceil(this.codedHeight / Jx[Hx].heightDivisor);
          return {
            data: this._data.subarray(xx.offset, xx.offset + xx.stride * Ox),
            stride: xx.stride
          }
        }));
        else {
          const xx = this._data.getContext("2d");
          (0, rx.I)(xx);
          const Hx = xx.getImageData(0, 0, this.codedWidth, this.codedHeight);
          tx = [{
            data: (0, rx.md)(Hx.data),
            stride: 4 * this.codedWidth
          }]
        }
        const Sx = [],
          ox = Jx.length;
        for (let rx = 0; rx < ox; rx++) {
          const xx = Ox.computedLayouts[rx],
            Hx = tx[rx].stride,
            hx = tx[rx].data;
          let cx = xx.sourceTop * Hx;
          cx += xx.sourceLeftBytes;
          let Jx = xx.destinationOffset;
          const Dx = xx.sourceWidthBytes,
            ox = {
              offset: Jx,
              stride: xx.destinationStride
            };
          for (let Ox = 0; Ox < xx.sourceHeight; Ox++) {
            if (cx + Dx > hx.byteLength) throw new Error("Source buffer OOB read.");
            if (Jx + Dx > Kx.byteLength) throw new Error("Destination buffer OOB write.");
            const Ox = hx.subarray(cx, cx + Dx);
            Kx.set(Ox, Jx), cx += Hx, Jx += xx.destinationStride
          }
          Sx.push(ox)
        }
        if (void 0 !== Hx.format) {
          const xx = this.format.startsWith("RGB") !== Hx.format.startsWith("RGB"),
            rx = this.format.includes("X") && Hx.format.includes("A");
          if (xx || rx)
            for (let Hx = 0; Hx < Ox.allocationSize; Hx += 4) {
              if (xx) {
                const xx = Kx[Hx],
                  Ox = Kx[Hx + 2];
                Kx[Hx] = Ox, Kx[Hx + 2] = xx
              }
              rx && (Kx[Hx + 3] = 255)
            }
        }
        return Sx
      }
      toVideoFrame() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, rx.I)(null !== this._data), this._data instanceof Dx) {
          if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
          const xx = this._data.getDataPlanes();
          if ((0, rx.Nb)(xx)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
          const Hx = xx.reduce(((xx, Hx) => xx + Hx.data.byteLength), 0),
            Ox = new Uint8Array(Hx);
          let Kx = 0;
          const hx = [];
          for (const rx of xx) Ox.set(rx.data, Kx), hx.push(Kx), Kx += rx.data.byteLength;
          return new VideoFrame(Ox, {
            format: this.format,
            layout: xx.map(((xx, Hx) => ({
              offset: hx[Hx],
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
        return Tx(this._data) ? new VideoFrame(this._data, {
          timestamp: this.microsecondTimestamp,
          duration: this.microsecondDuration || void 0
        }) : this._data instanceof Uint8Array ? ((0, rx.I)(this._layout), new VideoFrame(this._data, {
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
      draw(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
        let Sx = 0,
          Dx = 0,
          ox = this.displayWidth,
          ix = this.displayHeight,
          Xx = 0,
          Ix = 0,
          jx = this.displayWidth,
          Nx = this.displayHeight;
        if (void 0 !== hx ? (Sx = Hx, Dx = Ox, ox = rx, ix = Kx, Xx = hx, Ix = cx, void 0 !== Jx ? (jx = Jx, Nx = tx) : (jx = ox, Nx = ix)) : (Xx = Hx, Ix = Ox, void 0 !== rx && (jx = rx, Nx = Kx)), !("undefined" !== typeof CanvasRenderingContext2D && xx instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && xx instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Number.isFinite(Sx)) throw new TypeError("sx must be a number.");
        if (!Number.isFinite(Dx)) throw new TypeError("sy must be a number.");
        if (!Number.isFinite(ox) || ox < 0) throw new TypeError("sWidth must be a non-negative number.");
        if (!Number.isFinite(ix) || ix < 0) throw new TypeError("sHeight must be a non-negative number.");
        if (!Number.isFinite(Xx)) throw new TypeError("dx must be a number.");
        if (!Number.isFinite(Ix)) throw new TypeError("dy must be a number.");
        if (!Number.isFinite(jx) || jx < 0) throw new TypeError("dWidth must be a non-negative number.");
        if (!Number.isFinite(Nx) || Nx < 0) throw new TypeError("dHeight must be a non-negative number.");
        if (this._closed) throw new Error("VideoSample is closed.");
        ({
          sx: Sx,
          sy: Dx,
          sWidth: ox,
          sHeight: ix
        } = this._unmapSourceRegion(Sx, Dx, ox, ix, this.rotation, this.flip));
        const Ax = this.toCanvasImageSource();
        xx.save();
        const fx = Xx + jx / 2,
          Tx = Ix + Nx / 2;
        xx.translate(fx, Tx), this.flip && xx.scale(-1, 1), xx.rotate(this.rotation * Math.PI / 180);
        const ax = this.rotation % 180 === 0 ? 1 : jx / Nx;
        xx.scale(1 / ax, ax), xx.drawImage(Ax, Sx, Dx, ox, ix, -jx / 2, -Nx / 2, jx, Nx), xx.restore()
      }
      drawWithFit(xx, Hx) {
        if (!("undefined" !== typeof CanvasRenderingContext2D && xx instanceof CanvasRenderingContext2D || "undefined" !== typeof OffscreenCanvasRenderingContext2D && xx instanceof OffscreenCanvasRenderingContext2D)) throw new TypeError("context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.");
        if (!Hx || "object" !== typeof Hx) throw new TypeError("options must be an object.");
        if (!["fill", "contain", "cover"].includes(Hx.fit)) throw new TypeError("options.fit must be 'fill', 'contain', or 'cover'.");
        if (void 0 !== Hx.rotation && ![0, 90, 180, 270].includes(Hx.rotation)) throw new TypeError("options.rotation, when provided, must be 0, 90, 180, or 270.");
        if (void 0 !== Hx.flip && "boolean" !== typeof Hx.flip) throw new TypeError("options.flip, when provided, must be a boolean.");
        void 0 !== Hx.crop && Px(Hx.crop, "options.");
        const Ox = xx.canvas.width,
          rx = xx.canvas.height,
          Kx = Hx.rotation ?? this.rotation,
          hx = Hx.flip ?? this.flip,
          [cx, Jx] = Kx % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let tx, Sx, Dx, ox, ix = Hx.crop;
        ix && (ix = ax(ix, cx, Jx));
        const {
          sx: Xx,
          sy: Ix,
          sWidth: jx,
          sHeight: Nx
        } = this._unmapSourceRegion(Hx.crop?.left ?? 0, Hx.crop?.top ?? 0, Hx.crop?.width ?? cx, Hx.crop?.height ?? Jx, Kx, hx);
        if ("fill" === Hx.fit) tx = 0, Sx = 0, Dx = Ox, ox = rx;
        else {
          const [xx, Kx] = Hx.crop ? [Hx.crop.width, Hx.crop.height] : [cx, Jx], hx = "contain" === Hx.fit ? Math.min(Ox / xx, rx / Kx) : Math.max(Ox / xx, rx / Kx);
          Dx = xx * hx, ox = Kx * hx, tx = (Ox - Dx) / 2, Sx = (rx - ox) / 2
        }
        xx.save();
        const Ax = Kx % 180 === 0 ? 1 : Dx / ox;
        xx.translate(Ox / 2, rx / 2), hx && xx.scale(-1, 1), xx.rotate(Kx * Math.PI / 180), xx.scale(1 / Ax, Ax), xx.translate(-Ox / 2, -rx / 2), xx.drawImage(this.toCanvasImageSource(), Xx, Ix, jx, Nx, tx, Sx, Dx, ox), xx.restore()
      }
      _unmapSourceRegion(xx, Hx, Ox, rx, Kx, hx) {
        if (hx) {
          xx = (Kx % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight) - xx - Ox
        }
        return 90 === Kx ? [xx, Hx, Ox, rx] = [Hx, this.squarePixelHeight - xx - Ox, rx, Ox] : 180 === Kx ? [xx, Hx] = [this.squarePixelWidth - xx - Ox, this.squarePixelHeight - Hx - rx] : 270 === Kx && ([xx, Hx, Ox, rx] = [this.squarePixelWidth - Hx - rx, xx, rx, Ox]), {
          sx: xx,
          sy: Hx,
          sWidth: Ox,
          sHeight: rx
        }
      }
      _drawWithFitAndMipmapping(xx, Hx, Ox) {
        const rx = xx.width,
          Kx = xx.height,
          [hx, cx] = Ox.rotation % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth],
          Jx = Ox.crop ? Ox.crop.width : hx,
          tx = Ox.crop ? Ox.crop.height : cx;
        let Sx = 0;
        2 * rx < Jx && 2 * Kx < tx && (Sx = Math.floor(Math.log2(Math.min(Jx / rx, tx / Kx))));
        const Dx = rx * 2 ** Sx,
          ox = Kx * 2 ** Sx,
          {
            canvas: ix,
            context: Xx,
            isNew: Ix
          } = Sx > 0 ? Ax(Dx, ox) : {
            canvas: xx,
            context: Hx,
            isNew: Ox.targetIsFresh
          };
        Xx.imageSmoothingQuality = "high", Ox.fillBlack ? (Xx.fillStyle = "black", Xx.fillRect(0, 0, Dx, ox)) : Ix || Xx.clearRect(0, 0, Dx, ox), this.drawWithFit(Xx, {
          fit: Ox.fit,
          rotation: Ox.rotation,
          flip: Ox.flip,
          crop: Ox.crop
        }), Xx.globalCompositeOperation = "copy";
        for (let jx = Sx; jx > 1; jx--) {
          const xx = rx * 2 ** jx,
            Hx = Kx * 2 ** jx;
          Xx.drawImage(ix, 0, 0, xx, Hx, 0, 0, xx / 2, Hx / 2)
        }
        Xx.globalCompositeOperation = "source-over", Sx > 0 && (Hx.imageSmoothingQuality = "high", Hx.globalCompositeOperation = "copy", Hx.drawImage(ix, 0, 0, 2 * rx, 2 * Kx, 0, 0, rx, Kx), Hx.globalCompositeOperation = "source-over")
      }
      toCanvasImageSource() {
        if (this._closed) throw new Error("VideoSample is closed.");
        if ((0, rx.I)(null !== this._data), this._data instanceof Dx || this._data instanceof Uint8Array) {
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
        if (void 0 !== xx.crop && Px(xx.crop, "options."), void 0 !== xx.alpha && !["keep", "discard"].includes(xx.alpha)) throw new TypeError("options.alpha, when provided, must be 'keep' or 'discard'.");
        const {
          rotation: Hx,
          flip: Ox
        } = (0, rx.bb)(this.rotation, this.flip, xx.rotate ?? 0, xx.flip ?? !1), [Kx, hx] = Hx % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
        let cx = xx.crop;
        cx && (cx = ax(cx, Kx, hx));
        const Jx = cx ? cx.width : Kx,
          tx = cx ? cx.height : hx,
          Sx = Jx / tx;
        let Dx, ox;
        void 0 !== xx.width && void 0 === xx.height ? (Dx = xx.width, ox = Dx / Sx) : void 0 === xx.width && void 0 !== xx.height ? (ox = xx.height, Dx = ox * Sx) : void 0 !== xx.width && void 0 !== xx.height ? (Dx = xx.width, ox = xx.height) : (Dx = Jx, ox = tx), Dx = (0, rx.Hc)(Dx, xx.roundDimensionsTo ?? 1), ox = (0, rx.Hc)(ox, xx.roundDimensionsTo ?? 1);
        const ix = {
          width: Dx,
          height: ox,
          fit: xx.fit ?? "fill",
          rotation: Hx,
          flip: Ox,
          crop: cx ?? {
            left: 0,
            top: 0,
            width: Kx,
            height: hx
          },
          alpha: xx.alpha ?? "keep"
        };
        for (const Xx of Ix) {
          let xx = Xx(this, ix);
          if ((0, rx.Nb)(xx) && (xx = await xx), null !== xx) return xx
        }
        const {
          canvas: jx,
          context: Nx,
          isNew: fx
        } = Ax(ix.width, ix.height);
        return this._drawWithFitAndMipmapping(jx, Nx, {
          fit: ix.fit,
          rotation: ix.rotation,
          flip: ix.flip,
          crop: ix.crop,
          targetIsFresh: fx,
          fillBlack: "discard" === ix.alpha
        }), new Xx(jx, {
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
    const Ix = [],
      jx = [];
    let Nx = 0;
    const Ax = (xx, Hx) => {
      for (const rx of jx)
        if (rx.canvas.width === xx && rx.canvas.height === Hx) return rx.age = Nx++, {
          canvas: rx.canvas,
          context: rx.context,
          isNew: !1
        };
      let Ox;
      if ("undefined" !== typeof OffscreenCanvas) Ox = new OffscreenCanvas(xx, Hx);
      else {
        if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().");
        Ox = document.createElement("canvas"), Ox.width = xx, Ox.height = Hx
      }
      const Kx = Ox.getContext("2d", {
        alpha: !0,
        willReadFrequently: !1
      });
      if (!Kx) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
      return jx.length >= 3 && jx.splice((0, rx.G)(jx, (xx => xx.age)), 1), jx.push({
        canvas: Ox,
        context: Kx,
        age: Nx++
      }), {
        canvas: Ox,
        context: Kx,
        isNew: !0
      }
    };
    class fx {
      constructor(xx) {
        if (void 0 !== xx) {
          if (!xx || "object" !== typeof xx) throw new TypeError("init.colorSpace, when provided, must be an object.");
          const Hx = Object.keys(rx.f);
          if (null != xx.primaries && !Hx.includes(xx.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Hx.join(", ")}.`);
          const Ox = Object.keys(rx.v);
          if (null != xx.transfer && !Ox.includes(xx.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Ox.join(", ")}.`);
          const Kx = Object.keys(rx.l);
          if (null != xx.matrix && !Kx.includes(xx.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Kx.join(", ")}.`);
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
    const Tx = xx => "undefined" !== typeof VideoFrame && xx instanceof VideoFrame,
      ax = (xx, Hx, Ox) => {
        const Kx = Math.min(xx.left, Hx),
          hx = Math.min(xx.top, Ox),
          cx = Math.min(xx.width, Hx - Kx),
          Jx = Math.min(xx.height, Ox - hx);
        return (0, rx.I)(cx >= 0), (0, rx.I)(Jx >= 0), {
          left: Kx,
          top: hx,
          width: cx,
          height: Jx
        }
      },
      Px = (xx, Hx) => {
        if (!xx || "object" !== typeof xx) throw new TypeError(Hx + "crop, when provided, must be an object.");
        if (!Number.isInteger(xx.left) || xx.left < 0) throw new TypeError(Hx + "crop.left must be a non-negative integer.");
        if (!Number.isInteger(xx.top) || xx.top < 0) throw new TypeError(Hx + "crop.top must be a non-negative integer.");
        if (!Number.isInteger(xx.width) || xx.width < 0) throw new TypeError(Hx + "crop.width must be a non-negative integer.");
        if (!Number.isInteger(xx.height) || xx.height < 0) throw new TypeError(Hx + "crop.height must be a non-negative integer.")
      },
      zx = xx => {
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (void 0 !== xx.colorSpace && !["display-p3", "srgb"].includes(xx.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
        if (void 0 !== xx.format && "string" !== typeof xx.format) throw new TypeError("options.format, when provided, must be a string.");
        if (void 0 !== xx.layout) {
          if (!Array.isArray(xx.layout)) throw new TypeError("options.layout, when provided, must be an array.");
          for (const Hx of xx.layout) {
            if (!Hx || "object" !== typeof Hx) throw new TypeError("Each entry in options.layout must be an object.");
            if (!Number.isInteger(Hx.offset) || Hx.offset < 0) throw new TypeError("plane.offset must be a non-negative integer.");
            if (!Number.isInteger(Hx.stride) || Hx.stride < 0) throw new TypeError("plane.stride must be a non-negative integer.")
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
      Wx = (xx, Hx, Ox) => {
        const rx = Yx(xx),
          Kx = [];
        let hx = 0;
        for (const cx of rx) {
          const xx = Math.ceil(Hx / cx.widthDivisor),
            rx = Math.ceil(Ox / cx.heightDivisor),
            Jx = xx * cx.sampleBytes,
            tx = Jx * rx;
          Kx.push({
            offset: hx,
            stride: Jx
          }), hx += tx
        }
        return Kx
      },
      Yx = xx => {
        const Hx = (xx, Hx, Ox, rx, Kx) => {
          const hx = [{
            sampleBytes: xx,
            widthDivisor: 1,
            heightDivisor: 1
          }, {
            sampleBytes: Hx,
            widthDivisor: Ox,
            heightDivisor: rx
          }, {
            sampleBytes: Hx,
            widthDivisor: Ox,
            heightDivisor: rx
          }];
          return Kx && hx.push({
            sampleBytes: xx,
            widthDivisor: 1,
            heightDivisor: 1
          }), hx
        };
        switch (xx) {
          case "I420":
            return Hx(1, 1, 2, 2, !1);
          case "I420P10":
          case "I420P12":
            return Hx(2, 2, 2, 2, !1);
          case "I420A":
            return Hx(1, 1, 2, 2, !0);
          case "I420AP10":
          case "I420AP12":
            return Hx(2, 2, 2, 2, !0);
          case "I422":
            return Hx(1, 1, 2, 1, !1);
          case "I422P10":
          case "I422P12":
            return Hx(2, 2, 2, 1, !1);
          case "I422A":
            return Hx(1, 1, 2, 1, !0);
          case "I422AP10":
          case "I422AP12":
            return Hx(2, 2, 2, 1, !0);
          case "I444":
            return Hx(1, 1, 1, 1, !1);
          case "I444P10":
          case "I444P12":
            return Hx(2, 2, 1, 1, !1);
          case "I444A":
            return Hx(1, 1, 1, 1, !0);
          case "I444AP10":
          case "I444AP12":
            return Hx(2, 2, 1, 1, !0);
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
            (0, rx.H)(xx), (0, rx.I)(!1)
        }
      },
      Fx = (xx, Hx) => {
        const Ox = {
            left: 0,
            top: 0,
            width: xx.codedWidth,
            height: xx.codedHeight
          },
          rx = Hx.rect,
          Kx = ux(Ox, rx, xx.codedWidth, xx.codedHeight, xx.format),
          hx = Hx.layout;
        let cx;
        if (Hx.format && Hx.format !== xx.format) {
          if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(Hx.format)) throw new Error("NotSupportedError: Invalid destination format.");
          cx = Hx.format
        } else cx = xx.format;
        return Gx(Kx, cx, hx)
      },
      ux = (xx, Hx, Ox, rx, Kx) => {
        const hx = {
          ...xx
        };
        if (void 0 !== Hx) {
          if (0 === Hx.width || 0 === Hx.height) throw new TypeError("visibleRect dimensions cannot be zero.");
          if ((Hx.x || 0) + (Hx.width || 0) > Ox) throw new TypeError("visibleRect exceeds codedWidth.");
          if ((Hx.y || 0) + (Hx.height || 0) > rx) throw new TypeError("visibleRect exceeds codedHeight.");
          hx.x = Hx.x || 0, hx.y = Hx.y || 0, hx.width = Hx.width || 0, hx.height = Hx.height || 0
        }
        if (!dx(Kx, hx)) throw new TypeError("visibleRect alignment is invalid for the format.");
        return hx
      },
      dx = (xx, Hx) => {
        if (null === xx) return !0;
        const Ox = Yx(xx);
        for (let rx = 0; rx < Ox.length; rx++) {
          const xx = Ox[rx],
            Kx = xx.widthDivisor,
            hx = xx.heightDivisor;
          if ((Hx.x || 0) % Kx !== 0) return !1;
          if ((Hx.y || 0) % hx !== 0) return !1
        }
        return !0
      },
      Gx = (xx, Hx, Ox) => {
        const rx = Yx(Hx),
          Kx = rx.length;
        if (void 0 !== Ox && Ox.length !== Kx) throw new TypeError(`Layout must have ${Kx} planes.`);
        let hx = 0;
        const cx = [],
          Jx = [];
        for (let tx = 0; tx < Kx; tx++) {
          const Hx = rx[tx],
            Kx = Hx.sampleBytes,
            Sx = Hx.widthDivisor,
            Dx = Hx.heightDivisor,
            ox = {
              destinationOffset: 0,
              destinationStride: 0,
              sourceTop: 0,
              sourceHeight: 0,
              sourceLeftBytes: 0,
              sourceWidthBytes: 0
            };
          if (ox.sourceTop = Math.ceil(Math.trunc(xx.y || 0) / Dx), ox.sourceHeight = Math.ceil(Math.trunc(xx.height || 0) / Dx), ox.sourceLeftBytes = Math.floor(Math.trunc(xx.x || 0) / Sx) * Kx, ox.sourceWidthBytes = Math.floor(Math.trunc(xx.width || 0) / Sx) * Kx, void 0 !== Ox) {
            const xx = Ox[tx];
            if (xx.stride < ox.sourceWidthBytes) throw new TypeError(`Stride for plane ${tx} is too small.`);
            ox.destinationOffset = xx.offset, ox.destinationStride = xx.stride
          } else ox.destinationOffset = hx, ox.destinationStride = ox.sourceWidthBytes;
          const ix = ox.destinationStride * ox.sourceHeight + ox.destinationOffset;
          if (ix > 4294967295) throw new TypeError("Allocation size exceeds limit.");
          Jx.push(ix), hx = Math.max(hx, ix);
          for (let xx = 0; xx < tx; xx++) {
            const Hx = cx[xx];
            if (!(Jx[tx] <= Hx.destinationOffset || Jx[xx] <= ox.destinationOffset)) throw new TypeError("Planes overlap.")
          }
          cx.push(ox)
        }
        return {
          allocationSize: hx,
          computedLayouts: cx
        }
      },
      bx = new Set(["f32", "f32-planar", "s16", "s16-planar", "s32", "s32-planar", "u8", "u8-planar"]);
    class Mx {
      constructor() {
        this._referenceCount = 0
      }
    }
    class Qx {
      get microsecondTimestamp() {
        return Math.trunc(rx.s * this.timestamp)
      }
      get microsecondDuration() {
        return Math.trunc(rx.s * this.duration)
      }
      constructor(xx) {
        if (this._closed = !1, ex(xx)) {
          if (null === xx.format) throw new TypeError("AudioData with null format is not supported.");
          this._data = xx, this.format = xx.format, this.sampleRate = xx.sampleRate, this.numberOfFrames = xx.numberOfFrames, this.numberOfChannels = xx.numberOfChannels, this.timestamp = xx.timestamp / 1e6, this.duration = xx.numberOfFrames / xx.sampleRate
        } else if (xx instanceof Mx) {
          if (this._data = xx, xx._referenceCount++, this.format = xx.getFormat(), !bx.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
          if (this.sampleRate = xx.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
          if (this.numberOfFrames = xx.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
          if (this.numberOfChannels = xx.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
          if (this.timestamp = xx.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
          this.duration = this.numberOfFrames / this.sampleRate
        } else {
          if (!xx || "object" !== typeof xx) throw new TypeError("Invalid AudioDataInit: must be an object.");
          if (!bx.has(xx.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
          if (!Number.isFinite(xx.sampleRate) || xx.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
          if (!Number.isInteger(xx.numberOfChannels) || 0 === xx.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
          if (!Number.isFinite(xx?.timestamp)) throw new TypeError("init.timestamp must be a number.");
          const Hx = xx.data.byteLength / (mx(xx.format) * xx.numberOfChannels);
          if (!Number.isInteger(Hx)) throw new TypeError("Invalid AudioDataInit: data size is not a multiple of frame size.");
          let Ox;
          if (this.format = xx.format, this.sampleRate = xx.sampleRate, this.numberOfFrames = Hx, this.numberOfChannels = xx.numberOfChannels, this.timestamp = xx.timestamp, this.duration = Hx / xx.sampleRate, xx.data instanceof ArrayBuffer) Ox = new Uint8Array(xx.data);
          else {
            if (!ArrayBuffer.isView(xx.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
            Ox = new Uint8Array(xx.data.buffer, xx.data.byteOffset, xx.data.byteLength)
          }
          const rx = this.numberOfFrames * this.numberOfChannels * mx(this.format);
          if (Ox.byteLength < rx) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
          this._data = Ox
        }
        Sx?.register(this, {
          type: "audio",
          data: this._data
        }, this)
      }
      allocationSize(xx) {
        if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
        if (!Number.isInteger(xx.planeIndex) || xx.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== xx.format && !bx.has(xx.format)) throw new TypeError("Invalid format.");
        if (void 0 !== xx.frameOffset && (!Number.isInteger(xx.frameOffset) || xx.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== xx.frameCount && (!Number.isInteger(xx.frameCount) || xx.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Hx = xx.format ?? this.format,
          Ox = xx.frameOffset ?? 0;
        if (Ox >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
        const rx = void 0 !== xx.frameCount ? xx.frameCount : this.numberOfFrames - Ox;
        if (rx > this.numberOfFrames - Ox) throw new RangeError("frameCount out of range");
        const Kx = mx(Hx),
          hx = sx(Hx);
        if (hx && xx.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
        if (!hx && 0 !== xx.planeIndex) throw new RangeError("planeIndex out of range");
        return (hx ? rx : rx * this.numberOfChannels) * Kx
      }
      copyTo(xx, Hx) {
        if (!(0, rx.pb)(xx)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
        if (!Hx || "object" !== typeof Hx) throw new TypeError("options must be an object.");
        if (!Number.isInteger(Hx.planeIndex) || Hx.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
        if (void 0 !== Hx.format && !bx.has(Hx.format)) throw new TypeError("Invalid format.");
        if (void 0 !== Hx.frameOffset && (!Number.isInteger(Hx.frameOffset) || Hx.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
        if (void 0 !== Hx.frameCount && (!Number.isInteger(Hx.frameCount) || Hx.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const {
          format: Ox,
          frameCount: Kx,
          frameOffset: hx
        } = Hx;
        let {
          planeIndex: cx
        } = Hx, Jx = this.format;
        const tx = Ox ?? this.format;
        if (!tx) throw new Error("Destination format not determined");
        const Sx = this.numberOfFrames,
          Dx = this.numberOfChannels,
          ox = hx ?? 0;
        if (ox >= Sx) throw new RangeError("frameOffset out of range");
        const ix = void 0 !== Kx ? Kx : Sx - ox;
        if (ix > Sx - ox) throw new RangeError("frameCount out of range");
        const Xx = mx(tx),
          Ix = sx(tx);
        if (Ix && cx >= Dx) throw new RangeError("planeIndex out of range");
        if (!Ix && 0 !== cx) throw new RangeError("planeIndex out of range");
        const jx = (Ix ? ix : ix * Dx) * Xx;
        if (xx.byteLength < jx) throw new RangeError("Destination buffer is too small");
        const Nx = (0, rx.kd)(xx),
          Ax = lx(tx);
        if (ex(this._data)) {
          if ((0, rx.Rb)() && Dx > 2 && tx !== Jx) return void Ex(this._data, Nx, Jx, tx, Dx, cx, ox, ix);
          try {
            return void this._data.copyTo(xx, {
              planeIndex: cx,
              frameOffset: ox,
              frameCount: ix,
              format: tx
            })
          } catch (Wx) {
            if ("f32-planar" === tx) throw Wx;
            Jx = "f32-planar"
          }
        }
        const fx = nx(Jx),
          Tx = mx(Jx),
          ax = sx(Jx);
        let Px;
        if (this._data instanceof Mx) {
          const xx = xx => {
            const Hx = this._data.getDataPlane(xx);
            if (!(Hx instanceof Uint8Array)) throw new TypeError("getDataPlane() must return a Uint8Array.");
            const Ox = Sx * Tx * (ax ? 1 : Dx);
            if (Hx.byteLength !== Ox) throw new TypeError(`Data plane ${xx} has invalid size. Expected exactly ${Ox} bytes, got ${Hx.byteLength} bytes.`);
            return Hx
          };
          if (ax)
            if (Ix) Px = xx(cx), cx = 0;
            else {
              Px = new Uint8Array(Sx * Tx * Dx);
              for (let Hx = 0; Hx < Dx; Hx++) {
                const Ox = xx(Hx);
                Px.set(Ox, Hx * Sx * Tx)
              }
            }
          else Px = xx(0)
        } else if (this._data instanceof Uint8Array) Px = this._data;
        else if ((0, rx.I)("f32-planar" === Jx), Ix) Px = new Uint8Array(this._data.allocationSize({
          format: "f32-planar",
          planeIndex: cx
        })), this._data.copyTo(Px, {
          format: "f32-planar",
          planeIndex: cx
        }), cx = 0;
        else {
          Px = new Uint8Array(this._data.allocationSize({
            format: "f32-planar",
            planeIndex: 0
          }) * Dx);
          for (let xx = 0; xx < Dx; xx++) this._data.copyTo(Px.subarray(xx * Sx * Tx, (xx + 1) * Sx * Tx), {
            format: "f32-planar",
            planeIndex: xx
          })
        }
        const zx = (0, rx.kd)(Px);
        for (let rx = 0; rx < ix; rx++)
          if (Ix) {
            let xx;
            xx = ax ? (cx * Sx + (rx + ox)) * Tx : ((rx + ox) * Dx + cx) * Tx;
            Ax(Nx, rx * Xx, fx(zx, xx))
          } else
            for (let xx = 0; xx < Dx; xx++) {
              let Hx;
              Hx = ax ? (xx * Sx + (rx + ox)) * Tx : ((rx + ox) * Dx + xx) * Tx;
              Ax(Nx, (rx * Dx + xx) * Xx, fx(zx, Hx))
            }
      }
      clone() {
        if (this._closed) throw new Error("AudioSample is closed.");
        if (this._data instanceof Mx) {
          const xx = new Qx(this._data);
          return xx.setTimestamp(this.timestamp), xx
        }
        if (ex(this._data)) {
          const xx = new Qx(this._data.clone());
          return xx.setTimestamp(this.timestamp), xx
        }
        return new Qx({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp,
          data: this._data
        })
      }
      trim(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
        if (!Number.isInteger(xx) || xx < 0) throw new TypeError("startFrame must be a non-negative integer.");
        if (!Number.isInteger(Hx) || Hx < 0) throw new TypeError("endFrame must be a non-negative integer.");
        if (xx > this.numberOfFrames) throw new RangeError("startFrame out of range.");
        if (Hx > this.numberOfFrames) throw new RangeError("endFrame out of range.");
        if (Hx < xx) throw new RangeError("endFrame must not be less than startFrame.");
        if (this._closed) throw new Error("AudioSample is closed.");
        const Ox = Hx - xx,
          rx = mx(this.format);
        let Kx;
        if (sx(this.format)) {
          const Hx = Ox * rx;
          if (Kx = new Uint8Array(Hx * this.numberOfChannels), Ox > 0)
            for (let rx = 0; rx < this.numberOfChannels; rx++) this.copyTo(Kx.subarray(rx * Hx, (rx + 1) * Hx), {
              planeIndex: rx,
              format: this.format,
              frameOffset: xx,
              frameCount: Ox
            })
        } else Kx = new Uint8Array(Ox * this.numberOfChannels * rx), Ox > 0 && this.copyTo(Kx, {
          planeIndex: 0,
          format: this.format,
          frameOffset: xx,
          frameCount: Ox
        });
        return new Qx({
          data: Kx,
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.timestamp + xx / this.sampleRate
        })
      }
      close() {
        this._closed || (Sx?.unregister(this), this._data instanceof Mx ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : ex(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
      }
      toAudioData() {
        if (this._closed) throw new Error("AudioSample is closed.");
        return this._data instanceof Mx ? this._createAudioDataFromData() : ex(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
          format: this.format,
          sampleRate: this.sampleRate,
          numberOfFrames: this.numberOfFrames,
          numberOfChannels: this.numberOfChannels,
          timestamp: this.microsecondTimestamp,
          data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
        })
      }
      _createAudioDataFromData() {
        if (sx(this.format)) {
          const xx = this.allocationSize({
              planeIndex: 0,
              format: this.format
            }),
            Hx = new ArrayBuffer(xx * this.numberOfChannels);
          for (let Ox = 0; Ox < this.numberOfChannels; Ox++) this.copyTo(new Uint8Array(Hx, Ox * xx, xx), {
            planeIndex: Ox,
            format: this.format
          });
          return new AudioData({
            format: this.format,
            sampleRate: this.sampleRate,
            numberOfFrames: this.numberOfFrames,
            numberOfChannels: this.numberOfChannels,
            timestamp: this.microsecondTimestamp,
            data: Hx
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
          Hx = new Float32Array(this.allocationSize({
            planeIndex: 0,
            format: "f32-planar"
          }) / 4);
        for (let Ox = 0; Ox < this.numberOfChannels; Ox++) this.copyTo(Hx, {
          planeIndex: Ox,
          format: "f32-planar"
        }), xx.copyToChannel(Hx, Ox);
        return xx
      }
      setTimestamp(xx) {
        if (!Number.isFinite(xx)) throw new TypeError("newTimestamp must be a number.");
        this.timestamp = xx
      } [Symbol.dispose]() {
        this.close()
      }
      static * _fromAudioBuffer(xx, Hx) {
        if (!(xx instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Ox = xx.numberOfChannels,
          rx = xx.sampleRate,
          Kx = xx.length,
          hx = Math.floor(24e4 / Ox);
        let cx = 0,
          Jx = Kx;
        for (; Jx > 0;) {
          const Kx = Math.min(hx, Jx),
            tx = new Float32Array(Ox * Kx);
          for (let Hx = 0; Hx < Ox; Hx++) xx.copyFromChannel(tx.subarray(Hx * Kx, (Hx + 1) * Kx), Hx, cx);
          yield new Qx({
            format: "f32-planar",
            sampleRate: rx,
            numberOfFrames: Kx,
            numberOfChannels: Ox,
            timestamp: Hx + cx / rx,
            data: tx
          }), cx += Kx, Jx -= Kx
        }
      }
      static fromAudioBuffer(xx, Hx) {
        if (!(xx instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
        const Ox = xx.numberOfChannels,
          rx = xx.sampleRate,
          Kx = xx.length,
          hx = Math.floor(24e4 / Ox);
        let cx = 0,
          Jx = Kx;
        const tx = [];
        for (; Jx > 0;) {
          const Kx = Math.min(hx, Jx),
            Sx = new Float32Array(Ox * Kx);
          for (let Hx = 0; Hx < Ox; Hx++) xx.copyFromChannel(Sx.subarray(Hx * Kx, (Hx + 1) * Kx), Hx, cx);
          const Dx = new Qx({
            format: "f32-planar",
            sampleRate: rx,
            numberOfFrames: Kx,
            numberOfChannels: Ox,
            timestamp: Hx + cx / rx,
            data: Sx
          });
          tx.push(Dx), cx += Kx, Jx -= Kx
        }
        return tx
      }
    }
    const mx = xx => {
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
      sx = xx => {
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
      nx = xx => {
        switch (xx) {
          case "u8":
          case "u8-planar":
            return (xx, Hx) => (xx.getUint8(Hx) - 128) / 128;
          case "s16":
          case "s16-planar":
            return (xx, Hx) => xx.getInt16(Hx, !0) / 32768;
          case "s32":
          case "s32-planar":
            return (xx, Hx) => xx.getInt32(Hx, !0) / 2147483648;
          case "f32":
          case "f32-planar":
            return (xx, Hx) => xx.getFloat32(Hx, !0)
        }
      },
      lx = xx => {
        switch (xx) {
          case "u8":
          case "u8-planar":
            return (xx, Hx, Ox) => xx.setUint8(Hx, (0, rx.S)(Math.round(128 * Ox) + 128, 0, 255));
          case "s16":
          case "s16-planar":
            return (xx, Hx, Ox) => xx.setInt16(Hx, (0, rx.S)(Math.round(32768 * Ox), -32768, 32767), !0);
          case "s32":
          case "s32-planar":
            return (xx, Hx, Ox) => xx.setInt32(Hx, (0, rx.S)(Math.round(2147483648 * Ox), -2147483648, 2147483647), !0);
          case "f32":
          case "f32-planar":
            return (xx, Hx, Ox) => xx.setFloat32(Hx, Ox, !0)
        }
      },
      ex = xx => "undefined" !== typeof AudioData && xx instanceof AudioData,
      px = xx => {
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
      Ex = (xx, Hx, Ox, Kx, hx, cx, Jx, tx) => {
        const Sx = nx(Ox),
          Dx = lx(Kx),
          ox = mx(Ox),
          ix = mx(Kx),
          Xx = sx(Ox);
        if (sx(Kx))
          if (Xx) {
            const Kx = new ArrayBuffer(tx * ox),
              hx = (0, rx.kd)(Kx);
            xx.copyTo(Kx, {
              planeIndex: cx,
              frameOffset: Jx,
              frameCount: tx,
              format: Ox
            });
            for (let xx = 0; xx < tx; xx++) {
              Dx(Hx, xx * ix, Sx(hx, xx * ox))
            }
          } else {
            const Kx = new ArrayBuffer(tx * hx * ox),
              Xx = (0, rx.kd)(Kx);
            xx.copyTo(Kx, {
              planeIndex: 0,
              frameOffset: Jx,
              frameCount: tx,
              format: Ox
            });
            for (let xx = 0; xx < tx; xx++) {
              Dx(Hx, xx * ix, Sx(Xx, (xx * hx + cx) * ox))
            }
          }
        else if (Xx) {
          const Kx = new ArrayBuffer(tx * ox),
            cx = (0, rx.kd)(Kx);
          for (let rx = 0; rx < hx; rx++) {
            xx.copyTo(Kx, {
              planeIndex: rx,
              frameOffset: Jx,
              frameCount: tx,
              format: Ox
            });
            for (let xx = 0; xx < tx; xx++) {
              Dx(Hx, (xx * hx + rx) * ix, Sx(cx, xx * ox))
            }
          }
        } else {
          const Kx = new ArrayBuffer(tx * hx * ox),
            cx = (0, rx.kd)(Kx);
          xx.copyTo(Kx, {
            planeIndex: 0,
            frameOffset: Jx,
            frameCount: tx,
            format: Ox
          });
          for (let xx = 0; xx < tx; xx++)
            for (let Ox = 0; Ox < hx; Ox++) {
              const rx = xx * hx + Ox;
              Dx(Hx, rx * ix, Sx(cx, rx * ox))
            }
        }
      },
      Rx = (xx, Hx) => {
        const Ox = xx.allocationSize({
            format: Hx,
            planeIndex: 0
          }),
          rx = new ArrayBuffer(Ox);
        return xx.copyTo(rx, {
          format: Hx,
          planeIndex: 0
        }), new Qx({
          data: rx,
          format: Hx,
          numberOfChannels: xx.numberOfChannels,
          sampleRate: xx.sampleRate,
          timestamp: xx.timestamp,
          duration: xx.duration
        })
      }
  },
  42306: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      e: () => Sx,
      h: () => hx,
      j: () => tx
    });
    const rx = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
      Kx = /^WEBVTT(.|\n)*?\n{2}/,
      hx = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
    class cx {
      constructor(xx) {
        this.preambleText = null, this.preambleEmitted = !1, this.options = xx
      }
      parse(xx) {
        let Hx;
        if (xx = xx.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), rx.lastIndex = 0, !this.preambleText) {
          if (!Kx.test(xx)) throw new Error("WebVTT preamble incorrect.");
          Hx = rx.exec(xx);
          const Ox = xx.slice(0, Hx?.index ?? xx.length).trimEnd();
          if (!Ox) throw new Error("No WebVTT preamble provided.");
          this.preambleText = Ox, Hx && (xx = xx.slice(Hx.index), rx.lastIndex = 0)
        }
        for (; Hx = rx.exec(xx);) {
          const Ox = xx.slice(0, Hx.index),
            Kx = Hx[1],
            hx = Hx.index + Hx[0].length,
            cx = xx.indexOf("\n", hx) + 1,
            Jx = xx.slice(hx, cx).trim();
          let Sx = xx.indexOf("\n\n", hx); - 1 === Sx && (Sx = xx.length);
          const Dx = tx(Hx[2]),
            ox = tx(Hx[3]) - Dx,
            ix = xx.slice(cx, Sx).trim();
          xx = xx.slice(Sx).trimStart(), rx.lastIndex = 0;
          const Xx = {
              timestamp: Dx / 1e3,
              duration: ox / 1e3,
              text: ix,
              identifier: Kx,
              settings: Jx,
              notes: Ox
            },
            Ix = {};
          this.preambleEmitted || (Ix.config = {
            description: this.preambleText
          }, this.preambleEmitted = !0), this.options.output(Xx, Ix)
        }
      }
    }
    const Jx = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
      tx = xx => {
        const Hx = Jx.exec(xx);
        if (!Hx) throw new Error("Expected match.");
        return 36e5 * Number(Hx[1] || "0") + 6e4 * Number(Hx[2]) + 1e3 * Number(Hx[3]) + Number(Hx[4])
      },
      Sx = xx => {
        const Hx = Math.floor(xx / 36e5),
          Ox = Math.floor(xx % 36e5 / 6e4),
          rx = Math.floor(xx % 6e4 / 1e3),
          Kx = xx % 1e3;
        return Hx.toString().padStart(2, "0") + ":" + Ox.toString().padStart(2, "0") + ":" + rx.toString().padStart(2, "0") + "." + Kx.toString().padStart(3, "0")
      }
  },
  42321: (xx, Hx, Ox) => {
    var rx;
    Ox.d(Hx, {
      c: () => Sx,
      e: () => Dx,
      h: () => ix,
      i: () => cx
    });
    var Kx = Ox(42327),
      hx = Ox(42266);
    "undefined" !== typeof(rx || (rx = Ox.t(Kx, 2))) && (rx || (rx = Ox.t(Kx, 2)));
    class cx extends hx.j {
      constructor() {
        super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
      }
      _setMonotonicity(xx) {
        !1 !== this._monotonicity && (this._monotonicity = xx)
      }
      _dispatchWrite(xx, Hx) {
        this.onwrite?.(xx, Hx), this._emit("write", {
          start: xx,
          end: Hx
        })
      }
      slice(xx) {
        if (!Number.isInteger(xx) || xx < 0) throw new TypeError("offset must be a non-negative integer.");
        return new ox(this, xx)
      }
    }
    const Jx = 65536,
      tx = 2 ** 32;
    class Sx extends cx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (super(), this.buffer = null, this._maxPos = 0, !xx || "object" !== typeof xx) throw new TypeError("BufferTarget options, when provided, must be an object.");
        if (void 0 !== xx.onFinalize && "function" !== typeof xx.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
        if (this._options = xx, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
          this._buffer = new ArrayBuffer(Jx, {
            maxByteLength: tx
          })
        } catch {
          this._buffer = new ArrayBuffer(Jx), this._supportsResize = !1
        } else this._buffer = new ArrayBuffer(Jx);
        this._bytes = new Uint8Array(this._buffer)
      }
      _ensureSize(xx) {
        let Hx = this._buffer.byteLength;
        for (; Hx < xx;) Hx *= 2;
        if (Hx !== this._buffer.byteLength) {
          if (Hx > tx) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
          if (this._supportsResize) this._buffer.resize(Hx);
          else {
            const xx = new ArrayBuffer(Hx),
              Ox = new Uint8Array(xx);
            Ox.set(this._bytes, 0), this._buffer = xx, this._bytes = Ox
          }
        }
      }
      _start() {}
      _write(xx, Hx) {
        this._ensureSize(Hx + xx.byteLength), this._bytes.set(xx, Hx), this._maxPos = Math.max(this._maxPos, Hx + xx.byteLength), this._dispatchWrite(Hx, Hx + xx.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
      }
      async _close() {}
      _getSlice(xx, Hx) {
        return this._bytes.slice(xx, Hx)
      }
    }
    class Dx extends cx {
      _start() {}
      _write(xx, Hx) {
        this._dispatchWrite(Hx, Hx + xx.byteLength)
      }
      async _flush() {}
      async _finalize() {
        this._emit("finalized")
      }
      async _close() {}
    }
    class ox extends cx {
      constructor(xx, Hx) {
        super(), this._baseTarget = xx, this._offset = Hx
      }
      _start() {}
      _write(xx, Hx) {
        this._baseTarget._write(xx, this._offset + Hx), this._dispatchWrite(Hx, Hx + xx.byteLength)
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
    class ix {
      constructor(xx, Hx) {
        if (this.rootPath = xx, this.getTarget = Hx, "string" !== typeof xx) throw new TypeError("rootPath must be a string.");
        if ("function" !== typeof Hx) throw new TypeError("getTarget must be a function.")
      }
    }
  },
  42299: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => rx
    });
    const rx = "Mediabunny v1.61.3"
  },
  42314: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(42266);
    class Kx {
      constructor(xx, Hx) {
        if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, xx._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
        this.target = xx, xx._setMonotonicity(Hx), xx._writerAcquired = !0
      }
      start() {
        (0, rx.I)(!this.started), this.target._start(), this.started = !0
      }
      write(xx) {
        (0, rx.I)(this.started && !this.finalized), this.maybeTrackWrites(xx), this.target._write(xx, this.pos), this.pos += xx.byteLength
      }
      seek(xx) {
        this.pos = xx
      }
      getPos() {
        return this.pos
      }
      async flush() {
        return (0, rx.I)(this.started && !this.finalized), this.target._flush()
      }
      async finalize() {
        (0, rx.I)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
      }
      maybeTrackWrites(xx) {
        if (!this.trackedWrites) return;
        let Hx = this.getPos();
        if (Hx < this.trackedStart) {
          if (Hx + xx.byteLength <= this.trackedStart) return;
          xx = xx.subarray(this.trackedStart - Hx), Hx = 0
        }
        const Ox = Hx + xx.byteLength - this.trackedStart;
        let rx = this.trackedWrites.byteLength;
        for (; rx < Ox;) rx *= 2;
        if (rx !== this.trackedWrites.byteLength) {
          const xx = new Uint8Array(rx);
          xx.set(this.trackedWrites, 0), this.trackedWrites = xx
        }
        this.trackedWrites.set(xx, Hx - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Hx + xx.byteLength)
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