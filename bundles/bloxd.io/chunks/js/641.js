export const id = 641;
export const ids = [640, 641];
export const modules = {
  55448: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      _DDSTextureLoader: () => Ee
    });
    var Be = Pe(42996),
      fe = Pe(55431);
    class Ee {
      constructor() {
        this.supportCascades = !0
      }
      loadCubeData(ee, Me, Pe, Ee) {
        const Ne = Me.xd();
        let Qe, Fe = !1,
          ge = 1e3;
        if (Array.isArray(ee))
          for (let Be = 0; Be < ee.length; Be++) {
            const Pe = ee[Be];
            Qe = fe.DDSTools.GetDDSInfo(Pe), Me.width = Qe.width, Me.height = Qe.height, Fe = (Qe.isRGB || Qe.isLuminance || Qe.mipmapCount > 1) && Me.generateMipMaps, Ne._unpackFlipY(Qe.isCompressed), fe.DDSTools.UploadDDSLevels(Ne, Me, Pe, Qe, Fe, 6, -1, Be), Qe.isFourCC || 1 !== Qe.mipmapCount ? ge = Qe.mipmapCount - 1 : Ne.generateMipMapsForCubemap(Me)
          } else {
            const Ee = ee;
            Qe = fe.DDSTools.GetDDSInfo(Ee), Me.width = Qe.width, Me.height = Qe.height, Pe && (Qe.sphericalPolynomial = new Be.h), Fe = (Qe.isRGB || Qe.isLuminance || Qe.mipmapCount > 1) && Me.generateMipMaps, Ne._unpackFlipY(Qe.isCompressed), fe.DDSTools.UploadDDSLevels(Ne, Me, Ee, Qe, Fe, 6), Qe.isFourCC || 1 !== Qe.mipmapCount ? ge = Qe.mipmapCount - 1 : Ne.generateMipMapsForCubemap(Me, !1)
          }
        Ne._setCubeMapTextureParams(Me, Fe, ge), Me.isReady = !0, Me.onLoadedObservable.notifyObservers(Me), Me.onLoadedObservable.clear(), Ee && Ee({
          isDDS: !0,
          width: Me.width,
          info: Qe,
          data: ee,
          texture: Me
        })
      }
      loadData(ee, Me, Pe) {
        const Be = fe.DDSTools.GetDDSInfo(ee),
          Ee = (Be.isRGB || Be.isLuminance || Be.mipmapCount > 1) && Me.generateMipMaps && Math.max(Be.width, Be.height) >> Be.mipmapCount - 1 === 1;
        Pe(Be.width, Be.height, Ee, Be.isFourCC, (() => {
          fe.DDSTools.UploadDDSLevels(Me.xd(), Me, ee, Be, Ee, 1)
        }))
      }
    }
  },
  55434: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ge
    });
    var Be = Pe(39549),
      fe = Pe(39582),
      Ee = Pe(42996),
      Ne = Pe(39558),
      Qe = Pe(39674);
    class Fe {
      constructor(ee, Me, Pe, Be) {
        this.name = ee, this.worldAxisForNormal = Me, this.worldAxisForFileX = Pe, this.worldAxisForFileY = Be
      }
    }
    class ge {
      static _NearestPow2Floor(ee) {
        return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
      }
      static ConvertCubeMapTextureToSphericalPolynomial(ee) {
        if (!ee.isCube) return null;
        ee.oW()?.xd().flushFramebuffer();
        const Me = ee.getSize().width,
          Pe = ee._sphericalPolynomialTargetSize,
          Be = Pe > 0 ? this._NearestPow2Floor(Pe) : 0,
          fe = !ee.noMipmap && !0 === ee._texture?.generateMipMaps,
          Ee = Be > 0 && Be < Me && fe,
          Ne = Ee ? Math.max(0, Math.round(Math.log2(Me / Be))) : 0,
          Qe = Ee ? Math.max(1, Math.floor(Me / Math.pow(2, Ne))) : Me,
          Fe = ee.readPixels(0, Ne, void 0, !1),
          ge = ee.readPixels(1, Ne, void 0, !1);
        let Ue, Ke;
        ee.isRenderTarget ? (Ue = ee.readPixels(3, Ne, void 0, !1), Ke = ee.readPixels(2, Ne, void 0, !1)) : (Ue = ee.readPixels(2, Ne, void 0, !1), Ke = ee.readPixels(3, Ne, void 0, !1));
        const ke = ee.readPixels(4, Ne, void 0, !1),
          ie = ee.readPixels(5, Ne, void 0, !1),
          de = ee.gammaSpace,
          me = Be > 0 && Be < Me && !Ee;
        return new Promise((ee => {
          Promise.all([ge, Fe, Ue, Ke, ke, ie]).then((Pe => {
            let [fe, Ee, Ne, Fe, ge, Ue] = Pe, Ke = Qe;
            if (me) {
              const ee = 4;
              fe = this._DownsampleFace(fe, Me, Be, ee), Ee = this._DownsampleFace(Ee, Me, Be, ee), Ne = this._DownsampleFace(Ne, Me, Be, ee), Fe = this._DownsampleFace(Fe, Me, Be, ee), ge = this._DownsampleFace(ge, Me, Be, ee), Ue = this._DownsampleFace(Ue, Me, Be, ee), Ke = Be
            }
            const ke = {
              size: Ke,
              right: Ee,
              left: fe,
              up: Ne,
              down: Fe,
              front: ge,
              back: Ue,
              format: 5,
              type: fe instanceof Float32Array ? 1 : 0,
              gammaSpace: de
            };
            ee(this.ConvertCubeMapToSphericalPolynomial(ke))
          }))
        }))
      }
      static _AreaElement(ee, Me) {
        return Math.atan2(ee * Me, Math.sqrt(ee * ee + Me * Me + 1))
      }
      static _DownsampleFace(ee, Me, Pe, Be) {
        const fe = ee instanceof Float32Array ? ee : Float32Array.from(ee),
          Ee = Pe * Pe * Be,
          Ne = new Float32Array(Ee),
          Qe = Me / Pe,
          Fe = 1 / (Qe * Qe);
        for (let Ue = 0; Ue < Pe; Ue++) {
          const ee = Math.floor(Ue * Qe),
            Ee = Math.floor((Ue + 1) * Qe);
          for (let ge = 0; ge < Pe; ge++) {
            const Ke = Math.floor(ge * Qe),
              ke = Math.floor((ge + 1) * Qe),
              ie = (Ue * Pe + ge) * Be;
            for (let Pe = 0; Pe < Be; Pe++) {
              let Qe = 0;
              for (let Ne = ee; Ne < Ee; Ne++)
                for (let ee = Ke; ee < ke; ee++) Qe += fe[(Ne * Me + ee) * Be + Pe];
              Ne[ie + Pe] = Qe * Fe
            }
          }
        }
        if (ee instanceof Float32Array) return Ne;
        const ge = new(0, ee.constructor)(Ee);
        for (let Ue = 0; Ue < Ee; Ue++) ge[Ue] = Ne[Ue] + .5 | 0;
        return ge
      }
      static ConvertCubeMapToSphericalPolynomial(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Pe = Me > 0 ? this._NearestPow2Floor(Me) : 0;
        if (Pe > 0 && ee.size > Pe) {
          const Me = 5 === ee.format ? 4 : 3,
            Be = ["right", "left", "up", "down", "front", "back"],
            fe = {};
          for (const Ee of Be) fe[Ee] = this._DownsampleFace(ee[Ee], ee.size, Pe, Me);
          ee = {
            ...ee,
            ...fe,
            size: Pe
          }
        }
        const Be = new Ee.e;
        let Fe = 0;
        const ge = 2 / ee.size,
          Ue = ge,
          Ke = .5 * ge,
          ke = Ke - 1;
        for (let Ee = 0; Ee < 6; Ee++) {
          const Me = this._FileFaces[Ee],
            Pe = ee[Me.name];
          let ie = ke;
          const de = 5 === ee.format ? 4 : 3;
          for (let Ee = 0; Ee < ee.size; Ee++) {
            let me = ke;
            for (let Ue = 0; Ue < ee.size; Ue++) {
              const ke = Me.worldAxisForFileX.scale(me).add(Me.worldAxisForFileY.scale(ie)).add(Me.worldAxisForNormal);
              ke.normalize();
              const Oe = this._AreaElement(me - Ke, ie - Ke) - this._AreaElement(me - Ke, ie + Ke) - this._AreaElement(me + Ke, ie - Ke) + this._AreaElement(me + Ke, ie + Ke);
              let Re = Pe[Ee * ee.size * de + Ue * de + 0],
                ue = Pe[Ee * ee.size * de + Ue * de + 1],
                Ze = Pe[Ee * ee.size * de + Ue * de + 2];
              isNaN(Re) && (Re = 0), isNaN(ue) && (ue = 0), isNaN(Ze) && (Ze = 0), 0 === ee.type && (Re /= 255, ue /= 255, Ze /= 255), ee.gammaSpace && (Re = Math.pow((0, fe.Clamp)(Re), Ne.i), ue = Math.pow((0, fe.Clamp)(ue), Ne.i), Ze = Math.pow((0, fe.Clamp)(Ze), Ne.i));
              const Se = this.MAX_HDRI_VALUE;
              if (this.PRESERVE_CLAMPED_COLORS) {
                const ee = Math.max(Re, ue, Ze);
                if (ee > Se) {
                  const Me = Se / ee;
                  Re *= Me, ue *= Me, Ze *= Me
                }
              } else Re = (0, fe.Clamp)(Re, 0, Se), ue = (0, fe.Clamp)(ue, 0, Se), Ze = (0, fe.Clamp)(Ze, 0, Se);
              const re = new Qe.b(Re, ue, Ze);
              Be.addLight(ke, re, Oe), Fe += Oe, me += ge
            }
            ie += Ue
          }
        }
        const ie = 6 * (4 * Math.PI) / 6 / Fe;
        return Be.scaleInPlace(ie), Be.convertIncidentRadianceToIrradiance(), Be.convertIrradianceToLambertianRadiance(), Ee.h.FromHarmonics(Be)
      }
    }
    ge._FileFaces = [new Fe("right", new Be.v(1, 0, 0), new Be.v(0, 0, -1), new Be.v(0, -1, 0)), new Fe("left", new Be.v(-1, 0, 0), new Be.v(0, 0, 1), new Be.v(0, -1, 0)), new Fe("up", new Be.v(0, 1, 0), new Be.v(1, 0, 0), new Be.v(0, 0, 1)), new Fe("down", new Be.v(0, -1, 0), new Be.v(1, 0, 0), new Be.v(0, 0, -1)), new Fe("front", new Be.v(0, 0, 1), new Be.v(1, 0, 0), new Be.v(0, -1, 0)), new Fe("back", new Be.v(0, 0, -1), new Be.v(-1, 0, 0), new Be.v(0, -1, 0))], ge.MAX_HDRI_VALUE = 4096, ge.PRESERVE_CLAMPED_COLORS = !1
  },
  55431: (ee, Me, Pe) => {
    Pe.d(Me, {
      DDSTools: () => de
    });
    var Be = Pe(39582),
      fe = Pe(41287),
      Ee = Pe(55434),
      Ne = Pe(43083);
    const Qe = 131072,
      Fe = 131072;

    function ge(ee) {
      return ee.charCodeAt(0) + (ee.charCodeAt(1) << 8) + (ee.charCodeAt(2) << 16) + (ee.charCodeAt(3) << 24)
    }
    const Ue = ge("DXT1"),
      Ke = ge("DXT3"),
      ke = ge("DXT5"),
      ie = ge("DX10");
    class de {
      static GetDDSInfo(ee) {
        const Me = new Int32Array(ee.buffer, ee.byteOffset, 31),
          Pe = new Int32Array(ee.buffer, ee.byteOffset, 35);
        let Be = 1;
        Me[2] & Qe && (Be = Math.max(1, Me[7]));
        const fe = Me[21],
          Ee = fe === ie ? Pe[32] : 0;
        let Ne = 0;
        switch (fe) {
          case 113:
            Ne = 2;
            break;
          case 116:
            Ne = 1;
            break;
          case ie:
            if (10 === Ee) {
              Ne = 2;
              break
            }
            if (2 === Ee) {
              Ne = 1;
              break
            }
        }
        return {
          width: Me[4],
          height: Me[3],
          mipmapCount: Be,
          isFourCC: 4 === (4 & Me[20]),
          isRGB: 64 === (64 & Me[20]),
          isLuminance: (Me[20] & Fe) === Fe,
          isCube: 512 === (512 & Me[28]),
          isCompressed: fe === Ue || fe === Ke || fe === ke,
          dxgiFormat: Ee,
          textureType: Ne
        }
      }
      static _GetHalfFloatAsFloatRGBAArrayBuffer(ee, Me, Pe, Be, fe, Ee) {
        const Qe = new Float32Array(Be),
          Fe = new Uint16Array(fe, Pe);
        let ge = 0;
        for (let Ue = 0; Ue < Me; Ue++)
          for (let Me = 0; Me < ee; Me++) {
            const Pe = 4 * (Me + Ue * ee);
            Qe[ge] = (0, Ne.c)(Fe[Pe]), Qe[ge + 1] = (0, Ne.c)(Fe[Pe + 1]), Qe[ge + 2] = (0, Ne.c)(Fe[Pe + 2]), de.StoreLODInAlphaChannel ? Qe[ge + 3] = Ee : Qe[ge + 3] = (0, Ne.c)(Fe[Pe + 3]), ge += 4
          }
        return Qe
      }
      static _GetHalfFloatRGBAArrayBuffer(ee, Me, Pe, Be, fe, Ee) {
        if (de.StoreLODInAlphaChannel) {
          const Qe = new Uint16Array(Be),
            Fe = new Uint16Array(fe, Pe);
          let ge = 0;
          for (let Pe = 0; Pe < Me; Pe++)
            for (let Me = 0; Me < ee; Me++) {
              const Be = 4 * (Me + Pe * ee);
              Qe[ge] = Fe[Be], Qe[ge + 1] = Fe[Be + 1], Qe[ge + 2] = Fe[Be + 2], Qe[ge + 3] = (0, Ne.h)(Ee), ge += 4
            }
          return Qe
        }
        return new Uint16Array(fe, Pe, Be)
      }
      static _GetFloatRGBAArrayBuffer(ee, Me, Pe, Be, fe, Ee) {
        if (de.StoreLODInAlphaChannel) {
          const Ne = new Float32Array(Be),
            Qe = new Float32Array(fe, Pe);
          let Fe = 0;
          for (let Pe = 0; Pe < Me; Pe++)
            for (let Me = 0; Me < ee; Me++) {
              const Be = 4 * (Me + Pe * ee);
              Ne[Fe] = Qe[Be], Ne[Fe + 1] = Qe[Be + 1], Ne[Fe + 2] = Qe[Be + 2], Ne[Fe + 3] = Ee, Fe += 4
            }
          return Ne
        }
        return new Float32Array(fe, Pe, Be)
      }
      static _GetFloatAsHalfFloatRGBAArrayBuffer(ee, Me, Pe, Be, fe, Ee) {
        const Qe = new Uint16Array(Be),
          Fe = new Float32Array(fe, Pe);
        let ge = 0;
        for (let Ue = 0; Ue < Me; Ue++)
          for (let Me = 0; Me < ee; Me++) Qe[ge] = (0, Ne.h)(Fe[ge]), Qe[ge + 1] = (0, Ne.h)(Fe[ge + 1]), Qe[ge + 2] = (0, Ne.h)(Fe[ge + 2]), de.StoreLODInAlphaChannel ? Qe[ge + 3] = (0, Ne.h)(Ee) : Qe[ge + 3] = (0, Ne.h)(Fe[ge + 3]), ge += 4;
        return Qe
      }
      static _GetFloatAsUIntRGBAArrayBuffer(ee, Me, Pe, fe, Ee, Ne) {
        const Qe = new Uint8Array(fe),
          Fe = new Float32Array(Ee, Pe);
        let ge = 0;
        for (let Ue = 0; Ue < Me; Ue++)
          for (let Me = 0; Me < ee; Me++) {
            const Pe = 4 * (Me + Ue * ee);
            Qe[ge] = 255 * (0, Be.Clamp)(Fe[Pe]), Qe[ge + 1] = 255 * (0, Be.Clamp)(Fe[Pe + 1]), Qe[ge + 2] = 255 * (0, Be.Clamp)(Fe[Pe + 2]), de.StoreLODInAlphaChannel ? Qe[ge + 3] = Ne : Qe[ge + 3] = 255 * (0, Be.Clamp)(Fe[Pe + 3]), ge += 4
          }
        return Qe
      }
      static _GetHalfFloatAsUIntRGBAArrayBuffer(ee, Me, Pe, fe, Ee, Qe) {
        const Fe = new Uint8Array(fe),
          ge = new Uint16Array(Ee, Pe);
        let Ue = 0;
        for (let Ke = 0; Ke < Me; Ke++)
          for (let Me = 0; Me < ee; Me++) {
            const Pe = 4 * (Me + Ke * ee);
            Fe[Ue] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe])), Fe[Ue + 1] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe + 1])), Fe[Ue + 2] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe + 2])), de.StoreLODInAlphaChannel ? Fe[Ue + 3] = Qe : Fe[Ue + 3] = 255 * (0, Be.Clamp)((0, Ne.c)(ge[Pe + 3])), Ue += 4
          }
        return Fe
      }
      static _GetRGBAArrayBuffer(ee, Me, Pe, Be, fe, Ee, Ne, Qe, Fe) {
        const ge = new Uint8Array(Be),
          Ue = new Uint8Array(fe, Pe);
        let Ke = 0;
        for (let ke = 0; ke < Me; ke++)
          for (let Me = 0; Me < ee; Me++) {
            const Pe = 4 * (Me + ke * ee);
            ge[Ke] = Ue[Pe + Ee], ge[Ke + 1] = Ue[Pe + Ne], ge[Ke + 2] = Ue[Pe + Qe], ge[Ke + 3] = Ue[Pe + Fe], Ke += 4
          }
        return ge
      }
      static _ExtractLongWordOrder(ee) {
        return 0 === ee || 255 === ee || -16777216 === ee ? 0 : 1 + de._ExtractLongWordOrder(ee >> 8)
      }
      static _GetRGBArrayBuffer(ee, Me, Pe, Be, fe, Ee, Ne, Qe) {
        const Fe = new Uint8Array(Be),
          ge = new Uint8Array(fe, Pe);
        let Ue = 0;
        for (let Ke = 0; Ke < Me; Ke++)
          for (let Me = 0; Me < ee; Me++) {
            const Pe = 3 * (Me + Ke * ee);
            Fe[Ue] = ge[Pe + Ee], Fe[Ue + 1] = ge[Pe + Ne], Fe[Ue + 2] = ge[Pe + Qe], Ue += 3
          }
        return Fe
      }
      static _GetLuminanceArrayBuffer(ee, Me, Pe, Be, fe) {
        const Ee = new Uint8Array(Be),
          Ne = new Uint8Array(fe, Pe);
        let Qe = 0;
        for (let Fe = 0; Fe < Me; Fe++)
          for (let Me = 0; Me < ee; Me++) {
            const Pe = Me + Fe * ee;
            Ee[Qe] = Ne[Pe], Qe++
          }
        return Ee
      }
      static UploadDDSLevels(ee, Me, Pe, Be, Ne, Fe) {
        let ge = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
          me = arguments.length > 7 ? arguments[7] : void 0,
          Oe = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
          Re = null;
        Be.sphericalPolynomial && (Re = []);
        const ue = !!ee.getCaps().s3tc;
        Me.generateMipMaps = Ne;
        const Ze = new Int32Array(Pe.buffer, Pe.byteOffset, 31);
        let Se, re, Ie, De, be, ve, ne, Ae = 0,
          ae = 0,
          oe = 1;
        if (542327876 !== Ze[0]) return void fe.d.Error("Invalid magic number in DDS header");
        if (!Be.isFourCC && !Be.isRGB && !Be.isLuminance) return void fe.d.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
        if (Be.isCompressed && !ue) return void fe.d.Error("Compressed textures are not supported on this platform.");
        let we = Ze[22];
        De = Ze[1] + 4;
        let Je = !1;
        if (Be.isFourCC) switch (Se = Ze[21], Se) {
          case Ue:
            oe = 8, ae = 33777;
            break;
          case Ke:
            oe = 16, ae = 33778;
            break;
          case ke:
            oe = 16, ae = 33779;
            break;
          case 113:
            Je = !0, we = 64;
            break;
          case 116:
            Je = !0, we = 128;
            break;
          case ie: {
            De += 20;
            let ee = !1;
            switch (Be.dxgiFormat) {
              case 10:
                Je = !0, we = 64, ee = !0;
                break;
              case 2:
                Je = !0, we = 128, ee = !0;
                break;
              case 88:
                Be.isRGB = !0, Be.isFourCC = !1, we = 32, ee = !0
            }
            if (ee) break
          }
          default:
            return void fe.d.Error(["Unsupported FourCC code:", (Xe = Se, String.fromCharCode(255 & Xe, Xe >> 8 & 255, Xe >> 16 & 255, Xe >> 24 & 255))])
        }
        var Xe;
        const le = de._ExtractLongWordOrder(Ze[23]),
          Ge = de._ExtractLongWordOrder(Ze[24]),
          Ve = de._ExtractLongWordOrder(Ze[25]),
          ye = de._ExtractLongWordOrder(Ze[26]);
        Je && (ae = ee._getRGBABufferInternalSizedFormat(Be.textureType)), ve = 1, Ze[2] & Qe && !1 !== Ne && (ve = Math.max(1, Ze[7]));
        const Le = me || 0,
          Ce = ee.getCaps();
        for (let fe = Le; fe < Fe; fe++) {
          for (re = Ze[4], Ie = Ze[3], ne = 0; ne < ve; ++ne) {
            if (-1 === ge || ge === ne) {
              const Ee = -1 === ge ? ne : 0;
              if (!Be.isCompressed && Be.isFourCC) {
                Me.format = 5, Ae = re * Ie * 4;
                let Be = null;
                if (ee._badOS || ee._badDesktopOS || !Ce.textureHalfFloat && !Ce.textureFloat) 128 === we ? (Be = de._GetFloatAsUIntRGBAArrayBuffer(re, Ie, Pe.byteOffset + De, Ae, Pe.buffer, Ee), Re && 0 == Ee && Re.push(de._GetFloatRGBAArrayBuffer(re, Ie, Pe.byteOffset + De, Ae, Pe.buffer, Ee))) : 64 === we && (Be = de._GetHalfFloatAsUIntRGBAArrayBuffer(re, Ie, Pe.byteOffset + De, Ae, Pe.buffer, Ee), Re && 0 == Ee && Re.push(de._GetHalfFloatAsFloatRGBAArrayBuffer(re, Ie, Pe.byteOffset + De, Ae, Pe.buffer, Ee))), Me.type = 0;
                else {
                  const ee = Ce.textureFloat && (Oe && Ce.textureFloatLinearFiltering || !Oe),
                    fe = Ce.textureHalfFloat && (Oe && Ce.textureHalfFloatLinearFiltering || !Oe),
                    Ne = (128 === we || 64 === we && !fe) && ee ? 1 : (64 === we || 128 === we && !ee) && fe ? 2 : 0;
                  let Qe, Fe = null;
                  if (128 === we) switch (Ne) {
                    case 1:
                      Qe = de._GetFloatRGBAArrayBuffer, Fe = null;
                      break;
                    case 2:
                      Qe = de._GetFloatAsHalfFloatRGBAArrayBuffer, Fe = de._GetFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Qe = de._GetFloatAsUIntRGBAArrayBuffer, Fe = de._GetFloatRGBAArrayBuffer
                  } else switch (Ne) {
                    case 1:
                      Qe = de._GetHalfFloatAsFloatRGBAArrayBuffer, Fe = null;
                      break;
                    case 2:
                      Qe = de._GetHalfFloatRGBAArrayBuffer, Fe = de._GetHalfFloatAsFloatRGBAArrayBuffer;
                      break;
                    case 0:
                      Qe = de._GetHalfFloatAsUIntRGBAArrayBuffer, Fe = de._GetHalfFloatAsFloatRGBAArrayBuffer
                  }
                  Me.type = Ne, Be = Qe(re, Ie, Pe.byteOffset + De, Ae, Pe.buffer, Ee), Re && 0 == Ee && Re.push(Fe ? Fe(re, Ie, Pe.byteOffset + De, Ae, Pe.buffer, Ee) : Be)
                }
                Be && ee._uploadDataToTextureDirectly(Me, Be, fe, Ee)
              } else if (Be.isRGB) Me.type = 0, 24 === we ? (Me.format = 4, Ae = re * Ie * 3, be = de._GetRGBArrayBuffer(re, Ie, Pe.byteOffset + De, Ae, Pe.buffer, le, Ge, Ve), ee._uploadDataToTextureDirectly(Me, be, fe, Ee)) : (Me.format = 5, Ae = re * Ie * 4, be = de._GetRGBAArrayBuffer(re, Ie, Pe.byteOffset + De, Ae, Pe.buffer, le, Ge, Ve, ye), ee._uploadDataToTextureDirectly(Me, be, fe, Ee));
              else if (Be.isLuminance) {
                const Be = ee._getUnpackAlignement(),
                  Ne = re;
                Ae = Math.floor((re + Be - 1) / Be) * Be * (Ie - 1) + Ne, be = de._GetLuminanceArrayBuffer(re, Ie, Pe.byteOffset + De, Ae, Pe.buffer), Me.format = 1, Me.type = 0, ee._uploadDataToTextureDirectly(Me, be, fe, Ee)
              } else Ae = Math.max(4, re) / 4 * Math.max(4, Ie) / 4 * oe, be = new Uint8Array(Pe.buffer, Pe.byteOffset + De, Ae), Me.type = 0, ee._uploadCompressedDataToTextureDirectly(Me, ae, re, Ie, be, fe, Ee)
            }
            De += we ? re * Ie * (we / 8) : Ae, re *= .5, Ie *= .5, re = Math.max(1, re), Ie = Math.max(1, Ie)
          }
          if (void 0 !== me) break
        }
        Re && Re.length > 0 ? Be.sphericalPolynomial = Ee.b.ConvertCubeMapToSphericalPolynomial({
          size: Ze[4],
          right: Re[0],
          left: Re[1],
          up: Re[2],
          down: Re[3],
          front: Re[4],
          back: Re[5],
          format: 5,
          type: 1,
          gammaSpace: !1
        }) : Be.sphericalPolynomial = void 0
      }
    }
    de.StoreLODInAlphaChannel = !1
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);