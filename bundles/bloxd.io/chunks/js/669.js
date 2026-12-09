export const id = 669;
export const ids = [668, 669];
export const modules = {
  57584: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      _DDSTextureLoader: () => ae
    });
    var le = je(44404),
      Me = je(57575);
    class ae {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ee, Qe, je, ae) {
        const Re = Qe.Dw();
        let ne, Ye = !1,
          re = 1e3;
        if (Array.isArray(ee))
          for (let le = 0; le < ee.length; le++) {
            const je = ee[le];
            ne = Me.DDSTools.GetDDSInfo(je), Qe.width = ne.width, Qe.height = ne.height, Ye = (ne.isRGB || ne.isLuminance || ne.mipmapCount > 1) && Qe.generateMipMaps, Re._unpackFlipY(ne.isCompressed), Me.DDSTools.UploadDDSLevels(Re, Qe, je, ne, Ye, 6, -1, le), ne.isFourCC || 1 !== ne.mipmapCount ? re = ne.mipmapCount - 1 : Re.generateMipMapsForCubemap(Qe)
          } else {
            const ae = ee;
            ne = Me.DDSTools.GetDDSInfo(ae), Qe.width = ne.width, Qe.height = ne.height, je && (ne.sphericalPolynomial = new le.e), Ye = (ne.isRGB || ne.isLuminance || ne.mipmapCount > 1) && Qe.generateMipMaps, Re._unpackFlipY(ne.isCompressed), Me.DDSTools.UploadDDSLevels(Re, Qe, ae, ne, Ye, 6), ne.isFourCC || 1 !== ne.mipmapCount ? re = ne.mipmapCount - 1 : Re.generateMipMapsForCubemap(Qe, !1)
          }
        Re._setCubeMapTextureParams(Qe, Ye, re), Qe.isReady = !0, Qe.onLoadedObservable.notifyObservers(Qe), Qe.onLoadedObservable.clear(), ae && ae({
          isDDS: !0,
          width: Qe.width,
          info: ne,
          data: ee,
          texture: Qe
        })
      }
      loadData(ee, Qe, je) {
        const le = Me.DDSTools.GetDDSInfo(ee),
          ae = (le.isRGB || le.isLuminance || le.mipmapCount > 1) && Qe.generateMipMaps && Math.max(le.width, le.height) >> le.mipmapCount - 1 === 1;
        je(le.width, le.height, ae, le.isFourCC, (() => {
          Me.DDSTools.UploadDDSLevels(Qe.Dw(), Qe, ee, le, ae, 1)
        }))
      }
    }
  },
  57578: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => re
    });
    var le = je(40916),
      Me = je(40951),
      ae = je(44404),
      Re = je(40920),
      ne = je(41046);
    class Ye {
      constructor(ee, Qe, je, le) {
        this.name = ee, this.worldAxisForNormal = Qe, this.worldAxisForFileX = je, this.worldAxisForFileY = le
      }
    }
    class re {
      static _NearestPow2Floor(ee) {
        return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ee) {
        if (!ee.isCube) return null;
        ee.yE()?.Dw().flushFramebuffer();
        const Qe = ee.getSize().width,
          je = ee._sphericalPolynomialTargetSize,
          le = je > 0 ? this._NearestPow2Floor(je) : 0,
          Me = !ee.noMipmap && !0 === ee._texture?.generateMipMaps,
          ae = le > 0 && le < Qe && Me,
          Re = ae ? Math.max(0, Math.round(Math.log2(Qe / le))) : 0,
          ne = ae ? Math.max(1, Math.floor(Qe / Math.pow(2, Re))) : Qe,
          Ye = ee.readPixels(0, Re, void 0, !1),
          re = ee.readPixels(1, Re, void 0, !1);
        let oe, Ke;
        ee.isRenderTarget ? (oe = ee.readPixels(3, Re, void 0, !1), Ke = ee.readPixels(2, Re, void 0, !1)) : (oe = ee.readPixels(2, Re, void 0, !1), Ke = ee.readPixels(3, Re, void 0, !1));
        const ie = ee.readPixels(4, Re, void 0, !1),
          Ae = ee.readPixels(5, Re, void 0, !1),
          we = ee.gammaSpace,
          fe = le > 0 && le < Qe && !ae;
        return new Promise((ee => {
          Promise.all([re, Ye, oe, Ke, ie, Ae]).then((je => {
            let [Me, ae, Re, Ye, re, oe] = je, Ke = ne;
            if (fe) {
              const ee = 4;
              Me = this._DownsampleFace(Me, Qe, le, ee), ae = this._DownsampleFace(ae, Qe, le, ee), Re = this._DownsampleFace(Re, Qe, le, ee), Ye = this._DownsampleFace(Ye, Qe, le, ee), re = this._DownsampleFace(re, Qe, le, ee), oe = this._DownsampleFace(oe, Qe, le, ee), Ke = le
            }
            const ie = {
              size: Ke,
              right: ae,
              left: Me,
              up: Re,
              down: Ye,
              front: re,
              back: oe,
              format: 5,
              type: Me instanceof Float32Array ? 1 : 0,
              gammaSpace: we
            };
            ee(this.ConvertCubeMapToSphericalPolynomial(ie))
          }))
        }))
      }
      static _AreaElement(ee, Qe) {
        return Math.atan2(ee * Qe, Math.sqrt(ee * ee + Qe * Qe + 1))
      }
      static _DownsampleFace(ee, Qe, je, le) {
        const Me = ee instanceof Float32Array ? ee : Float32Array.from(ee),
          ae = je * je * le,
          Re = new Float32Array(ae),
          ne = Qe / je,
          Ye = 1 / (ne * ne);
        for (let oe = 0; oe < je; oe++) {
          const ee = Math.floor(oe * ne),
            ae = Math.floor((oe + 1) * ne);
          for (let re = 0; re < je; re++) {
            const Ke = Math.floor(re * ne),
              ie = Math.floor((re + 1) * ne),
              Ae = (oe * je + re) * le;
            for (let je = 0; je < le; je++) {
              let ne = 0;
              for (let Re = ee; Re < ae; Re++)
                for (let ee = Ke; ee < ie; ee++) ne += Me[(Re * Qe + ee) * le + je];
              Re[Ae + je] = ne * Ye
            }
          }
        }
        if (ee instanceof Float32Array) return Re;
        const re = new(0, ee.constructor)(ae);
        for (let oe = 0; oe < ae; oe++) re[oe] = Re[oe] + .5 | 0;
        return re
      }
      static ConvertCubeMapToSphericalPolynomial(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const je = Qe > 0 ? this._NearestPow2Floor(Qe) : 0;
        if (je > 0 && ee.size > je) {
          const Qe = 5 === ee.format ? 4 : 3,
            le = ["right", "left", "up", "down", "front", "back"],
            Me = {};
          for (const ae of le) Me[ae] = this._DownsampleFace(ee[ae], ee.size, je, Qe);
          ee = {
            ...ee,
            ...Me,
            size: je
          }
        }
        const le = new ae.c;
        let Ye = 0;
        const re = 2 / ee.size,
          oe = re,
          Ke = .5 * re,
          ie = Ke - 1;
        for (let ae = 0; ae < 6; ae++) {
          const Qe = this._FileFaces[ae],
            je = ee[Qe.name];
          let Ae = ie;
          const we = 5 === ee.format ? 4 : 3;
          for (let ae = 0; ae < ee.size; ae++) {
            let fe = ie;
            for (let oe = 0; oe < ee.size; oe++) {
              const ie = Qe.worldAxisForFileX.scale(fe).add(Qe.worldAxisForFileY.scale(Ae)).add(Qe.worldAxisForNormal);
              ie.normalize();
              const Ne = this._AreaElement(fe - Ke, Ae - Ke) - this._AreaElement(fe - Ke, Ae + Ke) - this._AreaElement(fe + Ke, Ae - Ke) + this._AreaElement(fe + Ke, Ae + Ke);
              let Pe = je[ae * ee.size * we + oe * we + 0],
                me = je[ae * ee.size * we + oe * we + 1],
                pe = je[ae * ee.size * we + oe * we + 2];
              isNaN(Pe) && (Pe = 0), isNaN(me) && (me = 0), isNaN(pe) && (pe = 0), 0 === ee.type && (Pe /= 255, me /= 255, pe /= 255), ee.gammaSpace && (Pe = Math.pow((0, Me.Clamp)(Pe), Re.g), me = Math.pow((0, Me.Clamp)(me), Re.g), pe = Math.pow((0, Me.Clamp)(pe), Re.g));
              const ce = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ee = Math.max(Pe, me, pe);
                if (ee > ce) {
                  const Qe = ce / ee;
                  Pe *= Qe, me *= Qe, pe *= Qe
                }
              } else Pe = (0, Me.Clamp)(Pe, 0, ce), me = (0, Me.Clamp)(me, 0, ce), pe = (0, Me.Clamp)(pe, 0, ce);
              const ve = new ne.d(Pe, me, pe);
              le.addLight(ie, ve, Ne), Ye += Ne, fe += re
            }
            Ae += oe
          }
        }
        const Ae = 6 * (4 * Math.PI) / 6 / Ye;
        return le.scaleInPlace(Ae), le.convertIncidentRadianceToIrradiance(), le.convertIrradianceToLambertianRadiance(), ae.e.FromHarmonics(le)
      }
    }
    re._FileFaces = [new Ye("right", new le.q(1, 0, 0), new le.q(0, 0, -1), new le.q(0, -1, 0)), new Ye("left", new le.q(-1, 0, 0), new le.q(0, 0, 1), new le.q(0, -1, 0)), new Ye("up", new le.q(0, 1, 0), new le.q(1, 0, 0), new le.q(0, 0, 1)), new Ye("down", new le.q(0, -1, 0), new le.q(1, 0, 0), new le.q(0, 0, -1)), new Ye("front", new le.q(0, 0, 1), new le.q(1, 0, 0), new le.q(0, -1, 0)), new Ye("back", new le.q(0, 0, -1), new le.q(-1, 0, 0), new le.q(0, -1, 0))], re.MAX_HDRI_VALUE = 4096, re.PRESERVE_CLAMPED_COLORS = !1
  },
  57575: (ee, Qe, je) => {
    je.d(Qe, {
      DDSTools: () => we
    });
    var le = je(40951),
      Me = je(42668),
      ae = je(57578),
      Re = je(44495);
    const ne = 131072,
      Ye = 131072;

    function re(ee) {
      return ee.charCodeAt(0) + (ee.charCodeAt(1) << 8) + (ee.charCodeAt(2) << 16) + (ee.charCodeAt(3) << 24)
    }
    const oe = re("DXT1"),
      Ke = re("DXT3"),
      ie = re("DXT5"),
      Ae = re("DX10");
    class we {
      static GetDDSInfo(ee) {
        const Qe = new Int32Array(ee.buffer, ee.byteOffset, 31),
          je = new Int32Array(ee.buffer, ee.byteOffset, 35);
        let le = 1;
        Qe[2] & ne && (le = Math.max(1, Qe[7]));
        const Me = Qe[21],
          ae = Me === Ae ? je[32] : 0;
        let Re = 0;
        switch (Me) {
          case 113:
            Re = 2;
            break;
          case 116:
            Re = 1;
            break;
          case Ae:
            if (10 === ae) {
              Re = 2;
              break
            }
            if (2 === ae) {
              Re = 1;
              break
            }
        }
        return {
          width: Qe[4],
          height: Qe[3],
          mipmapCount: le,
          isFourCC: 4 === (4 & Qe[20]),
          isRGB: 64 === (64 & Qe[20]),
          isLuminance: (Qe[20] & Ye) === Ye,
          isCube: 512 === (512 & Qe[28]),
          isCompressed: Me === oe || Me === Ke || Me === ie,
          dxgiFormat: ae,
          textureType: Re
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ee, Qe, je, le, Me, ae) {
        const ne = new Float32Array(le),
          Ye = new Uint16Array(Me, je);
        let re = 0;
        for (let oe = 0; oe < Qe; oe++)
          for (let Qe = 0; Qe < ee; Qe++) {
            const je = 4 * (Qe + oe * ee);
            ne[re] = (0, Re.d)(Ye[je]), ne[re + 1] = (0, Re.d)(Ye[je + 1]), ne[re + 2] = (0, Re.d)(Ye[je + 2]), we.StoreLODInAlphaChannel ? ne[re + 3] = ae : ne[re + 3] = (0, Re.d)(Ye[je + 3]), re += 4
          }
        return ne
      }
      static _GetHalfFloatRGBAArrayBuffer(ee, Qe, je, le, Me, ae) {
        if (we.StoreLODInAlphaChannel) {
          const ne = new Uint16Array(le),
            Ye = new Uint16Array(Me, je);
          let re = 0;
          for (let je = 0; je < Qe; je++)
            for (let Qe = 0; Qe < ee; Qe++) {
              const le = 4 * (Qe + je * ee);
              ne[re] = Ye[le], ne[re + 1] = Ye[le + 1], ne[re + 2] = Ye[le + 2], ne[re + 3] = (0, Re.k)(ae), re += 4
            }
          return ne
        }
        return new Uint16Array(Me, je, le)
      }
      static _GetFloatRGBAArrayBuffer(ee, Qe, je, le, Me, ae) {
        if (we.StoreLODInAlphaChannel) {
          const Re = new Float32Array(le),
            ne = new Float32Array(Me, je);
          let Ye = 0;
          for (let je = 0; je < Qe; je++)
            for (let Qe = 0; Qe < ee; Qe++) {
              const le = 4 * (Qe + je * ee);
              Re[Ye] = ne[le], Re[Ye + 1] = ne[le + 1], Re[Ye + 2] = ne[le + 2], Re[Ye + 3] = ae, Ye += 4
            }
          return Re
        }
        return new Float32Array(Me, je, le)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ee, Qe, je, le, Me, ae) {
        const ne = new Uint16Array(le),
          Ye = new Float32Array(Me, je);
        let re = 0;
        for (let oe = 0; oe < Qe; oe++)
          for (let Qe = 0; Qe < ee; Qe++) ne[re] = (0, Re.k)(Ye[re]), ne[re + 1] = (0, Re.k)(Ye[re + 1]), ne[re + 2] = (0, Re.k)(Ye[re + 2]), we.StoreLODInAlphaChannel ? ne[re + 3] = (0, Re.k)(ae) : ne[re + 3] = (0, Re.k)(Ye[re + 3]), re += 4;
        return ne
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ee, Qe, je, Me, ae, Re) {
        const ne = new Uint8Array(Me),
          Ye = new Float32Array(ae, je);
        let re = 0;
        for (let oe = 0; oe < Qe; oe++)
          for (let Qe = 0; Qe < ee; Qe++) {
            const je = 4 * (Qe + oe * ee);
            ne[re] = 255 * (0, le.Clamp)(Ye[je]), ne[re + 1] = 255 * (0, le.Clamp)(Ye[je + 1]), ne[re + 2] = 255 * (0, le.Clamp)(Ye[je + 2]), we.StoreLODInAlphaChannel ? ne[re + 3] = Re : ne[re + 3] = 255 * (0, le.Clamp)(Ye[je + 3]), re += 4
          }
        return ne
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ee, Qe, je, Me, ae, ne) {
        const Ye = new Uint8Array(Me),
          re = new Uint16Array(ae, je);
        let oe = 0;
        for (let Ke = 0; Ke < Qe; Ke++)
          for (let Qe = 0; Qe < ee; Qe++) {
            const je = 4 * (Qe + Ke * ee);
            Ye[oe] = 255 * (0, le.Clamp)((0, Re.d)(re[je])), Ye[oe + 1] = 255 * (0, le.Clamp)((0, Re.d)(re[je + 1])), Ye[oe + 2] = 255 * (0, le.Clamp)((0, Re.d)(re[je + 2])), we.StoreLODInAlphaChannel ? Ye[oe + 3] = ne : Ye[oe + 3] = 255 * (0, le.Clamp)((0, Re.d)(re[je + 3])), oe += 4
          }
        return Ye
      }
      static _GetRGBAArrayBuffer(ee, Qe, je, le, Me, ae, Re, ne, Ye) {
        const re = new Uint8Array(le),
          oe = new Uint8Array(Me, je);
        let Ke = 0;
        for (let ie = 0; ie < Qe; ie++)
          for (let Qe = 0; Qe < ee; Qe++) {
            const je = 4 * (Qe + ie * ee);
            re[Ke] = oe[je + ae], re[Ke + 1] = oe[je + Re], re[Ke + 2] = oe[je + ne], re[Ke + 3] = oe[je + Ye], Ke += 4
          }
        return re
      }
      static _ExtractLongWordOrder(ee) {
        return 0 === ee || 255 === ee || -16777216 === ee ? 0 : 1 + we._ExtractLongWordOrder(ee >> 8)
      }
      static _GetRGBArrayBuffer(ee, Qe, je, le, Me, ae, Re, ne) {
        const Ye = new Uint8Array(le),
          re = new Uint8Array(Me, je);
        let oe = 0;
        for (let Ke = 0; Ke < Qe; Ke++)
          for (let Qe = 0; Qe < ee; Qe++) {
            const je = 3 * (Qe + Ke * ee);
            Ye[oe] = re[je + ae], Ye[oe + 1] = re[je + Re], Ye[oe + 2] = re[je + ne], oe += 3
          }
        return Ye
      }
      static _GetLuminanceArrayBuffer(ee, Qe, je, le, Me) {
        const ae = new Uint8Array(le),
          Re = new Uint8Array(Me, je);
        let ne = 0;
        for (let Ye = 0; Ye < Qe; Ye++)
          for (let Qe = 0; Qe < ee; Qe++) {
            const je = Qe + Ye * ee;
            ae[ne] = Re[je], ne++
          }
        return ae
      }
      static UploadDDSLevels(ee, Qe, je, le, Re, Ye) {
        let re = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          fe = arguments.length > 7 ? arguments[7] : void 0,
          Ne = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Pe = null;
        le.sphericalPolynomial && (Pe = []);
        const me = !!ee.getCaps().s3tc;
        Qe.generateMipMaps = Re;
        const pe = new Int32Array(je.buffer, je.byteOffset, 31);
        let ce, ve, Se, he, Ge, Fe, ge, te = 0,
          Be = 0,
          ze = 1;
        if (542327876 !== pe[0]) return void Me.d.Error("Invalid magic number in DDS header");
        if (!le.isFourCC && !le.isRGB && !le.isLuminance) return void Me.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (le.isCompressed && !me) return void Me.d.Error("Compressed textures are not supported on this platform.");
        let Le = pe[22];
        he = pe[1] + 4;
        let Te = !1;
        if (le.isFourCC) switch (ce = pe[21], ce) {
          case oe:
            ze = 8, Be = 33777;
            break;
          case Ke:
            ze = 16, Be = 33778;
            break;
          case ie:
            ze = 16, Be = 33779;
            break;
          case 113:
            Te = !0, Le = 64;
            break;
          case 116:
            Te = !0, Le = 128;
            break;
          case Ae: {
            he += 20;
            let ee = !1;
            switch (le.dxgiFormat) {
              case 10:
                Te = !0, Le = 64, ee = !0;
                break;
              case 2:
                Te = !0, Le = 128, ee = !0;
                break;
              case 88:
                le.isRGB = !0, le.isFourCC = !1, Le = 32, ee = !0
            }
            if (ee) break
          }
          default:
            return void Me.d.Error(["Unsupported FourCC code:", (Ue = ce, String.fromCharCode(255 & Ue, Ue >> 8 & 255, Ue >> 16 & 255, Ue >> 24 & 255))])
        }
        var Ue;
        const qe = we._ExtractLongWordOrder(pe[23]),
          Je = we._ExtractLongWordOrder(pe[24]),
          We = we._ExtractLongWordOrder(pe[25]),
          Ce = we._ExtractLongWordOrder(pe[26]);
        Te && (Be = ee._getRGBABufferInternalSizedFormat(le.textureType)), Fe = 1, pe[2] & ne && !1 !== Re && (Fe = Math.max(1, pe[7]));
        const ye = fe || 0,
          Ie = ee.getCaps();
        for (let Me = ye; Me < Ye; Me++) {
          for (ve = pe[4], Se = pe[3], ge = 0; ge < Fe; ++ge) {
            if (-1 === re || re === ge) {
              const ae = -1 === re ? ge : 0;
              if (!le.isCompressed && le.isFourCC) {
                Qe.format = 5, te = ve * Se * 4;
                let le = null;
                if (ee._badOS || ee._badDesktopOS || !Ie.textureHalfFloat && !Ie.textureFloat) 128 === Le ? (le = we._GetFloatAsUIntRGBAArrayBuffer(ve, Se, je.byteOffset + he, te, je.buffer, ae), Pe && 0 == ae && Pe.push(we._GetFloatRGBAArrayBuffer(ve, Se, je.byteOffset + he, te, je.buffer, ae))) : 64 === Le && (le = we._GetHalfFloatAsUIntRGBAArrayBuffer(ve, Se, je.byteOffset + he, te, je.buffer, ae), Pe && 0 == ae && Pe.push(we._GetHalfFloatAsFloatRGBAArrayBuffer(ve, Se, je.byteOffset + he, te, je.buffer, ae))), Qe.type = 0;
                else {
                  const ee = Ie.textureFloat && (Ne && Ie.textureFloatLinearFiltering || !Ne),
                    Me = Ie.textureHalfFloat && (Ne && Ie.textureHalfFloatLinearFiltering || !Ne),
                    Re = (128 === Le || 64 === Le && !Me) && ee ? 1 : (64 === Le || 128 === Le && !ee) && Me ? 2 : 0;
                  let ne, Ye = null;
                  if (128 === Le) switch (Re) {
                    case 1:
                      ne = we._GetFloatRGBAArrayBuffer, Ye = null;
                      break;
                    case 2:
                      ne = we._GetFloatAsHalfFloatRGBAArrayBuffer, Ye = we._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      ne = we._GetFloatAsUIntRGBAArrayBuffer, Ye = we._GetFloatRGBAArrayBuffer
                  } else switch (Re) {
                    case 1:
                      ne = we._GetHalfFloatAsFloatRGBAArrayBuffer, Ye = null;
                      break;
                    case 2:
                      ne = we._GetHalfFloatRGBAArrayBuffer, Ye = we._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      ne = we._GetHalfFloatAsUIntRGBAArrayBuffer, Ye = we._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Qe.type = Re, le = ne(ve, Se, je.byteOffset + he, te, je.buffer, ae), Pe && 0 == ae && Pe.push(Ye ? Ye(ve, Se, je.byteOffset + he, te, je.buffer, ae) : le)
                }
                le && ee._uploadDataToTextureDirectly(Qe, le, Me, ae)
              } else if (le.isRGB) Qe.type = 0, 24 === Le ? (Qe.format = 4, te = ve * Se * 3, Ge = we._GetRGBArrayBuffer(ve, Se, je.byteOffset + he, te, je.buffer, qe, Je, We), ee._uploadDataToTextureDirectly(Qe, Ge, Me, ae)) : (Qe.format = 5, te = ve * Se * 4, Ge = we._GetRGBAArrayBuffer(ve, Se, je.byteOffset + he, te, je.buffer, qe, Je, We, Ce), ee._uploadDataToTextureDirectly(Qe, Ge, Me, ae));
              else if (le.isLuminance) {
                const le = ee._getUnpackAlignement(),
                  Re = ve;
                te = Math.floor((ve + le - 1) / le) * le * (Se - 1) + Re, Ge = we._GetLuminanceArrayBuffer(ve, Se, je.byteOffset + he, te, je.buffer), Qe.format = 1, Qe.type = 0, ee._uploadDataToTextureDirectly(Qe, Ge, Me, ae)
              } else te = Math.max(4, ve) / 4 * Math.max(4, Se) / 4 * ze, Ge = new Uint8Array(je.buffer, je.byteOffset + he, te), Qe.type = 0, ee._uploadCompressedDataToTextureDirectly(Qe, Be, ve, Se, Ge, Me, ae)
            }
            he += Le ? ve * Se * (Le / 8) : te, ve *= .5, Se *= .5, ve = Math.max(1, ve), Se = Math.max(1, Se)
          }
          if (void 0 !== fe) break
        }
        Pe && Pe.length > 0 ? le.sphericalPolynomial = ae.e.ConvertCubeMapToSphericalPolynomial({
          size: pe[4],
          right: Pe[0],
          left: Pe[1],
          up: Pe[2],
          down: Pe[3],
          front: Pe[4],
          back: Pe[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : le.sphericalPolynomial = void 0
      }
    }
    we.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);