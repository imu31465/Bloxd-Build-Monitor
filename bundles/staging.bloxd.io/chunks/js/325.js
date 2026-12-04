export const id = 325;
export const ids = [325];
export const modules = {
  56500: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs
    });
    class fs {}
    fs.AUTOSAMPLERSUFFIX = "Sampler", fs.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", fs.ALPHA_DISABLE = 0, fs.ALPHA_ADD = 1, fs.ALPHA_COMBINE = 2, fs.ALPHA_SUBTRACT = 3, fs.ALPHA_MULTIPLY = 4, fs.ALPHA_MAXIMIZED = 5, fs.ALPHA_ONEONE = 6, fs.ALPHA_PREMULTIPLIED = 7, fs.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, fs.ALPHA_INTERPOLATE = 9, fs.ALPHA_SCREENMODE = 10, fs.ALPHA_ONEONE_ONEONE = 11, fs.ALPHA_ALPHATOCOLOR = 12, fs.ALPHA_REVERSEONEMINUS = 13, fs.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, fs.ALPHA_ONEONE_ONEZERO = 15, fs.ALPHA_EXCLUSION = 16, fs.ALPHA_LAYER_ACCUMULATE = 17, fs.ALPHA_MIN = 18, fs.ALPHA_MAX = 19, fs.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, fs.ALPHA_REPLACE_COLOR = 21, fs.ALPHA_EQUATION_ADD = 0, fs.ALPHA_EQUATION_SUBSTRACT = 1, fs.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, fs.ALPHA_EQUATION_MAX = 3, fs.ALPHA_EQUATION_MIN = 4, fs.ALPHA_EQUATION_DARKEN = 5, fs.DELAYLOADSTATE_NONE = 0, fs.DELAYLOADSTATE_LOADED = 1, fs.DELAYLOADSTATE_LOADING = 2, fs.DELAYLOADSTATE_NOTLOADED = 4, fs.NEVER = 512, fs.ALWAYS = 519, fs.LESS = 513, fs.EQUAL = 514, fs.LEQUAL = 515, fs.GREATER = 516, fs.GEQUAL = 518, fs.NOTEQUAL = 517, fs.KEEP = 7680, fs.ZERO = 0, fs.REPLACE = 7681, fs.INCR = 7682, fs.DECR = 7683, fs.INVERT = 5386, fs.INCR_WRAP = 34055, fs.DECR_WRAP = 34056, fs.TEXTURE_CLAMP_ADDRESSMODE = 0, fs.TEXTURE_WRAP_ADDRESSMODE = 1, fs.TEXTURE_MIRROR_ADDRESSMODE = 2, fs.TEXTURE_REPETITION_NONE = 0, fs.TEXTURE_REPETITION_NOISE_BLEND = 1, fs.TEXTURE_REPETITION_HEX_TILING = 2, fs.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, fs.TEXTURE_REPETITION_VORONOI_BOMBING = 4, fs.TEXTURE_CREATIONFLAG_STORAGE = 1, fs.TEXTUREFORMAT_ALPHA = 0, fs.TEXTUREFORMAT_LUMINANCE = 1, fs.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, fs.TEXTUREFORMAT_RGB = 4, fs.TEXTUREFORMAT_RGBA = 5, fs.TEXTUREFORMAT_RED = 6, fs.TEXTUREFORMAT_R = 6, fs.TEXTUREFORMAT_R16_UNORM = 33322, fs.TEXTUREFORMAT_RG16_UNORM = 33324, fs.TEXTUREFORMAT_RGB16_UNORM = 32852, fs.TEXTUREFORMAT_RGBA16_UNORM = 32859, fs.TEXTUREFORMAT_R16_SNORM = 36760, fs.TEXTUREFORMAT_RG16_SNORM = 36761, fs.TEXTUREFORMAT_RGB16_SNORM = 36762, fs.TEXTUREFORMAT_RGBA16_SNORM = 36763, fs.TEXTUREFORMAT_RG = 7, fs.TEXTUREFORMAT_RED_INTEGER = 8, fs.TEXTUREFORMAT_R_INTEGER = 8, fs.TEXTUREFORMAT_RG_INTEGER = 9, fs.TEXTUREFORMAT_RGB_INTEGER = 10, fs.TEXTUREFORMAT_RGBA_INTEGER = 11, fs.TEXTUREFORMAT_BGRA = 12, fs.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, fs.TEXTUREFORMAT_DEPTH32_FLOAT = 14, fs.TEXTUREFORMAT_DEPTH16 = 15, fs.TEXTUREFORMAT_DEPTH24 = 16, fs.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, fs.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, fs.TEXTUREFORMAT_STENCIL8 = 19, fs.TEXTUREFORMAT_UNDEFINED = 4294967295, fs.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, fs.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, fs.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, fs.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, fs.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, fs.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, fs.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, fs.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, fs.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, fs.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, fs.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, fs.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, fs.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, fs.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, fs.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, fs.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, fs.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, fs.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, fs.TEXTURETYPE_UNSIGNED_BYTE = 0, fs.TEXTURETYPE_UNSIGNED_INT = 0, fs.TEXTURETYPE_FLOAT = 1, fs.TEXTURETYPE_HALF_FLOAT = 2, fs.TEXTURETYPE_BYTE = 3, fs.TEXTURETYPE_SHORT = 4, fs.TEXTURETYPE_UNSIGNED_SHORT = 5, fs.TEXTURETYPE_INT = 6, fs.TEXTURETYPE_UNSIGNED_INTEGER = 7, fs.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, fs.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, fs.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, fs.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, fs.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, fs.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, fs.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, fs.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, fs.TEXTURETYPE_UNDEFINED = 16, fs.TEXTURE_2D = 3553, fs.TEXTURE_2D_ARRAY = 35866, fs.TEXTURE_CUBE_MAP = 34067, fs.TEXTURE_CUBE_MAP_ARRAY = 3735928559, fs.TEXTURE_3D = 32879, fs.TEXTURE_NEAREST_SAMPLINGMODE = 1, fs.TEXTURE_NEAREST_NEAREST = 1, fs.TEXTURE_BILINEAR_SAMPLINGMODE = 2, fs.TEXTURE_LINEAR_LINEAR = 2, fs.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, fs.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, fs.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, fs.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, fs.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, fs.TEXTURE_NEAREST_LINEAR = 7, fs.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, fs.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, fs.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, fs.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, fs.TEXTURE_LINEAR_NEAREST = 12, fs.TEXTURE_EXPLICIT_MODE = 0, fs.TEXTURE_SPHERICAL_MODE = 1, fs.TEXTURE_PLANAR_MODE = 2, fs.TEXTURE_CUBIC_MODE = 3, fs.TEXTURE_PROJECTION_MODE = 4, fs.TEXTURE_SKYBOX_MODE = 5, fs.TEXTURE_INVCUBIC_MODE = 6, fs.TEXTURE_EQUIRECTANGULAR_MODE = 7, fs.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, fs.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, fs.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, fs.TEXTURE_FILTERING_QUALITY_HIGH = 64, fs.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, fs.TEXTURE_FILTERING_QUALITY_LOW = 8, fs.SCALEMODE_FLOOR = 1, fs.SCALEMODE_NEAREST = 2, fs.SCALEMODE_CEILING = 3, fs.MATERIAL_TextureDirtyFlag = 1, fs.MATERIAL_LightDirtyFlag = 2, fs.MATERIAL_FresnelDirtyFlag = 4, fs.MATERIAL_AttributesDirtyFlag = 8, fs.MATERIAL_MiscDirtyFlag = 16, fs.MATERIAL_PrePassDirtyFlag = 32, fs.MATERIAL_ImageProcessingDirtyFlag = 64, fs.MATERIAL_AllDirtyFlag = 127, fs.MATERIAL_TriangleFillMode = 0, fs.MATERIAL_WireFrameFillMode = 1, fs.MATERIAL_PointFillMode = 2, fs.MATERIAL_PointListDrawMode = 3, fs.MATERIAL_LineListDrawMode = 4, fs.MATERIAL_LineLoopDrawMode = 5, fs.MATERIAL_LineStripDrawMode = 6, fs.MATERIAL_TriangleStripDrawMode = 7, fs.MATERIAL_TriangleFanDrawMode = 8, fs.MATERIAL_ClockWiseSideOrientation = 0, fs.MATERIAL_CounterClockWiseSideOrientation = 1, fs.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, fs.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, fs.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, fs.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, fs.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, fs.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, fs.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, fs.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, fs.ACTION_NothingTrigger = 0, fs.ACTION_OnPickTrigger = 1, fs.ACTION_OnLeftPickTrigger = 2, fs.ACTION_OnRightPickTrigger = 3, fs.ACTION_OnCenterPickTrigger = 4, fs.ACTION_OnPickDownTrigger = 5, fs.ACTION_OnDoublePickTrigger = 6, fs.ACTION_OnPickUpTrigger = 7, fs.ACTION_OnPickOutTrigger = 16, fs.ACTION_OnLongPressTrigger = 8, fs.ACTION_OnPointerOverTrigger = 9, fs.ACTION_OnPointerOutTrigger = 10, fs.ACTION_OnEveryFrameTrigger = 11, fs.ACTION_OnIntersectionEnterTrigger = 12, fs.ACTION_OnIntersectionExitTrigger = 13, fs.ACTION_OnKeyDownTrigger = 14, fs.ACTION_OnKeyUpTrigger = 15, fs.PARTICLES_BILLBOARDMODE_Y = 2, fs.PARTICLES_BILLBOARDMODE_ALL = 7, fs.PARTICLES_BILLBOARDMODE_STRETCHED = 8, fs.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, fs.MESHES_CULLINGSTRATEGY_STANDARD = 0, fs.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, fs.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, fs.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, fs.SCENELOADER_NO_LOGGING = 0, fs.SCENELOADER_MINIMAL_LOGGING = 1, fs.SCENELOADER_SUMMARY_LOGGING = 2, fs.SCENELOADER_DETAILED_LOGGING = 3, fs.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, fs.PREPASS_POSITION_TEXTURE_TYPE = 1, fs.PREPASS_VELOCITY_TEXTURE_TYPE = 2, fs.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, fs.PREPASS_COLOR_TEXTURE_TYPE = 4, fs.PREPASS_DEPTH_TEXTURE_TYPE = 5, fs.PREPASS_NORMAL_TEXTURE_TYPE = 6, fs.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, fs.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, fs.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, fs.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, fs.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, fs.PREPASS_ALBEDO_TEXTURE_TYPE = 12, fs.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, fs.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, fs.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, fs.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, fs.BUFFER_CREATIONFLAG_READ = 1, fs.BUFFER_CREATIONFLAG_WRITE = 2, fs.BUFFER_CREATIONFLAG_READWRITE = 3, fs.BUFFER_CREATIONFLAG_UNIFORM = 4, fs.BUFFER_CREATIONFLAG_VERTEX = 8, fs.BUFFER_CREATIONFLAG_INDEX = 16, fs.BUFFER_CREATIONFLAG_STORAGE = 32, fs.BUFFER_CREATIONFLAG_INDIRECT = 64, fs.RENDERPASS_MAIN = 0, fs.INPUT_ALT_KEY = 18, fs.INPUT_CTRL_KEY = 17, fs.INPUT_META_KEY1 = 91, fs.INPUT_META_KEY2 = 92, fs.INPUT_META_KEY3 = 93, fs.INPUT_SHIFT_KEY = 16, fs.SNAPSHOTRENDERING_STANDARD = 0, fs.SNAPSHOTRENDERING_FAST = 1, fs.PERSPECTIVE_CAMERA = 0, fs.ORTHOGRAPHIC_CAMERA = 1, fs.FOVMODE_VERTICAL_FIXED = 0, fs.FOVMODE_HORIZONTAL_FIXED = 1, fs.RIG_MODE_NONE = 0, fs.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, fs.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, fs.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, fs.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, fs.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, fs.RIG_MODE_VR = 20, fs.RIG_MODE_CUSTOM = 22, fs.MAX_SUPPORTED_UV_SETS = 6, fs.GL_ALPHA_EQUATION_ADD = 32774, fs.GL_ALPHA_EQUATION_MIN = 32775, fs.GL_ALPHA_EQUATION_MAX = 32776, fs.GL_ALPHA_EQUATION_SUBTRACT = 32778, fs.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, fs.GL_ALPHA_FUNCTION_SRC = 768, fs.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, fs.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, fs.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, fs.GL_ALPHA_FUNCTION_DST_ALPHA = 772, fs.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, fs.GL_ALPHA_FUNCTION_DST_COLOR = 774, fs.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, fs.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, fs.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, fs.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, fs.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, fs.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, fs.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, fs.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, fs.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, fs.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, fs.SnippetUrl = "https://snippet.babylonjs.com", fs.FOGMODE_NONE = 0, fs.FOGMODE_EXP = 1, fs.FOGMODE_EXP2 = 2, fs.FOGMODE_LINEAR = 3, fs.BYTE = 5120, fs.UNSIGNED_BYTE = 5121, fs.SHORT = 5122, fs.UNSIGNED_SHORT = 5123, fs.INT = 5124, fs.UNSIGNED_INT = 5125, fs.FLOAT = 5126, fs.HALF_FLOAT = 5131, fs.PositionKind = "position", fs.NormalKind = "normal", fs.TangentKind = "tangent", fs.UVKind = "uv", fs.UV2Kind = "uv2", fs.UV3Kind = "uv3", fs.UV4Kind = "uv4", fs.UV5Kind = "uv5", fs.UV6Kind = "uv6", fs.ColorKind = "color", fs.ColorInstanceKind = "instanceColor", fs.MatricesIndicesKind = "matricesIndices", fs.MatricesWeightsKind = "matricesWeights", fs.MatricesIndicesExtraKind = "matricesIndicesExtra", fs.MatricesWeightsExtraKind = "matricesWeightsExtra", fs.ANIMATIONTYPE_FLOAT = 0, fs.ANIMATIONTYPE_VECTOR3 = 1, fs.ANIMATIONTYPE_QUATERNION = 2, fs.ANIMATIONTYPE_MATRIX = 3, fs.ANIMATIONTYPE_COLOR3 = 4, fs.ANIMATIONTYPE_COLOR4 = 7, fs.ANIMATIONTYPE_VECTOR2 = 5, fs.ANIMATIONTYPE_SIZE = 6, fs.ShadowMinZ = 0, fs.ShadowMaxZ = 1e4, fs.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, fs.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  56472: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => rs
    });
    var fs = xs(43720),
      Bs = xs(43723),
      Gs = xs(40273),
      Ys = xs(43974),
      Xs = xs(43935);
    let rs = (() => {
      var ss;
      let ds, xs, rs, Es, qs = Ys.e,
        Ns = [];
      return ss = class extends qs {
        constructor() {
          super(...arguments), this._position = (0, fs.l)(this, Ns), this._needProjectionMatrixCompute = !0, this._viewMatrix = Gs.d.Identity(), this._projectionMatrix = Gs.d.Identity()
        }
        _setPosition(ss) {
          this._position = ss
        }
        get position() {
          return this._position
        }
        set position(ss) {
          this._setPosition(ss)
        }
        _setDirection(ss) {
          this._direction = ss
        }
        get direction() {
          return this._direction
        }
        set direction(ss) {
          this._setDirection(ss)
        }
        get shadowMinZ() {
          return this._shadowMinZ
        }
        set shadowMinZ(ss) {
          this._shadowMinZ = ss, this.forceProjectionMatrixCompute()
        }
        get shadowMaxZ() {
          return this._shadowMaxZ
        }
        set shadowMaxZ(ss) {
          this._shadowMaxZ = ss, this.forceProjectionMatrixCompute()
        }
        computeTransformedInformation() {
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Gs.o.Zero()), Gs.o.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = Gs.o.Zero()), Gs.o.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
        }
        getDepthScale() {
          return 50
        }
        getShadowDirection(ss) {
          return this.transformedDirection ? this.transformedDirection : this.direction
        }
        getAbsolutePosition() {
          return this.transformedPosition ? this.transformedPosition : this.position
        }
        setDirectionToTarget(ss) {
          return this.direction = Gs.o.Normalize(ss.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const ss = Gs.o.Cross(this.direction, Xs.d.Y),
            ds = Gs.o.Cross(ss, this.direction);
          return Gs.o.RotationFromAxis(ss, ds, this.direction)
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
          super._initCache(), this._cache.position = Gs.o.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(ss) {
          return !ss && this.isSynchronized() ? (this._currentRenderId = this.x_().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.Xk(this.position), this._worldMatrix || (this._worldMatrix = Gs.d.Identity()), Gs.d.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(ss) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : ss?.minZ || 0
        }
        getDepthMaxZ(ss) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ss?.maxZ || 1e4
        }
        setShadowProjectionMatrix(ss, ds, xs) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(ds, xs, ss) : this._setDefaultShadowProjectionMatrix(ss, ds, xs), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(ss) {
          const ds = Gs.k.kK[0];
          let xs = this.position;
          this.computeTransformedInformation() && (xs = this.transformedPosition), Gs.o.NormalizeToRef(this.getShadowDirection(ss), ds), 1 === Math.abs(Gs.o.Dot(ds, Gs.o.Up())) && (ds.z = 1e-13);
          const fs = Gs.k.kK[1];
          return xs.addToRef(ds, fs), Gs.d.LookAtLHToRef(xs, fs, Gs.o.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(ss, ds) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, ss ?? this._viewMatrix, ds ?? []), this._projectionMatrix
        }
      }, (() => {
        const Gs = "function" === typeof Symbol && Symbol.metadata ? Object.create(qs[Symbol.metadata] ?? null) : void 0;
        ds = [(0, Bs.H)()], xs = [(0, Bs.H)()], rs = [(0, Bs.I)()], Es = [(0, Bs.I)()], (0, fs.h)(ss, null, ds, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: ss => "position" in ss,
            get: ss => ss.position
          },
          metadata: Gs
        }, null, Ns), (0, fs.h)(ss, null, xs, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ss => "direction" in ss,
            get: ss => ss.direction
          },
          metadata: Gs
        }, null, Ns), (0, fs.h)(ss, null, rs, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "shadowMinZ" in ss,
            get: ss => ss.shadowMinZ
          },
          metadata: Gs
        }, null, Ns), (0, fs.h)(ss, null, Es, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "shadowMaxZ" in ss,
            get: ss => ss.shadowMaxZ
          },
          metadata: Gs
        }, null, Ns), Gs && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Gs
        })
      })(), ss
    })()
  },
  56493: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    var fs = xs(44225);
    class Bs extends fs.i {
      constructor(ss, ds, xs, Bs, Gs) {
        let Ys = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          Xs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          rs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          Es = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          qs = arguments.length > 9 ? arguments[9] : void 0,
          Ns = arguments.length > 10 ? arguments[10] : void 0,
          Ks = arguments.length > 11 ? arguments[11] : void 0,
          ws = arguments.length > 12 ? arguments[12] : void 0;
        super(null, Gs, !Ys, Xs, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, qs), this.format = Bs, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== Es || (rs = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== Es || (rs = 1), this._texture = this._engine.createRawTexture(ss, ds, xs, Bs, Ys, Xs, rs, null, Es, qs ?? 0, Ns ?? !1, ws), this.wrapU = fs.i.CLAMP_ADDRESSMODE, this.wrapV = fs.i.CLAMP_ADDRESSMODE, this._waitingForData = !!Ks && !ss)
      }
      update(ss) {
        this.updateMipLevel(ss, 0)
      }
      updateMipLevel(ss, ds) {
        this._getEngine().updateRawTexture(this._texture, ss, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, ds), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const ss = new Bs(null, this.getSize().width, this.getSize().height, this.format, this.x_(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return ss._texture = this._texture, this._texture.incrementReferences(), ss
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(ss, ds, xs, fs) {
        return new Bs(ss, ds, xs, 1, fs, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(ss, ds, xs, fs) {
        return new Bs(ss, ds, xs, 2, fs, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(ss, ds, xs, fs) {
        return new Bs(ss, ds, xs, 0, fs, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(ss, ds, xs, fs) {
        return new Bs(ss, ds, xs, 4, fs, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(ss, ds, xs, fs) {
        return new Bs(ss, ds, xs, 5, fs, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(ss, ds, xs, fs) {
        return new Bs(ss, ds, xs, 5, fs, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(ss, ds, xs, Gs) {
        let Ys = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Xs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          rs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : fs.i.TRILINEAR_SAMPLINGMODE;
        return new Bs(ss, ds, xs, 6, Gs, Ys, Xs, rs, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(ss, ds, xs, Gs) {
        let Ys = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          Xs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          rs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : fs.i.TRILINEAR_SAMPLINGMODE;
        return new Bs(ss, ds, xs, 6, Gs, Ys, Xs, rs, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  56531: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs.c
    });
    var fs = xs(44178);
    (0, fs.g)()
  },
  56481: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs.e
    });
    var fs = xs(44204);
    (0, fs.f)()
  },
  44204: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      f: () => Vs
    });
    var fs, Bs, Gs = xs(40390),
      Ys = xs(43867),
      Xs = xs(44140),
      rs = xs(44213),
      Es = xs(44014),
      qs = xs(44219),
      Ns = xs(43610);
    class Ks extends Xs.b {
      _isShaderMaterial(ss) {
        return !!ss && "ShaderMaterial" === ss.getClassName()
      }
      constructor(ss) {
        let ds = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          fs = arguments.length > 5 ? arguments[5] : void 0,
          Bs = arguments.length > 6 ? arguments[6] : void 0,
          Xs = arguments.length > 7 ? arguments[7] : void 0;
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, ds, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = fs, this.useVertexAlpha = Bs, this.color = new Gs.c(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, ds && (this.color = ds.color.clone(), this.alpha = ds.alpha, this.useVertexColor = ds.useVertexColor, this.useVertexAlpha = ds.useVertexAlpha), this.intersectionThreshold = .1;
        const rs = {
          attributes: [Ys.l.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? rs.defines.push("#define VERTEXALPHA") : rs.needAlphaBlending = !1, this.useVertexColor ? (rs.defines.push("#define VERTEXCOLOR"), rs.attributes.push(Ys.l.ColorKind)) : (rs.uniforms.push("color"), this._color4 = new Gs.d), Xs) this.material = Xs;
        else {
          this.x_().IK().isWebGPU && !Ks.ForceGLSL && (this._shaderLanguage = 1), rs.shaderLanguage = this._shaderLanguage, rs.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([xs.e(697).then((() => xs(57449))), xs.e(703).then((() => xs(57456)))]) : await Promise.all([xs.e(679).then((() => xs(57460))), xs.e(685).then((() => xs(57466)))])
          };
          const ss = new qs.q("colorShader", this.x_(), "color", rs, !1);
          ss.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(ss)
        }
      }
      getClassName() {
        return "LinesMesh"
      }
      get material() {
        return this._internalAbstractMeshDataInfo._material
      }
      set material(ss) {
        const ds = this.material;
        if (ds === ss) return;
        const xs = ds && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ss), xs && ds?.dispose()
      }
      _setInternalMaterial(ss) {
        this._setMaterial(ss), this.material && (this.material.fillMode = Es.d.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ss) {}
      _bind(ss, ds) {
        if (!this._geometry) return this;
        const xs = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(ds, xs) : this._geometry._bind(ds, xs, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ss,
            g: ds,
            b: xs
          } = this.color;
          this._color4.set(ss, ds, xs, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ss, ds, xs) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const fs = this.x_().IK();
        return this._unIndexed ? fs.drawArraysType(Es.d.LineListDrawMode, ss.verticesStart, ss.verticesCount, xs) : fs.drawElementsType(Es.d.LineListDrawMode, ss.indexStart, ss.indexCount, xs), this
      }
      dispose(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || ds) && this.material?.dispose(!1, !1, !0), super.dispose(ss)
      }
      clone(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        if (ds && void 0 === ds._addToSceneRootNodes) {
          const xs = ds;
          return xs.source = this, new Ks(ss, this.x_(), xs.parent, xs.source, xs.doNotCloneChildren)
        }
        return new Ks(ss, this.x_(), ds, this, xs)
      }
      createInstance(ss) {
        const ds = new ws(ss, this);
        if (this.y_) {
          ds.y_ = {};
          for (const ss in this.y_) ds.y_[ss] = this.y_[ss]
        }
        return ds
      }
      serialize(ss) {
        super.serialize(ss), ss.color = this.color.cGs(), ss.alpha = this.alpha
      }
      static Parse(ss, ds) {
        const xs = new Ks(ss.name, ds);
        return xs.color = Gs.c.FromArray(ss.color), xs.alpha = ss.alpha, xs
      }
    }
    Ks.ForceGLSL = !1;
    class ws extends rs.b {
      constructor(ss, ds) {
        super(ss, ds), this.intersectionThreshold = ds.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Ls = !1;

    function Vs() {
      Ls || (Ls = !0, Xs.b._LinesMeshParser = (ss, ds) => Ks.Parse(ss, ds))
    }(fs = Ks.prototype).enableEdgesRendering ?? (fs.enableEdgesRendering = (0, Ns.g)("LinesMesh", "enableEdgesRendering")), (Bs = ws.prototype).enableEdgesRendering ?? (Bs.enableEdgesRendering = (0, Ns.g)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);