/*! For license information please see 2goem.268.c8198428.chunk.js.LICENSE.txt */
export const id = 268;
export const ids = [268, 275];
export const modules = {
  40629: xx => {
    xx.exports = function(xx) {
      return null != xx && null != xx.constructor && "function" === typeof xx.constructor.isBuffer && xx.constructor.isBuffer(xx)
    }
  },
  40614: (xx, Hx, Ox) => {
    var rx = Ox(40619),
      Kx = Ox(40625),
      hx = Ox(40629);
    Ox.g.__TYPEDARRAY_POOL || (Ox.g.__TYPEDARRAY_POOL = {
      UINT8: Kx([32, 0]),
      UINT16: Kx([32, 0]),
      UINT32: Kx([32, 0]),
      INT8: Kx([32, 0]),
      INT16: Kx([32, 0]),
      INT32: Kx([32, 0]),
      FLOAT: Kx([32, 0]),
      DOUBLE: Kx([32, 0]),
      DATA: Kx([32, 0]),
      UINT8C: Kx([32, 0]),
      BUFFER: Kx([32, 0])
    });
    var cx = "undefined" !== typeof Uint8ClampedArray,
      Jx = Ox.g.__TYPEDARRAY_POOL;
    Jx.UINT8C || (Jx.UINT8C = Kx([32, 0])), Jx.BUFFER || (Jx.BUFFER = Kx([32, 0]));
    var tx = Jx.DATA,
      Sx = Jx.BUFFER;

    function Dx(xx) {
      if (xx) {
        var Hx = xx.length || xx.byteLength,
          Ox = rx.log2(Hx);
        tx[Ox].push(xx)
      }
    }

    function ox(xx) {
      xx = rx.nextPow2(xx);
      var Hx = rx.log2(xx),
        Ox = tx[Hx];
      return Ox.length > 0 ? Ox.pop() : new ArrayBuffer(xx)
    }

    function ix(xx) {
      return new Uint8Array(ox(xx), 0, xx)
    }

    function Xx(xx) {
      return new Uint16Array(ox(2 * xx), 0, xx)
    }

    function Ix(xx) {
      return new Uint32Array(ox(4 * xx), 0, xx)
    }

    function jx(xx) {
      return new Int8Array(ox(xx), 0, xx)
    }

    function Nx(xx) {
      return new Int16Array(ox(2 * xx), 0, xx)
    }

    function Ax(xx) {
      return new Int32Array(ox(4 * xx), 0, xx)
    }

    function fx(xx) {
      return new Float32Array(ox(4 * xx), 0, xx)
    }

    function Tx(xx) {
      return new Float64Array(ox(8 * xx), 0, xx)
    }

    function ax(xx) {
      return cx ? new Uint8ClampedArray(ox(xx), 0, xx) : ix(xx)
    }

    function Px(xx) {
      return new DataView(ox(xx), 0, xx)
    }
    Hx.free = function(xx) {
      if (hx(xx)) Sx[rx.log2(xx.length)].push(xx);
      else {
        if ("[object ArrayBuffer]" !== Object.prototype.toString.call(xx) && (xx = xx.buffer), !xx) return;
        var Hx = xx.length || xx.byteLength,
          Ox = 0 | rx.log2(Hx);
        tx[Ox].push(xx)
      }
    }, Hx.freeUint8 = Hx.freeUint16 = Hx.freeUint32 = Hx.freeInt8 = Hx.freeInt16 = Hx.freeInt32 = Hx.freeFloat32 = Hx.freeFloat = Hx.freeFloat64 = Hx.freeDouble = Hx.freeUint8Clamped = Hx.freeDataView = function(xx) {
      Dx(xx.buffer)
    }, Hx.freeArrayBuffer = Dx, Hx.freeBuffer = function(xx) {
      Sx[rx.log2(xx.length)].push(xx)
    }, Hx.malloc = function(xx, Hx) {
      if (void 0 === Hx || "arraybuffer" === Hx) return ox(xx);
      switch (Hx) {
        case "uint8":
          return ix(xx);
        case "uint16":
          return Xx(xx);
        case "uint32":
          return Ix(xx);
        case "int8":
          return jx(xx);
        case "int16":
          return Nx(xx);
        case "int32":
          return Ax(xx);
        case "float":
        case "float32":
          return fx(xx);
        case "double":
        case "float64":
          return Tx(xx);
        case "uint8_clamped":
          return ax(xx);
        case "buffer":
          throw "Buffer not supported";
        case "data":
        case "dataview":
          return Px(xx);
        default:
          return null
      }
      return null
    }, Hx.mallocArrayBuffer = ox, Hx.mallocUint8 = ix, Hx.mallocUint16 = Xx, Hx.mallocUint32 = Ix, Hx.mallocInt8 = jx, Hx.mallocInt16 = Nx, Hx.mallocInt32 = Ax, Hx.mallocFloat32 = Hx.mallocFloat = fx, Hx.mallocFloat64 = Hx.mallocDouble = Tx, Hx.mallocUint8Clamped = ax, Hx.mallocDataView = Px, Hx.clearCache = function() {
      for (var xx = 0; xx < 32; ++xx) Jx.UINT8[xx].length = 0, Jx.UINT16[xx].length = 0, Jx.UINT32[xx].length = 0, Jx.INT8[xx].length = 0, Jx.INT16[xx].length = 0, Jx.INT32[xx].length = 0, Jx.FLOAT[xx].length = 0, Jx.DOUBLE[xx].length = 0, Jx.UINT8C[xx].length = 0, tx[xx].length = 0, Sx[xx].length = 0
    }
  },
  40619: (xx, Hx) => {
    function Ox(xx) {
      var Hx = 32;
      return (xx &= -xx) && Hx--, 65535 & xx && (Hx -= 16), 16711935 & xx && (Hx -= 8), 252645135 & xx && (Hx -= 4), 858993459 & xx && (Hx -= 2), 1431655765 & xx && (Hx -= 1), Hx
    }
    Hx.INT_BITS = 32, Hx.INT_MAX = 2147483647, Hx.INT_MIN = -1 << 31, Hx.sign = function(xx) {
      return (xx > 0) - (xx < 0)
    }, Hx.abs = function(xx) {
      var Hx = xx >> 31;
      return (xx ^ Hx) - Hx
    }, Hx.min = function(xx, Hx) {
      return Hx ^ (xx ^ Hx) & -(xx < Hx)
    }, Hx.max = function(xx, Hx) {
      return xx ^ (xx ^ Hx) & -(xx < Hx)
    }, Hx.isPow2 = function(xx) {
      return !(xx & xx - 1) && !!xx
    }, Hx.log2 = function(xx) {
      var Hx, Ox;
      return Hx = (xx > 65535) << 4, Hx |= Ox = ((xx >>>= Hx) > 255) << 3, Hx |= Ox = ((xx >>>= Ox) > 15) << 2, (Hx |= Ox = ((xx >>>= Ox) > 3) << 1) | (xx >>>= Ox) >> 1
    }, Hx.log10 = function(xx) {
      return xx >= 1e9 ? 9 : xx >= 1e8 ? 8 : xx >= 1e7 ? 7 : xx >= 1e6 ? 6 : xx >= 1e5 ? 5 : xx >= 1e4 ? 4 : xx >= 1e3 ? 3 : xx >= 100 ? 2 : xx >= 10 ? 1 : 0
    }, Hx.popCount = function(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }, Hx.countTrailingZeros = Ox, Hx.nextPow2 = function(xx) {
      return xx += 0 === xx, --xx, xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) + 1
    }, Hx.prevPow2 = function(xx) {
      return xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) - (xx >>> 1)
    }, Hx.parity = function(xx) {
      return xx ^= xx >>> 16, xx ^= xx >>> 8, xx ^= xx >>> 4, 27030 >>> (xx &= 15) & 1
    };
    var rx = new Array(256);
    ! function(xx) {
      for (var Hx = 0; Hx < 256; ++Hx) {
        var Ox = Hx,
          rx = Hx,
          Kx = 7;
        for (Ox >>>= 1; Ox; Ox >>>= 1) rx <<= 1, rx |= 1 & Ox, --Kx;
        xx[Hx] = rx << Kx & 255
      }
    }(rx), Hx.reverse = function(xx) {
      return rx[255 & xx] << 24 | rx[xx >>> 8 & 255] << 16 | rx[xx >>> 16 & 255] << 8 | rx[xx >>> 24 & 255]
    }, Hx.interleave2 = function(xx, Hx) {
      return (xx = 1431655765 & ((xx = 858993459 & ((xx = 252645135 & ((xx = 16711935 & ((xx &= 65535) | xx << 8)) | xx << 4)) | xx << 2)) | xx << 1)) | (Hx = 1431655765 & ((Hx = 858993459 & ((Hx = 252645135 & ((Hx = 16711935 & ((Hx &= 65535) | Hx << 8)) | Hx << 4)) | Hx << 2)) | Hx << 1)) << 1
    }, Hx.deinterleave2 = function(xx, Hx) {
      return (xx = 65535 & ((xx = 16711935 & ((xx = 252645135 & ((xx = 858993459 & ((xx = xx >>> Hx & 1431655765) | xx >>> 1)) | xx >>> 2)) | xx >>> 4)) | xx >>> 16)) << 16 >> 16
    }, Hx.interleave3 = function(xx, Hx, Ox) {
      return xx = 1227133513 & ((xx = 3272356035 & ((xx = 251719695 & ((xx = 4278190335 & ((xx &= 1023) | xx << 16)) | xx << 8)) | xx << 4)) | xx << 2), (xx |= (Hx = 1227133513 & ((Hx = 3272356035 & ((Hx = 251719695 & ((Hx = 4278190335 & ((Hx &= 1023) | Hx << 16)) | Hx << 8)) | Hx << 4)) | Hx << 2)) << 1) | (Ox = 1227133513 & ((Ox = 3272356035 & ((Ox = 251719695 & ((Ox = 4278190335 & ((Ox &= 1023) | Ox << 16)) | Ox << 8)) | Ox << 4)) | Ox << 2)) << 2
    }, Hx.deinterleave3 = function(xx, Hx) {
      return (xx = 1023 & ((xx = 4278190335 & ((xx = 251719695 & ((xx = 3272356035 & ((xx = xx >>> Hx & 1227133513) | xx >>> 2)) | xx >>> 4)) | xx >>> 8)) | xx >>> 16)) << 22 >> 22
    }, Hx.nextCombination = function(xx) {
      var Hx = xx | xx - 1;
      return Hx + 1 | (~Hx & -~Hx) - 1 >>> Ox(xx) + 1
    }
  },
  40612: (xx, Hx, Ox) => {
    xx.exports = function(xx, Hx, Ox) {
      switch (arguments.length) {
        case 1:
          return rx = [], Sx(Kx = xx, Kx, Dx, !0), rx;
        case 2:
          return "function" === typeof Hx ? Sx(xx, xx, Hx, !0) : function(xx, Hx) {
            return rx = [], Sx(xx, Hx, Dx, !1), rx
          }(xx, Hx);
        case 3:
          return Sx(xx, Hx, Ox, !1);
        default:
          throw new Error("box-intersect: Invalid arguments")
      }
      var Kx
    };
    var rx, Kx = Ox(40614),
      hx = Ox(40633),
      cx = Ox(40640);

    function Jx(xx, Hx) {
      for (var Ox = 0; Ox < xx; ++Ox)
        if (!(Hx[Ox] <= Hx[Ox + xx])) return !0;
      return !1
    }

    function tx(xx, Hx, Ox, rx) {
      for (var Kx = 0, hx = 0, cx = 0, tx = xx.length; cx < tx; ++cx) {
        var Sx = xx[cx];
        if (!Jx(Hx, Sx)) {
          for (var Dx = 0; Dx < 2 * Hx; ++Dx) Ox[Kx++] = Sx[Dx];
          rx[hx++] = cx
        }
      }
      return hx
    }

    function Sx(xx, Hx, Ox, rx) {
      var Jx = xx.length,
        Sx = Hx.length;
      if (!(Jx <= 0 || Sx <= 0)) {
        var Dx = xx[0].length >>> 1;
        if (!(Dx <= 0)) {
          var ox, ix = Kx.mallocDouble(2 * Dx * Jx),
            Xx = Kx.mallocInt32(Jx);
          if ((Jx = tx(xx, Dx, ix, Xx)) > 0) {
            if (1 === Dx && rx) hx.init(Jx), ox = hx.sweepComplete(Dx, Ox, 0, Jx, ix, Xx, 0, Jx, ix, Xx);
            else {
              var Ix = Kx.mallocDouble(2 * Dx * Sx),
                jx = Kx.mallocInt32(Sx);
              (Sx = tx(Hx, Dx, Ix, jx)) > 0 && (hx.init(Jx + Sx), ox = 1 === Dx ? hx.sweepBipartite(Dx, Ox, 0, Jx, ix, Xx, 0, Sx, Ix, jx) : cx(Dx, Ox, rx, Jx, ix, Xx, Sx, Ix, jx), Kx.free(Ix), Kx.free(jx))
            }
            Kx.free(ix), Kx.free(Xx)
          }
          return ox
        }
      }
    }

    function Dx(xx, Hx) {
      rx.push([xx, Hx])
    }
  },
  40647: (xx, Hx) => {
    var Ox = "d",
      rx = "ax",
      Kx = "fp",
      hx = "es",
      cx = "rs",
      Jx = "re",
      tx = "rb",
      Sx = "bs",
      Dx = "be",
      ox = "bb",
      ix = [Ox, rx, "vv", cx, Jx, tx, "ri", Sx, Dx, ox, "bi"];

    function Xx(xx) {
      var Hx = "bruteForce" + (xx ? "Full" : "Partial"),
        rx = [],
        cx = ix.slice();
      xx || cx.splice(3, 0, Kx);
      var Jx = ["function " + Hx + "(" + cx.join() + "){"];

      function tx(Hx, Kx) {
        var cx = function(xx, Hx, rx) {
          var Kx = "bruteForce" + (xx ? "Red" : "Blue") + (Hx ? "Flip" : "") + (rx ? "Full" : ""),
            cx = ["function ", Kx, "(", ix.join(), "){", "var ", hx, "=2*", Ox, ";"],
            Jx = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
            tx = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (rx ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
          return xx ? cx.push(Jx, "Q", ":", tx) : cx.push(tx, "Q", ":", Jx), rx ? cx.push("if(y1<x0||x1<y0)continue;") : Hx ? cx.push("if(y0<=x0||x1<y0)continue;") : cx.push("if(y0<x0||x1<y0)continue;"), cx.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b1=bb[k+d+bp];if(r1<b0||b1<r0)continue Q;}var rv=vv("), Hx ? cx.push("yi,xi") : cx.push("xi,yi"), cx.push(");if(rv!==void 0)return rv;}}}"), {
            name: Kx,
            code: cx.join("")
          }
        }(Hx, Kx, xx);
        rx.push(cx.code), Jx.push("return " + cx.name + "(" + ix.join() + ");")
      }
      Jx.push("if(re-rs>be-bs){"), xx ? (tx(!0, !1), Jx.push("}else{"), tx(!1, !1)) : (Jx.push("if(fp){"), tx(!0, !0), Jx.push("}else{"), tx(!0, !1), Jx.push("}}else{if(fp){"), tx(!1, !0), Jx.push("}else{"), tx(!1, !1), Jx.push("}")), Jx.push("}}return " + Hx);
      var Sx = rx.join("") + Jx.join("");
      return new Function(Sx)()
    }
    Hx.partial = Xx(!1), Hx.full = Xx(!0)
  },
  40640: (xx, Hx, Ox) => {
    xx.exports = function(xx, Hx, Ox, hx, Dx, dx, Gx, bx, Mx) {
      ! function(xx, Hx) {
        var Ox = 8 * Kx.log2(Hx + 1) * (xx + 1) | 0,
          hx = Kx.nextPow2(ax * Ox);
        zx.length < hx && (rx.free(zx), zx = rx.mallocInt32(hx));
        var cx = Kx.nextPow2(Px * Ox);
        Wx.length < cx && (rx.free(Wx), Wx = rx.mallocDouble(cx))
      }(xx, hx + Gx);
      var Qx, mx = 0,
        sx = 2 * xx;
      Yx(mx++, 0, 0, hx, 0, Gx, Ox ? 16 : 0, -1 / 0, 1 / 0), Ox || Yx(mx++, 0, 0, Gx, 0, hx, 1, -1 / 0, 1 / 0);
      for (; mx > 0;) {
        var nx = (mx -= 1) * ax,
          lx = zx[nx],
          ex = zx[nx + 1],
          px = zx[nx + 2],
          Ex = zx[nx + 3],
          Rx = zx[nx + 4],
          Ux = zx[nx + 5],
          qx = mx * Px,
          Lx = Wx[qx],
          Vx = Wx[qx + 1],
          wx = 1 & Ux,
          Bx = !!(16 & Ux),
          Zx = Dx,
          gx = dx,
          Cx = bx,
          kx = Mx;
        if (wx && (Zx = bx, gx = Mx, Cx = Dx, kx = dx), !(2 & Ux && ex >= (px = Nx(xx, lx, ex, px, Zx, gx, Vx))) && !(4 & Ux && (ex = Ax(xx, lx, ex, px, Zx, gx, Lx)) >= px)) {
          var yx = px - ex,
            vx = Rx - Ex;
          if (Bx) {
            if (xx * yx * (yx + vx) < Xx) {
              if (void 0 !== (Qx = tx.scanComplete(xx, lx, Hx, ex, px, Zx, gx, Ex, Rx, Cx, kx))) return Qx;
              continue
            }
          } else {
            if (xx * Math.min(yx, vx) < ox) {
              if (void 0 !== (Qx = cx(xx, lx, Hx, wx, ex, px, Zx, gx, Ex, Rx, Cx, kx))) return Qx;
              continue
            }
            if (xx * yx * vx < ix) {
              if (void 0 !== (Qx = tx.scanBipartite(xx, lx, Hx, wx, ex, px, Zx, gx, Ex, Rx, Cx, kx))) return Qx;
              continue
            }
          }
          var xH = Ix(xx, lx, ex, px, Zx, gx, Lx, Vx);
          if (ex < xH)
            if (xx * (xH - ex) < ox) {
              if (void 0 !== (Qx = Jx(xx, lx + 1, Hx, ex, xH, Zx, gx, Ex, Rx, Cx, kx))) return Qx
            } else if (lx === xx - 2) {
            if (void 0 !== (Qx = wx ? tx.sweepBipartite(xx, Hx, Ex, Rx, Cx, kx, ex, xH, Zx, gx) : tx.sweepBipartite(xx, Hx, ex, xH, Zx, gx, Ex, Rx, Cx, kx))) return Qx
          } else Yx(mx++, lx + 1, ex, xH, Ex, Rx, wx, -1 / 0, 1 / 0), Yx(mx++, lx + 1, Ex, Rx, ex, xH, 1 ^ wx, -1 / 0, 1 / 0);
          if (xH < px) {
            var HH = Sx(xx, lx, Ex, Rx, Cx, kx),
              OH = Cx[sx * HH + lx],
              rH = jx(xx, lx, HH, Rx, Cx, kx, OH);
            if (rH < Rx && Yx(mx++, lx, xH, px, rH, Rx, (4 | wx) + (Bx ? 16 : 0), OH, Vx), Ex < HH && Yx(mx++, lx, xH, px, Ex, HH, (2 | wx) + (Bx ? 16 : 0), Lx, OH), HH + 1 === rH) {
              if (void 0 !== (Qx = Bx ? ux(xx, lx, Hx, xH, px, Zx, gx, HH, Cx, kx[HH]) : Fx(xx, lx, Hx, wx, xH, px, Zx, gx, HH, Cx, kx[HH]))) return Qx
            } else if (HH < rH) {
              var KH;
              if (Bx) {
                if (xH < (KH = fx(xx, lx, xH, px, Zx, gx, OH))) {
                  var hH = jx(xx, lx, xH, KH, Zx, gx, OH);
                  if (lx === xx - 2) {
                    if (xH < hH && void 0 !== (Qx = tx.sweepComplete(xx, Hx, xH, hH, Zx, gx, HH, rH, Cx, kx))) return Qx;
                    if (hH < KH && void 0 !== (Qx = tx.sweepBipartite(xx, Hx, hH, KH, Zx, gx, HH, rH, Cx, kx))) return Qx
                  } else xH < hH && Yx(mx++, lx + 1, xH, hH, HH, rH, 16, -1 / 0, 1 / 0), hH < KH && (Yx(mx++, lx + 1, hH, KH, HH, rH, 0, -1 / 0, 1 / 0), Yx(mx++, lx + 1, HH, rH, hH, KH, 1, -1 / 0, 1 / 0))
                }
              } else xH < (KH = wx ? Tx(xx, lx, xH, px, Zx, gx, OH) : fx(xx, lx, xH, px, Zx, gx, OH)) && (lx === xx - 2 ? Qx = wx ? tx.sweepBipartite(xx, Hx, HH, rH, Cx, kx, xH, KH, Zx, gx) : tx.sweepBipartite(xx, Hx, xH, KH, Zx, gx, HH, rH, Cx, kx) : (Yx(mx++, lx + 1, xH, KH, HH, rH, wx, -1 / 0, 1 / 0), Yx(mx++, lx + 1, HH, rH, xH, KH, 1 ^ wx, -1 / 0, 1 / 0)))
            }
          }
        }
      }
    };
    var rx = Ox(40614),
      Kx = Ox(40619),
      hx = Ox(40647),
      cx = hx.partial,
      Jx = hx.full,
      tx = Ox(40633),
      Sx = Ox(40649),
      Dx = Ox(40658),
      ox = 128,
      ix = 1 << 22,
      Xx = 1 << 22,
      Ix = Dx("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
      jx = Dx("lo===p0", ["p0"]),
      Nx = Dx("lo<p0", ["p0"]),
      Ax = Dx("hi<=p0", ["p0"]),
      fx = Dx("lo<=p0&&p0<=hi", ["p0"]),
      Tx = Dx("lo<p0&&p0<=hi", ["p0"]),
      ax = 6,
      Px = 2,
      zx = rx.mallocInt32(1024),
      Wx = rx.mallocDouble(1024);

    function Yx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx) {
      var Sx = ax * xx;
      zx[Sx] = Hx, zx[Sx + 1] = Ox, zx[Sx + 2] = rx, zx[Sx + 3] = Kx, zx[Sx + 4] = hx, zx[Sx + 5] = cx;
      var Dx = Px * xx;
      Wx[Dx] = Jx, Wx[Dx + 1] = tx
    }

    function Fx(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
      var ox = 2 * xx,
        ix = tx * ox,
        Xx = Sx[ix + Hx];
      xx: for (var Ix = Kx, jx = Kx * ox; Ix < hx; ++Ix, jx += ox) {
        var Nx = cx[jx + Hx],
          Ax = cx[jx + Hx + xx];
        if (!(Xx < Nx || Ax < Xx) && (!rx || Xx !== Nx)) {
          for (var fx, Tx = Jx[Ix], ax = Hx + 1; ax < xx; ++ax) {
            Nx = cx[jx + ax], Ax = cx[jx + ax + xx];
            var Px = Sx[ix + ax],
              zx = Sx[ix + ax + xx];
            if (Ax < Px || zx < Nx) continue xx
          }
          if (void 0 !== (fx = rx ? Ox(Dx, Tx) : Ox(Tx, Dx))) return fx
        }
      }
    }

    function ux(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx) {
      var Dx = 2 * xx,
        ox = Jx * Dx,
        ix = tx[ox + Hx];
      xx: for (var Xx = rx, Ix = rx * Dx; Xx < Kx; ++Xx, Ix += Dx) {
        var jx = cx[Xx];
        if (jx !== Sx) {
          var Nx = hx[Ix + Hx],
            Ax = hx[Ix + Hx + xx];
          if (!(ix < Nx || Ax < ix)) {
            for (var fx = Hx + 1; fx < xx; ++fx) {
              Nx = hx[Ix + fx], Ax = hx[Ix + fx + xx];
              var Tx = tx[ox + fx],
                ax = tx[ox + fx + xx];
              if (Ax < Tx || ax < Nx) continue xx
            }
            var Px = Ox(jx, Sx);
            if (void 0 !== Px) return Px
          }
        }
      }
    }
  },
  40649: (xx, Hx, Ox) => {
    xx.exports = function(xx, Hx, Ox, cx, Jx, tx) {
      if (cx <= Ox + 1) return Ox;
      var Sx = Ox,
        Dx = cx,
        ox = cx + Ox >>> 1,
        ix = 2 * xx,
        Xx = ox,
        Ix = Jx[ix * ox + Hx];
      for (; Sx < Dx;) {
        if (Dx - Sx < Kx) {
          hx(xx, Hx, Sx, Dx, Jx, tx), Ix = Jx[ix * ox + Hx];
          break
        }
        var jx = Dx - Sx,
          Nx = Math.random() * jx + Sx | 0,
          Ax = Jx[ix * Nx + Hx],
          fx = Math.random() * jx + Sx | 0,
          Tx = Jx[ix * fx + Hx],
          ax = Math.random() * jx + Sx | 0,
          Px = Jx[ix * ax + Hx];
        Ax <= Tx ? Px >= Tx ? (Xx = fx, Ix = Tx) : Ax >= Px ? (Xx = Nx, Ix = Ax) : (Xx = ax, Ix = Px) : Tx >= Px ? (Xx = fx, Ix = Tx) : Px >= Ax ? (Xx = Nx, Ix = Ax) : (Xx = ax, Ix = Px);
        for (var zx = ix * (Dx - 1), Wx = ix * Xx, Yx = 0; Yx < ix; ++Yx, ++zx, ++Wx) {
          var Fx = Jx[zx];
          Jx[zx] = Jx[Wx], Jx[Wx] = Fx
        }
        var ux = tx[Dx - 1];
        tx[Dx - 1] = tx[Xx], tx[Xx] = ux;
        for (zx = ix * (Dx - 1), Wx = ix * (Xx = rx(xx, Hx, Sx, Dx - 1, Jx, tx, Ix)), Yx = 0; Yx < ix; ++Yx, ++zx, ++Wx) {
          Fx = Jx[zx];
          Jx[zx] = Jx[Wx], Jx[Wx] = Fx
        }
        ux = tx[Dx - 1];
        if (tx[Dx - 1] = tx[Xx], tx[Xx] = ux, ox < Xx) {
          for (Dx = Xx - 1; Sx < Dx && Jx[ix * (Dx - 1) + Hx] === Ix;) Dx -= 1;
          Dx += 1
        } else {
          if (!(Xx < ox)) break;
          for (Sx = Xx + 1; Sx < Dx && Jx[ix * Sx + Hx] === Ix;) Sx += 1
        }
      }
      return rx(xx, Hx, Ox, ox, Jx, tx, Jx[ix * ox + Hx])
    };
    var rx = Ox(40658)("lo<p0", ["p0"]),
      Kx = 8;

    function hx(xx, Hx, Ox, rx, Kx, hx) {
      for (var cx = 2 * xx, Jx = cx * (Ox + 1) + Hx, tx = Ox + 1; tx < rx; ++tx, Jx += cx)
        for (var Sx = Kx[Jx], Dx = tx, ox = cx * (tx - 1); Dx > Ox && Kx[ox + Hx] > Sx; --Dx, ox -= cx) {
          for (var ix = ox, Xx = ox + cx, Ix = 0; Ix < cx; ++Ix, ++ix, ++Xx) {
            var jx = Kx[ix];
            Kx[ix] = Kx[Xx], Kx[Xx] = jx
          }
          var Nx = hx[Dx];
          hx[Dx] = hx[Dx - 1], hx[Dx - 1] = Nx
        }
    }
  },
  40658: xx => {
    xx.exports = function(xx, Ox) {
      var rx = "abcdef".split("").concat(Ox),
        Kx = [];
      xx.indexOf("lo") >= 0 && Kx.push("lo=e[k+n]");
      xx.indexOf("hi") >= 0 && Kx.push("hi=e[k+o]");
      return rx.push(Hx.replace("_", Kx.join()).replace("$", xx)), Function.apply(void 0, rx)
    };
    var Hx = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
  },
  40636: xx => {
    xx.exports = function(xx, rx) {
      rx <= 4 * Hx ? Ox(0, rx - 1, xx) : Sx(0, rx - 1, xx)
    };
    var Hx = 32;

    function Ox(xx, Hx, Ox) {
      for (var rx = 2 * (xx + 1), Kx = xx + 1; Kx <= Hx; ++Kx) {
        for (var hx = Ox[rx++], cx = Ox[rx++], Jx = Kx, tx = rx - 2; Jx-- > xx;) {
          var Sx = Ox[tx - 2],
            Dx = Ox[tx - 1];
          if (Sx < hx) break;
          if (Sx === hx && Dx < cx) break;
          Ox[tx] = Sx, Ox[tx + 1] = Dx, tx -= 2
        }
        Ox[tx] = hx, Ox[tx + 1] = cx
      }
    }

    function rx(xx, Hx, Ox) {
      Hx *= 2;
      var rx = Ox[xx *= 2],
        Kx = Ox[xx + 1];
      Ox[xx] = Ox[Hx], Ox[xx + 1] = Ox[Hx + 1], Ox[Hx] = rx, Ox[Hx + 1] = Kx
    }

    function Kx(xx, Hx, Ox) {
      Hx *= 2, Ox[xx *= 2] = Ox[Hx], Ox[xx + 1] = Ox[Hx + 1]
    }

    function hx(xx, Hx, Ox, rx) {
      Hx *= 2, Ox *= 2;
      var Kx = rx[xx *= 2],
        hx = rx[xx + 1];
      rx[xx] = rx[Hx], rx[xx + 1] = rx[Hx + 1], rx[Hx] = rx[Ox], rx[Hx + 1] = rx[Ox + 1], rx[Ox] = Kx, rx[Ox + 1] = hx
    }

    function cx(xx, Hx, Ox, rx, Kx) {
      Hx *= 2, Kx[xx *= 2] = Kx[Hx], Kx[Hx] = Ox, Kx[xx + 1] = Kx[Hx + 1], Kx[Hx + 1] = rx
    }

    function Jx(xx, Hx, Ox) {
      Hx *= 2;
      var rx = Ox[xx *= 2],
        Kx = Ox[Hx];
      return !(rx < Kx) && (rx !== Kx || Ox[xx + 1] > Ox[Hx + 1])
    }

    function tx(xx, Hx, Ox, rx) {
      var Kx = rx[xx *= 2];
      return Kx < Hx || Kx === Hx && rx[xx + 1] < Ox
    }

    function Sx(xx, Dx, ox) {
      var ix = (Dx - xx + 1) / 6 | 0,
        Xx = xx + ix,
        Ix = Dx - ix,
        jx = xx + Dx >> 1,
        Nx = jx - ix,
        Ax = jx + ix,
        fx = Xx,
        Tx = Nx,
        ax = jx,
        Px = Ax,
        zx = Ix,
        Wx = xx + 1,
        Yx = Dx - 1,
        Fx = 0;
      Jx(fx, Tx, ox) && (Fx = fx, fx = Tx, Tx = Fx), Jx(Px, zx, ox) && (Fx = Px, Px = zx, zx = Fx), Jx(fx, ax, ox) && (Fx = fx, fx = ax, ax = Fx), Jx(Tx, ax, ox) && (Fx = Tx, Tx = ax, ax = Fx), Jx(fx, Px, ox) && (Fx = fx, fx = Px, Px = Fx), Jx(ax, Px, ox) && (Fx = ax, ax = Px, Px = Fx), Jx(Tx, zx, ox) && (Fx = Tx, Tx = zx, zx = Fx), Jx(Tx, ax, ox) && (Fx = Tx, Tx = ax, ax = Fx), Jx(Px, zx, ox) && (Fx = Px, Px = zx, zx = Fx);
      for (var ux = ox[2 * Tx], dx = ox[2 * Tx + 1], Gx = ox[2 * Px], bx = ox[2 * Px + 1], Mx = 2 * fx, Qx = 2 * ax, mx = 2 * zx, sx = 2 * Xx, nx = 2 * jx, lx = 2 * Ix, ex = 0; ex < 2; ++ex) {
        var px = ox[Mx + ex],
          Ex = ox[Qx + ex],
          Rx = ox[mx + ex];
        ox[sx + ex] = px, ox[nx + ex] = Ex, ox[lx + ex] = Rx
      }
      Kx(Nx, xx, ox), Kx(Ax, Dx, ox);
      for (var Ux = Wx; Ux <= Yx; ++Ux)
        if (tx(Ux, ux, dx, ox)) Ux !== Wx && rx(Ux, Wx, ox), ++Wx;
        else if (!tx(Ux, Gx, bx, ox))
        for (;;) {
          if (tx(Yx, Gx, bx, ox)) {
            tx(Yx, ux, dx, ox) ? (hx(Ux, Wx, Yx, ox), ++Wx, --Yx) : (rx(Ux, Yx, ox), --Yx);
            break
          }
          if (--Yx < Ux) break
        }
      cx(xx, Wx - 1, ux, dx, ox), cx(Dx, Yx + 1, Gx, bx, ox), Wx - 2 - xx <= Hx ? Ox(xx, Wx - 2, ox) : Sx(xx, Wx - 2, ox), Dx - (Yx + 2) <= Hx ? Ox(Yx + 2, Dx, ox) : Sx(Yx + 2, Dx, ox), Yx - Wx <= Hx ? Ox(Wx, Yx, ox) : Sx(Wx, Yx, ox)
    }
  },
  40633: (xx, Hx, Ox) => {
    xx.exports = {
      init: function(xx) {
        var Hx = Kx.nextPow2(xx);
        tx.length < Hx && (rx.free(tx), tx = rx.mallocInt32(Hx));
        Sx.length < Hx && (rx.free(Sx), Sx = rx.mallocInt32(Hx));
        Dx.length < Hx && (rx.free(Dx), Dx = rx.mallocInt32(Hx));
        ox.length < Hx && (rx.free(ox), ox = rx.mallocInt32(Hx));
        ix.length < Hx && (rx.free(ix), ix = rx.mallocInt32(Hx));
        Xx.length < Hx && (rx.free(Xx), Xx = rx.mallocInt32(Hx));
        var Ox = 8 * Hx;
        Ix.length < Ox && (rx.free(Ix), Ix = rx.mallocDouble(Ox))
      },
      sweepBipartite: function(xx, Hx, Ox, rx, Kx, Jx, ix, Xx, Ax, fx) {
        for (var Tx = 0, ax = 2 * xx, Px = xx - 1, zx = ax - 1, Wx = Ox; Wx < rx; ++Wx) {
          var Yx = Jx[Wx],
            Fx = ax * Wx;
          Ix[Tx++] = Kx[Fx + Px], Ix[Tx++] = -(Yx + 1), Ix[Tx++] = Kx[Fx + zx], Ix[Tx++] = Yx
        }
        for (Wx = ix; Wx < Xx; ++Wx) {
          Yx = fx[Wx] + cx;
          var ux = ax * Wx;
          Ix[Tx++] = Ax[ux + Px], Ix[Tx++] = -Yx, Ix[Tx++] = Ax[ux + zx], Ix[Tx++] = Yx
        }
        var dx = Tx >>> 1;
        hx(Ix, dx);
        var Gx = 0,
          bx = 0;
        for (Wx = 0; Wx < dx; ++Wx) {
          var Mx = 0 | Ix[2 * Wx + 1];
          if (Mx >= cx) jx(Dx, ox, bx--, Mx = Mx - cx | 0);
          else if (Mx >= 0) jx(tx, Sx, Gx--, Mx);
          else if (Mx <= -cx) {
            Mx = -Mx - cx | 0;
            for (var Qx = 0; Qx < Gx; ++Qx) {
              if (void 0 !== (mx = Hx(tx[Qx], Mx))) return mx
            }
            Nx(Dx, ox, bx++, Mx)
          } else {
            Mx = -Mx - 1 | 0;
            for (Qx = 0; Qx < bx; ++Qx) {
              var mx;
              if (void 0 !== (mx = Hx(Mx, Dx[Qx]))) return mx
            }
            Nx(tx, Sx, Gx++, Mx)
          }
        }
      },
      sweepComplete: function(xx, Hx, Ox, rx, Kx, cx, Jx, Ax, fx, Tx) {
        for (var ax = 0, Px = 2 * xx, zx = xx - 1, Wx = Px - 1, Yx = Ox; Yx < rx; ++Yx) {
          var Fx = cx[Yx] + 1 << 1,
            ux = Px * Yx;
          Ix[ax++] = Kx[ux + zx], Ix[ax++] = -Fx, Ix[ax++] = Kx[ux + Wx], Ix[ax++] = Fx
        }
        for (Yx = Jx; Yx < Ax; ++Yx) {
          Fx = Tx[Yx] + 1 << 1;
          var dx = Px * Yx;
          Ix[ax++] = fx[dx + zx], Ix[ax++] = 1 | -Fx, Ix[ax++] = fx[dx + Wx], Ix[ax++] = 1 | Fx
        }
        var Gx = ax >>> 1;
        hx(Ix, Gx);
        var bx = 0,
          Mx = 0,
          Qx = 0;
        for (Yx = 0; Yx < Gx; ++Yx) {
          var mx = 0 | Ix[2 * Yx + 1],
            sx = 1 & mx;
          if (Yx < Gx - 1 && mx >> 1 === Ix[2 * Yx + 3] >> 1 && (sx = 2, Yx += 1), mx < 0) {
            for (var nx = -(mx >> 1) - 1, lx = 0; lx < Qx; ++lx) {
              if (void 0 !== (ex = Hx(ix[lx], nx))) return ex
            }
            if (0 !== sx)
              for (lx = 0; lx < bx; ++lx) {
                if (void 0 !== (ex = Hx(tx[lx], nx))) return ex
              }
            if (1 !== sx)
              for (lx = 0; lx < Mx; ++lx) {
                var ex;
                if (void 0 !== (ex = Hx(Dx[lx], nx))) return ex
              }
            0 === sx ? Nx(tx, Sx, bx++, nx) : 1 === sx ? Nx(Dx, ox, Mx++, nx) : 2 === sx && Nx(ix, Xx, Qx++, nx)
          } else {
            nx = (mx >> 1) - 1;
            0 === sx ? jx(tx, Sx, bx--, nx) : 1 === sx ? jx(Dx, ox, Mx--, nx) : 2 === sx && jx(ix, Xx, Qx--, nx)
          }
        }
      },
      scanBipartite: function(xx, Hx, Ox, rx, Kx, Jx, Dx, ox, ix, Xx, Ax, fx) {
        var Tx = 0,
          ax = 2 * xx,
          Px = Hx,
          zx = Hx + xx,
          Wx = 1,
          Yx = 1;
        rx ? Yx = cx : Wx = cx;
        for (var Fx = Kx; Fx < Jx; ++Fx) {
          var ux = Fx + Wx,
            dx = ax * Fx;
          Ix[Tx++] = Dx[dx + Px], Ix[Tx++] = -ux, Ix[Tx++] = Dx[dx + zx], Ix[Tx++] = ux
        }
        for (Fx = ix; Fx < Xx; ++Fx) {
          ux = Fx + Yx;
          var Gx = ax * Fx;
          Ix[Tx++] = Ax[Gx + Px], Ix[Tx++] = -ux
        }
        var bx = Tx >>> 1;
        hx(Ix, bx);
        var Mx = 0;
        for (Fx = 0; Fx < bx; ++Fx) {
          var Qx = 0 | Ix[2 * Fx + 1];
          if (Qx < 0) {
            var mx = !1;
            if ((ux = -Qx) >= cx ? (mx = !rx, ux -= cx) : (mx = !!rx, ux -= 1), mx) Nx(tx, Sx, Mx++, ux);
            else {
              var sx = fx[ux],
                nx = ax * ux,
                lx = Ax[nx + Hx + 1],
                ex = Ax[nx + Hx + 1 + xx];
              xx: for (var px = 0; px < Mx; ++px) {
                var Ex = tx[px],
                  Rx = ax * Ex;
                if (!(ex < Dx[Rx + Hx + 1] || Dx[Rx + Hx + 1 + xx] < lx)) {
                  for (var Ux = Hx + 2; Ux < xx; ++Ux)
                    if (Ax[nx + Ux + xx] < Dx[Rx + Ux] || Dx[Rx + Ux + xx] < Ax[nx + Ux]) continue xx;
                  var qx, Lx = ox[Ex];
                  if (void 0 !== (qx = rx ? Ox(sx, Lx) : Ox(Lx, sx))) return qx
                }
              }
            }
          } else jx(tx, Sx, Mx--, Qx - Wx)
        }
      },
      scanComplete: function(xx, Hx, Ox, rx, Kx, Jx, Sx, Dx, ox, ix, Xx) {
        for (var jx = 0, Nx = 2 * xx, Ax = Hx, fx = Hx + xx, Tx = rx; Tx < Kx; ++Tx) {
          var ax = Tx + cx,
            Px = Nx * Tx;
          Ix[jx++] = Jx[Px + Ax], Ix[jx++] = -ax, Ix[jx++] = Jx[Px + fx], Ix[jx++] = ax
        }
        for (Tx = Dx; Tx < ox; ++Tx) {
          ax = Tx + 1;
          var zx = Nx * Tx;
          Ix[jx++] = ix[zx + Ax], Ix[jx++] = -ax
        }
        var Wx = jx >>> 1;
        hx(Ix, Wx);
        var Yx = 0;
        for (Tx = 0; Tx < Wx; ++Tx) {
          var Fx = 0 | Ix[2 * Tx + 1];
          if (Fx < 0) {
            if ((ax = -Fx) >= cx) tx[Yx++] = ax - cx;
            else {
              var ux = Xx[ax -= 1],
                dx = Nx * ax,
                Gx = ix[dx + Hx + 1],
                bx = ix[dx + Hx + 1 + xx];
              xx: for (var Mx = 0; Mx < Yx; ++Mx) {
                var Qx = tx[Mx],
                  mx = Sx[Qx];
                if (mx === ux) break;
                var sx = Nx * Qx;
                if (!(bx < Jx[sx + Hx + 1] || Jx[sx + Hx + 1 + xx] < Gx)) {
                  for (var nx = Hx + 2; nx < xx; ++nx)
                    if (ix[dx + nx + xx] < Jx[sx + nx] || Jx[sx + nx + xx] < ix[dx + nx]) continue xx;
                  var lx = Ox(mx, ux);
                  if (void 0 !== lx) return lx
                }
              }
            }
          } else {
            for (ax = Fx - cx, Mx = Yx - 1; Mx >= 0; --Mx)
              if (tx[Mx] === ax) {
                for (nx = Mx + 1; nx < Yx; ++nx) tx[nx - 1] = tx[nx];
                break
              }-- Yx
          }
        }
      }
    };
    var rx = Ox(40614),
      Kx = Ox(40619),
      hx = Ox(40636),
      cx = 1 << 28,
      Jx = 1024,
      tx = rx.mallocInt32(Jx),
      Sx = rx.mallocInt32(Jx),
      Dx = rx.mallocInt32(Jx),
      ox = rx.mallocInt32(Jx),
      ix = rx.mallocInt32(Jx),
      Xx = rx.mallocInt32(Jx),
      Ix = rx.mallocDouble(8192);

    function jx(xx, Hx, Ox, rx) {
      var Kx = Hx[rx],
        hx = xx[Ox - 1];
      xx[Kx] = hx, Hx[hx] = Kx
    }

    function Nx(xx, Hx, Ox, rx) {
      xx[Ox] = rx, Hx[rx] = Ox
    }
  },
  40625: xx => {
    function Hx(xx, Ox, rx) {
      var Kx = 0 | xx[rx];
      if (Kx <= 0) return [];
      var hx, cx = new Array(Kx);
      if (rx === xx.length - 1)
        for (hx = 0; hx < Kx; ++hx) cx[hx] = Ox;
      else
        for (hx = 0; hx < Kx; ++hx) cx[hx] = Hx(xx, Ox, rx + 1);
      return cx
    }
    xx.exports = function(xx, Ox) {
      switch ("undefined" === typeof Ox && (Ox = 0), typeof xx) {
        case "number":
          if (xx > 0) return function(xx, Hx) {
            var Ox, rx;
            for (Ox = new Array(xx), rx = 0; rx < xx; ++rx) Ox[rx] = Hx;
            return Ox
          }(0 | xx, Ox);
          break;
        case "object":
          if ("number" === typeof xx.length) return Hx(xx, Ox, 0)
      }
      return []
    }
  },
  40566: (xx, Hx, Ox) => {
    xx.exports = function() {
      var xx = this;
      this.components = {}, this.comps = this.components;
      var Hx = this.components,
        Ox = 1,
        Kx = {},
        hx = [],
        cx = [],
        Jx = {
          timeout: !1,
          removals: [],
          multiComps: []
        };

      function tx(xx, Ox) {
        var rx = Hx[Ox],
          hx = Kx[Ox],
          cx = hx.hash[xx];
        cx && (hx.remove(xx), rx.aU && (rx.multi ? (cx.forEach((Hx => {
          Hx && rx.aU(xx, Hx)
        })), cx.length = 0) : rx.aU(xx, cx)), Jx.removals.push(hx), Sx())
      }

      function Sx() {
        Jx.timeout || (Jx.timeout = !0, setTimeout(Dx, 1))
      }

      function Dx() {
        Jx.timeout = !1, ox()
      }

      function ox() {
        Jx.multiComps.length && function(xx) {
          for (var Hx = 0; Hx < xx.length; Hx++) {
            var {
              entID: Ox,
              data: rx
            } = xx[Hx], Kx = rx.hash[Ox];
            if (Kx) {
              for (var hx = 0; hx < Kx.length; hx++) Kx[hx] || (Kx.splice(hx, 1), hx--);
              0 === Kx.length && (rx.remove(Ox), Jx.removals.push(rx))
            }
          }
          xx.length = 0
        }(Jx.multiComps), Jx.removals.length && function(xx) {
          for (var Hx = 0; Hx < xx.length; Hx++) {
            xx[Hx].flush()
          }
          xx.length = 0
        }(Jx.removals)
      }
      this.Lj = Kx, this._systems = hx, this._renderSystems = cx, this.m_ = function(Hx) {
        var rx = Ox++;
        return Array.isArray(Hx) && Hx.forEach((Hx => xx.YV(rx, Hx))), rx
      }, this.deleteEntity = function(Hx) {
        return Object.keys(Kx).forEach((xx => {
          Kx[xx].hash[Hx] && tx(Hx, xx)
        })), xx
      }, this.Urx = function(xx) {
        if (!xx) throw new Error("Missing component definition");
        var Ox = xx.name;
        if (!Ox) throw new Error("Component definition must have a name property.");
        if ("string" !== typeof Ox) throw new Error("Component name must be a string.");
        if ("" === Ox) throw new Error("Component name must be a non-empty string.");
        if (Kx[Ox]) throw new Error(`Component ${Ox} already exists.`);
        var Jx = {};
        return Jx.name = Ox, Jx.multi = !!xx.multi, Jx.order = isNaN(xx.order) ? 99 : xx.order, Jx.stateConstructor = xx.stateConstructor || null, Jx.state = xx.state || {}, Jx.lF = xx.lF || null, Jx.aU = xx.aU || null, Jx.system = xx.system || null, Jx.xG = xx.xG || null, Hx[Ox] = Jx, Kx[Ox] = new rx, Kx[Ox]._pendingMultiCleanup = !1, Kx[Ox]._multiCleanupIDs = Jx.multi ? [] : null, Jx.system && (hx.push(Ox), hx.sort(((xx, Ox) => Hx[xx].order - Hx[Ox].order))), Jx.xG && (cx.push(Ox), cx.sort(((xx, Ox) => Hx[xx].order - Hx[Ox].order))), Ox
      }, this.overwriteComponent = function(xx, Ox) {
        var rx = Hx[xx];
        if (!rx) throw new Error(`Unknown component: ${xx}`);
        if (!Ox) throw new Error("Missing component definition");
        if (rx.name !== Ox.name) throw new Error("Overwriting component must use the same name property.");
        var Jx = {};
        Jx.name = xx, Jx.multi = !!Ox.multi, Jx.order = isNaN(Ox.order) ? 99 : Ox.order, Jx.state = Ox.state || {}, Jx.lF = Ox.lF || null, Jx.aU = Ox.aU || null, Jx.system = Ox.system || null, Jx.xG = Ox.xG || null, Hx[xx] = Jx, Kx[xx]._pendingMultiCleanup = !1, Kx[xx]._multiCleanupIDs = Jx.multi ? [] : null;
        var tx = hx.indexOf(xx);
        Jx.system && tx < 0 && hx.push(xx), !Jx.system && tx >= 0 && hx.splice(tx, 1), hx.sort(((xx, Ox) => Hx[xx].order - Hx[Ox].order));
        var Sx = cx.indexOf(xx);
        Jx.xG && Sx < 0 && cx.push(xx), !Jx.xG && Sx >= 0 && cx.splice(Sx, 1), cx.sort(((xx, Ox) => Hx[xx].order - Hx[Ox].order));
        var Dx = Jx.state;
        return this.XV(xx).forEach((xx => {
          for (var Hx in Dx) Hx in xx || (xx[Hx] = Dx[Hx]);
          Jx.lF && Jx.lF(xx.zV, xx)
        })), xx
      }, this.deleteComponent = function(Ox) {
        var rx = Kx[Ox];
        if (!rx) throw new Error(`Unknown component: ${Ox}`);
        rx.flush(), rx.list.forEach((xx => {
          xx && tx(xx.zV || xx[0].zV, Ox)
        }));
        var Jx = hx.indexOf(Ox),
          Sx = cx.indexOf(Ox);
        return Jx > -1 && hx.splice(Jx, 1), Sx > -1 && cx.splice(Sx, 1), Kx[Ox].dispose(), delete Kx[Ox], delete Hx[Ox], xx
      }, this.YV = function(xx, Ox, rx) {
        var hx, cx = Hx[Ox],
          Jx = Kx[Ox];
        if (!Jx) throw new Error(`Unknown component: ${Ox}.`);
        if (Jx.hash[xx] && !cx.multi) throw new Error(`Entity ${xx} already has component: ${Ox}.`);
        if (cx.stateConstructor) {
          if (!(hx = new cx.stateConstructor).hasOwnProperty("zV")) throw new Error(`Component ${cx.name} stateConstructor type does not have property __id`);
          Object.assign(hx, cx.state, rx)
        } else hx = {
          zV: xx,
          ...cx.state,
          ...rx
        };
        if (hx.zV = xx, cx.multi) {
          var tx = Jx.hash[xx];
          tx || (tx = [], Jx.add(xx, tx)), tx.push(hx)
        } else Jx.add(xx, hx);
        return cx.lF && cx.lF(xx, hx), this
      }, this.pOx = function(xx, Hx) {
        var Ox = Kx[Hx];
        if (!Ox) throw new Error(`Unknown component: ${Hx}.`);
        return !!Ox.hash[xx]
      }, this.mV = function(Hx, Ox) {
        if (!Kx[Ox]) throw new Error(`Unknown component: ${Ox}.`);
        return tx(Hx, Ox), xx
      }, this.getState = function(xx, Hx) {
        var Ox = Kx[Hx];
        if (!Ox) throw new Error(`Unknown component: ${Hx}.`);
        return Ox.hash[xx]
      }, this.XV = function(xx) {
        var Hx = Kx[xx];
        if (!Hx) throw new Error(`Unknown component: ${xx}.`);
        return ox(), Hx.list
      }, this.arx = function(xx) {
        if (!Kx[xx]) throw new Error(`Unknown component: ${xx}.`);
        var Hx = Kx[xx].hash;
        return xx => Hx[xx]
      }, this.urx = function(xx) {
        if (!Kx[xx]) throw new Error(`Unknown component: ${xx}.`);
        var Hx = Kx[xx].hash;
        return xx => !!Hx[xx]
      }, this.xi = function(Ox) {
        ox();
        for (var rx = 0; rx < hx.length; rx++) {
          var cx = hx[rx],
            Jx = Hx[cx],
            tx = Kx[cx];
          Jx.system(Ox, tx.list), ox()
        }
        return xx
      }, this.render = function(Ox) {
        ox();
        for (var rx = 0; rx < cx.length; rx++) {
          var hx = cx[rx],
            Jx = Hx[hx],
            tx = Kx[hx];
          Jx.xG(Ox, tx.list), ox()
        }
        return xx
      }, this.removeMultiComponent = function(Ox, rx, hx) {
        var cx = Hx[rx],
          tx = Kx[rx];
        if (!tx) throw new Error(`Unknown component: ${rx}.`);
        if (!cx.multi) throw new Error("removeMultiComponent called on non-multi component");
        return function(xx, Hx, Ox, rx) {
          var Kx = Ox.hash[xx];
          if (Kx) {
            var hx = Kx[rx];
            hx && (Kx[rx] = null, Hx.aU && Hx.aU(xx, hx), Jx.multiComps.push({
              entID: xx,
              data: Ox
            }), Sx())
          }
        }(Ox, cx, tx, hx), xx
      }
    };
    var rx = Ox(40575)
  },
  40575: xx => {
    function Hx(xx, Hx) {
      var Ox = xx._map[Hx];
      if (delete xx.hash[Hx], delete xx._map[Hx], Ox === xx.list.length - 1) xx.list.pop(), xx._idList.pop();
      else {
        var rx = xx.list.pop();
        xx.list[Ox] = rx;
        var Kx = xx._idList.pop();
        xx._idList[Ox] = Kx, xx._map[Kx] = Ox
      }
    }
    xx.exports = class {
      constructor() {
        this.list = [], this.hash = {}, this._map = {}, this._idList = [], this._pendingRemovals = []
      }
      add(xx, Hx) {
        if ("number" === typeof this._map[xx]) {
          var Ox = this._map[xx];
          this.hash[xx] = Hx, this.list[Ox] = Hx, this._idList[Ox] = xx
        } else this._map[xx] = this.list.length, this.hash[xx] = Hx, this.list.push(Hx), this._idList.push(xx)
      }
      remove(xx) {
        var Hx = this._map[xx];
        this.hash[xx] = null, this.list[Hx] = null, this._pendingRemovals.push(xx)
      }
      dispose() {
        this.list = null, this.hash = null, this._map = null, this._idList = null, this._pendingRemovals.length = 0
      }
      flush() {
        for (var xx = 0; xx < this._pendingRemovals.length; xx++) {
          var Ox = this._pendingRemovals[xx];
          null === this.hash[Ox] && Hx(this, Ox)
        }
        this._pendingRemovals.length = 0
      }
    }
  },
  40399: (xx, Hx, Ox) => {
    xx = Ox.nmd(xx);
    var rx = "__lodash_hash_undefined__",
      Kx = 9007199254740991,
      hx = "[object Arguments]",
      cx = "[object Boolean]",
      Jx = "[object Date]",
      tx = "[object Function]",
      Sx = "[object GeneratorFunction]",
      Dx = "[object Map]",
      ox = "[object Number]",
      ix = "[object Object]",
      Xx = "[object Promise]",
      Ix = "[object RegExp]",
      jx = "[object Set]",
      Nx = "[object String]",
      Ax = "[object Symbol]",
      fx = "[object WeakMap]",
      Tx = "[object ArrayBuffer]",
      ax = "[object DataView]",
      Px = "[object Float32Array]",
      zx = "[object Float64Array]",
      Wx = "[object Int8Array]",
      Yx = "[object Int16Array]",
      Fx = "[object Int32Array]",
      ux = "[object Uint8Array]",
      dx = "[object Uint8ClampedArray]",
      Gx = "[object Uint16Array]",
      bx = "[object Uint32Array]",
      Mx = /\w*$/,
      Qx = /^\[object .+?Constructor\]$/,
      mx = /^(?:0|[1-9]\d*)$/,
      sx = {};
    sx[hx] = sx["[object Array]"] = sx[Tx] = sx[ax] = sx[cx] = sx[Jx] = sx[Px] = sx[zx] = sx[Wx] = sx[Yx] = sx[Fx] = sx[Dx] = sx[ox] = sx[ix] = sx[Ix] = sx[jx] = sx[Nx] = sx[Ax] = sx[ux] = sx[dx] = sx[Gx] = sx[bx] = !0, sx["[object Error]"] = sx[tx] = sx[fx] = !1;
    var nx = "object" == typeof Ox.g && Ox.g && Ox.g.Object === Object && Ox.g,
      lx = "object" == typeof self && self && self.Object === Object && self,
      ex = nx || lx || Function("return this")(),
      px = Hx && !Hx.nodeType && Hx,
      Ex = px && xx && !xx.nodeType && xx,
      Rx = Ex && Ex.exports === px;

    function Ux(xx, Hx) {
      return xx.set(Hx[0], Hx[1]), xx
    }

    function qx(xx, Hx) {
      return xx.add(Hx), xx
    }

    function Lx(xx, Hx, Ox, rx) {
      var Kx = -1,
        hx = xx ? xx.length : 0;
      for (rx && hx && (Ox = xx[++Kx]); ++Kx < hx;) Ox = Hx(Ox, xx[Kx], Kx, xx);
      return Ox
    }

    function Vx(xx) {
      var Hx = !1;
      if (null != xx && "function" != typeof xx.toString) try {
        Hx = !!(xx + "")
      } catch (Ox) {}
      return Hx
    }

    function wx(xx) {
      var Hx = -1,
        Ox = Array(xx.size);
      return xx.forEach((function(xx, rx) {
        Ox[++Hx] = [rx, xx]
      })), Ox
    }

    function Bx(xx, Hx) {
      return function(Ox) {
        return xx(Hx(Ox))
      }
    }

    function Zx(xx) {
      var Hx = -1,
        Ox = Array(xx.size);
      return xx.forEach((function(xx) {
        Ox[++Hx] = xx
      })), Ox
    }
    var gx = Array.prototype,
      Cx = Function.prototype,
      kx = Object.prototype,
      yx = ex["__core-js_shared__"],
      vx = function() {
        var xx = /[^.]+$/.exec(yx && yx.keys && yx.keys.IE_PROTO || "");
        return xx ? "Symbol(src)_1." + xx : ""
      }(),
      xH = Cx.toString,
      HH = kx.hasOwnProperty,
      OH = kx.toString,
      rH = RegExp("^" + xH.call(HH).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
      KH = Rx ? ex.Po : void 0,
      hH = ex.Symbol,
      cH = ex.Uint8Array,
      JH = Bx(Object.getPrototypeOf, Object),
      tH = Object.create,
      SH = kx.propertyIsEnumerable,
      DH = gx.splice,
      oH = Object.getOwnPropertySymbols,
      iH = KH ? KH.isBuffer : void 0,
      XH = Bx(Object.keys, Object),
      IH = RH(ex, "DataView"),
      jH = RH(ex, "Map"),
      NH = RH(ex, "Promise"),
      AH = RH(ex, "Set"),
      fH = RH(ex, "WeakMap"),
      TH = RH(Object, "create"),
      aH = wH(IH),
      PH = wH(jH),
      zH = wH(NH),
      WH = wH(AH),
      YH = wH(fH),
      FH = hH ? hH.prototype : void 0,
      uH = FH ? FH.valueOf : void 0;

    function dH(xx) {
      var Hx = -1,
        Ox = xx ? xx.length : 0;
      for (this.clear(); ++Hx < Ox;) {
        var rx = xx[Hx];
        this.set(rx[0], rx[1])
      }
    }

    function GH(xx) {
      var Hx = -1,
        Ox = xx ? xx.length : 0;
      for (this.clear(); ++Hx < Ox;) {
        var rx = xx[Hx];
        this.set(rx[0], rx[1])
      }
    }

    function bH(xx) {
      var Hx = -1,
        Ox = xx ? xx.length : 0;
      for (this.clear(); ++Hx < Ox;) {
        var rx = xx[Hx];
        this.set(rx[0], rx[1])
      }
    }

    function MH(xx) {
      this.__data__ = new GH(xx)
    }

    function QH(xx, Hx) {
      var Ox = ZH(xx) || function(xx) {
          return function(xx) {
            return function(xx) {
              return !!xx && "object" == typeof xx
            }(xx) && gH(xx)
          }(xx) && HH.call(xx, "callee") && (!SH.call(xx, "callee") || OH.call(xx) == hx)
        }(xx) ? function(xx, Hx) {
          for (var Ox = -1, rx = Array(xx); ++Ox < xx;) rx[Ox] = Hx(Ox);
          return rx
        }(xx.length, String) : [],
        rx = Ox.length,
        Kx = !!rx;
      for (var cx in xx) !Hx && !HH.call(xx, cx) || Kx && ("length" == cx || LH(cx, rx)) || Ox.push(cx);
      return Ox
    }

    function mH(xx, Hx, Ox) {
      var rx = xx[Hx];
      HH.call(xx, Hx) && BH(rx, Ox) && (void 0 !== Ox || Hx in xx) || (xx[Hx] = Ox)
    }

    function sH(xx, Hx) {
      for (var Ox = xx.length; Ox--;)
        if (BH(xx[Ox][0], Hx)) return Ox;
      return -1
    }

    function nH(xx, Hx, Ox, rx, Kx, Xx, fx) {
      var Qx;
      if (rx && (Qx = Xx ? rx(xx, Kx, Xx, fx) : rx(xx)), void 0 !== Qx) return Qx;
      if (!yH(xx)) return xx;
      var mx = ZH(xx);
      if (mx) {
        if (Qx = function(xx) {
            var Hx = xx.length,
              Ox = xx.constructor(Hx);
            Hx && "string" == typeof xx[0] && HH.call(xx, "index") && (Ox.index = xx.index, Ox.input = xx.input);
            return Ox
          }(xx), !Hx) return function(xx, Hx) {
          var Ox = -1,
            rx = xx.length;
          Hx || (Hx = Array(rx));
          for (; ++Ox < rx;) Hx[Ox] = xx[Ox];
          return Hx
        }(xx, Qx)
      } else {
        var nx = qH(xx),
          lx = nx == tx || nx == Sx;
        if (CH(xx)) return function(xx, Hx) {
          if (Hx) return xx.slice();
          var Ox = new xx.constructor(xx.length);
          return xx.copy(Ox), Ox
        }(xx, Hx);
        if (nx == ix || nx == hx || lx && !Xx) {
          if (Vx(xx)) return Xx ? xx : {};
          if (Qx = function(xx) {
              return "function" != typeof xx.constructor || VH(xx) ? {} : (Hx = JH(xx), yH(Hx) ? tH(Hx) : {});
              var Hx
            }(lx ? {} : xx), !Hx) return function(xx, Hx) {
            return pH(xx, UH(xx), Hx)
          }(xx, function(xx, Hx) {
            return xx && pH(Hx, vH(Hx), xx)
          }(Qx, xx))
        } else {
          if (!sx[nx]) return Xx ? xx : {};
          Qx = function(xx, Hx, Ox, rx) {
            var Kx = xx.constructor;
            switch (Hx) {
              case Tx:
                return eH(xx);
              case cx:
              case Jx:
                return new Kx(+xx);
              case ax:
                return function(xx, Hx) {
                  var Ox = Hx ? eH(xx.buffer) : xx.buffer;
                  return new xx.constructor(Ox, xx.byteOffset, xx.byteLength)
                }(xx, rx);
              case Px:
              case zx:
              case Wx:
              case Yx:
              case Fx:
              case ux:
              case dx:
              case Gx:
              case bx:
                return function(xx, Hx) {
                  var Ox = Hx ? eH(xx.buffer) : xx.buffer;
                  return new xx.constructor(Ox, xx.byteOffset, xx.length)
                }(xx, rx);
              case Dx:
                return function(xx, Hx, Ox) {
                  var rx = Hx ? Ox(wx(xx), !0) : wx(xx);
                  return Lx(rx, Ux, new xx.constructor)
                }(xx, rx, Ox);
              case ox:
              case Nx:
                return new Kx(xx);
              case Ix:
                return function(xx) {
                  var Hx = new xx.constructor(xx.source, Mx.exec(xx));
                  return Hx.lastIndex = xx.lastIndex, Hx
                }(xx);
              case jx:
                return function(xx, Hx, Ox) {
                  var rx = Hx ? Ox(Zx(xx), !0) : Zx(xx);
                  return Lx(rx, qx, new xx.constructor)
                }(xx, rx, Ox);
              case Ax:
                return hx = xx, uH ? Object(uH.call(hx)) : {}
            }
            var hx
          }(xx, nx, nH, Hx)
        }
      }
      fx || (fx = new MH);
      var ex = fx.get(xx);
      if (ex) return ex;
      if (fx.set(xx, Qx), !mx) var px = Ox ? function(xx) {
        return function(xx, Hx, Ox) {
          var rx = Hx(xx);
          return ZH(xx) ? rx : function(xx, Hx) {
            for (var Ox = -1, rx = Hx.length, Kx = xx.length; ++Ox < rx;) xx[Kx + Ox] = Hx[Ox];
            return xx
          }(rx, Ox(xx))
        }(xx, vH, UH)
      }(xx) : vH(xx);
      return function(xx, Hx) {
        for (var Ox = -1, rx = xx ? xx.length : 0; ++Ox < rx && !1 !== Hx(xx[Ox], Ox, xx););
      }(px || xx, (function(Kx, hx) {
        px && (Kx = xx[hx = Kx]), mH(Qx, hx, nH(Kx, Hx, Ox, rx, hx, xx, fx))
      })), Qx
    }

    function lH(xx) {
      return !(!yH(xx) || (Hx = xx, vx && vx in Hx)) && (kH(xx) || Vx(xx) ? rH : Qx).test(wH(xx));
      var Hx
    }

    function eH(xx) {
      var Hx = new xx.constructor(xx.byteLength);
      return new cH(Hx).set(new cH(xx)), Hx
    }

    function pH(xx, Hx, Ox, rx) {
      Ox || (Ox = {});
      for (var Kx = -1, hx = Hx.length; ++Kx < hx;) {
        var cx = Hx[Kx],
          Jx = rx ? rx(Ox[cx], xx[cx], cx, Ox, xx) : void 0;
        mH(Ox, cx, void 0 === Jx ? xx[cx] : Jx)
      }
      return Ox
    }

    function EH(xx, Hx) {
      var Ox = xx.__data__;
      return function(xx) {
        var Hx = typeof xx;
        return "string" == Hx || "number" == Hx || "symbol" == Hx || "boolean" == Hx ? "__proto__" !== xx : null === xx
      }(Hx) ? Ox["string" == typeof Hx ? "string" : "hash"] : Ox.map
    }

    function RH(xx, Hx) {
      var Ox = function(xx, Hx) {
        return null == xx ? void 0 : xx[Hx]
      }(xx, Hx);
      return lH(Ox) ? Ox : void 0
    }
    dH.prototype.clear = function() {
      this.__data__ = TH ? TH(null) : {}
    }, dH.prototype.delete = function(xx) {
      return this.has(xx) && delete this.__data__[xx]
    }, dH.prototype.get = function(xx) {
      var Hx = this.__data__;
      if (TH) {
        var Ox = Hx[xx];
        return Ox === rx ? void 0 : Ox
      }
      return HH.call(Hx, xx) ? Hx[xx] : void 0
    }, dH.prototype.has = function(xx) {
      var Hx = this.__data__;
      return TH ? void 0 !== Hx[xx] : HH.call(Hx, xx)
    }, dH.prototype.set = function(xx, Hx) {
      return this.__data__[xx] = TH && void 0 === Hx ? rx : Hx, this
    }, GH.prototype.clear = function() {
      this.__data__ = []
    }, GH.prototype.delete = function(xx) {
      var Hx = this.__data__,
        Ox = sH(Hx, xx);
      return !(Ox < 0) && (Ox == Hx.length - 1 ? Hx.pop() : DH.call(Hx, Ox, 1), !0)
    }, GH.prototype.get = function(xx) {
      var Hx = this.__data__,
        Ox = sH(Hx, xx);
      return Ox < 0 ? void 0 : Hx[Ox][1]
    }, GH.prototype.has = function(xx) {
      return sH(this.__data__, xx) > -1
    }, GH.prototype.set = function(xx, Hx) {
      var Ox = this.__data__,
        rx = sH(Ox, xx);
      return rx < 0 ? Ox.push([xx, Hx]) : Ox[rx][1] = Hx, this
    }, bH.prototype.clear = function() {
      this.__data__ = {
        hash: new dH,
        map: new(jH || GH),
        string: new dH
      }
    }, bH.prototype.delete = function(xx) {
      return EH(this, xx).delete(xx)
    }, bH.prototype.get = function(xx) {
      return EH(this, xx).get(xx)
    }, bH.prototype.has = function(xx) {
      return EH(this, xx).has(xx)
    }, bH.prototype.set = function(xx, Hx) {
      return EH(this, xx).set(xx, Hx), this
    }, MH.prototype.clear = function() {
      this.__data__ = new GH
    }, MH.prototype.delete = function(xx) {
      return this.__data__.delete(xx)
    }, MH.prototype.get = function(xx) {
      return this.__data__.get(xx)
    }, MH.prototype.has = function(xx) {
      return this.__data__.has(xx)
    }, MH.prototype.set = function(xx, Hx) {
      var Ox = this.__data__;
      if (Ox instanceof GH) {
        var rx = Ox.__data__;
        if (!jH || rx.length < 199) return rx.push([xx, Hx]), this;
        Ox = this.__data__ = new bH(rx)
      }
      return Ox.set(xx, Hx), this
    };
    var UH = oH ? Bx(oH, Object) : function() {
        return []
      },
      qH = function(xx) {
        return OH.call(xx)
      };

    function LH(xx, Hx) {
      return !!(Hx = null == Hx ? Kx : Hx) && ("number" == typeof xx || mx.test(xx)) && xx > -1 && xx % 1 == 0 && xx < Hx
    }

    function VH(xx) {
      var Hx = xx && xx.constructor;
      return xx === ("function" == typeof Hx && Hx.prototype || kx)
    }

    function wH(xx) {
      if (null != xx) {
        try {
          return xH.call(xx)
        } catch (Hx) {}
        try {
          return xx + ""
        } catch (Hx) {}
      }
      return ""
    }

    function BH(xx, Hx) {
      return xx === Hx || xx !== xx && Hx !== Hx
    }(IH && qH(new IH(new ArrayBuffer(1))) != ax || jH && qH(new jH) != Dx || NH && qH(NH.resolve()) != Xx || AH && qH(new AH) != jx || fH && qH(new fH) != fx) && (qH = function(xx) {
      var Hx = OH.call(xx),
        Ox = Hx == ix ? xx.constructor : void 0,
        rx = Ox ? wH(Ox) : void 0;
      if (rx) switch (rx) {
        case aH:
          return ax;
        case PH:
          return Dx;
        case zH:
          return Xx;
        case WH:
          return jx;
        case YH:
          return fx
      }
      return Hx
    });
    var ZH = Array.isArray;

    function gH(xx) {
      return null != xx && function(xx) {
        return "number" == typeof xx && xx > -1 && xx % 1 == 0 && xx <= Kx
      }(xx.length) && !kH(xx)
    }
    var CH = iH || function() {
      return !1
    };

    function kH(xx) {
      var Hx = yH(xx) ? OH.call(xx) : "";
      return Hx == tx || Hx == Sx
    }

    function yH(xx) {
      var Hx = typeof xx;
      return !!xx && ("object" == Hx || "function" == Hx)
    }

    function vH(xx) {
      return gH(xx) ? QH(xx) : function(xx) {
        if (!VH(xx)) return XH(xx);
        var Hx = [];
        for (var Ox in Object(xx)) HH.call(xx, Ox) && "constructor" != Ox && Hx.push(Ox);
        return Hx
      }(xx)
    }
    xx.exports = function(xx) {
      return nH(xx, !0, !0)
    }
  },
  40788: xx => {
    function Hx(xx, Hx, Ox) {
      for (var rx = xx.length, Kx = -1 / 0, hx = 1 / 0, cx = 0; cx < rx; cx++) {
        var Jx = (Ox[0][cx] - xx[cx]) / Hx[cx],
          tx = (Ox[1][cx] - xx[cx]) / Hx[cx];
        if (Jx > tx) {
          var Sx = Jx;
          Jx = tx, tx = Sx
        }
        if (tx < Kx || Jx > hx) return 1 / 0;
        Jx > Kx && (Kx = Jx), tx < hx && (hx = tx)
      }
      return Kx > hx ? 1 / 0 : Kx
    }
    xx.exports = function(xx, Ox, rx, Kx) {
      var hx = Hx(Ox, rx, Kx);
      if (hx === 1 / 0) xx = null;
      else {
        xx = xx || [];
        for (var cx = 0; cx < Ox.length; cx++) xx[cx] = Ox[cx] + rx[cx] * hx
      }
      return xx
    }, xx.exports.distance = Hx
  },
  40081: (xx, Hx, Ox) => {
    var rx = Ox(40083);

    function Kx(xx) {
      for (var Hx, Ox, Kx = 0, hx = xx.length, cx = 0; cx < xx.length;) {
        for (Hx = xx[cx], Ox = 0; cx < hx && xx[cx] === Hx;) ++cx, ++Ox;
        Kx += rx.log2(Ox) / 7 | 0, Kx += rx.log2(Hx >>> 0) / 7 | 0, Kx += 2
      }
      return Kx
    }
    Hx.size = Kx, Hx.encode = function(xx, Hx) {
      Hx || (Hx = new Uint8Array(Kx(xx)));
      for (var Ox, rx, hx = 0, cx = Hx.length, Jx = 0; Jx < xx.length;) {
        for (Ox = xx[Jx], rx = 0; Jx < xx.length && xx[Jx] === Ox;) ++Jx, ++rx;
        for (; hx < cx && rx >= 128;) Hx[hx++] = 128 + (127 & rx), rx >>>= 7;
        if (hx >= cx) throw new Error("RLE buffer overflow");
        for (Hx[hx++] = rx, Ox >>>= 0; hx < cx && Ox >= 128;) Hx[hx++] = 128 + (127 & Ox), Ox >>>= 7;
        if (hx >= cx) throw new Error("RLE buffer overflow");
        Hx[hx++] = Ox
      }
      return Hx
    }, Hx.decode = function(xx, Hx) {
      for (var Ox, rx, Kx, hx, cx = Hx.length, Jx = xx.length, tx = 0, Sx = 0; Sx < Jx;) {
        for (Ox = 0, rx = 0; Sx < Jx && xx[Sx] >= 128;) Ox += (127 & xx[Sx++]) << rx, rx += 7;
        if (Ox += xx[Sx++] << rx, Sx >= Jx) throw new Error("RLE buffer underrun");
        if (tx + Ox > cx) throw new Error("Chunk buffer overflow");
        for (Kx = 0, rx = 0; Sx < Jx && xx[Sx] >= 128;) Kx += (127 & xx[Sx++]) << rx, rx += 7;
        if (Sx >= Jx) throw new Error("RLE buffer underrun");
        for (Kx += xx[Sx++] << rx, hx = 0; hx < Ox; ++hx) Hx[tx++] = Kx
      }
      return Hx
    }
  },
  40083: (xx, Hx) => {
    function Ox(xx) {
      var Hx = 32;
      return (xx &= -xx) && Hx--, 65535 & xx && (Hx -= 16), 16711935 & xx && (Hx -= 8), 252645135 & xx && (Hx -= 4), 858993459 & xx && (Hx -= 2), 1431655765 & xx && (Hx -= 1), Hx
    }
    Hx.INT_BITS = 32, Hx.INT_MAX = 2147483647, Hx.INT_MIN = -1 << 31, Hx.sign = function(xx) {
      return (xx > 0) - (xx < 0)
    }, Hx.abs = function(xx) {
      var Hx = xx >> 31;
      return (xx ^ Hx) - Hx
    }, Hx.min = function(xx, Hx) {
      return Hx ^ (xx ^ Hx) & -(xx < Hx)
    }, Hx.max = function(xx, Hx) {
      return xx ^ (xx ^ Hx) & -(xx < Hx)
    }, Hx.isPow2 = function(xx) {
      return !(xx & xx - 1) && !!xx
    }, Hx.log2 = function(xx) {
      var Hx, Ox;
      return Hx = (xx > 65535) << 4, Hx |= Ox = ((xx >>>= Hx) > 255) << 3, Hx |= Ox = ((xx >>>= Ox) > 15) << 2, (Hx |= Ox = ((xx >>>= Ox) > 3) << 1) | (xx >>>= Ox) >> 1
    }, Hx.log10 = function(xx) {
      return xx >= 1e9 ? 9 : xx >= 1e8 ? 8 : xx >= 1e7 ? 7 : xx >= 1e6 ? 6 : xx >= 1e5 ? 5 : xx >= 1e4 ? 4 : xx >= 1e3 ? 3 : xx >= 100 ? 2 : xx >= 10 ? 1 : 0
    }, Hx.popCount = function(xx) {
      return 16843009 * ((xx = (858993459 & (xx -= xx >>> 1 & 1431655765)) + (xx >>> 2 & 858993459)) + (xx >>> 4) & 252645135) >>> 24
    }, Hx.countTrailingZeros = Ox, Hx.nextPow2 = function(xx) {
      return xx += 0 === xx, --xx, xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) + 1
    }, Hx.prevPow2 = function(xx) {
      return xx |= xx >>> 1, xx |= xx >>> 2, xx |= xx >>> 4, xx |= xx >>> 8, (xx |= xx >>> 16) - (xx >>> 1)
    }, Hx.parity = function(xx) {
      return xx ^= xx >>> 16, xx ^= xx >>> 8, xx ^= xx >>> 4, 27030 >>> (xx &= 15) & 1
    };
    var rx = new Array(256);
    ! function(xx) {
      for (var Hx = 0; Hx < 256; ++Hx) {
        var Ox = Hx,
          rx = Hx,
          Kx = 7;
        for (Ox >>>= 1; Ox; Ox >>>= 1) rx <<= 1, rx |= 1 & Ox, --Kx;
        xx[Hx] = rx << Kx & 255
      }
    }(rx), Hx.reverse = function(xx) {
      return rx[255 & xx] << 24 | rx[xx >>> 8 & 255] << 16 | rx[xx >>> 16 & 255] << 8 | rx[xx >>> 24 & 255]
    }, Hx.interleave2 = function(xx, Hx) {
      return (xx = 1431655765 & ((xx = 858993459 & ((xx = 252645135 & ((xx = 16711935 & ((xx &= 65535) | xx << 8)) | xx << 4)) | xx << 2)) | xx << 1)) | (Hx = 1431655765 & ((Hx = 858993459 & ((Hx = 252645135 & ((Hx = 16711935 & ((Hx &= 65535) | Hx << 8)) | Hx << 4)) | Hx << 2)) | Hx << 1)) << 1
    }, Hx.deinterleave2 = function(xx, Hx) {
      return (xx = 65535 & ((xx = 16711935 & ((xx = 252645135 & ((xx = 858993459 & ((xx = xx >>> Hx & 1431655765) | xx >>> 1)) | xx >>> 2)) | xx >>> 4)) | xx >>> 16)) << 16 >> 16
    }, Hx.interleave3 = function(xx, Hx, Ox) {
      return xx = 1227133513 & ((xx = 3272356035 & ((xx = 251719695 & ((xx = 4278190335 & ((xx &= 1023) | xx << 16)) | xx << 8)) | xx << 4)) | xx << 2), (xx |= (Hx = 1227133513 & ((Hx = 3272356035 & ((Hx = 251719695 & ((Hx = 4278190335 & ((Hx &= 1023) | Hx << 16)) | Hx << 8)) | Hx << 4)) | Hx << 2)) << 1) | (Ox = 1227133513 & ((Ox = 3272356035 & ((Ox = 251719695 & ((Ox = 4278190335 & ((Ox &= 1023) | Ox << 16)) | Ox << 8)) | Ox << 4)) | Ox << 2)) << 2
    }, Hx.deinterleave3 = function(xx, Hx) {
      return (xx = 1023 & ((xx = 4278190335 & ((xx = 251719695 & ((xx = 3272356035 & ((xx = xx >>> Hx & 1227133513) | xx >>> 2)) | xx >>> 4)) | xx >>> 8)) | xx >>> 16)) << 22 >> 22
    }, Hx.nextCombination = function(xx) {
      var Hx = xx | xx - 1;
      return Hx + 1 | (~Hx & -~Hx) - 1 >>> Ox(xx) + 1
    }
  },
  39549: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      Color3: () => rx.e,
      e: () => rx.g
    });
    var rx = Ox(39555);
    (0, rx.h)()
  },
  40111: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Kx
    });
    var rx = Ox(40114);
    class Kx {
      static GetPlanes(xx) {
        const Hx = [];
        for (let Ox = 0; Ox < 6; Ox++) Hx.push(new rx.b(0, 0, 0, 0));
        return Kx.GetPlanesToRef(xx, Hx), Hx
      }
      static GetNearPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[2], Hx.normal.y = Ox[7] + Ox[6], Hx.normal.z = Ox[11] + Ox[10], Hx.d = Ox[15] + Ox[14], Hx.normalize()
      }
      static GetFarPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[2], Hx.normal.y = Ox[7] - Ox[6], Hx.normal.z = Ox[11] - Ox[10], Hx.d = Ox[15] - Ox[14], Hx.normalize()
      }
      static GetLeftPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[0], Hx.normal.y = Ox[7] + Ox[4], Hx.normal.z = Ox[11] + Ox[8], Hx.d = Ox[15] + Ox[12], Hx.normalize()
      }
      static GetRightPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[0], Hx.normal.y = Ox[7] - Ox[4], Hx.normal.z = Ox[11] - Ox[8], Hx.d = Ox[15] - Ox[12], Hx.normalize()
      }
      static GetTopPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] - Ox[1], Hx.normal.y = Ox[7] - Ox[5], Hx.normal.z = Ox[11] - Ox[9], Hx.d = Ox[15] - Ox[13], Hx.normalize()
      }
      static GetBottomPlaneToRef(xx, Hx) {
        const Ox = xx.m;
        Hx.normal.x = Ox[3] + Ox[1], Hx.normal.y = Ox[7] + Ox[5], Hx.normal.z = Ox[11] + Ox[9], Hx.d = Ox[15] + Ox[13], Hx.normalize()
      }
      static GetPlanesToRef(xx, Hx) {
        Kx.GetNearPlaneToRef(xx, Hx[0]), Kx.GetFarPlaneToRef(xx, Hx[1]), Kx.GetLeftPlaneToRef(xx, Hx[2]), Kx.GetRightPlaneToRef(xx, Hx[3]), Kx.GetTopPlaneToRef(xx, Hx[4]), Kx.GetBottomPlaneToRef(xx, Hx[5])
      }
      static IsPointInFrustum(xx, Hx) {
        for (let Ox = 0; Ox < 6; Ox++)
          if (Hx[Ox].dotCoordinate(xx) < 0) return !1;
        return !0
      }
    }
  },
  40114: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Kx
    });
    var rx = Ox(39428);
    class Kx {
      constructor(xx, Hx, Ox, Kx) {
        this.normal = new rx.n(xx, Hx, Ox), this.d = Kx
      }
      Jhx() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Kx(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let xx = this.normal.getHashCode();
        return xx = 397 * xx ^ this.d, xx
      }
      normalize() {
        const xx = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Hx = 0;
        return 0 !== xx && (Hx = 1 / xx), this.normal.x *= Hx, this.normal.y *= Hx, this.normal.z *= Hx, this.d *= Hx, this
      }
      transform(xx) {
        const Hx = Kx._TmpMatrix;
        xx.invertToRef(Hx);
        const Ox = Hx.m,
          rx = this.normal.x,
          hx = this.normal.y,
          cx = this.normal.z,
          Jx = this.d,
          tx = rx * Ox[0] + hx * Ox[1] + cx * Ox[2] + Jx * Ox[3],
          Sx = rx * Ox[4] + hx * Ox[5] + cx * Ox[6] + Jx * Ox[7],
          Dx = rx * Ox[8] + hx * Ox[9] + cx * Ox[10] + Jx * Ox[11],
          ox = rx * Ox[12] + hx * Ox[13] + cx * Ox[14] + Jx * Ox[15];
        return new Kx(tx, Sx, Dx, ox)
      }
      dotCoordinate(xx) {
        return this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z + this.d
      }
      copyFromPoints(xx, Hx, Ox) {
        const rx = Hx.x - xx.x,
          Kx = Hx.y - xx.y,
          hx = Hx.z - xx.z,
          cx = Ox.x - xx.x,
          Jx = Ox.y - xx.y,
          tx = Ox.z - xx.z,
          Sx = Kx * tx - hx * Jx,
          Dx = hx * cx - rx * tx,
          ox = rx * Jx - Kx * cx,
          ix = Math.sqrt(Sx * Sx + Dx * Dx + ox * ox);
        let Xx;
        return Xx = 0 !== ix ? 1 / ix : 0, this.normal.x = Sx * Xx, this.normal.y = Dx * Xx, this.normal.z = ox * Xx, this.d = -(this.normal.x * xx.x + this.normal.y * xx.y + this.normal.z * xx.z), this
      }
      isFrontFacingTo(xx, Hx) {
        return rx.n.Dot(this.normal, xx) <= Hx
      }
      signedDistanceTo(xx) {
        return rx.n.Dot(xx, this.normal) + this.d
      }
      static FromArray(xx) {
        return new Kx(xx[0], xx[1], xx[2], xx[3])
      }
      static FromPoints(xx, Hx, Ox) {
        const rx = new Kx(0, 0, 0, 0);
        return rx.copyFromPoints(xx, Hx, Ox), rx
      }
      static FromPositionAndNormal(xx, Hx) {
        const Ox = new Kx(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(xx, Hx, Ox)
      }
      static FromPositionAndNormalToRef(xx, Hx, Ox) {
        return Ox.normal.xR(Hx), Ox.normal.normalize(), Ox.d = -xx.dot(Ox.normal), Ox
      }
      static SignedDistanceToPlaneFromPositionAndNormal(xx, Hx, Ox) {
        const Kx = -(Hx.x * xx.x + Hx.y * xx.y + Hx.z * xx.z);
        return rx.n.Dot(Ox, Hx) + Kx
      }
    }
    Kx._TmpMatrix = rx.b.Identity()
  },
  39424: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      Matrix: () => rx.b,
      Quaternion: () => rx.f,
      RegisterMathVector: () => rx.i,
      TmpVectors: () => rx.j,
      Vector2: () => rx.m,
      hj: () => rx.n,
      Vector4: () => rx.o
    });
    var rx = Ox(39428);
    (0, rx.i)()
  },
  40448: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor(xx, Hx, Ox, rx) {
        this.x = xx, this.y = Hx, this.width = Ox, this.height = rx
      }
      toGlobal(xx, Hx) {
        return new rx(this.x * xx, this.y * Hx, this.width * xx, this.height * Hx)
      }
      toGlobalToRef(xx, Hx, Ox) {
        return Ox.x = this.x * xx, Ox.y = this.y * Hx, Ox.width = this.width * xx, Ox.height = this.height * Hx, this
      }
      clone() {
        return new rx(this.x, this.y, this.width, this.height)
      }
    }
  },
  40270: (xx, Hx, Ox) => {
    function rx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const Hx = 16 * Math.random() | 0;
        return ("x" === xx ? Hx : 3 & Hx | 8).toString(16)
      }))
    }
    Ox.d(Hx, {
      d: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);