export const id = 299;
export const ids = [299];
export const modules = {
  53951: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt
    });
    class dt {}
    dt.AUTOSAMPLERSUFFIX = "Sampler", dt.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", dt.ALPHA_DISABLE = 0, dt.ALPHA_ADD = 1, dt.ALPHA_COMBINE = 2, dt.ALPHA_SUBTRACT = 3, dt.ALPHA_MULTIPLY = 4, dt.ALPHA_MAXIMIZED = 5, dt.ALPHA_ONEONE = 6, dt.ALPHA_PREMULTIPLIED = 7, dt.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, dt.ALPHA_INTERPOLATE = 9, dt.ALPHA_SCREENMODE = 10, dt.ALPHA_ONEONE_ONEONE = 11, dt.ALPHA_ALPHATOCOLOR = 12, dt.ALPHA_REVERSEONEMINUS = 13, dt.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, dt.ALPHA_ONEONE_ONEZERO = 15, dt.ALPHA_EXCLUSION = 16, dt.ALPHA_LAYER_ACCUMULATE = 17, dt.ALPHA_MIN = 18, dt.ALPHA_MAX = 19, dt.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, dt.ALPHA_REPLACE_COLOR = 21, dt.ALPHA_EQUATION_ADD = 0, dt.ALPHA_EQUATION_SUBSTRACT = 1, dt.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, dt.ALPHA_EQUATION_MAX = 3, dt.ALPHA_EQUATION_MIN = 4, dt.ALPHA_EQUATION_DARKEN = 5, dt.DELAYLOADSTATE_NONE = 0, dt.DELAYLOADSTATE_LOADED = 1, dt.DELAYLOADSTATE_LOADING = 2, dt.DELAYLOADSTATE_NOTLOADED = 4, dt.NEVER = 512, dt.ALWAYS = 519, dt.LESS = 513, dt.EQUAL = 514, dt.LEQUAL = 515, dt.GREATER = 516, dt.GEQUAL = 518, dt.NOTEQUAL = 517, dt.KEEP = 7680, dt.ZERO = 0, dt.REPLACE = 7681, dt.INCR = 7682, dt.DECR = 7683, dt.INVERT = 5386, dt.INCR_WRAP = 34055, dt.DECR_WRAP = 34056, dt.TEXTURE_CLAMP_ADDRESSMODE = 0, dt.TEXTURE_WRAP_ADDRESSMODE = 1, dt.TEXTURE_MIRROR_ADDRESSMODE = 2, dt.TEXTURE_REPETITION_NONE = 0, dt.TEXTURE_REPETITION_NOISE_BLEND = 1, dt.TEXTURE_REPETITION_HEX_TILING = 2, dt.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, dt.TEXTURE_REPETITION_VORONOI_BOMBING = 4, dt.TEXTURE_CREATIONFLAG_STORAGE = 1, dt.TEXTUREFORMAT_ALPHA = 0, dt.TEXTUREFORMAT_LUMINANCE = 1, dt.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, dt.TEXTUREFORMAT_RGB = 4, dt.TEXTUREFORMAT_RGBA = 5, dt.TEXTUREFORMAT_RED = 6, dt.TEXTUREFORMAT_R = 6, dt.TEXTUREFORMAT_R16_UNORM = 33322, dt.TEXTUREFORMAT_RG16_UNORM = 33324, dt.TEXTUREFORMAT_RGB16_UNORM = 32852, dt.TEXTUREFORMAT_RGBA16_UNORM = 32859, dt.TEXTUREFORMAT_R16_SNORM = 36760, dt.TEXTUREFORMAT_RG16_SNORM = 36761, dt.TEXTUREFORMAT_RGB16_SNORM = 36762, dt.TEXTUREFORMAT_RGBA16_SNORM = 36763, dt.TEXTUREFORMAT_RG = 7, dt.TEXTUREFORMAT_RED_INTEGER = 8, dt.TEXTUREFORMAT_R_INTEGER = 8, dt.TEXTUREFORMAT_RG_INTEGER = 9, dt.TEXTUREFORMAT_RGB_INTEGER = 10, dt.TEXTUREFORMAT_RGBA_INTEGER = 11, dt.TEXTUREFORMAT_BGRA = 12, dt.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, dt.TEXTUREFORMAT_DEPTH32_FLOAT = 14, dt.TEXTUREFORMAT_DEPTH16 = 15, dt.TEXTUREFORMAT_DEPTH24 = 16, dt.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, dt.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, dt.TEXTUREFORMAT_STENCIL8 = 19, dt.TEXTUREFORMAT_UNDEFINED = 4294967295, dt.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, dt.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, dt.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, dt.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, dt.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, dt.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, dt.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, dt.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, dt.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, dt.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, dt.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, dt.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, dt.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, dt.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, dt.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, dt.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, dt.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, dt.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, dt.TEXTURETYPE_UNSIGNED_BYTE = 0, dt.TEXTURETYPE_UNSIGNED_INT = 0, dt.TEXTURETYPE_FLOAT = 1, dt.TEXTURETYPE_HALF_FLOAT = 2, dt.TEXTURETYPE_BYTE = 3, dt.TEXTURETYPE_SHORT = 4, dt.TEXTURETYPE_UNSIGNED_SHORT = 5, dt.TEXTURETYPE_INT = 6, dt.TEXTURETYPE_UNSIGNED_INTEGER = 7, dt.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, dt.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, dt.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, dt.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, dt.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, dt.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, dt.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, dt.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, dt.TEXTURETYPE_UNDEFINED = 16, dt.TEXTURE_2D = 3553, dt.TEXTURE_2D_ARRAY = 35866, dt.TEXTURE_CUBE_MAP = 34067, dt.TEXTURE_CUBE_MAP_ARRAY = 3735928559, dt.TEXTURE_3D = 32879, dt.TEXTURE_NEAREST_SAMPLINGMODE = 1, dt.TEXTURE_NEAREST_NEAREST = 1, dt.TEXTURE_BILINEAR_SAMPLINGMODE = 2, dt.TEXTURE_LINEAR_LINEAR = 2, dt.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, dt.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, dt.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, dt.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, dt.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, dt.TEXTURE_NEAREST_LINEAR = 7, dt.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, dt.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, dt.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, dt.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, dt.TEXTURE_LINEAR_NEAREST = 12, dt.TEXTURE_EXPLICIT_MODE = 0, dt.TEXTURE_SPHERICAL_MODE = 1, dt.TEXTURE_PLANAR_MODE = 2, dt.TEXTURE_CUBIC_MODE = 3, dt.TEXTURE_PROJECTION_MODE = 4, dt.TEXTURE_SKYBOX_MODE = 5, dt.TEXTURE_INVCUBIC_MODE = 6, dt.TEXTURE_EQUIRECTANGULAR_MODE = 7, dt.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, dt.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, dt.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, dt.TEXTURE_FILTERING_QUALITY_HIGH = 64, dt.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, dt.TEXTURE_FILTERING_QUALITY_LOW = 8, dt.SCALEMODE_FLOOR = 1, dt.SCALEMODE_NEAREST = 2, dt.SCALEMODE_CEILING = 3, dt.MATERIAL_TextureDirtyFlag = 1, dt.MATERIAL_LightDirtyFlag = 2, dt.MATERIAL_FresnelDirtyFlag = 4, dt.MATERIAL_AttributesDirtyFlag = 8, dt.MATERIAL_MiscDirtyFlag = 16, dt.MATERIAL_PrePassDirtyFlag = 32, dt.MATERIAL_ImageProcessingDirtyFlag = 64, dt.MATERIAL_AllDirtyFlag = 127, dt.MATERIAL_TriangleFillMode = 0, dt.MATERIAL_WireFrameFillMode = 1, dt.MATERIAL_PointFillMode = 2, dt.MATERIAL_PointListDrawMode = 3, dt.MATERIAL_LineListDrawMode = 4, dt.MATERIAL_LineLoopDrawMode = 5, dt.MATERIAL_LineStripDrawMode = 6, dt.MATERIAL_TriangleStripDrawMode = 7, dt.MATERIAL_TriangleFanDrawMode = 8, dt.MATERIAL_ClockWiseSideOrientation = 0, dt.MATERIAL_CounterClockWiseSideOrientation = 1, dt.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, dt.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, dt.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, dt.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, dt.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, dt.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, dt.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, dt.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, dt.ACTION_NothingTrigger = 0, dt.ACTION_OnPickTrigger = 1, dt.ACTION_OnLeftPickTrigger = 2, dt.ACTION_OnRightPickTrigger = 3, dt.ACTION_OnCenterPickTrigger = 4, dt.ACTION_OnPickDownTrigger = 5, dt.ACTION_OnDoublePickTrigger = 6, dt.ACTION_OnPickUpTrigger = 7, dt.ACTION_OnPickOutTrigger = 16, dt.ACTION_OnLongPressTrigger = 8, dt.ACTION_OnPointerOverTrigger = 9, dt.ACTION_OnPointerOutTrigger = 10, dt.ACTION_OnEveryFrameTrigger = 11, dt.ACTION_OnIntersectionEnterTrigger = 12, dt.ACTION_OnIntersectionExitTrigger = 13, dt.ACTION_OnKeyDownTrigger = 14, dt.ACTION_OnKeyUpTrigger = 15, dt.PARTICLES_BILLBOARDMODE_Y = 2, dt.PARTICLES_BILLBOARDMODE_ALL = 7, dt.PARTICLES_BILLBOARDMODE_STRETCHED = 8, dt.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, dt.MESHES_CULLINGSTRATEGY_STANDARD = 0, dt.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, dt.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, dt.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, dt.SCENELOADER_NO_LOGGING = 0, dt.SCENELOADER_MINIMAL_LOGGING = 1, dt.SCENELOADER_SUMMARY_LOGGING = 2, dt.SCENELOADER_DETAILED_LOGGING = 3, dt.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, dt.PREPASS_POSITION_TEXTURE_TYPE = 1, dt.PREPASS_VELOCITY_TEXTURE_TYPE = 2, dt.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, dt.PREPASS_COLOR_TEXTURE_TYPE = 4, dt.PREPASS_DEPTH_TEXTURE_TYPE = 5, dt.PREPASS_NORMAL_TEXTURE_TYPE = 6, dt.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, dt.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, dt.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, dt.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, dt.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, dt.PREPASS_ALBEDO_TEXTURE_TYPE = 12, dt.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, dt.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, dt.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, dt.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, dt.BUFFER_CREATIONFLAG_READ = 1, dt.BUFFER_CREATIONFLAG_WRITE = 2, dt.BUFFER_CREATIONFLAG_READWRITE = 3, dt.BUFFER_CREATIONFLAG_UNIFORM = 4, dt.BUFFER_CREATIONFLAG_VERTEX = 8, dt.BUFFER_CREATIONFLAG_INDEX = 16, dt.BUFFER_CREATIONFLAG_STORAGE = 32, dt.BUFFER_CREATIONFLAG_INDIRECT = 64, dt.RENDERPASS_MAIN = 0, dt.INPUT_ALT_KEY = 18, dt.INPUT_CTRL_KEY = 17, dt.INPUT_META_KEY1 = 91, dt.INPUT_META_KEY2 = 92, dt.INPUT_META_KEY3 = 93, dt.INPUT_SHIFT_KEY = 16, dt.SNAPSHOTRENDERING_STANDARD = 0, dt.SNAPSHOTRENDERING_FAST = 1, dt.PERSPECTIVE_CAMERA = 0, dt.ORTHOGRAPHIC_CAMERA = 1, dt.FOVMODE_VERTICAL_FIXED = 0, dt.FOVMODE_HORIZONTAL_FIXED = 1, dt.RIG_MODE_NONE = 0, dt.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, dt.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, dt.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, dt.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, dt.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, dt.RIG_MODE_VR = 20, dt.RIG_MODE_CUSTOM = 22, dt.MAX_SUPPORTED_UV_SETS = 6, dt.GL_ALPHA_EQUATION_ADD = 32774, dt.GL_ALPHA_EQUATION_MIN = 32775, dt.GL_ALPHA_EQUATION_MAX = 32776, dt.GL_ALPHA_EQUATION_SUBTRACT = 32778, dt.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, dt.GL_ALPHA_FUNCTION_SRC = 768, dt.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, dt.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, dt.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, dt.GL_ALPHA_FUNCTION_DST_ALPHA = 772, dt.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, dt.GL_ALPHA_FUNCTION_DST_COLOR = 774, dt.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, dt.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, dt.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, dt.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, dt.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, dt.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, dt.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, dt.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, dt.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, dt.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, dt.SnippetUrl = "https://snippet.babylonjs.com", dt.FOGMODE_NONE = 0, dt.FOGMODE_EXP = 1, dt.FOGMODE_EXP2 = 2, dt.FOGMODE_LINEAR = 3, dt.BYTE = 5120, dt.UNSIGNED_BYTE = 5121, dt.SHORT = 5122, dt.UNSIGNED_SHORT = 5123, dt.INT = 5124, dt.UNSIGNED_INT = 5125, dt.FLOAT = 5126, dt.HALF_FLOAT = 5131, dt.PositionKind = "position", dt.NormalKind = "normal", dt.TangentKind = "tangent", dt.UVKind = "uv", dt.UV2Kind = "uv2", dt.UV3Kind = "uv3", dt.UV4Kind = "uv4", dt.UV5Kind = "uv5", dt.UV6Kind = "uv6", dt.ColorKind = "color", dt.ColorInstanceKind = "instanceColor", dt.MatricesIndicesKind = "matricesIndices", dt.MatricesWeightsKind = "matricesWeights", dt.MatricesIndicesExtraKind = "matricesIndicesExtra", dt.MatricesWeightsExtraKind = "matricesWeightsExtra", dt.ANIMATIONTYPE_FLOAT = 0, dt.ANIMATIONTYPE_VECTOR3 = 1, dt.ANIMATIONTYPE_QUATERNION = 2, dt.ANIMATIONTYPE_MATRIX = 3, dt.ANIMATIONTYPE_COLOR3 = 4, dt.ANIMATIONTYPE_COLOR4 = 7, dt.ANIMATIONTYPE_VECTOR2 = 5, dt.ANIMATIONTYPE_SIZE = 6, dt.ShadowMinZ = 0, dt.ShadowMaxZ = 1e4, dt.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, dt.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  53922: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Qt
    });
    var dt = bt(41802),
      qt = bt(41805),
      Kt = bt(38548),
      Wt = bt(42073),
      Dt = bt(42042);
    let Qt = (() => {
      var tt;
      let jt, bt, Qt, Ct, Jt = Wt.c,
        Vt = [];
      return tt = class extends Jt {
        constructor() {
          super(...arguments), this._position = (0, dt.l)(this, Vt), this._needProjectionMatrixCompute = !0, this._viewMatrix = Kt.c.Identity(), this._projectionMatrix = Kt.c.Identity()
        }
        _setPosition(tt) {
          this._position = tt
        }
        get position() {
          return this._position
        }
        set position(tt) {
          this._setPosition(tt)
        }
        _setDirection(tt) {
          this._direction = tt
        }
        get direction() {
          return this._direction
        }
        set direction(tt) {
          this._setDirection(tt)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(tt) {
          this._shadowMinZ = tt, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(tt) {
          this._shadowMaxZ = tt, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Kt.o.Zero()), Kt.o.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = Kt.o.Zero()), Kt.o.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(tt) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(tt) {
          return this.direction = Kt.o.Normalize(tt.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const tt = Kt.o.Cross(this.direction, Dt.e.Y),
            jt = Kt.o.Cross(tt, this.direction);
          return Kt.o.RotationFromAxis(tt, jt, this.direction)
        }
        needCube() {
          return !1
        }
        needProjectionMatrixCompute() {
          return this._needProjectionMatrixCompute
        }
        forceProjectionMatrixCompute() {
          this._needProjectionMatrixCompute = !0
        }
        _initCache() {
          super._initCache(), this._cache.position = Kt.o.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(tt) {
          return !tt && this.isSynchronized() ? (this._currentRenderId = this.Hx().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.Tm(this.position), this._worldMatrix || (this._worldMatrix = Kt.c.Identity()), Kt.c.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(tt) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : tt?.minZ || 0
        }
        getDepthMaxZ(tt) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : tt?.maxZ || 1e4
        }
        setShadowProjectionMatrix(tt, jt, bt) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(jt, bt, tt) : this._setDefaultShadowProjectionMatrix(tt, jt, bt), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(tt) {
          const jt = Kt.j.sI[0];
          let bt = this.position;
          this.computeTransformedInformation() && (bt = this.transformedPosition), Kt.o.NormalizeToRef(this.getShadowDirection(tt), jt), 1 === Math.abs(Kt.o.Dot(jt, Kt.o.Up())) && (jt.z = 1e-13);
          const dt = Kt.j.sI[1];
          return bt.addToRef(jt, dt), Kt.c.LookAtLHToRef(bt, dt, Kt.o.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(tt, jt) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, tt ?? this._viewMatrix, jt ?? []), this._projectionMatrix
        }
      }, (() => {
        const Kt = "function" === typeof Symbol && Symbol.metadata ? Object.create(Jt[Symbol.metadata] ?? null) : void 0;
        jt = [(0, qt.I)()], bt = [(0, qt.I)()], Qt = [(0, qt.J)()], Ct = [(0, qt.J)()], (0, dt.i)(tt, null, jt, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: tt => "position" in tt,
            get: tt => tt.position
          },
          metadata: Kt
        }, null, Vt), (0, dt.i)(tt, null, bt, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: tt => "direction" in tt,
            get: tt => tt.direction
          },
          metadata: Kt
        }, null, Vt), (0, dt.i)(tt, null, Qt, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "shadowMinZ" in tt,
            get: tt => tt.shadowMinZ
          },
          metadata: Kt
        }, null, Vt), (0, dt.i)(tt, null, Ct, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: tt => "shadowMaxZ" in tt,
            get: tt => tt.shadowMaxZ
          },
          metadata: Kt
        }, null, Vt), Kt && Object.defineProperty(tt, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Kt
        })
      })(), tt
    })()
  },
  53946: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(42298);
    class qt extends dt.g {
      constructor(tt, jt, bt, qt, Kt) {
        let Wt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Dt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Qt = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          Ct = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Jt = arguments.length > 9 ? arguments[9] : void 0,
          Vt = arguments.length > 10 ? arguments[10] : void 0,
          pt = arguments.length > 11 ? arguments[11] : void 0,
          It = arguments.length > 12 ? arguments[12] : void 0;
        super(null, Kt, !Wt, Dt, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Jt), this.format = qt, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== Ct || (Qt = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== Ct || (Qt = 1), this._texture = this._engine.createRawTexture(tt, jt, bt, qt, Wt, Dt, Qt, null, Ct, Jt ?? 0, Vt ?? !1, It), this.wrapU = dt.g.CLAMP_ADDRESSMODE, this.wrapV = dt.g.CLAMP_ADDRESSMODE, this._waitingForData = !!pt && !tt)
      }
      update(tt) {
        this.updateMipLevel(tt, 0)
      }
      updateMipLevel(tt, jt) {
        this._getEngine().updateRawTexture(this._texture, tt, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, jt), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const tt = new qt(null, this.getSize().width, this.getSize().height, this.format, this.Hx(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return tt._texture = this._texture, this._texture.incrementReferences(), tt
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(tt, jt, bt, dt) {
        return new qt(tt, jt, bt, 1, dt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(tt, jt, bt, dt) {
        return new qt(tt, jt, bt, 2, dt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(tt, jt, bt, dt) {
        return new qt(tt, jt, bt, 0, dt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(tt, jt, bt, dt) {
        return new qt(tt, jt, bt, 4, dt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(tt, jt, bt, dt) {
        return new qt(tt, jt, bt, 5, dt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(tt, jt, bt, dt) {
        return new qt(tt, jt, bt, 5, dt, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(tt, jt, bt, Kt) {
        let Wt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Dt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Qt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : dt.g.TRILINEAR_SAMPLINGMODE;
        return new qt(tt, jt, bt, 6, Kt, Wt, Dt, Qt, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(tt, jt, bt, Kt) {
        let Wt = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Dt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Qt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : dt.g.TRILINEAR_SAMPLINGMODE;
        return new qt(tt, jt, bt, 6, Kt, Wt, Dt, Qt, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  53972: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt.c
    });
    var dt = bt(42261);
    (0, dt.g)()
  },
  53929: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt.b
    });
    var dt = bt(42283);
    (0, dt.c)()
  },
  42283: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => pt,
      c: () => nt
    });
    var dt, qt, Kt = bt(38663),
      Wt = bt(41955),
      Dt = bt(42224),
      Qt = bt(42287),
      Ct = bt(42101),
      Jt = bt(42289),
      Vt = bt(41707);
    class pt extends Dt.d {
      _isShaderMaterial(tt) {
        return !!tt && "ShaderMaterial" === tt.getClassName()
      }
      constructor(tt) {
        let jt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          dt = arguments.length > 5 ? arguments[5] : void 0,
          qt = arguments.length > 6 ? arguments[6] : void 0,
          Dt = arguments.length > 7 ? arguments[7] : void 0;
        super(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, jt, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = dt, this.useVertexAlpha = qt, this.color = new Kt.b(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, jt && (this.color = jt.color.clone(), this.alpha = jt.alpha, this.useVertexColor = jt.useVertexColor, this.useVertexAlpha = jt.useVertexAlpha), this.intersectionThreshold = .1;
        const Qt = {
          attributes: [Wt.m.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? Qt.defines.push("#define VERTEXALPHA") : Qt.needAlphaBlending = !1, this.useVertexColor ? (Qt.defines.push("#define VERTEXCOLOR"), Qt.attributes.push(Wt.m.ColorKind)) : (Qt.uniforms.push("color"), this._color4 = new Kt.d), Dt) this.material = Dt;
        else {
          this.Hx().HI().isWebGPU && !pt.ForceGLSL && (this._shaderLanguage = 1), Qt.shaderLanguage = this._shaderLanguage, Qt.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([bt.e(663).then((() => bt(54940))), bt.e(669).then((() => bt(54945)))]) : await Promise.all([bt.e(645).then((() => bt(54947))), bt.e(651).then((() => bt(54954)))])
          };
          const tt = new Jt.q("colorShader", this.Hx(), "color", Qt, !1);
          tt.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(tt)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(tt) {
        const jt = this.material;
        if (jt === tt) return;
        const bt = jt && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(tt), bt && jt?.dispose()
      }
      _setInternalMaterial(tt) {
        this._setMaterial(tt), this.material && (this.material.fillMode = Ct.e.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(tt) {}
      _bind(tt, jt) {
        if (!this._geometry) return this;
        const bt = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(jt, bt) : this._geometry._bind(jt, bt, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: tt,
            g: jt,
            b: bt
          } = this.color;
          this._color4.set(tt, jt, bt, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(tt, jt, bt) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const dt = this.Hx().HI();
        return this._unIndexed ? dt.drawArraysType(Ct.e.LineListDrawMode, tt.verticesStart, tt.verticesCount, bt) : dt.drawElementsType(Ct.e.LineListDrawMode, tt.indexStart, tt.indexCount, bt), this
      }
      dispose(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || jt) && this.material?.dispose(!1, !1, !0), super.dispose(tt)
      }
      clone(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        if (jt && void 0 === jt._addToSceneRootNodes) {
          const bt = jt;
          return bt.source = this, new pt(tt, this.Hx(), bt.parent, bt.source, bt.doNotCloneChildren)
        }
        return new pt(tt, this.Hx(), jt, this, bt)
      }
      createInstance(tt) {
        const jt = new It(tt, this);
        if (this.qE) {
          jt.qE = {};
          for (const tt in this.qE) jt.qE[tt] = this.qE[tt]
        }
        return jt
      }
      serialize(tt) {
        super.serialize(tt), tt.color = this.color.RKt(), tt.alpha = this.alpha
      }
      static Parse(tt, jt) {
        const bt = new pt(tt.name, jt);
        return bt.color = Kt.b.FromArray(tt.color), bt.alpha = tt.alpha, bt
      }
    }
    pt.ForceGLSL = !1;
    class It extends Qt.d {
      constructor(tt, jt) {
        super(tt, jt), this.intersectionThreshold = jt.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Tt = !1;

    function nt() {
      Tt || (Tt = !0, Dt.d._LinesMeshParser = (tt, jt) => pt.Parse(tt, jt))
    }(dt = pt.prototype).enableEdgesRendering ?? (dt.enableEdgesRendering = (0, Vt.j)("LinesMesh", "enableEdgesRendering")), (qt = It.prototype).enableEdgesRendering ?? (qt.enableEdgesRendering = (0, Vt.j)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);