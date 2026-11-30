export const id = 305;
export const ids = [305];
export const modules = {
  54432: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts
    });
    class Ts {}
    Ts.AUTOSAMPLERSUFFIX = "Sampler", Ts.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", Ts.ALPHA_DISABLE = 0, Ts.ALPHA_ADD = 1, Ts.ALPHA_COMBINE = 2, Ts.ALPHA_SUBTRACT = 3, Ts.ALPHA_MULTIPLY = 4, Ts.ALPHA_MAXIMIZED = 5, Ts.ALPHA_ONEONE = 6, Ts.ALPHA_PREMULTIPLIED = 7, Ts.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Ts.ALPHA_INTERPOLATE = 9, Ts.ALPHA_SCREENMODE = 10, Ts.ALPHA_ONEONE_ONEONE = 11, Ts.ALPHA_ALPHATOCOLOR = 12, Ts.ALPHA_REVERSEONEMINUS = 13, Ts.ALPHA_SRC_DSTONEMINUSSRCALPHA = 14, Ts.ALPHA_ONEONE_ONEZERO = 15, Ts.ALPHA_EXCLUSION = 16, Ts.ALPHA_LAYER_ACCUMULATE = 17, Ts.ALPHA_MIN = 18, Ts.ALPHA_MAX = 19, Ts.ALPHA_DUAL_SRC0_ADD_SRC1xDST = 20, Ts.ALPHA_REPLACE_COLOR = 21, Ts.ALPHA_EQUATION_ADD = 0, Ts.ALPHA_EQUATION_SUBSTRACT = 1, Ts.ALPHA_EQUATION_REVERSE_SUBTRACT = 2, Ts.ALPHA_EQUATION_MAX = 3, Ts.ALPHA_EQUATION_MIN = 4, Ts.ALPHA_EQUATION_DARKEN = 5, Ts.DELAYLOADSTATE_NONE = 0, Ts.DELAYLOADSTATE_LOADED = 1, Ts.DELAYLOADSTATE_LOADING = 2, Ts.DELAYLOADSTATE_NOTLOADED = 4, Ts.NEVER = 512, Ts.ALWAYS = 519, Ts.LESS = 513, Ts.EQUAL = 514, Ts.LEQUAL = 515, Ts.GREATER = 516, Ts.GEQUAL = 518, Ts.NOTEQUAL = 517, Ts.KEEP = 7680, Ts.ZERO = 0, Ts.REPLACE = 7681, Ts.INCR = 7682, Ts.DECR = 7683, Ts.INVERT = 5386, Ts.INCR_WRAP = 34055, Ts.DECR_WRAP = 34056, Ts.TEXTURE_CLAMP_ADDRESSMODE = 0, Ts.TEXTURE_WRAP_ADDRESSMODE = 1, Ts.TEXTURE_MIRROR_ADDRESSMODE = 2, Ts.TEXTURE_REPETITION_NONE = 0, Ts.TEXTURE_REPETITION_NOISE_BLEND = 1, Ts.TEXTURE_REPETITION_HEX_TILING = 2, Ts.TEXTURE_REPETITION_TILE_RANDOMIZATION = 3, Ts.TEXTURE_REPETITION_VORONOI_BOMBING = 4, Ts.TEXTURE_CREATIONFLAG_STORAGE = 1, Ts.TEXTUREFORMAT_ALPHA = 0, Ts.TEXTUREFORMAT_LUMINANCE = 1, Ts.TEXTUREFORMAT_LUMINANCE_ALPHA = 2, Ts.TEXTUREFORMAT_RGB = 4, Ts.TEXTUREFORMAT_RGBA = 5, Ts.TEXTUREFORMAT_RED = 6, Ts.TEXTUREFORMAT_R = 6, Ts.TEXTUREFORMAT_R16_UNORM = 33322, Ts.TEXTUREFORMAT_RG16_UNORM = 33324, Ts.TEXTUREFORMAT_RGB16_UNORM = 32852, Ts.TEXTUREFORMAT_RGBA16_UNORM = 32859, Ts.TEXTUREFORMAT_R16_SNORM = 36760, Ts.TEXTUREFORMAT_RG16_SNORM = 36761, Ts.TEXTUREFORMAT_RGB16_SNORM = 36762, Ts.TEXTUREFORMAT_RGBA16_SNORM = 36763, Ts.TEXTUREFORMAT_RG = 7, Ts.TEXTUREFORMAT_RED_INTEGER = 8, Ts.TEXTUREFORMAT_R_INTEGER = 8, Ts.TEXTUREFORMAT_RG_INTEGER = 9, Ts.TEXTUREFORMAT_RGB_INTEGER = 10, Ts.TEXTUREFORMAT_RGBA_INTEGER = 11, Ts.TEXTUREFORMAT_BGRA = 12, Ts.TEXTUREFORMAT_DEPTH24_STENCIL8 = 13, Ts.TEXTUREFORMAT_DEPTH32_FLOAT = 14, Ts.TEXTUREFORMAT_DEPTH16 = 15, Ts.TEXTUREFORMAT_DEPTH24 = 16, Ts.TEXTUREFORMAT_DEPTH24UNORM_STENCIL8 = 17, Ts.TEXTUREFORMAT_DEPTH32FLOAT_STENCIL8 = 18, Ts.TEXTUREFORMAT_STENCIL8 = 19, Ts.TEXTUREFORMAT_UNDEFINED = 4294967295, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_BPTC_UNORM = 36492, Ts.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_BPTC_UNORM = 36493, Ts.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT = 36495, Ts.TEXTUREFORMAT_COMPRESSED_RGB_BPTC_SIGNED_FLOAT = 36494, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT5 = 33779, Ts.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT = 35919, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT3 = 33778, Ts.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT = 35918, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_S3TC_DXT1 = 33777, Ts.TEXTUREFORMAT_COMPRESSED_RGB_S3TC_DXT1 = 33776, Ts.TEXTUREFORMAT_COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT = 35917, Ts.TEXTUREFORMAT_COMPRESSED_SRGB_S3TC_DXT1_EXT = 35916, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_4x4 = 37808, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x4 = 37809, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_5x5 = 37810, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x5 = 37811, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_6x6 = 37812, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x5 = 37813, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x6 = 37814, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_8x8 = 37815, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x5 = 37816, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x6 = 37817, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x8 = 37818, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_10x10 = 37819, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x10 = 37820, Ts.TEXTUREFORMAT_COMPRESSED_RGBA_ASTC_12x12 = 37821, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR = 37840, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR = 37841, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR = 37842, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR = 37843, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR = 37844, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR = 37845, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR = 37846, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR = 37847, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR = 37848, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR = 37849, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR = 37850, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR = 37851, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR = 37852, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR = 37853, Ts.TEXTUREFORMAT_COMPRESSED_RGB_ETC1_WEBGL = 36196, Ts.TEXTUREFORMAT_COMPRESSED_RGB8_ETC2 = 37492, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ETC2 = 37493, Ts.TEXTUREFORMAT_COMPRESSED_RGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37494, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_PUNCHTHROUGH_ALPHA1_ETC2 = 37495, Ts.TEXTUREFORMAT_COMPRESSED_RGBA8_ETC2_EAC = 37496, Ts.TEXTUREFORMAT_COMPRESSED_SRGB8_ALPHA8_ETC2_EAC = 37497, Ts.TEXTURETYPE_UNSIGNED_BYTE = 0, Ts.TEXTURETYPE_UNSIGNED_INT = 0, Ts.TEXTURETYPE_FLOAT = 1, Ts.TEXTURETYPE_HALF_FLOAT = 2, Ts.TEXTURETYPE_BYTE = 3, Ts.TEXTURETYPE_SHORT = 4, Ts.TEXTURETYPE_UNSIGNED_SHORT = 5, Ts.TEXTURETYPE_INT = 6, Ts.TEXTURETYPE_UNSIGNED_INTEGER = 7, Ts.TEXTURETYPE_UNSIGNED_SHORT_4_4_4_4 = 8, Ts.TEXTURETYPE_UNSIGNED_SHORT_5_5_5_1 = 9, Ts.TEXTURETYPE_UNSIGNED_SHORT_5_6_5 = 10, Ts.TEXTURETYPE_UNSIGNED_INT_2_10_10_10_REV = 11, Ts.TEXTURETYPE_UNSIGNED_INT_24_8 = 12, Ts.TEXTURETYPE_UNSIGNED_INT_10F_11F_11F_REV = 13, Ts.TEXTURETYPE_UNSIGNED_INT_5_9_9_9_REV = 14, Ts.TEXTURETYPE_FLOAT_32_UNSIGNED_INT_24_8_REV = 15, Ts.TEXTURETYPE_UNDEFINED = 16, Ts.TEXTURE_2D = 3553, Ts.TEXTURE_2D_ARRAY = 35866, Ts.TEXTURE_CUBE_MAP = 34067, Ts.TEXTURE_CUBE_MAP_ARRAY = 3735928559, Ts.TEXTURE_3D = 32879, Ts.TEXTURE_NEAREST_SAMPLINGMODE = 1, Ts.TEXTURE_NEAREST_NEAREST = 1, Ts.TEXTURE_BILINEAR_SAMPLINGMODE = 2, Ts.TEXTURE_LINEAR_LINEAR = 2, Ts.TEXTURE_TRILINEAR_SAMPLINGMODE = 3, Ts.TEXTURE_LINEAR_LINEAR_MIPLINEAR = 3, Ts.TEXTURE_NEAREST_NEAREST_MIPNEAREST = 4, Ts.TEXTURE_NEAREST_LINEAR_MIPNEAREST = 5, Ts.TEXTURE_NEAREST_LINEAR_MIPLINEAR = 6, Ts.TEXTURE_NEAREST_LINEAR = 7, Ts.TEXTURE_NEAREST_NEAREST_MIPLINEAR = 8, Ts.TEXTURE_LINEAR_NEAREST_MIPNEAREST = 9, Ts.TEXTURE_LINEAR_NEAREST_MIPLINEAR = 10, Ts.TEXTURE_LINEAR_LINEAR_MIPNEAREST = 11, Ts.TEXTURE_LINEAR_NEAREST = 12, Ts.TEXTURE_EXPLICIT_MODE = 0, Ts.TEXTURE_SPHERICAL_MODE = 1, Ts.TEXTURE_PLANAR_MODE = 2, Ts.TEXTURE_CUBIC_MODE = 3, Ts.TEXTURE_PROJECTION_MODE = 4, Ts.TEXTURE_SKYBOX_MODE = 5, Ts.TEXTURE_INVCUBIC_MODE = 6, Ts.TEXTURE_EQUIRECTANGULAR_MODE = 7, Ts.TEXTURE_FIXED_EQUIRECTANGULAR_MODE = 8, Ts.TEXTURE_FIXED_EQUIRECTANGULAR_MIRRORED_MODE = 9, Ts.TEXTURE_FILTERING_QUALITY_OFFLINE = 4096, Ts.TEXTURE_FILTERING_QUALITY_HIGH = 64, Ts.TEXTURE_FILTERING_QUALITY_MEDIUM = 16, Ts.TEXTURE_FILTERING_QUALITY_LOW = 8, Ts.SCALEMODE_FLOOR = 1, Ts.SCALEMODE_NEAREST = 2, Ts.SCALEMODE_CEILING = 3, Ts.MATERIAL_TextureDirtyFlag = 1, Ts.MATERIAL_LightDirtyFlag = 2, Ts.MATERIAL_FresnelDirtyFlag = 4, Ts.MATERIAL_AttributesDirtyFlag = 8, Ts.MATERIAL_MiscDirtyFlag = 16, Ts.MATERIAL_PrePassDirtyFlag = 32, Ts.MATERIAL_ImageProcessingDirtyFlag = 64, Ts.MATERIAL_AllDirtyFlag = 127, Ts.MATERIAL_TriangleFillMode = 0, Ts.MATERIAL_WireFrameFillMode = 1, Ts.MATERIAL_PointFillMode = 2, Ts.MATERIAL_PointListDrawMode = 3, Ts.MATERIAL_LineListDrawMode = 4, Ts.MATERIAL_LineLoopDrawMode = 5, Ts.MATERIAL_LineStripDrawMode = 6, Ts.MATERIAL_TriangleStripDrawMode = 7, Ts.MATERIAL_TriangleFanDrawMode = 8, Ts.MATERIAL_ClockWiseSideOrientation = 0, Ts.MATERIAL_CounterClockWiseSideOrientation = 1, Ts.MATERIAL_DIFFUSE_MODEL_E_OREN_NAYAR = 0, Ts.MATERIAL_DIFFUSE_MODEL_BURLEY = 1, Ts.MATERIAL_DIFFUSE_MODEL_LAMBERT = 2, Ts.MATERIAL_DIFFUSE_MODEL_LEGACY = 3, Ts.MATERIAL_DIELECTRIC_SPECULAR_MODEL_GLTF = 0, Ts.MATERIAL_DIELECTRIC_SPECULAR_MODEL_OPENPBR = 1, Ts.MATERIAL_CONDUCTOR_SPECULAR_MODEL_GLTF = 0, Ts.MATERIAL_CONDUCTOR_SPECULAR_MODEL_OPENPBR = 1, Ts.ACTION_NothingTrigger = 0, Ts.ACTION_OnPickTrigger = 1, Ts.ACTION_OnLeftPickTrigger = 2, Ts.ACTION_OnRightPickTrigger = 3, Ts.ACTION_OnCenterPickTrigger = 4, Ts.ACTION_OnPickDownTrigger = 5, Ts.ACTION_OnDoublePickTrigger = 6, Ts.ACTION_OnPickUpTrigger = 7, Ts.ACTION_OnPickOutTrigger = 16, Ts.ACTION_OnLongPressTrigger = 8, Ts.ACTION_OnPointerOverTrigger = 9, Ts.ACTION_OnPointerOutTrigger = 10, Ts.ACTION_OnEveryFrameTrigger = 11, Ts.ACTION_OnIntersectionEnterTrigger = 12, Ts.ACTION_OnIntersectionExitTrigger = 13, Ts.ACTION_OnKeyDownTrigger = 14, Ts.ACTION_OnKeyUpTrigger = 15, Ts.PARTICLES_BILLBOARDMODE_Y = 2, Ts.PARTICLES_BILLBOARDMODE_ALL = 7, Ts.PARTICLES_BILLBOARDMODE_STRETCHED = 8, Ts.PARTICLES_BILLBOARDMODE_STRETCHED_LOCAL = 9, Ts.MESHES_CULLINGSTRATEGY_STANDARD = 0, Ts.MESHES_CULLINGSTRATEGY_BOUNDINGSPHERE_ONLY = 1, Ts.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION = 2, Ts.MESHES_CULLINGSTRATEGY_OPTIMISTIC_INCLUSION_THEN_BSPHERE_ONLY = 3, Ts.SCENELOADER_NO_LOGGING = 0, Ts.SCENELOADER_MINIMAL_LOGGING = 1, Ts.SCENELOADER_SUMMARY_LOGGING = 2, Ts.SCENELOADER_DETAILED_LOGGING = 3, Ts.PREPASS_IRRADIANCE_LEGACY_TEXTURE_TYPE = 0, Ts.PREPASS_POSITION_TEXTURE_TYPE = 1, Ts.PREPASS_VELOCITY_TEXTURE_TYPE = 2, Ts.PREPASS_REFLECTIVITY_TEXTURE_TYPE = 3, Ts.PREPASS_COLOR_TEXTURE_TYPE = 4, Ts.PREPASS_DEPTH_TEXTURE_TYPE = 5, Ts.PREPASS_NORMAL_TEXTURE_TYPE = 6, Ts.PREPASS_ALBEDO_SQRT_TEXTURE_TYPE = 7, Ts.PREPASS_WORLD_NORMAL_TEXTURE_TYPE = 8, Ts.PREPASS_LOCAL_POSITION_TEXTURE_TYPE = 9, Ts.PREPASS_SCREENSPACE_DEPTH_TEXTURE_TYPE = 10, Ts.PREPASS_VELOCITY_LINEAR_TEXTURE_TYPE = 11, Ts.PREPASS_ALBEDO_TEXTURE_TYPE = 12, Ts.PREPASS_NORMALIZED_VIEW_DEPTH_TEXTURE_TYPE = 13, Ts.PREPASS_IRRADIANCE_TEXTURE_TYPE = 14, Ts.PREPASS_OBJECT_ID_TEXTURE_TYPE = 15, Ts.PREPASS_MESH_BLEND_TAG_TEXTURE_TYPE = 16, Ts.BUFFER_CREATIONFLAG_READ = 1, Ts.BUFFER_CREATIONFLAG_WRITE = 2, Ts.BUFFER_CREATIONFLAG_READWRITE = 3, Ts.BUFFER_CREATIONFLAG_UNIFORM = 4, Ts.BUFFER_CREATIONFLAG_VERTEX = 8, Ts.BUFFER_CREATIONFLAG_INDEX = 16, Ts.BUFFER_CREATIONFLAG_STORAGE = 32, Ts.BUFFER_CREATIONFLAG_INDIRECT = 64, Ts.RENDERPASS_MAIN = 0, Ts.INPUT_ALT_KEY = 18, Ts.INPUT_CTRL_KEY = 17, Ts.INPUT_META_KEY1 = 91, Ts.INPUT_META_KEY2 = 92, Ts.INPUT_META_KEY3 = 93, Ts.INPUT_SHIFT_KEY = 16, Ts.SNAPSHOTRENDERING_STANDARD = 0, Ts.SNAPSHOTRENDERING_FAST = 1, Ts.PERSPECTIVE_CAMERA = 0, Ts.ORTHOGRAPHIC_CAMERA = 1, Ts.FOVMODE_VERTICAL_FIXED = 0, Ts.FOVMODE_HORIZONTAL_FIXED = 1, Ts.RIG_MODE_NONE = 0, Ts.RIG_MODE_STEREOSCOPIC_ANAGLYPH = 10, Ts.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_PARALLEL = 11, Ts.RIG_MODE_STEREOSCOPIC_SIDEBYSIDE_CROSSEYED = 12, Ts.RIG_MODE_STEREOSCOPIC_OVERUNDER = 13, Ts.RIG_MODE_STEREOSCOPIC_INTERLACED = 14, Ts.RIG_MODE_VR = 20, Ts.RIG_MODE_CUSTOM = 22, Ts.MAX_SUPPORTED_UV_SETS = 6, Ts.GL_ALPHA_EQUATION_ADD = 32774, Ts.GL_ALPHA_EQUATION_MIN = 32775, Ts.GL_ALPHA_EQUATION_MAX = 32776, Ts.GL_ALPHA_EQUATION_SUBTRACT = 32778, Ts.GL_ALPHA_EQUATION_REVERSE_SUBTRACT = 32779, Ts.GL_ALPHA_FUNCTION_SRC = 768, Ts.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_COLOR = 769, Ts.GL_ALPHA_FUNCTION_SRC_ALPHA = 770, Ts.GL_ALPHA_FUNCTION_ONE_MINUS_SRC_ALPHA = 771, Ts.GL_ALPHA_FUNCTION_DST_ALPHA = 772, Ts.GL_ALPHA_FUNCTION_ONE_MINUS_DST_ALPHA = 773, Ts.GL_ALPHA_FUNCTION_DST_COLOR = 774, Ts.GL_ALPHA_FUNCTION_ONE_MINUS_DST_COLOR = 775, Ts.GL_ALPHA_FUNCTION_SRC_ALPHA_SATURATED = 776, Ts.GL_ALPHA_FUNCTION_CONSTANT_COLOR = 32769, Ts.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_COLOR = 32770, Ts.GL_ALPHA_FUNCTION_CONSTANT_ALPHA = 32771, Ts.GL_ALPHA_FUNCTION_ONE_MINUS_CONSTANT_ALPHA = 32772, Ts.GL_ALPHA_FUNCTION_SRC1_COLOR = 35065, Ts.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_COLOR = 35066, Ts.GL_ALPHA_FUNCTION_SRC1_ALPHA = 34185, Ts.GL_ALPHA_FUNCTION_ONE_MINUS_SRC1_ALPHA = 35067, Ts.SnippetUrl = "https://snippet.babylonjs.com", Ts.FOGMODE_NONE = 0, Ts.FOGMODE_EXP = 1, Ts.FOGMODE_EXP2 = 2, Ts.FOGMODE_LINEAR = 3, Ts.BYTE = 5120, Ts.UNSIGNED_BYTE = 5121, Ts.SHORT = 5122, Ts.UNSIGNED_SHORT = 5123, Ts.INT = 5124, Ts.UNSIGNED_INT = 5125, Ts.FLOAT = 5126, Ts.HALF_FLOAT = 5131, Ts.PositionKind = "position", Ts.NormalKind = "normal", Ts.TangentKind = "tangent", Ts.UVKind = "uv", Ts.UV2Kind = "uv2", Ts.UV3Kind = "uv3", Ts.UV4Kind = "uv4", Ts.UV5Kind = "uv5", Ts.UV6Kind = "uv6", Ts.ColorKind = "color", Ts.ColorInstanceKind = "instanceColor", Ts.MatricesIndicesKind = "matricesIndices", Ts.MatricesWeightsKind = "matricesWeights", Ts.MatricesIndicesExtraKind = "matricesIndicesExtra", Ts.MatricesWeightsExtraKind = "matricesWeightsExtra", Ts.ANIMATIONTYPE_FLOAT = 0, Ts.ANIMATIONTYPE_VECTOR3 = 1, Ts.ANIMATIONTYPE_QUATERNION = 2, Ts.ANIMATIONTYPE_MATRIX = 3, Ts.ANIMATIONTYPE_COLOR3 = 4, Ts.ANIMATIONTYPE_COLOR4 = 7, Ts.ANIMATIONTYPE_VECTOR2 = 5, Ts.ANIMATIONTYPE_SIZE = 6, Ts.ShadowMinZ = 0, Ts.ShadowMaxZ = 1e4, Ts.OUTLINELAYER_SAMPLING_TRIDIRECTIONAL = 0, Ts.OUTLINELAYER_SAMPLING_OCTADIRECTIONAL = 1
  },
  54411: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Fs
    });
    var Ts = fs(42400),
      ws = fs(42406),
      Ds = fs(39049),
      Ks = fs(42644),
      ls = fs(42607);
    let Fs = (() => {
      var ss;
      let Qs, fs, Fs, vs, Us = Ks.c,
        Hs = [];
      return ss = class extends Us {
        constructor() {
          super(...arguments), this._position = (0, Ts.l)(this, Hs), this._needProjectionMatrixCompute = !0, this._viewMatrix = Ds.c.Identity(), this._projectionMatrix = Ds.c.Identity()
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
          return !(!this.parent || !this.parent.getWorldMatrix) && (this.transformedPosition || (this.transformedPosition = Ds.m.Zero()), Ds.m.TransformCoordinatesToRef(this.position, this.parent.getWorldMatrix(), this.transformedPosition), this.direction && (this.transformedDirection || (this.transformedDirection = Ds.m.Zero()), Ds.m.TransformNormalToRef(this.direction, this.parent.getWorldMatrix(), this.transformedDirection)), !0)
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
          return this.direction = Ds.m.Normalize(ss.subtract(this.position)), this.direction
        }
        getRotation() {
          this.direction.normalize();
          const ss = Ds.m.Cross(this.direction, ls.d.Y),
            Qs = Ds.m.Cross(ss, this.direction);
          return Ds.m.RotationFromAxis(ss, Qs, this.direction)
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
          super._initCache(), this._cache.position = Ds.m.Zero()
        }
        _isSynchronized() {
          return !!this._cache.position.equals(this.position)
        }
        computeWorldMatrix(ss) {
          return !ss && this.isSynchronized() ? (this._currentRenderId = this.Rm().getRenderId(), this._worldMatrix) : (this._updateCache(), this._cache.position.RJ(this.position), this._worldMatrix || (this._worldMatrix = Ds.c.Identity()), Ds.c.TranslationToRef(this.position.x, this.position.y, this.position.z, this._worldMatrix), this.parent && this.parent.getWorldMatrix && (this._worldMatrix.multiplyToRef(this.parent.getWorldMatrix(), this._worldMatrix), this._markSyncedWithParent()), this._worldMatrixDeterminantIsDirty = !0, this._worldMatrix)
        }
        getDepthMinZ(ss) {
          return void 0 !== this.shadowMinZ ? this.shadowMinZ : ss?.minZ || 0
        }
        getDepthMaxZ(ss) {
          return void 0 !== this.shadowMaxZ ? this.shadowMaxZ : ss?.maxZ || 1e4
        }
        setShadowProjectionMatrix(ss, Qs, fs) {
          return this.customProjectionMatrixBuilder ? this.customProjectionMatrixBuilder(Qs, fs, ss) : this._setDefaultShadowProjectionMatrix(ss, Qs, fs), this
        }
        _syncParentEnabledState() {
          super._syncParentEnabledState(), this.parent && this.parent.getWorldMatrix || (this.transformedPosition = null, this.transformedDirection = null)
        }
        getViewMatrix(ss) {
          const Qs = Ds.i.rO[0];
          let fs = this.position;
          this.computeTransformedInformation() && (fs = this.transformedPosition), Ds.m.NormalizeToRef(this.getShadowDirection(ss), Qs), 1 === Math.abs(Ds.m.Dot(Qs, Ds.m.Up())) && (Qs.z = 1e-13);
          const Ts = Ds.i.rO[1];
          return fs.addToRef(Qs, Ts), Ds.c.LookAtLHToRef(fs, Ts, Ds.m.Up(), this._viewMatrix), this._viewMatrix
        }
        getProjectionMatrix(ss, Qs) {
          return this.setShadowProjectionMatrix(this._projectionMatrix, ss ?? this._viewMatrix, Qs ?? []), this._projectionMatrix
        }
      }, (() => {
        const Ds = "function" === typeof Symbol && Symbol.metadata ? Object.create(Us[Symbol.metadata] ?? null) : void 0;
        Qs = [(0, ws.F)()], fs = [(0, ws.F)()], Fs = [(0, ws.J)()], vs = [(0, ws.J)()], (0, Ts.i)(ss, null, Qs, {
          kind: "getter",
          name: "position",
          static: !1,
          private: !1,
          access: {
            has: ss => "position" in ss,
            get: ss => ss.position
          },
          metadata: Ds
        }, null, Hs), (0, Ts.i)(ss, null, fs, {
          kind: "getter",
          name: "direction",
          static: !1,
          private: !1,
          access: {
            has: ss => "direction" in ss,
            get: ss => ss.direction
          },
          metadata: Ds
        }, null, Hs), (0, Ts.i)(ss, null, Fs, {
          kind: "getter",
          name: "shadowMinZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "shadowMinZ" in ss,
            get: ss => ss.shadowMinZ
          },
          metadata: Ds
        }, null, Hs), (0, Ts.i)(ss, null, vs, {
          kind: "getter",
          name: "shadowMaxZ",
          static: !1,
          private: !1,
          access: {
            has: ss => "shadowMaxZ" in ss,
            get: ss => ss.shadowMaxZ
          },
          metadata: Ds
        }, null, Hs), Ds && Object.defineProperty(ss, Symbol.metadata, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
          value: Ds
        })
      })(), ss
    })()
  },
  54425: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(42862);
    class ws extends Ts.f {
      constructor(ss, Qs, fs, ws, Ds) {
        let Ks = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          ls = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
          Fs = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 3,
          vs = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
          Us = arguments.length > 9 ? arguments[9] : void 0,
          Hs = arguments.length > 10 ? arguments[10] : void 0,
          as = arguments.length > 11 ? arguments[11] : void 0,
          Bs = arguments.length > 12 ? arguments[12] : void 0;
        super(null, Ds, !Ks, ls, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, Us), this.format = ws, this._engine && (this._engine._caps.textureFloatLinearFiltering || 1 !== vs || (Fs = 1), this._engine._caps.textureHalfFloatLinearFiltering || 2 !== vs || (Fs = 1), this._texture = this._engine.createRawTexture(ss, Qs, fs, ws, Ks, ls, Fs, null, vs, Us ?? 0, Hs ?? !1, Bs), this.wrapU = Ts.f.CLAMP_ADDRESSMODE, this.wrapV = Ts.f.CLAMP_ADDRESSMODE, this._waitingForData = !!as && !ss)
      }
      update(ss) {
        this.updateMipLevel(ss, 0)
      }
      updateMipLevel(ss, Qs) {
        this._getEngine().updateRawTexture(this._texture, ss, this._texture.format, this._texture.invertY, null, this._texture.type, this._texture._useSRGBBuffer, Qs), this._waitingForData = !1
      }
      clone() {
        if (!this._texture) return super.clone();
        const ss = new ws(null, this.getSize().width, this.getSize().height, this.format, this.Rm(), this._texture.generateMipMaps, this._invertY, this.samplingMode, this._texture.type, this._texture._creationFlags, this._useSRGBBuffer);
        return ss._texture = this._texture, this._texture.incrementReferences(), ss
      }
      isReady() {
        return super.isReady() && !this._waitingForData
      }
      static CreateLuminanceTexture(ss, Qs, fs, Ts) {
        return new ws(ss, Qs, fs, 1, Ts, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateLuminanceAlphaTexture(ss, Qs, fs, Ts) {
        return new ws(ss, Qs, fs, 2, Ts, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateAlphaTexture(ss, Qs, fs, Ts) {
        return new ws(ss, Qs, fs, 0, Ts, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3)
      }
      static CreateRGBTexture(ss, Qs, fs, Ts) {
        return new ws(ss, Qs, fs, 4, Ts, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9])
      }
      static CreateRGBATexture(ss, Qs, fs, Ts) {
        return new ws(ss, Qs, fs, 5, Ts, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0, arguments.length > 9 && void 0 !== arguments[9] && arguments[9], arguments.length > 10 && void 0 !== arguments[10] && arguments[10])
      }
      static CreateRGBAStorageTexture(ss, Qs, fs, Ts) {
        return new ws(ss, Qs, fs, 5, Ts, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4], arguments.length > 5 && void 0 !== arguments[5] && arguments[5], arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 3, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0, 1, arguments.length > 8 && void 0 !== arguments[8] && arguments[8])
      }
      static CreateRTexture(ss, Qs, fs, Ds) {
        let Ks = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ls = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Fs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Ts.f.TRILINEAR_SAMPLINGMODE;
        return new ws(ss, Qs, fs, 6, Ds, Ks, ls, Fs, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1)
      }
      static CreateRStorageTexture(ss, Qs, fs, Ds) {
        let Ks = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          ls = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Fs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Ts.f.TRILINEAR_SAMPLINGMODE;
        return new ws(ss, Qs, fs, 6, Ds, Ks, ls, Fs, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 1, 1)
      }
    }
  },
  54458: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts.d
    });
    var Ts = fs(42825);
    (0, Ts.e)()
  },
  54414: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts.d
    });
    var Ts = fs(42847);
    (0, Ts.h)()
  },
  42847: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as,
      h: () => As
    });
    var Ts, ws, Ds = fs(39168),
      Ks = fs(42534),
      ls = fs(42789),
      Fs = fs(42851),
      vs = fs(42676),
      Us = fs(42853),
      Hs = fs(42282);
    class as extends ls.d {
      _isShaderMaterial(ss) {
        return !!ss && "ShaderMaterial" === ss.getClassName()
      }
      constructor(ss) {
        let Qs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
          Ts = arguments.length > 5 ? arguments[5] : void 0,
          ws = arguments.length > 6 ? arguments[6] : void 0,
          ls = arguments.length > 7 ? arguments[7] : void 0;
        super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Qs, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Ts, this.useVertexAlpha = ws, this.color = new Ds.d(1, 1, 1), this.alpha = 1, this._shaderLanguage = 0, this._ownsMaterial = !1, Qs && (this.color = Qs.color.clone(), this.alpha = Qs.alpha, this.useVertexColor = Qs.useVertexColor, this.useVertexAlpha = Qs.useVertexAlpha), this.intersectionThreshold = .1;
        const Fs = {
          attributes: [Ks.n.PositionKind],
          uniforms: ["world", "viewProjection"],
          needAlphaBlending: !0,
          defines: [],
          useClipPlane: null,
          shaderLanguage: 0
        };
        if (this.useVertexAlpha ? Fs.defines.push("#define VERTEXALPHA") : Fs.needAlphaBlending = !1, this.useVertexColor ? (Fs.defines.push("#define VERTEXCOLOR"), Fs.attributes.push(Ks.n.ColorKind)) : (Fs.uniforms.push("color"), this._color4 = new Ds.e), ls) this.material = ls;
        else {
          this.Rm().tO().isWebGPU && !as.ForceGLSL && (this._shaderLanguage = 1), Fs.shaderLanguage = this._shaderLanguage, Fs.extraInitializationsAsync = async () => {
            1 === this._shaderLanguage ? await Promise.all([fs.e(668).then((() => fs(55386))), fs.e(674).then((() => fs(55389)))]) : await Promise.all([fs.e(650).then((() => fs(55396))), fs.e(656).then((() => fs(55402)))])
          };
          const ss = new Us.t("colorShader", this.Rm(), "color", Fs, !1);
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
        const Qs = this.material;
        if (Qs === ss) return;
        const fs = Qs && this._ownsMaterial;
        this._ownsMaterial = !1, this._setInternalMaterial(ss), fs && Qs?.dispose()
      }
      _setInternalMaterial(ss) {
        this._setMaterial(ss), this.material && (this.material.fillMode = vs.c.LineListDrawMode, this.material.disableLighting = !0)
      }
      get checkCollisions() {
        return !1
      }
      set checkCollisions(ss) {}
      _bind(ss, Qs) {
        if (!this._geometry) return this;
        const fs = this.isUnIndexed ? null : this._geometry.getIndexBuffer();
        if (!this._userInstancedBuffersStorage || this.hasThinInstances ? this._geometry._bind(Qs, fs) : this._geometry._bind(Qs, fs, this._userInstancedBuffersStorage.vertexBuffers, this._userInstancedBuffersStorage.vertexArrayObjects), !this.useVertexColor && this._isShaderMaterial(this.material)) {
          const {
            r: ss,
            g: Qs,
            b: fs
          } = this.color;
          this._color4.set(ss, Qs, fs, this.alpha), this.material.setColor4("color", this._color4)
        }
        return this
      }
      _draw(ss, Qs, fs) {
        if (!this._geometry || !this._geometry.getVertexBuffers() || !this._unIndexed && !this._geometry.getIndexBuffer()) return this;
        const Ts = this.Rm().tO();
        return this._unIndexed ? Ts.drawArraysType(vs.c.LineListDrawMode, ss.verticesStart, ss.verticesCount, fs) : Ts.drawElementsType(vs.c.LineListDrawMode, ss.indexStart, ss.indexCount, fs), this
      }
      dispose(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        (arguments.length > 2 ? arguments[2] : void 0) || (this._ownsMaterial || Qs) && this.material?.dispose(!1, !1, !0), super.dispose(ss)
      }
      clone(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        if (Qs && void 0 === Qs._addToSceneRootNodes) {
          const fs = Qs;
          return fs.source = this, new as(ss, this.Rm(), fs.parent, fs.source, fs.doNotCloneChildren)
        }
        return new as(ss, this.Rm(), Qs, this, fs)
      }
      createInstance(ss) {
        const Qs = new Bs(ss, this);
        if (this.YV) {
          Qs.YV = {};
          for (const ss in this.YV) Qs.YV[ss] = this.YV[ss]
        }
        return Qs
      }
      serialize(ss) {
        super.serialize(ss), ss.color = this.color.aDs(), ss.alpha = this.alpha
      }
      static Parse(ss, Qs) {
        const fs = new as(ss.name, Qs);
        return fs.color = Ds.d.FromArray(ss.color), fs.alpha = ss.alpha, fs
      }
    }
    as.ForceGLSL = !1;
    class Bs extends Fs.b {
      constructor(ss, Qs) {
        super(ss, Qs), this.intersectionThreshold = Qs.intersectionThreshold
      }
      getClassName() {
        return "InstancedLinesMesh"
      }
    }
    let Os = !1;

    function As() {
      Os || (Os = !0, ls.d._LinesMeshParser = (ss, Qs) => as.Parse(ss, Qs))
    }(Ts = as.prototype).enableEdgesRendering ?? (Ts.enableEdgesRendering = (0, Hs.h)("LinesMesh", "enableEdgesRendering")), (ws = Bs.prototype).enableEdgesRendering ?? (ws.enableEdgesRendering = (0, Hs.h)("InstancedLinesMesh", "enableEdgesRendering"))
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);