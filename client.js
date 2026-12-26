/* Built by scripts/build.mjs from src/voice-ui.js and src/speech-remote.generated.js. Do not edit by hand. */
window.__ModuleLoader__.load({
  id: '@local/dsh-continuous-voice-input',
  factory(require) {
    'use strict';
    const zod = require('zod');
    const speechRemote = (() => {
/* Generated speech Remote contribution, extracted verbatim from the installed
 * DSH package @deepseek-ai/dsh-experimental-client-ui-voice-input v0.3.0-rc.4
 * (lib/client.js, MIT). It is the value the official voice UI mounts as
 * `speechRemote`; the surrounding function wrapper is added by build.mjs. */
function createTypertRemoteInfo(spec,zod){return new RemoteInfo(spec,zod)}var RemoteInfo=class{spec;zod;index;constructor(spec,zod){this.spec=spec;this.zod=zod}get package(){return this.spec.package}get descriptors(){return this.resolve().descriptors}get methods(){return this.resolve().methods}resolve(){if(this.index!==void 0)return this.index;const zod=this.zod;const descriptors=[];const methods=Object.create(null);for(const[endpoint,definition]of Object.entries(this.spec.methods)){const separator=endpoint.indexOf(`/`);const namespace=endpoint.slice(0,separator);const method=endpoint.slice(separator+1);const parameters=definition.parameters.map(parameter=>({...parameter,wire:parameter.wire??parameter.name}));const descriptor={...definition,id:`${this.spec.package}#${endpoint}`,namespace,method,parameters,result:definition.result.description===void 0?definition.result:new ResultValue(definition.result)};if(definition.invocation.kind===`direct`){const inputs=[];methods[endpoint]=Object.assign(descriptor,{input(options){const strict=options?.strict===true;return inputs[strict?1:0]??=new NamedInput(parameters,strict,zod)},invoke(remote,input,signal){const named=input;const values=parameters.map(parameter=>named[parameter.wire]);if(definition.cancellation!==void 0)values.push(signal);const receiver=Reflect.get(remote,namespace);return Reflect.get(receiver,method).apply(receiver,values)}})}descriptors.push(descriptor)}return this.index={descriptors,methods}}};function optional(parameter){return parameter.source===`json`&&parameter.acceptsUndefined===true}var NamedInput=class{parameters;strict;zod;schema;projection;constructor(parameters,strict,zod){this.parameters=parameters;this.strict=strict;this.zod=zod}codec(parameter){return this.strict?parameter.strictCodec:parameter.codec}create=()=>this.schema??=this.zod.strictObject(Object.fromEntries(this.parameters.map(parameter=>{const value=this.codec(parameter).create();return[parameter.wire,optional(parameter)?value.optional():value.nonoptional()]})));get jsonSchema(){return this.project().jsonSchema}get jsonSchemaError(){return this.project().jsonSchemaError}project(){if(this.projection!==void 0)return this.projection;const unavailable=this.parameters.find(parameter=>this.codec(parameter).jsonSchema===void 0);if(unavailable!==void 0)return this.projection={jsonSchemaError:this.codec(unavailable).jsonSchemaError??`No JSON Schema for parameter ${unavailable.wire}`};return this.projection={jsonSchema:{type:`object`,properties:Object.fromEntries(this.parameters.map(parameter=>[parameter.wire,{...this.codec(parameter).jsonSchema,...parameter.description===void 0?{}:{description:parameter.description}}])),required:this.parameters.filter(parameter=>!optional(parameter)).map(parameter=>parameter.wire),additionalProperties:false}}}};var ResultValue=class{spec;projection;constructor(spec){this.spec=spec}get mode(){return this.spec.mode}get typeSymbol(){return this.spec.typeSymbol}get create(){return this.spec.create}get decode(){return this.spec.decode}get encode(){return this.spec.encode}get description(){return this.spec.description}get jsonSchemaError(){return this.spec.jsonSchemaError}get jsonSchema(){if(this.projection===void 0){const schema=this.spec.jsonSchema;this.projection={value:schema===void 0?void 0:{...schema,description:this.spec.description}}}return this.projection.value}};let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_parameter_0$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_parameter_0$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_parameter_0$schema$value??=zod.z.string();let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_result$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_result$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_result$schema$value??=zod.z.void();let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_catalog_result$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_catalog_result$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_catalog_result$schema$value??=zod.z.object({"maxAudioBytes":zod.z.number().readonly(),"maxDurationSeconds":zod.z.number().readonly(),"providers":zod.z.array(zod.z.object({"preparation":zod.z.union([zod.z.object({"phase":zod.z.union([zod.z.literal(`ready`),zod.z.literal(`cancelled`),zod.z.literal(`unprepared`),zod.z.literal(`standby`)]).readonly(),"step":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly().optional(),"steps":zod.z.array(zod.z.object({"kind":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly(),"status":zod.z.union([zod.z.literal(`running`),zod.z.literal(`failed`),zod.z.literal(`pending`),zod.z.literal(`complete`),zod.z.literal(`cancelled`)]).readonly(),"startedAt":zod.z.number().readonly().optional()})).readonly().optional()}),zod.z.object({"phase":zod.z.literal(`unavailable`).readonly(),"reason":zod.z.literal(`sign-in-required`).readonly(),"step":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly().optional(),"steps":zod.z.array(zod.z.object({"kind":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly(),"status":zod.z.union([zod.z.literal(`running`),zod.z.literal(`failed`),zod.z.literal(`pending`),zod.z.literal(`complete`),zod.z.literal(`cancelled`)]).readonly(),"startedAt":zod.z.number().readonly().optional()})).readonly().optional()}),zod.z.object({"phase":zod.z.literal(`downloading`).readonly(),"resource":zod.z.string().readonly(),"completedBytes":zod.z.number().readonly(),"totalBytes":zod.z.number().readonly().optional(),"step":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly().optional(),"steps":zod.z.array(zod.z.object({"kind":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly(),"status":zod.z.union([zod.z.literal(`running`),zod.z.literal(`failed`),zod.z.literal(`pending`),zod.z.literal(`complete`),zod.z.literal(`cancelled`)]).readonly(),"startedAt":zod.z.number().readonly().optional()})).readonly().optional()}),zod.z.object({"phase":zod.z.union([zod.z.literal(`checking`),zod.z.literal(`loading`),zod.z.literal(`waking`),zod.z.literal(`cancelling`)]).readonly(),"startedAt":zod.z.number().readonly(),"step":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly().optional(),"steps":zod.z.array(zod.z.object({"kind":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly(),"status":zod.z.union([zod.z.literal(`running`),zod.z.literal(`failed`),zod.z.literal(`pending`),zod.z.literal(`complete`),zod.z.literal(`cancelled`)]).readonly(),"startedAt":zod.z.number().readonly().optional()})).readonly().optional()}),zod.z.object({"phase":zod.z.literal(`failed`).readonly(),"message":zod.z.string().readonly(),"download":zod.z.object({"resource":zod.z.string().readonly(),"source":zod.z.string().readonly(),"reason":zod.z.union([zod.z.literal(`unknown`),zod.z.literal(`timeout`),zod.z.literal(`network`),zod.z.literal(`storage`),zod.z.literal(`dns`),zod.z.literal(`certificate`),zod.z.literal(`http`),zod.z.literal(`integrity`)]).readonly(),"code":zod.z.string().readonly().optional(),"status":zod.z.number().readonly().optional()}).readonly().optional(),"step":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly().optional(),"steps":zod.z.array(zod.z.object({"kind":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly(),"status":zod.z.union([zod.z.literal(`running`),zod.z.literal(`failed`),zod.z.literal(`pending`),zod.z.literal(`complete`),zod.z.literal(`cancelled`)]).readonly(),"startedAt":zod.z.number().readonly().optional()})).readonly().optional()})]).readonly(),"id":zod.z.string().readonly(),"name":zod.z.string().readonly(),"location":zod.z.union([zod.z.literal(`host-local`),zod.z.literal(`cloud`)]).readonly(),"languages":zod.z.array(zod.z.string()).readonly().describe("Accepted language hints; must include `auto`, which a provider receives for any other hint it does not list."),"setupEstimate":zod.z.object({"recommendedDiskBytes":zod.z.number().readonly(),"expectedMemoryBytes":zod.z.number().readonly(),"minimumMinutes":zod.z.number().readonly(),"maximumMinutes":zod.z.number().readonly()}).readonly().optional(),"downloadSources":zod.z.array(zod.z.string()).readonly().optional().describe(`Origins offered for an explicit preparation download; omitted or empty when no choice applies.`)})).readonly(),"selection":zod.z.object({"mode":zod.z.union([zod.z.literal(`auto`),zod.z.literal(`explicit`)]).readonly().describe("`auto` follows the configured order; `explicit` keeps the user's exact provider."),"providerId":zod.z.string().readonly().describe(`Provider that a recording started now uses.`),"language":zod.z.string().readonly().describe("Saved language hint; a provider accepting only `auto` receives `auto` instead.")}).readonly()});let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_parameter_0$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_parameter_0$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_parameter_0$schema$value??=zod.z.object({"providerId":zod.z.union([zod.z.literal(`auto`),zod.z.string()]).readonly().optional(),"language":zod.z.string().readonly().optional()});let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_result$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_result$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_result$schema$value??=zod.z.void();let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_follow_result$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_follow_result$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_follow_result$schema$value??=zod.z.object({"maxAudioBytes":zod.z.number().readonly(),"maxDurationSeconds":zod.z.number().readonly(),"providers":zod.z.array(zod.z.object({"preparation":zod.z.union([zod.z.object({"phase":zod.z.union([zod.z.literal(`ready`),zod.z.literal(`cancelled`),zod.z.literal(`unprepared`),zod.z.literal(`standby`)]).readonly(),"step":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly().optional(),"steps":zod.z.array(zod.z.object({"kind":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly(),"status":zod.z.union([zod.z.literal(`running`),zod.z.literal(`failed`),zod.z.literal(`pending`),zod.z.literal(`complete`),zod.z.literal(`cancelled`)]).readonly(),"startedAt":zod.z.number().readonly().optional()})).readonly().optional()}),zod.z.object({"phase":zod.z.literal(`unavailable`).readonly(),"reason":zod.z.literal(`sign-in-required`).readonly(),"step":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly().optional(),"steps":zod.z.array(zod.z.object({"kind":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly(),"status":zod.z.union([zod.z.literal(`running`),zod.z.literal(`failed`),zod.z.literal(`pending`),zod.z.literal(`complete`),zod.z.literal(`cancelled`)]).readonly(),"startedAt":zod.z.number().readonly().optional()})).readonly().optional()}),zod.z.object({"phase":zod.z.literal(`downloading`).readonly(),"resource":zod.z.string().readonly(),"completedBytes":zod.z.number().readonly(),"totalBytes":zod.z.number().readonly().optional(),"step":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly().optional(),"steps":zod.z.array(zod.z.object({"kind":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly(),"status":zod.z.union([zod.z.literal(`running`),zod.z.literal(`failed`),zod.z.literal(`pending`),zod.z.literal(`complete`),zod.z.literal(`cancelled`)]).readonly(),"startedAt":zod.z.number().readonly().optional()})).readonly().optional()}),zod.z.object({"phase":zod.z.union([zod.z.literal(`checking`),zod.z.literal(`loading`),zod.z.literal(`waking`),zod.z.literal(`cancelling`)]).readonly(),"startedAt":zod.z.number().readonly(),"step":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly().optional(),"steps":zod.z.array(zod.z.object({"kind":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly(),"status":zod.z.union([zod.z.literal(`running`),zod.z.literal(`failed`),zod.z.literal(`pending`),zod.z.literal(`complete`),zod.z.literal(`cancelled`)]).readonly(),"startedAt":zod.z.number().readonly().optional()})).readonly().optional()}),zod.z.object({"phase":zod.z.literal(`failed`).readonly(),"message":zod.z.string().readonly(),"download":zod.z.object({"resource":zod.z.string().readonly(),"source":zod.z.string().readonly(),"reason":zod.z.union([zod.z.literal(`unknown`),zod.z.literal(`timeout`),zod.z.literal(`network`),zod.z.literal(`storage`),zod.z.literal(`dns`),zod.z.literal(`certificate`),zod.z.literal(`http`),zod.z.literal(`integrity`)]).readonly(),"code":zod.z.string().readonly().optional(),"status":zod.z.number().readonly().optional()}).readonly().optional(),"step":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly().optional(),"steps":zod.z.array(zod.z.object({"kind":zod.z.union([zod.z.literal(`check`),zod.z.literal(`model`),zod.z.literal(`vad`),zod.z.literal(`verify`),zod.z.literal(`load`)]).readonly(),"status":zod.z.union([zod.z.literal(`running`),zod.z.literal(`failed`),zod.z.literal(`pending`),zod.z.literal(`complete`),zod.z.literal(`cancelled`)]).readonly(),"startedAt":zod.z.number().readonly().optional()})).readonly().optional()})]).readonly(),"id":zod.z.string().readonly(),"name":zod.z.string().readonly(),"location":zod.z.union([zod.z.literal(`host-local`),zod.z.literal(`cloud`)]).readonly(),"languages":zod.z.array(zod.z.string()).readonly().describe("Accepted language hints; must include `auto`, which a provider receives for any other hint it does not list."),"setupEstimate":zod.z.object({"recommendedDiskBytes":zod.z.number().readonly(),"expectedMemoryBytes":zod.z.number().readonly(),"minimumMinutes":zod.z.number().readonly(),"maximumMinutes":zod.z.number().readonly()}).readonly().optional(),"downloadSources":zod.z.array(zod.z.string()).readonly().optional().describe(`Origins offered for an explicit preparation download; omitted or empty when no choice applies.`)})).readonly(),"selection":zod.z.object({"mode":zod.z.union([zod.z.literal(`auto`),zod.z.literal(`explicit`)]).readonly().describe("`auto` follows the configured order; `explicit` keeps the user's exact provider."),"providerId":zod.z.string().readonly().describe(`Provider that a recording started now uses.`),"language":zod.z.string().readonly().describe("Saved language hint; a provider accepting only `auto` receives `auto` instead.")}).readonly()});let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_0$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_0$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_0$schema$value??=zod.z.string();let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_1$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_1$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_1$schema$value??=zod.z.union([zod.z.undefined(),zod.z.object({"downloadSource":zod.z.string().readonly().optional().describe(`One advertised origin; providers reject unavailable sources and use a manual choice without fallback.`)})]);let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_result$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_result$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_result$schema$value??=zod.z.void();let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_parameter_0$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_parameter_0$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_parameter_0$schema$value??=zod.z.object({"audioBase64":zod.z.string().readonly(),"providerId":zod.z.string().readonly().optional(),"language":zod.z.string().readonly().optional()});let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_result$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_result$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_result$schema$value??=zod.z.object({"text":zod.z.string().readonly(),"audioSeconds":zod.z.number().readonly(),"inferenceSeconds":zod.z.number().readonly()});let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_parameter_0_strict$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_parameter_0_strict$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_parameter_0_strict$schema$value??=zod.z.string();let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_parameter_0_strict$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_parameter_0_strict$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_parameter_0_strict$schema$value??=zod.z.strictObject({"providerId":zod.z.union([zod.z.literal(`auto`),zod.z.string()]).readonly().optional(),"language":zod.z.string().readonly().optional()});let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_0_strict$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_0_strict$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_0_strict$schema$value??=zod.z.string();let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_1_strict$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_1_strict$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_1_strict$schema$value??=zod.z.union([zod.z.undefined(),zod.z.strictObject({"downloadSource":zod.z.string().readonly().optional().describe(`One advertised origin; providers reject unavailable sources and use a manual choice without fallback.`)})]);let _deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_parameter_0_strict$schema$value;const _deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_parameter_0_strict$schema=()=>_deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_parameter_0_strict$schema$value??=zod.z.strictObject({"audioBase64":zod.z.string().readonly(),"providerId":zod.z.string().readonly().optional(),"language":zod.z.string().readonly().optional()});const TYPERT_REMOTE=createTypertRemoteInfo({package:`@deepseek-ai/dsh-experimental-api-speech-to-text`,methods:{"speech/cancelPreparation":{service:`speechController`,description:`Explicitly cancel resource preparation.`,invocation:{kind:`direct`},parameters:[{name:`providerId`,description:`selected recognizer.`,source:`json`,codec:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-speech-to-text/types#SpeechProviderId`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_parameter_0$schema,jsonSchema:{"type":`string`}},strictCodec:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-speech-to-text/types#SpeechProviderId`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_parameter_0_strict$schema,jsonSchema:{"type":`string`}}}],result:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-api-speech-to-text#speech/cancelPreparation:result`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_cancelPreparation_result$schema,description:`after the preparation task settles.`,jsonSchemaError:`typert tool schema: unsupported void value`},sourceLocation:{"file":`packages/experimental/api-speech-to-text/src/index.ts`,"line":80,"column":3}},"speech/catalog":{service:`speechController`,description:`Read provider choices without preparing a recognizer.`,invocation:{kind:`direct`},parameters:[],result:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-api-speech-to-text/types#SpeechCatalog`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_catalog_result$schema,description:`available providers, resolved default, and recording limits.`,jsonSchema:{"type":`object`,"properties":{"maxAudioBytes":{"type":`number`},"maxDurationSeconds":{"type":`number`},"providers":{"type":`array`,"items":{"type":`object`,"properties":{"preparation":{"oneOf":[{"type":`object`,"properties":{"phase":{"type":`string`,"enum":[`ready`,`cancelled`,`unprepared`,`standby`]},"step":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"steps":{"type":`array`,"items":{"type":`object`,"properties":{"kind":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"status":{"type":`string`,"enum":[`running`,`failed`,`pending`,`complete`,`cancelled`]},"startedAt":{"type":`number`}},"required":[`kind`,`status`],"additionalProperties":true}}},"required":[`phase`],"additionalProperties":true},{"type":`object`,"properties":{"phase":{"type":`string`,"const":`unavailable`},"reason":{"type":`string`,"const":`sign-in-required`},"step":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"steps":{"type":`array`,"items":{"type":`object`,"properties":{"kind":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"status":{"type":`string`,"enum":[`running`,`failed`,`pending`,`complete`,`cancelled`]},"startedAt":{"type":`number`}},"required":[`kind`,`status`],"additionalProperties":true}}},"required":[`phase`,`reason`],"additionalProperties":true},{"type":`object`,"properties":{"phase":{"type":`string`,"const":`downloading`},"resource":{"type":`string`},"completedBytes":{"type":`number`},"totalBytes":{"type":`number`},"step":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"steps":{"type":`array`,"items":{"type":`object`,"properties":{"kind":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"status":{"type":`string`,"enum":[`running`,`failed`,`pending`,`complete`,`cancelled`]},"startedAt":{"type":`number`}},"required":[`kind`,`status`],"additionalProperties":true}}},"required":[`phase`,`resource`,`completedBytes`],"additionalProperties":true},{"type":`object`,"properties":{"phase":{"type":`string`,"enum":[`checking`,`loading`,`waking`,`cancelling`]},"startedAt":{"type":`number`},"step":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"steps":{"type":`array`,"items":{"type":`object`,"properties":{"kind":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"status":{"type":`string`,"enum":[`running`,`failed`,`pending`,`complete`,`cancelled`]},"startedAt":{"type":`number`}},"required":[`kind`,`status`],"additionalProperties":true}}},"required":[`phase`,`startedAt`],"additionalProperties":true},{"type":`object`,"properties":{"phase":{"type":`string`,"const":`failed`},"message":{"type":`string`},"download":{"type":`object`,"properties":{"resource":{"type":`string`},"source":{"type":`string`},"reason":{"type":`string`,"enum":[`unknown`,`timeout`,`network`,`storage`,`dns`,`certificate`,`http`,`integrity`]},"code":{"type":`string`},"status":{"type":`number`}},"required":[`resource`,`source`,`reason`],"additionalProperties":true},"step":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"steps":{"type":`array`,"items":{"type":`object`,"properties":{"kind":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"status":{"type":`string`,"enum":[`running`,`failed`,`pending`,`complete`,`cancelled`]},"startedAt":{"type":`number`}},"required":[`kind`,`status`],"additionalProperties":true}}},"required":[`phase`,`message`],"additionalProperties":true}]},"id":{"type":`string`},"name":{"type":`string`},"location":{"type":`string`,"enum":[`host-local`,`cloud`]},"languages":{"type":`array`,"items":{"type":`string`},"description":"Accepted language hints; must include `auto`, which a provider receives for any other hint it does not list."},"setupEstimate":{"type":`object`,"properties":{"recommendedDiskBytes":{"type":`number`},"expectedMemoryBytes":{"type":`number`},"minimumMinutes":{"type":`number`},"maximumMinutes":{"type":`number`}},"required":[`recommendedDiskBytes`,`expectedMemoryBytes`,`minimumMinutes`,`maximumMinutes`],"additionalProperties":true},"downloadSources":{"type":`array`,"items":{"type":`string`},"description":`Origins offered for an explicit preparation download; omitted or empty when no choice applies.`}},"required":[`preparation`,`id`,`name`,`location`,`languages`],"additionalProperties":true}},"selection":{"type":`object`,"properties":{"mode":{"type":`string`,"enum":[`auto`,`explicit`],"description":"`auto` follows the configured order; `explicit` keeps the user's exact provider."},"providerId":{"type":`string`,"description":`Provider that a recording started now uses.`},"language":{"type":`string`,"description":"Saved language hint; a provider accepting only `auto` receives `auto` instead."}},"required":[`mode`,`providerId`,`language`],"additionalProperties":true}},"required":[`maxAudioBytes`,`maxDurationSeconds`,`providers`,`selection`],"additionalProperties":true}},sourceLocation:{"file":`packages/experimental/api-speech-to-text/src/index.ts`,"line":44,"column":3}},"speech/configure":{service:`speechController`,description:`Persist the user's recognition preferences.`,invocation:{kind:`direct`},parameters:[{name:`patch`,description:`changed preference fields.`,source:`json`,codec:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-speech-to-text/types#SpeechSelectionPatch`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_parameter_0$schema,jsonSchema:{"type":`object`,"properties":{"providerId":{"type":`string`},"language":{"type":`string`}},"required":[],"additionalProperties":true}},strictCodec:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-speech-to-text/types#SpeechSelectionPatch`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_parameter_0_strict$schema,jsonSchema:{"type":`object`,"properties":{"providerId":{"type":`string`},"language":{"type":`string`}},"required":[],"additionalProperties":false}}}],result:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-api-speech-to-text#speech/configure:result`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_configure_result$schema,description:`after preferences are saved.`,jsonSchemaError:`typert tool schema: unsupported void value`},sourceLocation:{"file":`packages/experimental/api-speech-to-text/src/index.ts`,"line":64,"column":3}},"speech/follow":{service:`speechController`,description:`Follow provider readiness independently of Session and preparation lifetimes.`,mode:`stream`,invocation:{kind:`direct`},parameters:[],cancellation:{parameter:`signal`},result:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-api-speech-to-text/types#SpeechCatalog`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_follow_result$schema,description:`initial and subsequent complete readiness snapshots.`,jsonSchema:{"type":`object`,"properties":{"maxAudioBytes":{"type":`number`},"maxDurationSeconds":{"type":`number`},"providers":{"type":`array`,"items":{"type":`object`,"properties":{"preparation":{"oneOf":[{"type":`object`,"properties":{"phase":{"type":`string`,"enum":[`ready`,`cancelled`,`unprepared`,`standby`]},"step":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"steps":{"type":`array`,"items":{"type":`object`,"properties":{"kind":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"status":{"type":`string`,"enum":[`running`,`failed`,`pending`,`complete`,`cancelled`]},"startedAt":{"type":`number`}},"required":[`kind`,`status`],"additionalProperties":true}}},"required":[`phase`],"additionalProperties":true},{"type":`object`,"properties":{"phase":{"type":`string`,"const":`unavailable`},"reason":{"type":`string`,"const":`sign-in-required`},"step":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"steps":{"type":`array`,"items":{"type":`object`,"properties":{"kind":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"status":{"type":`string`,"enum":[`running`,`failed`,`pending`,`complete`,`cancelled`]},"startedAt":{"type":`number`}},"required":[`kind`,`status`],"additionalProperties":true}}},"required":[`phase`,`reason`],"additionalProperties":true},{"type":`object`,"properties":{"phase":{"type":`string`,"const":`downloading`},"resource":{"type":`string`},"completedBytes":{"type":`number`},"totalBytes":{"type":`number`},"step":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"steps":{"type":`array`,"items":{"type":`object`,"properties":{"kind":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"status":{"type":`string`,"enum":[`running`,`failed`,`pending`,`complete`,`cancelled`]},"startedAt":{"type":`number`}},"required":[`kind`,`status`],"additionalProperties":true}}},"required":[`phase`,`resource`,`completedBytes`],"additionalProperties":true},{"type":`object`,"properties":{"phase":{"type":`string`,"enum":[`checking`,`loading`,`waking`,`cancelling`]},"startedAt":{"type":`number`},"step":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"steps":{"type":`array`,"items":{"type":`object`,"properties":{"kind":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"status":{"type":`string`,"enum":[`running`,`failed`,`pending`,`complete`,`cancelled`]},"startedAt":{"type":`number`}},"required":[`kind`,`status`],"additionalProperties":true}}},"required":[`phase`,`startedAt`],"additionalProperties":true},{"type":`object`,"properties":{"phase":{"type":`string`,"const":`failed`},"message":{"type":`string`},"download":{"type":`object`,"properties":{"resource":{"type":`string`},"source":{"type":`string`},"reason":{"type":`string`,"enum":[`unknown`,`timeout`,`network`,`storage`,`dns`,`certificate`,`http`,`integrity`]},"code":{"type":`string`},"status":{"type":`number`}},"required":[`resource`,`source`,`reason`],"additionalProperties":true},"step":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"steps":{"type":`array`,"items":{"type":`object`,"properties":{"kind":{"type":`string`,"enum":[`check`,`model`,`vad`,`verify`,`load`]},"status":{"type":`string`,"enum":[`running`,`failed`,`pending`,`complete`,`cancelled`]},"startedAt":{"type":`number`}},"required":[`kind`,`status`],"additionalProperties":true}}},"required":[`phase`,`message`],"additionalProperties":true}]},"id":{"type":`string`},"name":{"type":`string`},"location":{"type":`string`,"enum":[`host-local`,`cloud`]},"languages":{"type":`array`,"items":{"type":`string`},"description":"Accepted language hints; must include `auto`, which a provider receives for any other hint it does not list."},"setupEstimate":{"type":`object`,"properties":{"recommendedDiskBytes":{"type":`number`},"expectedMemoryBytes":{"type":`number`},"minimumMinutes":{"type":`number`},"maximumMinutes":{"type":`number`}},"required":[`recommendedDiskBytes`,`expectedMemoryBytes`,`minimumMinutes`,`maximumMinutes`],"additionalProperties":true},"downloadSources":{"type":`array`,"items":{"type":`string`},"description":`Origins offered for an explicit preparation download; omitted or empty when no choice applies.`}},"required":[`preparation`,`id`,`name`,`location`,`languages`],"additionalProperties":true}},"selection":{"type":`object`,"properties":{"mode":{"type":`string`,"enum":[`auto`,`explicit`],"description":"`auto` follows the configured order; `explicit` keeps the user's exact provider."},"providerId":{"type":`string`,"description":`Provider that a recording started now uses.`},"language":{"type":`string`,"description":"Saved language hint; a provider accepting only `auto` receives `auto` instead."}},"required":[`mode`,`providerId`,`language`],"additionalProperties":true}},"required":[`maxAudioBytes`,`maxDurationSeconds`,`providers`,`selection`],"additionalProperties":true}},sourceLocation:{"file":`packages/experimental/api-speech-to-text/src/index.ts`,"line":54,"column":10}},"speech/prepare":{service:`speechController`,description:`Start or join one Host-owned preparation task.`,invocation:{kind:`direct`},parameters:[{name:`providerId`,description:`selected recognizer.`,source:`json`,codec:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-speech-to-text/types#SpeechProviderId`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_0$schema,jsonSchema:{"type":`string`}},strictCodec:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-speech-to-text/types#SpeechProviderId`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_0_strict$schema,jsonSchema:{"type":`string`}}},{name:`options`,description:`task-local source selection validated by the provider.`,source:`json`,acceptsUndefined:true,codec:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-speech-to-text/types#SpeechPreparationOptions`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_1$schema,jsonSchema:{"type":`object`,"properties":{"downloadSource":{"type":`string`,"description":`One advertised origin; providers reject unavailable sources and use a manual choice without fallback.`}},"required":[],"additionalProperties":true}},strictCodec:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-speech-to-text/types#SpeechPreparationOptions`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_parameter_1_strict$schema,jsonSchema:{"type":`object`,"properties":{"downloadSource":{"type":`string`,"description":`One advertised origin; providers reject unavailable sources and use a manual choice without fallback.`}},"required":[],"additionalProperties":false}}}],result:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-api-speech-to-text#speech/prepare:result`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_prepare_result$schema,jsonSchemaError:`typert tool schema: unsupported void value`},sourceLocation:{"file":`packages/experimental/api-speech-to-text/src/index.ts`,"line":72,"column":3}},"speech/transcribe":{service:`speechController`,description:`Validate and transcribe one recording through the explicit provider selection.`,invocation:{kind:`direct`},parameters:[{name:`request`,description:`canonical WAV encoded as base64, provider id and language hint.`,source:`json`,codec:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-api-speech-to-text/types#TranscriptionRequest`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_parameter_0$schema,jsonSchema:{"type":`object`,"properties":{"audioBase64":{"type":`string`},"providerId":{"type":`string`},"language":{"type":`string`}},"required":[`audioBase64`],"additionalProperties":true}},strictCodec:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-api-speech-to-text/types#TranscriptionRequest`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_parameter_0_strict$schema,jsonSchema:{"type":`object`,"properties":{"audioBase64":{"type":`string`},"providerId":{"type":`string`},"language":{"type":`string`}},"required":[`audioBase64`],"additionalProperties":false}}}],cancellation:{parameter:`signal`},result:{mode:`strict`,typeSymbol:`@deepseek-ai/dsh-experimental-speech-to-text/types#Transcript`,create:_deepseek_ai_dsh_experimental_api_speech_to_text_speech_transcribe_result$schema,description:`final transcript without adding a Session event.`,jsonSchema:{"type":`object`,"properties":{"text":{"type":`string`},"audioSeconds":{"type":`number`},"inferenceSeconds":{"type":`number`}},"required":[`text`,`audioSeconds`,`inferenceSeconds`],"additionalProperties":true}},sourceLocation:{"file":`packages/experimental/api-speech-to-text/src/index.ts`,"line":89,"column":9}}}},zod.z)
;return TYPERT_REMOTE;

    })();
/**
 * Voice dictation for the DSH composer.
 *
 * This file is the body of the Client module factory assembled by
 * scripts/build.mjs. It runs in the browser module loader, so the only
 * imports are React (provided by the page) and the speech Remote
 * contribution (assembled above it from the installed DSH package).
 */
'use strict';

const React = require('react');
const h = React.createElement;
const { useEffect, useLayoutEffect, useRef, useState } = React;

const NS = 'dsh-continuous-voice-input';
// The settings card lives on this bundle's own Plugins detail page. The
// recognition services it drives still come from the official Voice input
// bundle's active Host rows.
const OWN_BUNDLE = '@local/dsh-continuous-voice-input';
// Browser-local microphone preference. Empty means the system default device.
const MIC_KEY = 'dsh.continuousVoiceInput.microphone';
let memoryMicrophone = '';

function selectedDeviceId() {
  try {
    const stored = window.localStorage.getItem(MIC_KEY);
    return typeof stored === 'string' ? stored : memoryMicrophone;
  } catch {
    return memoryMicrophone;
  }
}

function rememberDeviceId(deviceId) {
  memoryMicrophone = typeof deviceId === 'string' ? deviceId : '';
  try {
    if (memoryMicrophone === '') window.localStorage.removeItem(MIC_KEY);
    else window.localStorage.setItem(MIC_KEY, memoryMicrophone);
  } catch {}
}

// Browser-local push-to-talk choice: Right Ctrl by default, Space optional,
// off disabled. Space is opt-in because typing a space in the composer must
// stay normal unless the user explicitly assigns it.
const PTT_KEY = 'dsh.continuousVoiceInput.holdToTalk';
const PTT_CHOICES = ['Alt', 'ControlRight', 'Space', 'off'];
let memoryPushToTalk = 'Alt';

function selectedPushToTalkKey() {
  try {
    const stored = window.localStorage.getItem(PTT_KEY);
    return PTT_CHOICES.includes(stored) ? stored : memoryPushToTalk;
  } catch {
    return memoryPushToTalk;
  }
}

function rememberPushToTalkKey(value) {
  if (!PTT_CHOICES.includes(value)) return;
  memoryPushToTalk = value;
  try { window.localStorage.setItem(PTT_KEY, value); } catch {}
}

// Auto-tidy preference: browser-local and off by default. It still only
// proposes a cleaned draft; Replace always needs the user's confirmation.
const AUTO_POLISH_KEY = 'dsh.continuousVoiceInput.autoPolish';
let memoryAutoPolish = false;
const autoPolishListeners = new Set();

function selectedAutoPolish() {
  try { return window.localStorage.getItem(AUTO_POLISH_KEY) === '1'; } catch { return memoryAutoPolish; }
}

function subscribeAutoPolish(listener) {
  autoPolishListeners.add(listener);
  return () => { autoPolishListeners.delete(listener); };
}

function rememberAutoPolish(value) {
  memoryAutoPolish = value === true;
  try { window.localStorage.setItem(AUTO_POLISH_KEY, memoryAutoPolish ? '1' : '0'); } catch {}
  for (const listener of Array.from(autoPolishListeners)) {
    try { listener(memoryAutoPolish); } catch {}
  }
}

const ZH = {
  micLabel: '语音听写：Ctrl+D 开关，或点击麦克风开始；切换程序不会中断，点「完成」结束',
  preparing: '正在启动麦克风…',
  recordingWithTime: '正在听写 {time} · 切换程序不会中断',
  recordingAnnouncement: '正在听写。切换程序不会中断，完成后点「完成」按钮。',
  done: '完成',
  stop: '完成并转文字',
  cancel: '取消',
  dismiss: '关闭',
  transcribing: '正在转成文字…',
  insert: '插入',
  retry: '重新听写',
  openSettings: '语音设置',
  conflict: '识别结果已保留，但草稿暂时不能写入。点「插入」重试。',
  submittedConflict: '消息已提交，识别结果没有自动放进新草稿。需要的话点「插入」。',
  submittedStopped: '消息已提交，本次录音已停止，没有插入文字。',
  polishAction: '整理',
  polishing: '正在整理…',
  polishSuggestionPrefix: '建议改为：',
  polishDiffLegend: '红色删除线是删去的内容，绿色高亮是新写入的内容',
  polishReplace: '替换原话',
  polishKeep: '保留原话',
  polishKeyHint: 'Enter 确认 · Esc 取消',
  polishKeyHintKeepOnly: 'Esc 保留原话',
  feedbackKeyHint: 'Enter 重新听写 · Esc 关闭',
  feedbackKeyHintCloseOnly: 'Esc 关闭',
  polishSame: '没有发现需要整理的口头语、重复或错字。',
  polishStale: '听写之后草稿已修改，无法安全替换原话；原话和你的修改都保留。',
  polishApplyFailed: '无法替换原话，草稿可能已变化。',
  polishFailed: '整理失败：{message}',
  polishRetry: '重试整理',
  polishErrSession: '当前会话不可用，请稍后再试。',
  polishErrModel: '当前会话还没有可用的对话模型。',
  polishErrTooLong: '这段听写太长，无法整理。',
  polishErrEmpty: '模型没有返回可用的整理结果。',
  polishErrTimeout: '模型响应超时，请稍后再试。',
  polishErrProvider: '模型调用失败：{message}',
  autoPolishLabel: '自动优化',
  autoPolishHint: '开启后，听写完成会自动整理并显示建议，仍需你确认替换',
  autoPolishOn: '已开启',
  autoPolishOff: '已关闭',
  pttHint: '语音听写 Ctrl+D 或长按 {key}',
  micTipTitle: '语音输入',
  micTipKeys: 'Ctrl+D 或长按 {key}',
  micTipToggle: 'Ctrl+D 开关',
  pttKeyAlt: 'Alt',
  pttKeyRightCtrl: '右 Ctrl',
  pttKeySpace: '空格',
  sPushToTalk: '长按说话键',
  sPushAlt: 'Alt（默认）',
  sPushRightCtrl: '右 Ctrl',
  sPushSpace: '空格',
  sPushOff: '关闭',
  sPushNote: 'Ctrl+D 开关在 DSH 窗口有焦点时始终可用：按一次开始，再按一次完成并转写。长按 Alt 约 0.3 秒开始，松开结束；短按或和别的键组合不会触发。也可把长按键改成右 Ctrl、空格（会占用输入框里打空格）或关闭。切到 QQ 等程序后请用点击开始/完成，录音仍会在后台继续。',
  empty: '没有识别到语音，再说一次试试。',
  catalogFailed: '无法连接语音识别服务，请稍后再试。',
  notReady: '语音识别还没准备好。请打开「语音设置」，登录 DeepSeek 或下载本地模型后再试。',
  notReadyLocal: '本地识别模型还没准备好。请打开「语音设置」下载模型后再试。',
  notReadySignIn: 'DeepSeek 还没登录或没有可用的 API Key。请打开「语音设置」登录 DeepSeek，或配置 API Key、改用本地模型。',
  notReadyFailed: '语音识别准备失败，请打开「语音设置」查看状态并重试。',
  notReadyBusy: '语音识别正在准备中，稍等片刻再试；也可以打开「语音设置」查看进度。',
  notReadyCancelled: '语音识别准备已取消，请打开「语音设置」重新准备。',
  errSignIn: 'DeepSeek 登录已失效，请重新登录后再试。',
  errApiKey: 'DeepSeek API Key 不可用，请检查账号里的 API Key 配置。',
  errQuota: '语音识别额度不足或余额已用尽。可在「语音设置」里改用本地识别。',
  errRate: '请求太频繁，请稍等再试。',
  errTimeout: '语音识别超时，请再试一次。',
  errInvalidAudio: '录音无效或过长，无法识别。',
  errServiceUnavailable: '语音识别服务暂时不可用，请稍后再试。',
  errService: '语音识别服务出错，请稍后再试。',
  transcribeFailed: '识别失败，请稍后再试。',
  micDenied: '无法使用麦克风：请在 Windows「设置 → 隐私和安全性 → 麦克风」中允许访问后再试。',
  micMissing: '没有找到可用的麦克风。',
  micBusy: '麦克风被其他程序占用，或暂时无法打开。',
  micUnavailable: '当前环境不支持麦克风录音。',
  micInterrupted: '麦克风连接中断，录音已停止。',
  recordFailed: '录音没有成功，请再试一次。',
  sTitle: '语音识别设置',
  sIntro: '识别服务沿用官方「语音输入」Bundle，本插件只替换它的麦克风按钮。可在这里选择识别器和语言，或准备本地模型。',
  sProvider: '识别器',
  sAuto: '自动选择',
  sCloud: '云端',
  sLocal: '本机',
  sLanguage: '语言',
  sLangAuto: '自动检测',
  sLoading: '正在读取识别服务状态…',
  sReady: '已就绪',
  sUnavailable: '需要登录 DeepSeek 或配置 API Key',
  sUnprepared: '尚未准备',
  sChecking: '正在检查模型…',
  sDownloading: '正在下载模型…',
  sDownloadingPct: '正在下载模型 {percent}%',
  sLoadingModel: '正在加载模型…',
  sWaking: '正在唤醒识别服务…',
  sCancelling: '正在取消…',
  sCancelled: '准备已取消',
  sFailed: '准备失败：{message}',
  sPrepare: '下载并准备本地模型',
  sRetryPrepare: '重试准备',
  sCancelPrepare: '取消准备',
  sSignIn: '登录 DeepSeek',
  sActionFailed: '操作失败：{message}',
  sFooter: '识别器和语言设置由官方语音输入服务保存。',
  sMicrophone: '麦克风',
  sDefaultMicrophone: '系统默认',
  sMicN: '麦克风 {number}',
  sMicUnavailable: '已选麦克风（当前不可用）',
  sMicrophoneNote: '麦克风只在本浏览器记住。和 QQ 语音通话同时用时，选系统录音机能录的那个麦克风即可。',
};

const EN = {
  micLabel: 'Voice dictation: Ctrl+D toggles it, or click the microphone; switching apps will not interrupt recording; click Finish to stop',
  preparing: 'Starting microphone…',
  recordingWithTime: 'Listening {time} · switching apps will not interrupt it',
  recordingAnnouncement: 'Listening. Switching apps will not interrupt the recording. Click the Finish button when done.',
  done: 'Finish',
  stop: 'Finish and transcribe',
  cancel: 'Cancel',
  dismiss: 'Dismiss',
  transcribing: 'Transcribing…',
  insert: 'Insert',
  retry: 'Dictate again',
  openSettings: 'Voice settings',
  conflict: 'The transcript is kept, but the draft cannot be edited right now. Click Insert to retry.',
  submittedConflict: 'The message was submitted, so the transcript was not inserted into the new draft automatically. Click Insert if you still need it.',
  submittedStopped: 'The message was submitted, so this recording was stopped without inserting text.',
  polishAction: 'Tidy',
  polishing: 'Tidying…',
  polishSuggestionPrefix: 'Suggestion: ',
  polishDiffLegend: 'Red strikethrough is removed text; green highlight is new text',
  polishReplace: 'Replace transcript',
  polishKeep: 'Keep transcript',
  polishKeyHint: 'Enter confirm · Esc keep',
  polishKeyHintKeepOnly: 'Esc keep original',
  feedbackKeyHint: 'Enter retry · Esc close',
  feedbackKeyHintCloseOnly: 'Esc close',
  polishSame: 'No filler words, repeats or errors found to tidy.',
  polishStale: 'The draft changed after dictation, so the transcript cannot be safely replaced. Both the transcript and your edits are kept.',
  polishApplyFailed: 'The transcript could not be replaced; the draft may have changed.',
  polishFailed: 'Tidying failed: {message}',
  polishRetry: 'Retry tidying',
  polishErrSession: 'The current conversation is not available. Please try again shortly.',
  polishErrModel: 'The current conversation has no usable chat model yet.',
  polishErrTooLong: 'This transcript is too long to tidy.',
  polishErrEmpty: 'The model returned no usable tidied text.',
  polishErrTimeout: 'The model timed out. Please try again.',
  polishErrProvider: 'The model call failed: {message}',
  autoPolishLabel: 'Auto tidy',
  autoPolishHint: 'When on, a finished dictation is tidied automatically and shown for your confirmation; Replace still needs a click.',
  autoPolishOn: 'On',
  autoPolishOff: 'Off',
  pttHint: 'Voice dictation: Ctrl+D or hold {key}',
  micTipTitle: 'Voice input',
  micTipKeys: 'Ctrl+D or hold {key}',
  micTipToggle: 'Ctrl+D toggles',
  pttKeyAlt: 'Alt',
  pttKeyRightCtrl: 'Right Ctrl',
  pttKeySpace: 'Space',
  sPushToTalk: 'Hold-to-talk key',
  sPushAlt: 'Alt (default)',
  sPushRightCtrl: 'Right Ctrl',
  sPushSpace: 'Space',
  sPushOff: 'Off',
  sPushNote: 'Ctrl+D always toggles dictation while the DSH window is focused: press once to start, again to finish and transcribe. Hold Alt for about 0.3 seconds to start and release to finish; a short tap or a key combination does not trigger it. You can change the hold key to Right Ctrl, Space (takes over spaces in the composer) or Off. After switching to QQ or another app, start and finish by clicking; recording keeps running in the background.',
  empty: 'No speech was recognized. Please try again.',
  catalogFailed: 'Cannot reach speech recognition. Please try again shortly.',
  notReady: 'Speech recognition is not ready. Open Voice settings, sign in to DeepSeek or download the local model, then try again.',
  notReadyLocal: 'The local recognition model is not ready. Open Voice settings and download the model first.',
  notReadySignIn: 'DeepSeek is not signed in and no API key is available. Open Voice settings to sign in to DeepSeek, configure an API key or use the local model.',
  notReadyFailed: 'Speech recognition preparation failed. Open Voice settings to see its state and retry.',
  notReadyBusy: 'Speech recognition is still preparing. Try again in a moment or open Voice settings to see progress.',
  notReadyCancelled: 'Speech recognition preparation was cancelled. Open Voice settings to prepare it again.',
  errSignIn: 'Your DeepSeek sign-in has expired. Sign in again and retry.',
  errApiKey: 'The DeepSeek API key is not valid. Check the API key configuration in your account.',
  errQuota: 'The speech recognition quota or balance is exhausted. You can switch to local recognition in Voice settings.',
  errRate: 'Too many requests. Please try again shortly.',
  errTimeout: 'Speech recognition timed out. Please try again.',
  errInvalidAudio: 'The recording is invalid or too long and could not be recognized.',
  errServiceUnavailable: 'Speech recognition is temporarily unavailable. Please try again later.',
  errService: 'The speech recognition service encountered an error. Please try again.',
  transcribeFailed: 'Transcription failed. Please try again shortly.',
  micDenied: 'Microphone access is blocked. Allow microphone access in Windows Settings → Privacy & security → Microphone, then try again.',
  micMissing: 'No microphone was found.',
  micBusy: 'The microphone is in use by another app or cannot be opened right now.',
  micUnavailable: 'Microphone recording is not supported in this environment.',
  micInterrupted: 'The microphone connection was lost. Recording has stopped.',
  recordFailed: 'The recording did not succeed. Please try again.',
  sTitle: 'Speech recognition',
  sIntro: 'Recognition comes from the official Voice input bundle; this plugin only replaces its microphone button. Choose a recognizer and language here, or prepare the local model.',
  sProvider: 'Recognizer',
  sAuto: 'Automatic',
  sCloud: 'Cloud',
  sLocal: 'On this computer',
  sLanguage: 'Language',
  sLangAuto: 'Detect automatically',
  sLoading: 'Reading speech recognition status…',
  sReady: 'Ready',
  sUnavailable: 'Needs a DeepSeek sign-in or API key',
  sUnprepared: 'Not prepared yet',
  sChecking: 'Checking the model…',
  sDownloading: 'Downloading the model…',
  sDownloadingPct: 'Downloading the model {percent}%',
  sLoadingModel: 'Loading the model…',
  sWaking: 'Waking the recognizer…',
  sCancelling: 'Cancelling…',
  sCancelled: 'Preparation cancelled',
  sFailed: 'Preparation failed: {message}',
  sPrepare: 'Download and prepare local model',
  sRetryPrepare: 'Retry preparation',
  sCancelPrepare: 'Cancel preparation',
  sSignIn: 'Sign in to DeepSeek',
  sActionFailed: 'Action failed: {message}',
  sFooter: 'The recognizer and language settings are saved by the official speech recognition service.',
  sMicrophone: 'Microphone',
  sDefaultMicrophone: 'System default',
  sMicN: 'Microphone {number}',
  sMicUnavailable: 'Selected microphone (currently unavailable)',
  sMicrophoneNote: 'The microphone is remembered only in this browser. For dictating during a QQ voice call, pick the microphone that the system Sound Recorder uses.',
};

const CSS = `
.cvi-trigger{display:grid;place-items:center;flex:none;width:28px;height:32px;padding:0;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer}
@media (hover:hover){.cvi-trigger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}}
.cvi-trigger:disabled{opacity:.45;cursor:default}
.cvi-idle{display:inline-flex;align-items:center;gap:4px;flex:none}
.cvi-settings-switch{display:inline-flex;align-items:center;justify-self:start;gap:8px;padding:0;border:0;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:1;white-space:nowrap;cursor:pointer}
.cvi-settings-switch:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:3px;border-radius:4px}
.cvi-settings-switch-text{color:var(--dsw-alias-label-secondary);font-size:12px}
.cvi-switch{position:relative;display:inline-block;flex:none;width:24px;height:14px;border-radius:999px;background:var(--dsw-alias-border-l2);transition:background-color .15s ease}
.cvi-switch::after{content:"";position:absolute;left:2px;top:2px;width:10px;height:10px;border-radius:50%;background:var(--dsw-alias-label-on-color,#fff);box-shadow:0 1px 2px rgba(0,0,0,.22);transition:transform .15s ease}
.cvi-settings-switch[aria-checked="true"] .cvi-switch{background:var(--dsw-alias-brand-primary)}
.cvi-settings-switch[aria-checked="true"] .cvi-switch::after{transform:translateX(10px)}
@media (prefers-reduced-motion:reduce){.cvi-switch,.cvi-switch::after{transition:none}}
.cvi-polish{display:inline-flex;align-items:center;gap:4px}
.cvi-polish svg{flex:none;width:14px;height:14px}
.cvi-mic-anchor{position:relative;display:inline-flex;align-items:center;flex:none}
.cvi-tip{position:absolute;right:-2px;bottom:calc(100% + 12px);display:flex;align-items:center;gap:9px;padding:6px 12px;border-radius:8px;background:#343434;color:#fff;font-size:12px;line-height:18px;font-weight:400;letter-spacing:0;white-space:nowrap;box-shadow:0 4px 14px rgba(0,0,0,.22);pointer-events:none;opacity:0;visibility:hidden;transform:translateY(3px);transition:opacity .12s ease,transform .12s ease,visibility 0s linear .25s;z-index:1000}
.cvi-tip::after{content:"";position:absolute;top:100%;right:10px;border:6px solid transparent;border-top-color:#343434;width:0;height:0}
.cvi-tip-title{color:#fff;font-weight:600}
.cvi-tip-keys{color:#c7c7c7}
.cvi-mic-anchor:hover .cvi-tip,.cvi-mic-anchor:focus-within .cvi-tip{opacity:1;visibility:visible;transform:translateY(0);transition:opacity .12s ease .18s,transform .12s ease .18s,visibility 0s linear .18s}
@media (prefers-reduced-motion:reduce){.cvi-tip{transition:none}.cvi-mic-anchor:hover .cvi-tip,.cvi-mic-anchor:focus-within .cvi-tip{transition:none}}
.cvi-row{display:flex;align-items:center;gap:10px;width:100%;min-width:0;min-height:34px}
.cvi-row:focus{outline:none}
.cvi-done{display:inline-flex;align-items:center;justify-content:center;gap:5px;flex:none;height:30px;padding:0 12px 0 10px;border:0;border-radius:999px;background:var(--dsw-alias-state-error-primary);color:var(--dsw-alias-label-on-color,#fff);font:inherit;font-size:12px;line-height:1;white-space:nowrap;cursor:pointer}
.cvi-done svg{width:12px;height:12px}
@media (hover:hover){.cvi-done:hover:not(:disabled){opacity:.88}}
.cvi-done:disabled{opacity:.45;cursor:default}
.cvi-status{display:flex;align-items:center;gap:8px;flex:1;min-width:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary)}
.cvi-wave{display:inline-flex;align-items:center;justify-content:center;gap:2px;flex:none;width:38px;height:20px}
.cvi-bar{display:block;flex:none;width:2px;min-height:3px;max-height:18px;border-radius:1px;background:var(--dsw-alias-state-error-primary);opacity:.8}
.cvi-text{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.cvi-text-wrap{white-space:normal;overflow-wrap:anywhere}
.cvi-action{flex:none;height:28px;padding:0 10px;border:1px solid var(--dsw-alias-border-l1);border-radius:8px;background:transparent;color:var(--dsw-alias-label-primary);font:inherit;font-size:12px;line-height:1;white-space:nowrap;cursor:pointer}
@media (hover:hover){.cvi-action:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}
.cvi-action:disabled{opacity:.45;cursor:default}
.cvi-action.cvi-cancel{height:30px;padding:0 14px;border-radius:999px;border-color:var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
@media (hover:hover){.cvi-action.cvi-cancel:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}
.cvi-action-primary{border-color:transparent;background:var(--dsw-alias-button-info-fill);color:var(--dsw-alias-label-on-color,#fff)}
@media (hover:hover){.cvi-action-primary:hover:not(:disabled){background:var(--dsw-alias-button-info-hover)}}
.cvi-strong{font-weight:600;color:var(--dsw-alias-label-primary)}
.cvi-diff-ins{background:var(--dsw-alias-state-success-primary);color:var(--dsw-alias-label-on-color,#fff);border-radius:3px;padding:0 2px;text-decoration:none;box-decoration-break:clone;-webkit-box-decoration-break:clone}
.cvi-diff-del{color:var(--dsw-alias-state-error-primary);text-decoration:line-through;opacity:.85}
.cvi-diff-stale{color:var(--dsw-alias-state-warn-primary)}
.cvi-key-hint{flex:none;font-size:11px;line-height:1.4;color:var(--dsw-alias-label-secondary);white-space:nowrap;opacity:.9}
.cvi-sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.cvi-settings{display:grid;gap:14px;padding:16px;margin:12px 0;border:0.5px solid var(--dsw-alias-border-l1);border-radius:10px;font-size:13px;line-height:1.5;color:var(--dsw-alias-label-primary)}
.cvi-settings-title{margin:0;font-size:14px;font-weight:600;line-height:20px}
.cvi-settings-intro{margin:0;color:var(--dsw-alias-label-secondary);line-height:1.6}
.cvi-settings-field{display:grid;grid-template-columns:88px minmax(0,280px);align-items:center;gap:12px}
.cvi-settings-field>span{color:var(--dsw-alias-label-secondary)}
.cvi-settings select{min-width:0;width:100%;height:30px;padding:0 8px;border:0.5px solid var(--dsw-alias-border-l1);border-radius:6px;background:transparent;color:inherit;font:inherit}
.cvi-settings select:disabled{opacity:.5}
.cvi-settings-status{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;padding:10px 12px;border-radius:8px;background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary);line-height:1.5}
.cvi-settings-status strong{color:var(--dsw-alias-label-primary);font-weight:600}
.cvi-settings-actions{display:flex;flex-wrap:wrap;gap:8px}
.cvi-settings-actions .cvi-action{height:30px}
.cvi-settings-error{margin:0;color:var(--dsw-alias-state-error-primary);font-size:12px;overflow-wrap:anywhere}
.cvi-settings-foot{margin:0;color:var(--dsw-alias-label-tertiary);font-size:12px}
.cvi-spinner{flex:none;width:13px;height:13px;border-radius:50%;border:1.5px solid var(--dsw-alias-border-l2);border-top-color:var(--dsw-alias-label-secondary);animation:cvi-spin .8s linear infinite}
.cvi-live{position:relative;display:inline-flex;align-items:center;justify-content:center;flex:none;width:10px;height:10px}
.cvi-live::before{content:"";position:absolute;inset:0;border-radius:50%;background:var(--dsw-alias-state-error-primary);opacity:.4;animation:cvi-pulse 1.6s ease-out infinite}
.cvi-live::after{content:"";position:relative;width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-error-primary)}
@keyframes cvi-spin{to{transform:rotate(360deg)}}
@keyframes cvi-pulse{0%{transform:scale(.8);opacity:.55}70%{transform:scale(2.1);opacity:0}100%{transform:scale(2.1);opacity:0}}
@media (prefers-reduced-motion:reduce){.cvi-spinner{animation-duration:2.4s}.cvi-live::before{animation:none;opacity:.3}}
`;

// ---------------------------------------------------------------------------
// Audio encoding and capture. Kept free of focus/blur listeners on purpose:
// the recording must continue while another program is in the foreground.
// ---------------------------------------------------------------------------

class VoiceFailure extends Error {
  constructor(kind, message) {
    super(message || kind);
    this.name = 'VoiceFailure';
    this.kind = kind;
  }
}

function errorMessage(error) {
  if (error && typeof error === 'object' && typeof error.message === 'string') return error.message;
  return String(error);
}

function captureFailure(error) {
  if (error instanceof VoiceFailure) return error;
  const name = error && typeof error === 'object' ? error.name : '';
  if (name === 'NotAllowedError' || name === 'SecurityError' || name === 'PermissionDeniedError') return new VoiceFailure('permission');
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') return new VoiceFailure('missing');
  if (name === 'NotReadableError' || name === 'TrackStartError') return new VoiceFailure('busy');
  if (name === 'AbortError') return new VoiceFailure('interrupted');
  return new VoiceFailure('failed', errorMessage(error));
}

function captureErrorText(error, t) {
  const kind = error && error.kind;
  if (kind === 'permission') return t('micDenied');
  if (kind === 'missing') return t('micMissing');
  if (kind === 'busy') return t('micBusy');
  if (kind === 'unavailable') return t('micUnavailable');
  if (kind === 'interrupted') return t('micInterrupted');
  return t('recordFailed');
}

function encodeWave(samples) {
  const bytes = new Uint8Array(44 + samples.length * 2);
  const view = new DataView(bytes.buffer);
  const text = (at, value) => { for (let i = 0; i < value.length; i++) bytes[at + i] = value.charCodeAt(i); };
  text(0, 'RIFF'); view.setUint32(4, bytes.length - 8, true); text(8, 'WAVE'); text(12, 'fmt ');
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, 16000, true); view.setUint32(28, 32000, true);
  view.setUint16(32, 2, true); view.setUint16(34, 16, true); text(36, 'data');
  view.setUint32(40, samples.length * 2, true);
  for (let i = 0; i < samples.length; i++) {
    const sample = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(44 + i * 2, Math.round(sample * (sample < 0 ? 32768 : 32767)), true);
  }
  return bytes;
}

function audioBase64(bytes) {
  let text = '';
  for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(text);
}

/** One microphone take: MediaRecorder while talking, resampled to 16 kHz PCM16 WAV afterwards. */
class VoiceRecording {
  constructor(deviceId = '') {
    this.deviceId = typeof deviceId === 'string' ? deviceId : '';
    this.stream = null;
    this.recorder = null;
    this.chunks = [];
    this.lifetime = new AbortController();
    this.disposed = false;
    this.releasing = null;
    this.onError = null;
    this.audioContext = null;
    this.analyser = null;
    this.levelSamples = null;
  }

  async start(onError) {
    this.onError = onError;
    if (typeof MediaRecorder === 'undefined' || typeof navigator === 'undefined' || !navigator.mediaDevices
      || typeof navigator.mediaDevices.getUserMedia !== 'function') throw new VoiceFailure('unavailable');
    let stream;
    const audio = { echoCancellation: true, noiseSuppression: true, channelCount: 1 };
    // Empty means the system default. A chosen device follows the system's
    // default communication role closely enough for concurrent voice calls.
    if (this.deviceId !== '') audio.deviceId = { exact: this.deviceId };
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio, video: false });
    } catch (error) {
      const name = error && typeof error === 'object' ? error.name : '';
      // A communication app (for example a QQ voice call) may already own the
      // microphone. Windows normally shares capture devices, but if a
      // processing constraint or a transient hand-off fails, retry with a bare
      // request before reporting the device as unavailable. An explicitly
      // chosen microphone stays chosen; never silently switch to another one.
      const recoverable = name === 'NotReadableError' || name === 'AbortError'
        || (this.deviceId === '' && name === 'OverconstrainedError');
      if (recoverable
        && !this.disposed && !this.lifetime.signal.aborted) {
        const bareAudio = this.deviceId === '' ? true : { deviceId: { exact: this.deviceId } };
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: bareAudio, video: false });
        } catch (fallbackError) {
          throw captureFailure(fallbackError);
        }
      } else {
        throw captureFailure(error);
      }
    }
    if (this.disposed || this.lifetime.signal.aborted) {
      for (const track of stream.getTracks()) { try { track.stop(); } catch {} }
      throw new VoiceFailure('cancelled');
    }
    this.stream = stream;
    // Live input level for the waveform. Best effort: a missing or failed
    // analyser must never prevent MediaRecorder from capturing the take.
    let levelContext = null;
    try {
      levelContext = new AudioContext();
      const analyser = levelContext.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.65;
      levelContext.createMediaStreamSource(stream).connect(analyser);
      this.audioContext = levelContext;
      this.analyser = analyser;
      this.levelSamples = new Float32Array(analyser.fftSize);
      if (levelContext.state === 'suspended') { try { await levelContext.resume(); } catch {} }
      levelContext = null;
    } catch {
      if (levelContext) { try { await levelContext.close(); } catch {} }
      this.audioContext = null;
      this.analyser = null;
      this.levelSamples = null;
    }
    if (this.disposed || this.lifetime.signal.aborted) throw new VoiceFailure('cancelled');
    try {
      const recorder = new MediaRecorder(stream);
      this.recorder = recorder;
      recorder.addEventListener('dataavailable', (event) => {
        if (!this.disposed && event.data && event.data.size > 0) this.chunks.push(event.data);
      });
      recorder.addEventListener('error', (event) => {
        this.fail(event && event.error ? event.error : new VoiceFailure('interrupted'));
      });
      for (const track of stream.getAudioTracks()) {
        // `ended` also fires when the device disappears (unplugged, disabled).
        track.addEventListener('ended', () => {
          if (!this.disposed && !this.lifetime.signal.aborted) this.fail(new VoiceFailure('interrupted'));
        }, { signal: this.lifetime.signal });
      }
      recorder.start(1000);
    } catch (error) {
      await this.dispose();
      throw captureFailure(error);
    }
  }

  fail(error) {
    if (this.disposed) return;
    const callback = this.onError;
    void this.dispose().catch(() => {});
    try { callback?.(captureFailure(error)); } catch {}
  }

  /**
   * Current microphone RMS (0..1) for the waveform display. Display only.
   * @returns {number} linear RMS amplitude, or zero outside capture.
   */
  amplitude() {
    if (this.disposed || !this.analyser || !this.levelSamples) return 0;
    try {
      this.analyser.getFloatTimeDomainData(this.levelSamples);
      let sum = 0;
      for (let index = 0; index < this.levelSamples.length; index++) {
        const sample = this.levelSamples[index];
        sum += sample * sample;
      }
      return Math.sqrt(sum / this.levelSamples.length);
    } catch {
      return 0;
    }
  }

  /**
   * @param {number} maxDurationSeconds upper bound accepted by the speech Remote
   * @param {number} maxAudioBytes upper bound accepted by the speech Remote
   * @returns {Promise<Uint8Array>} canonical 16 kHz mono PCM16 WAV
   */
  async stop(maxDurationSeconds, maxAudioBytes) {
    if (this.disposed) throw new VoiceFailure('cancelled');
    const recorder = this.recorder;
    if (!recorder || recorder.state === 'inactive') { await this.dispose(); throw new VoiceFailure('empty'); }
    try {
      await new Promise((resolve, reject) => {
        let settled = false;
        const done = (error) => {
          if (settled) return;
          settled = true;
          if (error) reject(error); else resolve();
        };
        recorder.addEventListener('stop', () => done(null), { once: true });
        recorder.addEventListener('error', (event) => done(event && event.error ? event.error : new VoiceFailure('interrupted')), { once: true });
        try { recorder.stop(); } catch (error) { done(error); }
      });
      if (this.disposed) throw new VoiceFailure('cancelled');
      for (const track of this.stream?.getTracks() ?? []) { try { track.stop(); } catch {} }
      const blob = new Blob(this.chunks, { type: recorder.mimeType || 'audio/webm' });
      if (blob.size === 0) throw new VoiceFailure('empty');
      const bytes = await blob.arrayBuffer();
      if (this.disposed) throw new VoiceFailure('cancelled');
      const context = this.audioContext || new AudioContext();
      this.audioContext = null;
      this.analyser = null;
      this.levelSamples = null;
      try {
        if (context.state === 'suspended') { try { await context.resume(); } catch {} }
        let decoded;
        try {
          decoded = await context.decodeAudioData(bytes.slice(0));
        } catch (error) {
          if (this.disposed) throw new VoiceFailure('cancelled');
          // A very short or silent take can fail to decode; treat it as no speech.
          throw new VoiceFailure('empty');
        }
        if (this.disposed) throw new VoiceFailure('cancelled');
        if (!decoded || !(decoded.duration > 0) || decoded.length === 0) throw new VoiceFailure('empty');
        const seconds = Math.max(0.01, Math.min(decoded.duration, maxDurationSeconds));
        const byteCapSamples = Math.floor((maxAudioBytes - 44) / 2);
        const frames = Math.max(1, Math.min(Math.floor(seconds * 16000), byteCapSamples));
        const offline = new OfflineAudioContext(1, frames, 16000);
        const source = offline.createBufferSource();
        source.buffer = decoded;
        source.connect(offline.destination);
        source.start();
        const rendered = await offline.startRendering();
        if (this.disposed) throw new VoiceFailure('cancelled');
        return encodeWave(rendered.getChannelData(0));
      } finally {
        try { if (context.state !== 'closed') await context.close(); } catch {}
      }
    } catch (error) {
      throw error instanceof VoiceFailure ? error : captureFailure(error);
    } finally {
      await this.dispose();
    }
  }

  dispose() {
    if (this.releasing) return this.releasing;
    this.disposed = true;
    this.onError = null;
    this.lifetime.abort();
    const recorder = this.recorder;
    this.recorder = null;
    if (recorder) { try { if (recorder.state !== 'inactive') recorder.stop(); } catch {} }
    const stream = this.stream;
    this.stream = null;
    if (stream) for (const track of stream.getTracks()) { try { track.stop(); } catch {} }
    const audioContext = this.audioContext;
    this.audioContext = null;
    this.analyser = null;
    this.levelSamples = null;
    this.chunks = [];
    this.releasing = (async () => {
      try { if (audioContext && audioContext.state !== 'closed') await audioContext.close(); } catch {}
    })();
    return this.releasing;
  }
}

// ---------------------------------------------------------------------------
// Readiness and error wording
// ---------------------------------------------------------------------------

function isRecordable(provider) {
  const phase = provider && provider.preparation && provider.preparation.phase;
  return phase === 'ready' || phase === 'standby' || phase === 'waking';
}

function readinessMessage(provider, t) {
  if (!provider) return t('notReady');
  const preparation = provider.preparation || {};
  if (preparation.phase === 'unprepared') return provider.location === 'host-local' ? t('notReadyLocal') : t('notReady');
  if (preparation.phase === 'unavailable') return provider.location === 'cloud' ? t('notReadySignIn') : t('notReady');
  if (preparation.phase === 'failed') return t('notReadyFailed');
  if (preparation.phase === 'cancelled') return t('notReadyCancelled');
  return t('notReadyBusy');
}

function transcriptionErrorText(error, t) {
  const details = error && typeof error === 'object' ? error.details : undefined;
  const code = details && error.code === 'speech/transcription-failed' ? details.code : undefined;
  switch (code) {
    case 'sign-in-required': return t('errSignIn');
    case 'api-key-invalid': return t('errApiKey');
    case 'quota-exceeded': return t('errQuota');
    case 'rate-limited': return t('errRate');
    case 'timeout': return t('errTimeout');
    case 'invalid-audio': return t('errInvalidAudio');
    case 'service-unavailable': return t('errServiceUnavailable');
    case 'service-error': return t('errService');
    default: break;
  }
  if (error && error.code === 'speech/invalid-audio') return t('errInvalidAudio');
  return t('transcribeFailed');
}

function formatElapsed(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0');
}

// ---------------------------------------------------------------------------
// Icons and UI
// ---------------------------------------------------------------------------

function keepFocus(event) { event.preventDefault(); }

function MicGlyph() {
  return h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
    h('rect', { x: 9, y: 3, width: 6, height: 11, rx: 3 }),
    h('path', { d: 'M5.5 11.5a6.5 6.5 0 0 0 13 0' }),
    h('path', { d: 'M12 18v3' }),
    h('path', { d: 'M9 21h6' }));
}

/** Sparkles: tidy the dictation with the conversation model. */
function PolishGlyph() {
  return h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true },
    h('path', { d: 'M11 2c.55 4.2 2.75 6.4 6.95 6.95-4.2.55-6.4 2.75-6.95 6.95-.55-4.2-2.75-6.4-6.95-6.95C8.25 8.4 10.45 6.2 11 2Z' }),
    h('path', { d: 'M18.25 13.5c.25 1.78 1.22 2.75 3 3-1.78.25-2.75 1.22-3 3-.25-1.78-1.22-2.75-3-3 1.78-.25 2.75-1.22 3-3Z' }));
}

function StopGlyph() {
  return h('svg', { width: 14, height: 14, viewBox: '0 0 24 24', 'aria-hidden': true },
    h('rect', { x: 5.5, y: 5.5, width: 13, height: 13, rx: 3, fill: 'currentColor' }));
}

const WAVE_BARS = 9;
function initialWaveHeights() { return new Array(WAVE_BARS).fill(3); }

/** Sliding input-level waveform. Visual only; audio capture does not depend on it. */
function LevelMeter({ capture }) {
  const [heights, setHeights] = useState(initialWaveHeights);
  useEffect(() => {
    if (!capture || typeof requestAnimationFrame !== 'function') return undefined;
    const history = new Array(WAVE_BARS).fill(0);
    let frame = 0;
    let last = 0;
    let alive = true;
    const tick = (time) => {
      if (!alive) return;
      if (time - last >= 55) {
        last = time;
        const amplitude = typeof capture.amplitude === 'function' ? capture.amplitude() : 0;
        const normalized = Math.min(1, Math.sqrt(Math.max(0, amplitude)) * 2.7);
        history.shift();
        history.push(normalized);
        setHeights(history.map((level) => Math.round(3 + level * 15)));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { alive = false; cancelAnimationFrame(frame); };
  }, [capture]);
  return h('span', { className: 'cvi-wave', 'aria-hidden': true },
    heights.map((height, index) => h('span', { key: index, className: 'cvi-bar', style: { height: height + 'px' } })));
}

// ---------------------------------------------------------------------------
// Transcript diff preview
// ---------------------------------------------------------------------------

function tokenizeForDiff(text) {
  const source = String(text ?? '');
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    try {
      const segmenter = new Intl.Segmenter(undefined, { granularity: 'word' });
      const tokens = [];
      for (const part of segmenter.segment(source)) tokens.push(part.segment);
      return tokens;
    } catch {}
  }
  return Array.from(source);
}

/**
 * Word-level diff between the raw transcript and the tidied suggestion.
 * Falls back to a single delete+insert block for unusually huge inputs so a
 * long dictation never allocates an unbounded DP table.
 * @returns {{ type: 'equal' | 'delete' | 'insert', text: string }[]}
 */
function diffTranscripts(before, after) {
  const a = tokenizeForDiff(before);
  const b = tokenizeForDiff(after);
  let prefix = 0;
  const sharedMin = Math.min(a.length, b.length);
  while (prefix < sharedMin && a[prefix] === b[prefix]) prefix += 1;
  let suffix = 0;
  while (suffix < a.length - prefix && suffix < b.length - prefix && a[a.length - 1 - suffix] === b[b.length - 1 - suffix]) suffix += 1;
  const middleA = a.slice(prefix, a.length - suffix);
  const middleB = b.slice(prefix, b.length - suffix);
  const segments = [];
  const push = (type, text) => {
    if (text === '') return;
    const last = segments[segments.length - 1];
    if (last && last.type === type) last.text += text;
    else segments.push({ type, text });
  };
  push('equal', a.slice(0, prefix).join(''));
  const n = middleA.length;
  const m = middleB.length;
  if (n > 0 && m > 0 && n * m <= 1_000_000) {
    const width = m + 1;
    const dp = new Uint32Array((n + 1) * width);
    for (let i = n - 1; i >= 0; i -= 1) {
      for (let j = m - 1; j >= 0; j -= 1) {
        dp[i * width + j] = middleA[i] === middleB[j]
          ? 1 + dp[(i + 1) * width + j + 1]
          : Math.max(dp[(i + 1) * width + j], dp[i * width + j + 1]);
      }
    }
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (middleA[i] === middleB[j]) {
        push('equal', middleA[i]);
        i += 1;
        j += 1;
      } else if (dp[(i + 1) * width + j] >= dp[i * width + j + 1]) {
        push('delete', middleA[i]);
        i += 1;
      } else {
        push('insert', middleB[j]);
        j += 1;
      }
    }
    while (i < n) { push('delete', middleA[i]); i += 1; }
    while (j < m) { push('insert', middleB[j]); j += 1; }
  } else {
    if (n > 0) push('delete', middleA.join(''));
    if (m > 0) push('insert', middleB.join(''));
  }
  push('equal', a.slice(a.length - suffix).join(''));
  return segments;
}

/**
 * Call the plugin's authenticated Host route through the same carrier the
 * DSH client uses: the desktop transport hook when present, otherwise fetch.
 * The route uses the current Session's provider/model; no API key lives here.
 */
async function requestContextCorrection(payload, signal) {
  const transport = typeof globalThis !== 'undefined' ? globalThis.__DSH_TRANSPORT__ : undefined;
  const doFetch = transport && typeof transport.fetch === 'function'
    ? transport.fetch
    : (input, init) => globalThis.fetch(input, init);
  const response = await doFetch('api/continuous-voice/correct', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload),
    signal,
  });
  let data = null;
  try { data = await response.json(); } catch {}
  if (data && data.ok === true && typeof data.corrected === 'string') return { ok: true, corrected: data.corrected };
  if (data && typeof data === 'object') {
    return {
      ok: false,
      code: typeof data.code === 'string' ? data.code : 'provider-error',
      message: typeof data.error === 'string' ? data.error : '',
    };
  }
  throw new Error('HTTP ' + response.status);
}

function polishFailureText(failure, t) {
  switch (failure.code) {
    case 'session-unavailable': return t('polishErrSession');
    case 'model-unavailable': return t('polishErrModel');
    case 'text-too-long':
    case 'suggestion-too-long':
    case 'body-too-large': return t('polishErrTooLong');
    case 'empty-suggestion': return t('polishErrEmpty');
    case 'timeout': return t('polishErrTimeout');
    default: return t('polishErrProvider', { message: failure.message || failure.code || 'unknown' });
  }
}

function makeVoiceControl(ctx, liveCaptures) {
  function navigation() {
    try { return ctx.get('pluginNavigation') || null; } catch { return null; }
  }

  return function VoiceControl(props) {
    const { t, sessionId, inputActions, locked, onActiveChange, useInput } = props;
    const inputPhase = useInput((state) => state.phase);
    const draftText = useInput((state) => state.draft);
    const composerBusy = inputPhase !== 'plain';
    const [view, setView] = useState({ phase: 'idle' });
    const [elapsedMs, setElapsedMs] = useState(0);
    const [lastTake, setLastTake] = useState(null);
    const lastTakeRef = useRef(lastTake);
    lastTakeRef.current = lastTake;
    const [autoPolish, setAutoPolish] = useState(() => selectedAutoPolish());
    const opRef = useRef(null);
    const genRef = useRef(0);
    const pendingRef = useRef(null);
    const polishGenRef = useRef(0);
    const polishAbortRef = useRef(null);
    const submissionEpochRef = useRef(0);
    // Whether the current interaction started from the keyboard. Mouse clicks
    // rely on onMouseDown preventDefault and leave the composer editor focused.
    const keyboardFlowRef = useRef(false);
    const triggerRef = useRef(null);
    const rowRef = useRef(null);
    const stopRef = useRef(null);
    const insertRef = useRef(null);
    const settingsRef = useRef(null);
    const retryRef = useRef(null);
    const replaceRef = useRef(null);
    const polishRetryRef = useRef(null);
    const lastTakeSeqRef = useRef(0);
    const autoTriedRef = useRef(0);
    const viewRef = useRef(view);
    viewRef.current = view;
    const hotkeyRef = useRef({ active: false, code: '' });

    const expanded = view.phase !== 'idle';

    useLayoutEffect(() => {
      onActiveChange(expanded);
      return () => onActiveChange(false);
    }, [expanded, onActiveChange]);

    // Remember that the draft entered a non-editable phase (typically submit).
    // A transcript that belongs to the pre-submit draft must not be silently
    // spliced into whatever draft exists after it.
    useLayoutEffect(() => {
      if (inputPhase !== 'plain') submissionEpochRef.current += 1;
    }, [inputPhase]);

    // Keyboard activation: Ctrl+D toggles a take; holding Alt (long press)
    // records while held. Right Ctrl / Space / Off can be chosen as the hold
    // key in settings. All shortcuts are window-scoped: after switching to
    // another program the keyboard focus belongs to that program.
    useEffect(() => {
      const ALT_LONG_PRESS_MS = 280;
      let altTimer = null;
      const isTypingTarget = () => {
        const active = document.activeElement;
        const tag = active && active.tagName ? active.tagName : '';
        return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      };
      const canStart = () => (viewRef.current.phase === 'idle' || viewRef.current.phase === 'suggestion') && !locked && !composerBusy
        && !opRef.current && pendingRef.current === null;
      const clearAltTimer = () => {
        if (altTimer !== null) { clearTimeout(altTimer); altTimer = null; }
      };
      const release = (eventCode) => {
        const held = hotkeyRef.current;
        if (!held.active || (eventCode !== undefined && eventCode !== held.code)) return false;
        hotkeyRef.current = { active: false, code: '' };
        const phase = viewRef.current.phase;
        const op = opRef.current;
        if (phase === 'recording' && op) void finish(op);
        else if (phase === 'starting' || phase === 'requesting') cancel();
        return true;
      };
      const onKeyDown = (event) => {
        // Pressing any real key while Alt is waiting for its long press cancels
        // that pending press, so Alt+Tab / Alt+F4 / Alt+letter stay shortcuts.
        if (altTimer !== null && event.key !== 'Alt') {
          clearAltTimer();
        }
        if (event.defaultPrevented || event.repeat || event.isComposing) return;
        if (hotkeyRef.current.active) return;
        // Ctrl+D: toggle start/finish (or cancel a take still starting/preparing).
        if (event.code === 'KeyD' && event.ctrlKey && !event.altKey && !event.shiftKey && !event.metaKey) {
          if (isTypingTarget()) return;
          const phase = viewRef.current.phase;
          if (phase === 'idle' || phase === 'suggestion') {
            if (!canStart()) return;
            event.preventDefault();
            event.stopPropagation();
            begin();
          } else if (phase === 'recording') {
            const op = opRef.current;
            if (!op) return;
            event.preventDefault();
            event.stopPropagation();
            void finish(op);
          } else if (phase === 'starting' || phase === 'requesting') {
            event.preventDefault();
            event.stopPropagation();
            cancel();
          } else if (phase === 'polishing') {
            event.preventDefault();
            event.stopPropagation();
            cancelPolish();
          }
          return;
        }
        const binding = selectedPushToTalkKey();
        if (binding === 'off' || isTypingTarget()) return;
        if (binding === 'Alt') {
          if (event.key !== 'Alt' || event.ctrlKey || event.shiftKey || event.metaKey) return;
          if (altTimer !== null || !canStart()) return;
          // Consume the Alt press so it does not open a menu; a short tap does nothing.
          event.preventDefault();
          event.stopPropagation();
          const code = event.code;
          altTimer = setTimeout(() => {
            altTimer = null;
            if (!canStart()) return;
            hotkeyRef.current = { active: true, code };
            begin();
          }, ALT_LONG_PRESS_MS);
          return;
        }
        if (event.code !== binding) return;
        if (binding === 'ControlRight') {
          if (!event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
        } else if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) {
          return;
        }
        if (!canStart()) return;
        event.preventDefault();
        event.stopPropagation();
        hotkeyRef.current = { active: true, code: binding };
        begin();
      };
      const onKeyUp = (event) => {
        if (event.key === 'Alt' && altTimer !== null) {
          // Short Alt tap before the long-press threshold: never opened a take.
          clearAltTimer();
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        if (release(event.code)) {
          event.preventDefault();
          event.stopPropagation();
        }
      };
      const onBlur = () => {
        clearAltTimer();
        release(undefined);
      };
      window.addEventListener('keydown', onKeyDown, true);
      window.addEventListener('keyup', onKeyUp, true);
      window.addEventListener('blur', onBlur);
      return () => {
        window.removeEventListener('keydown', onKeyDown, true);
        window.removeEventListener('keyup', onKeyUp, true);
        window.removeEventListener('blur', onBlur);
        clearAltTimer();
        hotkeyRef.current = { active: false, code: '' };
      };
    }, [locked, composerBusy, sessionId, inputActions]);

    // Session switch or slot unmount: drop the take and discard late results.
    useEffect(() => {
      return () => {
        genRef.current += 1;
        const op = opRef.current;
        opRef.current = null;
        pendingRef.current = null;
        polishGenRef.current += 1;
        polishAbortRef.current?.abort();
        polishAbortRef.current = null;
        setLastTake(null);
        if (op) {
          if (op.timer) clearTimeout(op.timer);
          try { op.abort.abort(); } catch {}
          liveCaptures.delete(op.capture);
          void op.capture.dispose().catch(() => {});
        }
        setElapsedMs(0);
        setView({ phase: 'idle' });
      };
    }, [sessionId]);

    // Elapsed time is display only; capture itself never depends on timers.
    useEffect(() => {
      if (view.phase !== 'recording') return undefined;
      const tick = () => {
        const op = opRef.current;
        if (op && op.startedAt) setElapsedMs(Date.now() - op.startedAt);
      };
      tick();
      const timer = setInterval(tick, 500);
      return () => clearInterval(timer);
    }, [view.phase]);

    // A locked composer (for example, the message was submitted) cancels an
    // active take so a late transcript cannot land in the next draft.
    useEffect(() => {
      if (!locked) return;
      if (opRef.current) {
        invalidate();
        resetToIdle();
      } else if (view.phase === 'starting') {
        // The catalog lookup is still in flight: invalidate its continuation.
        genRef.current += 1;
        resetToIdle();
      }
    }, [locked]);

    // Enter/Send during a take or its transcription uses the composer's own
    // submit machine; `locked` does not change for an ordinary submission.
    // Watch the input phase instead. A live recording is stopped (its words
    // were not in the submitted draft); an in-flight transcript is retained
    // for an explicit Insert instead of being auto-inserted into a new draft.
    useEffect(() => {
      if (inputPhase === 'plain') return;
      const op = opRef.current;
      if (op) {
        if (op.phase === 'recording' || op.phase === 'requesting') {
          invalidate();
          pendingRef.current = null;
          setElapsedMs(0);
          setView({ phase: 'feedback', message: t('submittedStopped'), retry: false, settings: false });
        } else {
          op.detached = true;
        }
        return;
      }
      if (view.phase === 'starting') {
        genRef.current += 1;
        setElapsedMs(0);
        setView({ phase: 'feedback', message: t('submittedStopped'), retry: false, settings: false });
      } else if (view.phase === 'polishing' || view.phase === 'suggestion' || view.phase === 'polishError') {
        polishGenRef.current += 1;
        try { polishAbortRef.current?.abort(); } catch {}
        polishAbortRef.current = null;
        setLastTake(null);
        setView({ phase: 'idle' });
      }
    }, [inputPhase]);

    // Keyboard activation unmounts the button that had focus. Keep keyboard
    // users on the primary action of the new phase; mouse users stay in the
    // composer and never enter this branch.
    useLayoutEffect(() => {
      if (!keyboardFlowRef.current) return;
      const active = document.activeElement;
      const lost = active === null || active === document.body || active === document.documentElement || active === rowRef.current;
      if (!lost) return;
      let target = null;
      if (view.phase === 'idle') target = triggerRef.current;
      else if (view.phase === 'recording') target = stopRef.current;
      else if (view.phase === 'conflict') target = insertRef.current;
      else if (view.phase === 'feedback') target = retryRef.current || settingsRef.current || rowRef.current;
      else if (view.phase === 'suggestion') target = replaceRef.current || rowRef.current;
      else if (view.phase === 'polishError') target = polishRetryRef.current || rowRef.current;
      else target = rowRef.current;
      try { target?.focus({ preventScroll: true }); } catch {}
    }, [view.phase]);

    function invalidate() {
      genRef.current += 1;
      const op = opRef.current;
      opRef.current = null;
      if (op) {
        if (op.timer) clearTimeout(op.timer);
        try { op.abort.abort(); } catch {}
        liveCaptures.delete(op.capture);
        void op.capture.dispose().catch(() => {});
      }
      return op;
    }

    function resetToIdle() {
      pendingRef.current = null;
      setElapsedMs(0);
      setView({ phase: 'idle' });
    }

    function cancel() {
      invalidate();
      resetToIdle();
    }

    function rememberTake(raw, start, beforeRev) {
      const after = inputActions.captureInsertion();
      const end = after.end >= start ? after.end : start + raw.length;
      // Continuing to dictate while a tidy preview is still open (or after a
      // cancelled/error tidy) should optimize the whole spoken span. Merge
      // only when the new text was inserted contiguously into the untouched
      // range owned by the previous take; otherwise the new take stands alone.
      const previous = lastTakeRef.current;
      let nextRaw = raw;
      let nextRange = { start, end, draftRev: after.draftRev };
      if (previous !== null && beforeRev === previous.range.draftRev) {
        if (start === previous.range.end) {
          nextRaw = previous.raw + raw;
          nextRange = { start: previous.range.start, end, draftRev: after.draftRev };
        } else if (start === previous.range.start) {
          nextRaw = raw + previous.raw;
          nextRange = { start: previous.range.start, end: Math.max(end, previous.range.end + raw.length), draftRev: after.draftRev };
        }
      }
      lastTakeSeqRef.current += 1;
      setLastTake({ id: lastTakeSeqRef.current, raw: nextRaw, range: nextRange });
    }

    function insertAtCaret(text) {
      // Follow the live editor selection. Never reuse the selection captured
      // when recording started: a screenshot pasted mid-take advances the
      // draft revision, and dictation must still land after it.
      const span = inputActions.captureInsertion();
      const inserted = inputActions.insertText(text, { start: span.end, end: span.end, draftRev: span.draftRev });
      if (inserted) {
        rememberTake(text, span.end, span.draftRev);
        resetToIdle();
        return;
      }
      pendingRef.current = text;
      setView({ phase: 'conflict', message: t('conflict') });
    }

    function insertPending() {
      const text = pendingRef.current;
      if (text === null) return;
      const span = inputActions.captureInsertion();
      const inserted = inputActions.insertText(text, { start: span.end, end: span.end, draftRev: span.draftRev });
      if (inserted) {
        pendingRef.current = null;
        rememberTake(text, span.end, span.draftRev);
        resetToIdle();
      }
    }

    function cancelPolish() {
      polishGenRef.current += 1;
      try { polishAbortRef.current?.abort(); } catch {}
      polishAbortRef.current = null;
      setView({ phase: 'idle' });
    }

    function dismissPolishSuggestion() {
      polishGenRef.current += 1;
      try { polishAbortRef.current?.abort(); } catch {}
      polishAbortRef.current = null;
      setLastTake(null);
      resetToIdle();
    }

    function startPolish() {
      const take = lastTake;
      if (!take || view.phase === 'polishing') return;
      const gen = ++polishGenRef.current;
      try { polishAbortRef.current?.abort(); } catch {}
      const controller = new AbortController();
      polishAbortRef.current = controller;
      setView({ phase: 'polishing' });
      void (async () => {
        try {
          const result = await requestContextCorrection({ sessionId, raw: take.raw, draft: draftText }, controller.signal);
          if (gen !== polishGenRef.current) return;
          polishAbortRef.current = null;
          if (!result.ok) {
            setView({ phase: 'polishError', message: polishFailureText(result, t) });
            return;
          }
          const corrected = result.corrected.trim();
          if (corrected === take.raw.trim()) {
            // Nothing needed changing. There is no decision to show: silently
            // accept the unchanged raw text and return to the normal composer.
            setLastTake(null);
            resetToIdle();
            return;
          }
          setView({ phase: 'suggestion', corrected });
        } catch (error) {
          if (gen !== polishGenRef.current) return;
          polishAbortRef.current = null;
          if (controller.signal.aborted) return;
          setView({ phase: 'polishError', message: t('polishFailed', { message: errorMessage(error) }) });
        }
      })();
    }

    function applyPolish() {
      const take = lastTake;
      if (!take || view.phase !== 'suggestion') return;
      const current = inputActions.captureInsertion();
      if (current.draftRev !== take.range.draftRev) {
        setView({ phase: 'polishError', message: t('polishStale') });
        return;
      }
      if (!inputActions.insertText(view.corrected, take.range)) {
        setView({ phase: 'polishError', message: t('polishApplyFailed') });
        return;
      }
      polishGenRef.current += 1;
      polishAbortRef.current = null;
      setLastTake(null);
      resetToIdle();
    }

    // The switch lives on the plugin settings page. Subscribe so a composer
    // still mounted behind that page picks up the change immediately. Turning
    // it on applies to future takes (or one currently being recorded), not an
    // old unconfirmed transcript already sitting in the draft.
    useEffect(() => subscribeAutoPolish((next) => {
      if (next) autoTriedRef.current = lastTakeSeqRef.current;
      setAutoPolish(next);
    }), []);

    // Auto-tidy once per inserted take, after the raw text is already in the
    // draft. The model's suggestion is still only a preview; Replace remains
    // an explicit user choice. Errors keep their retry UI and never loop.
    useEffect(() => {
      if (!autoPolish || view.phase !== 'idle' || lastTake === null || locked || composerBusy) return;
      if (lastTake.range.draftRev !== inputActions.captureInsertion().draftRev) return;
      if (autoTriedRef.current === lastTake.id) return;
      autoTriedRef.current = lastTake.id;
      startPolish();
    }, [autoPolish, view.phase, lastTake, draftText, locked, composerBusy, inputActions]);

    // In the suggestion phase Enter confirms and Escape dismisses the preview
    // without a modifier. IME composition keeps priority; a composition-closing
    // Enter only commits the candidate and does not choose here.
    useEffect(() => {
      if (view.phase !== 'suggestion') return undefined;
      const onChoiceKey = (event) => {
        if (event.defaultPrevented || event.repeat || event.isComposing || event.keyCode === 229) return;
        if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
        const confirm = event.code === 'Enter' || event.code === 'NumpadEnter';
        const cancel = event.code === 'Escape';
        if (!confirm && !cancel) return;
        const active = document.activeElement;
        const tag = active && active.tagName ? active.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (cancel) {
          event.preventDefault();
          event.stopPropagation();
          keyboardFlowRef.current = true;
          dismissPolishSuggestion();
          return;
        }
        // An Enter aimed at accepting a stale preview closes the preview and
        // keeps the edited draft instead of unexpectedly sending the message.
        if (lastTake === null || lastTake.range.draftRev !== inputActions.captureInsertion().draftRev) {
          event.preventDefault();
          event.stopPropagation();
          keyboardFlowRef.current = true;
          dismissPolishSuggestion();
          return;
        }
        if (view.corrected.trim() === lastTake.raw.trim()) {
          // Nothing needed changing: Enter accepts the suggestion and closes it;
          // the raw draft is already the final text.
          event.preventDefault();
          event.stopPropagation();
          keyboardFlowRef.current = true;
          dismissPolishSuggestion();
          return;
        }
        if (locked || composerBusy) return;
        event.preventDefault();
        event.stopPropagation();
        keyboardFlowRef.current = true;
        applyPolish();
      };
      window.addEventListener('keydown', onChoiceKey, true);
      return () => window.removeEventListener('keydown', onChoiceKey, true);
    }, [view, lastTake, locked, composerBusy, inputActions]);

    // Error feedback that still needs explaining: Enter retries when offered,
    // Escape closes it. IME composition is left alone as in the preview.
    useEffect(() => {
      if (view.phase !== 'feedback') return undefined;
      const onFeedbackKey = (event) => {
        if (event.defaultPrevented || event.repeat || event.isComposing || event.keyCode === 229) return;
        if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey) return;
        const confirm = event.code === 'Enter' || event.code === 'NumpadEnter';
        const cancel = event.code === 'Escape';
        if (!confirm && !cancel) return;
        const active = document.activeElement;
        const tag = active && active.tagName ? active.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        if (cancel) {
          event.preventDefault();
          event.stopPropagation();
          keyboardFlowRef.current = true;
          resetToIdle();
          return;
        }
        if (!view.retry || locked || composerBusy) return;
        event.preventDefault();
        event.stopPropagation();
        keyboardFlowRef.current = true;
        begin();
      };
      window.addEventListener('keydown', onFeedbackKey, true);
      return () => window.removeEventListener('keydown', onFeedbackKey, true);
    }, [view, locked, composerBusy]);

    async function finish(op) {
      if (!op || opRef.current !== op || op.phase !== 'recording') return;
      op.phase = 'stopping';
      if (op.timer) { clearTimeout(op.timer); op.timer = null; }
      setView({ phase: 'transcribing' });
      let wav;
      try {
        wav = await op.capture.stop(op.maxDurationSeconds, op.maxAudioBytes);
      } catch (error) {
        liveCaptures.delete(op.capture);
        if (opRef.current !== op) return;
        opRef.current = null;
        if (error instanceof VoiceFailure && error.kind === 'cancelled') return;
        if (error instanceof VoiceFailure && error.kind === 'empty') {
          // A too-short/silent take is not an error worth a dialog: quietly
          // restore the normal composer just as if the take was cancelled.
          resetToIdle();
          return;
        }
        setView({ phase: 'feedback', message: captureErrorText(error, t), retry: true, settings: true });
        return;
      }
      liveCaptures.delete(op.capture);
      if (opRef.current !== op) return;
      let encoded;
      try { encoded = audioBase64(wav); } catch (error) {
        if (opRef.current !== op) return;
        opRef.current = null;
        setView({ phase: 'feedback', message: t('recordFailed'), retry: true, settings: true });
        return;
      }
      try {
        const result = await ctx.remote.speech.transcribe({
          audioBase64: encoded, providerId: op.providerId, language: op.language,
        }, op.abort.signal);
        if (opRef.current !== op) return;
        opRef.current = null;
        if (!result || result.ok !== true) {
          setView({ phase: 'feedback', message: transcriptionErrorText(result && result.error, t), settings: true, retry: true });
          return;
        }
        const text = result.value && result.value.text;
        if (typeof text !== 'string' || text.trim() === '') { resetToIdle(); return; }
        if (op.detached || submissionEpochRef.current !== op.submissionEpoch) {
          // The composer submitted while this result was in flight. Keep the
          // words for an explicit choice instead of dropping them into the
          // post-send draft. Insert still targets the live caret.
          pendingRef.current = text;
          setView({ phase: 'conflict', message: t('submittedConflict') });
          return;
        }
        insertAtCaret(text);
      } catch (error) {
        if (opRef.current !== op) return;
        opRef.current = null;
        if (op.abort.signal.aborted) return;
        setView({ phase: 'feedback', message: transcriptionErrorText(error, t), settings: true, retry: true });
      }
    }

    function begin() {
      if (locked || composerBusy || opRef.current || pendingRef.current !== null) return;
      // Starting a new take leaves any open tidy preview behind (the raw draft
      // stays untouched). Abort late tidy work so it cannot replace the view.
      polishGenRef.current += 1;
      try { polishAbortRef.current?.abort(); } catch {}
      polishAbortRef.current = null;
      const token = ++genRef.current;
      setElapsedMs(0);
      setView({ phase: 'starting' });
      void (async () => {
        let catalog;
        try {
          const result = await ctx.remote.speech.catalog();
          if (token !== genRef.current) return;
          if (!result || result.ok !== true) {
            setView({ phase: 'feedback', message: t('catalogFailed'), settings: false, retry: true });
            return;
          }
          catalog = result.value;
        } catch (error) {
          if (token !== genRef.current) return;
          setView({ phase: 'feedback', message: t('catalogFailed'), settings: false, retry: true });
          return;
        }
        const provider = catalog && catalog.providers
          ? catalog.providers.find(item => item.id === catalog.selection.providerId) : undefined;
        if (!isRecordable(provider)) {
          setView({ phase: 'feedback', message: readinessMessage(provider, t), settings: true, retry: false });
          return;
        }
        if (token !== genRef.current) return;
        const maxDurationSeconds = Number(catalog.maxDurationSeconds) > 0 ? Number(catalog.maxDurationSeconds) : 120;
        const maxAudioBytes = Number(catalog.maxAudioBytes) > 44 ? Number(catalog.maxAudioBytes) : 4 * 1024 * 1024;
        const capture = new VoiceRecording(selectedDeviceId());
        liveCaptures.add(capture);
        const op = {
          capture, token, abort: new AbortController(), providerId: catalog.selection.providerId,
          language: catalog.selection.language, maxDurationSeconds, maxAudioBytes,
          timer: null, startedAt: 0, phase: 'requesting',
          submissionEpoch: submissionEpochRef.current, detached: false,
        };
        opRef.current = op;
        try {
          await capture.start((error) => {
            if (opRef.current !== op || op.token !== genRef.current) return;
            opRef.current = null;
            liveCaptures.delete(capture);
            if (op.timer) clearTimeout(op.timer);
            setView({ phase: 'feedback', message: captureErrorText(error, t), retry: true, settings: true });
          });
        } catch (error) {
          liveCaptures.delete(capture);
          if (opRef.current === op && op.token === genRef.current) {
            opRef.current = null;
            if (!(error instanceof VoiceFailure && error.kind === 'cancelled')) {
              setView({ phase: 'feedback', message: captureErrorText(error, t), retry: true, settings: true });
            }
          } else {
            void capture.dispose().catch(() => {});
          }
          return;
        }
        if (opRef.current !== op || op.token !== genRef.current) {
          liveCaptures.delete(capture);
          void capture.dispose().catch(() => {});
          return;
        }
        op.phase = 'recording';
        op.startedAt = Date.now();
        setElapsedMs(0);
        setView({ phase: 'recording' });
        // Stop a little before the backend limit so the last slice is not lost
        // to scheduling jitter; `stop()` also truncates to the exact limits.
        op.timer = setTimeout(() => { if (opRef.current === op) void finish(op); }, Math.max(1000, Math.round(maxDurationSeconds * 1000)));
      })();
    }

    const canOpenSettings = Boolean(navigation() && typeof navigation().openBundle === 'function');
    function openSettings() {
      const nav = navigation();
      if (!nav || typeof nav.openBundle !== 'function') return;
      resetToIdle();
      try { nav.openBundle(OWN_BUNDLE); } catch {}
    }

    const pttKey = selectedPushToTalkKey();
    const keyLabel = t(pttKey === 'Alt' ? 'pttKeyAlt' : pttKey === 'Space' ? 'pttKeySpace' : 'pttKeyRightCtrl');
    const idleLabel = pttKey === 'off'
      ? t('micLabel')
      : t('pttHint', { key: keyLabel });
    const tipKeys = pttKey === 'off' ? t('micTipToggle') : t('micTipKeys', { key: keyLabel });
    const micAnchor = (key) => h('span', { key, className: 'cvi-mic-anchor' },
      h('button', {
        key: 'mic', ref: triggerRef, type: 'button', className: 'cvi-trigger', 'aria-label': idleLabel,
        disabled: locked || composerBusy, onMouseDown: keepFocus,
        onClick: (event) => { keyboardFlowRef.current = event.detail === 0; begin(); },
      }, h(MicGlyph)),
      h('span', { key: 'mic-tip', className: 'cvi-tip', 'aria-hidden': true },
        h('span', { className: 'cvi-tip-title' }, t('micTipTitle')),
        h('span', { className: 'cvi-tip-keys' }, tipKeys)));

    if (!expanded) {
      const canPolish = lastTake !== null && lastTake.range.draftRev === inputActions.captureInsertion().draftRev;
      return h(React.Fragment, null,
        h('style', { key: 'cvi-style' }, CSS),
        h('span', { className: 'cvi-idle' },
          canPolish ? h('button', {
            key: 'polish', type: 'button', className: 'cvi-action cvi-polish', title: t('polishAction'),
            disabled: locked || composerBusy, onMouseDown: keepFocus,
            onClick: (event) => { keyboardFlowRef.current = event.detail === 0; startPolish(); },
          }, h(PolishGlyph), h('span', null, t('polishAction'))) : null,
          micAnchor('mic-anchor')));
    }

    const phase = view.phase;
    const children = [h('style', { key: 'cvi-style' }, CSS)];
    const secondary = (key, label, run) => h('button', {
      key, type: 'button', className: 'cvi-action cvi-cancel', onMouseDown: keepFocus,
      onClick: (event) => { keyboardFlowRef.current = event.detail === 0; run(); },
    }, label);

    if (phase === 'starting' || phase === 'transcribing') {
      children.push(h('div', { key: 'status', className: 'cvi-status', role: 'status', 'aria-live': 'polite' },
        h('span', { className: 'cvi-spinner', 'aria-hidden': true }),
        h('span', { className: 'cvi-text' }, t(phase === 'starting' ? 'preparing' : 'transcribing'))));
      children.push(secondary('cancel', t('cancel'), cancel));
    } else if (phase === 'recording') {
      children.push(h('div', { key: 'status', className: 'cvi-status', title: t('recordingWithTime', { time: formatElapsed(elapsedMs) }) },
        h('span', { className: 'cvi-live', 'aria-hidden': true }),
        h(LevelMeter, { key: 'wave', capture: opRef.current ? opRef.current.capture : null }),
        h('span', { className: 'cvi-text', 'aria-hidden': true }, t('recordingWithTime', { time: formatElapsed(elapsedMs) })),
        h('span', { className: 'cvi-sr-only', role: 'status', 'aria-live': 'polite' }, t('recordingAnnouncement'))));
      children.push(secondary('cancel', t('cancel'), cancel));
      children.push(h('button', {
        key: 'stop', ref: stopRef, type: 'button', className: 'cvi-done', 'aria-label': t('stop'), title: t('stop'),
        onMouseDown: keepFocus,
        onClick: (event) => {
          keyboardFlowRef.current = event.detail === 0;
          const op = opRef.current;
          if (op) void finish(op);
        },
      }, h(StopGlyph), h('span', null, t('done'))));
    } else if (phase === 'conflict') {
      children.push(h('div', { key: 'status', className: 'cvi-status', role: 'status', 'aria-live': 'polite' },
        h('span', { className: 'cvi-text cvi-text-wrap' }, view.message)));
      children.push(h('button', {
        key: 'insert', ref: insertRef, type: 'button', className: 'cvi-action', disabled: composerBusy,
        onMouseDown: keepFocus,
        onClick: (event) => { keyboardFlowRef.current = event.detail === 0; insertPending(); },
      }, t('insert')));
      children.push(secondary('dismiss', t('dismiss'), resetToIdle));
    } else if (phase === 'feedback') {
      children.push(h('div', { key: 'status', className: 'cvi-status', role: 'alert', 'aria-live': 'assertive' },
        h('span', { className: 'cvi-text cvi-text-wrap' }, view.message)));
      if (view.settings && canOpenSettings) {
        children.push(h('button', {
          key: 'settings', ref: settingsRef, type: 'button', className: 'cvi-action', onMouseDown: keepFocus,
          onClick: (event) => { keyboardFlowRef.current = event.detail === 0; openSettings(); },
        }, t('openSettings')));
      }
      if (view.retry) {
        children.push(h('button', {
          key: 'retry', ref: retryRef, type: 'button', className: 'cvi-action',
          disabled: locked || composerBusy, onMouseDown: keepFocus,
          onClick: (event) => { keyboardFlowRef.current = event.detail === 0; begin(); },
        }, t('retry')));
      }
      children.push(secondary('dismiss', t('dismiss'), resetToIdle));
      children.push(h('span', { key: 'choice-hint', className: 'cvi-key-hint' }, view.retry ? t('feedbackKeyHint') : t('feedbackKeyHintCloseOnly')));
    } else if (phase === 'polishing') {
      children.push(h('div', { key: 'status', className: 'cvi-status', role: 'status', 'aria-live': 'polite' },
        h('span', { className: 'cvi-spinner', 'aria-hidden': true }),
        h('span', { className: 'cvi-text' }, t('polishing'))));
      children.push(secondary('cancel', t('cancel'), cancelPolish));
    } else if (phase === 'suggestion') {
      const stale = lastTake !== null && lastTake.range.draftRev !== inputActions.captureInsertion().draftRev;
      const same = lastTake !== null && view.corrected.trim() === lastTake.raw.trim();
      let suggestionBody;
      if (same) {
        suggestionBody = t('polishSame');
      } else {
        const segments = diffTranscripts(lastTake ? lastTake.raw : '', view.corrected);
        suggestionBody = [
          h('span', { key: 'prefix' }, t('polishSuggestionPrefix')),
          ...segments.map((segment, index) => {
            if (segment.type === 'delete') return h('del', { key: index, className: 'cvi-diff-del' }, segment.text);
            if (segment.type === 'insert') return h('ins', { key: index, className: 'cvi-diff-ins' }, segment.text);
            return h('span', { key: index }, segment.text);
          }),
          stale ? h('span', { key: 'stale', className: 'cvi-diff-stale' }, '（' + t('polishStale') + '）') : null,
        ];
      }
      children.push(h('div', { key: 'status', className: 'cvi-status', role: 'status', 'aria-live': 'polite', title: t('polishDiffLegend') },
        h('span', { className: 'cvi-text cvi-text-wrap' }, suggestionBody)));
      const canReplace = !same && !stale;
      if (canReplace) {
        children.push(h('button', {
          key: 'replace', ref: replaceRef, type: 'button', className: 'cvi-action cvi-action-primary', disabled: composerBusy,
          onMouseDown: keepFocus,
          onClick: (event) => { keyboardFlowRef.current = event.detail === 0; applyPolish(); },
        }, t('polishReplace')));
      }
      children.push(h('button', {
        key: 'keep', type: 'button', className: 'cvi-action', onMouseDown: keepFocus,
        onClick: (event) => { keyboardFlowRef.current = event.detail === 0; dismissPolishSuggestion(); },
      }, t('polishKeep')));
      children.push(h('span', { key: 'choice-hint', className: 'cvi-key-hint' }, stale ? t('polishKeyHintKeepOnly') : t('polishKeyHint')));
      children.push(micAnchor('mic-anchor'));
    } else if (phase === 'polishError') {
      children.push(h('div', { key: 'status', className: 'cvi-status', role: 'alert', 'aria-live': 'assertive' },
        h('span', { className: 'cvi-text cvi-text-wrap' }, view.message)));
      children.push(h('button', {
        key: 'polish-retry', ref: polishRetryRef, type: 'button', className: 'cvi-action',
        disabled: locked || composerBusy || lastTake === null, onMouseDown: keepFocus,
        onClick: (event) => { keyboardFlowRef.current = event.detail === 0; startPolish(); },
      }, t('polishRetry')));
      children.push(secondary('dismiss', t('dismiss'), () => {
        polishGenRef.current += 1;
        setView({ phase: 'idle' });
      }));
    }

    return h('div', { className: 'cvi-row', ref: rowRef, tabIndex: -1 }, children);
  };
}

// ---------------------------------------------------------------------------
// Recognition settings on this bundle's Plugins detail page
// ---------------------------------------------------------------------------

function preparationStatusText(provider, t) {
  const preparation = provider && provider.preparation ? provider.preparation : {};
  switch (preparation.phase) {
    case 'ready':
    case 'standby':
      return t('sReady');
    case 'waking':
      return t('sWaking');
    case 'unavailable':
      return t('sUnavailable');
    case 'unprepared':
      return t('sUnprepared');
    case 'checking':
      return t('sChecking');
    case 'loading':
      return t('sLoadingModel');
    case 'downloading': {
      const done = Number(preparation.completedBytes);
      const total = Number(preparation.totalBytes);
      if (Number.isFinite(done) && Number.isFinite(total) && total > 0) {
        return t('sDownloadingPct', { percent: Math.max(0, Math.min(100, Math.floor(done / total * 100))) });
      }
      return t('sDownloading');
    }
    case 'cancelling':
      return t('sCancelling');
    case 'cancelled':
      return t('sCancelled');
    case 'failed':
      return t('sFailed', { message: preparation.message || '' });
    default:
      return t('sUnprepared');
  }
}

function makeVoiceSettings(ctx) {
  function signInService() {
    try { return ctx.get('accountSignIn') || null; } catch { return null; }
  }

  return function VoiceSettings(props) {
    const { t } = props;
    const [catalog, setCatalog] = useState(null);
    const [loadError, setLoadError] = useState(null);
    const [actionError, setActionError] = useState(null);
    const [pending, setPending] = useState(false);
    const [refreshTick, setRefreshTick] = useState(0);
    const [microphone, setMicrophone] = useState(() => selectedDeviceId());
    const [microphones, setMicrophones] = useState([]);
    const [pushToTalk, setPushToTalk] = useState(() => selectedPushToTalkKey());
    const [autoPolish, setAutoPolish] = useState(() => selectedAutoPolish());

    useEffect(() => {
      let cancelled = false;
      let timer = null;
      const tick = async () => {
        try {
          const result = await ctx.remote.speech.catalog();
          if (cancelled) return;
          if (result && result.ok === true) {
            setCatalog(result.value);
            setLoadError(null);
          } else {
            setLoadError(t('catalogFailed'));
          }
        } catch (error) {
          if (!cancelled) setLoadError(t('catalogFailed'));
        }
        if (!cancelled) timer = setTimeout(tick, 1500);
      };
      void tick();
      return () => { cancelled = true; if (timer) clearTimeout(timer); };
    }, [refreshTick]);

    useEffect(() => {
      let cancelled = false;
      const media = typeof navigator !== 'undefined' ? navigator.mediaDevices : undefined;
      if (!media || typeof media.enumerateDevices !== 'function') return undefined;
      const load = async () => {
        try {
          const all = await media.enumerateDevices();
          if (cancelled) return;
          setMicrophones(all
            .filter((device) => device.kind === 'audioinput')
            .map((device, index) => ({
              id: device.deviceId,
              label: device.label || t('sMicN', { number: index + 1 }),
            })));
        } catch {
          // Enumeration can be unavailable without media permissions; the
          // system default option remains usable.
        }
      };
      void load();
      if (typeof media.addEventListener === 'function') media.addEventListener('devicechange', load);
      return () => {
        cancelled = true;
        if (typeof media.removeEventListener === 'function') media.removeEventListener('devicechange', load);
      };
    }, []);

    async function runAction(action) {
      if (pending) return;
      setPending(true);
      setActionError(null);
      try {
        const result = await action();
        if (result && result.ok === false) setActionError(t('sActionFailed', { message: errorMessage(result.error) }));
      } catch (error) {
        setActionError(t('sActionFailed', { message: errorMessage(error) }));
      } finally {
        setPending(false);
        setRefreshTick((value) => value + 1);
      }
    }

    const selection = catalog && catalog.selection;
    const providers = catalog && Array.isArray(catalog.providers) ? catalog.providers : [];
    const current = selection ? providers.find((provider) => provider.id === selection.providerId) : undefined;
    const languages = [];
    for (const provider of providers) {
      for (const code of provider.languages || []) if (!languages.includes(code)) languages.push(code);
    }
    if (selection && !languages.includes(selection.language)) languages.unshift(selection.language);

    const children = [
      h('style', { key: 'cvi-settings-style' }, CSS),
      h('h4', { key: 'title', className: 'cvi-settings-title' }, t('sTitle')),
      h('p', { key: 'intro', className: 'cvi-settings-intro' }, t('sIntro')),
    ];

    if (!catalog) {
      children.push(h('div', { key: 'loading', className: 'cvi-settings-status' }, loadError || t('sLoading')));
    } else {
      const microphoneMissing = microphone !== '' && !microphones.some((device) => device.id === microphone);
      children.push(h('div', { key: 'fields', style: { display: 'grid', gap: '10px' } },
        h('label', { key: 'microphone', className: 'cvi-settings-field' },
          h('span', null, t('sMicrophone')),
          h('select', {
            value: microphone,
            onChange: (event) => {
              const next = event.target.value;
              setMicrophone(next);
              rememberDeviceId(next);
            },
          },
            h('option', { value: '' }, t('sDefaultMicrophone')),
            microphones.map((device) => h('option', { key: device.id, value: device.id }, device.label)),
            microphoneMissing ? h('option', { key: 'missing', value: microphone }, t('sMicUnavailable')) : null)),
        h('label', { key: 'provider', className: 'cvi-settings-field' },
          h('span', null, t('sProvider')),
          h('select', {
            value: selection.mode === 'auto' ? 'auto' : selection.providerId,
            disabled: pending,
            onChange: (event) => {
              const providerId = event.target.value;
              void runAction(() => ctx.remote.speech.configure({ providerId }));
            },
          },
            h('option', { value: 'auto' }, t('sAuto')),
            providers.map((provider) => h('option', { key: provider.id, value: provider.id },
              provider.name + ' · ' + (provider.location === 'cloud' ? t('sCloud') : t('sLocal')))))),
        languages.length > 0 ? h('label', { key: 'language', className: 'cvi-settings-field' },
          h('span', null, t('sLanguage')),
          h('select', {
            value: selection.language,
            disabled: pending,
            onChange: (event) => {
              const language = event.target.value;
              void runAction(() => ctx.remote.speech.configure({ language }));
            },
          }, languages.map((code) => h('option', { key: code, value: code }, code === 'auto' ? t('sLangAuto') : code)))) : null,
        h('label', { key: 'push-to-talk', className: 'cvi-settings-field' },
          h('span', null, t('sPushToTalk')),
          h('select', {
            value: pushToTalk,
            onChange: (event) => {
              const next = event.target.value;
              setPushToTalk(next);
              rememberPushToTalkKey(next);
            },
          },
            h('option', { value: 'Alt' }, t('sPushAlt')),
            h('option', { value: 'ControlRight' }, t('sPushRightCtrl')),
            h('option', { value: 'Space' }, t('sPushSpace')),
            h('option', { value: 'off' }, t('sPushOff'))))));
      children.push(h('div', { key: 'auto-polish', className: 'cvi-settings-field' },
        h('span', null, t('autoPolishLabel')),
        h('button', {
          type: 'button', className: 'cvi-settings-switch', role: 'switch',
          'aria-checked': autoPolish, 'aria-label': t('autoPolishLabel'), title: t('autoPolishHint'),
          onClick: () => {
            const next = !autoPolish;
            setAutoPolish(next);
            rememberAutoPolish(next);
          },
        },
          h('span', { className: 'cvi-switch', 'aria-hidden': true }),
          h('span', { className: 'cvi-settings-switch-text' }, autoPolish ? t('autoPolishOn') : t('autoPolishOff')))));
      children.push(h('p', { key: 'microphone-note', className: 'cvi-settings-foot' }, t('sMicrophoneNote')));
      children.push(h('p', { key: 'push-to-talk-note', className: 'cvi-settings-foot' }, t('sPushNote')));
      children.push(h('p', { key: 'auto-polish-note', className: 'cvi-settings-foot' }, t('autoPolishHint')));
      children.push(h('div', { key: 'status', className: 'cvi-settings-status' },
        current ? h('strong', null, current.name) : null,
        h('span', null, preparationStatusText(current, t))));
      const actions = [];
      const phase = current && current.preparation ? current.preparation.phase : undefined;
      if (current && (phase === 'unprepared' || phase === 'cancelled' || phase === 'failed')) {
        actions.push(h('button', {
          key: 'prepare', type: 'button', className: 'cvi-action', disabled: pending,
          onClick: () => { void runAction(() => ctx.remote.speech.prepare(current.id)); },
        }, t(phase === 'failed' ? 'sRetryPrepare' : 'sPrepare')));
      } else if (current && phase === 'unavailable' && current.location === 'cloud') {
        const account = signInService();
        if (account && typeof account.open === 'function') {
          actions.push(h('button', {
            key: 'signin', type: 'button', className: 'cvi-action', disabled: pending,
            onClick: () => {
              setActionError(null);
              try { account.open(); } catch (error) { setActionError(t('sActionFailed', { message: errorMessage(error) })); }
            },
          }, t('sSignIn')));
        }
      } else if (current && (phase === 'downloading' || phase === 'checking' || phase === 'loading')) {
        actions.push(h('button', {
          key: 'cancel-preparation', type: 'button', className: 'cvi-action', disabled: pending,
          onClick: () => { void runAction(() => ctx.remote.speech.cancelPreparation(current.id)); },
        }, t('sCancelPrepare')));
      }
      if (actions.length > 0) children.push(h('div', { key: 'actions', className: 'cvi-settings-actions' }, actions));
    }

    const shownError = actionError || loadError;
    if (shownError) children.push(h('p', { key: 'error', className: 'cvi-settings-error', role: 'alert' }, shownError));
    children.push(h('p', { key: 'foot', className: 'cvi-settings-foot' }, t('sFooter')));
    return h('section', { className: 'cvi-settings', 'aria-label': t('sTitle') }, children);
  };
}

// ---------------------------------------------------------------------------
// Client plugin entry
// ---------------------------------------------------------------------------

async function apply(ctx) {
  // Mount the same generated speech Remote contribution the official voice
  // UI mounts. It is included in client.js at build time.
  const disposeRemote = await ctx.remote.$mount(speechRemote);
  const liveCaptures = new Set();
  let ui = null;
  const cleanup = async () => {
    for (const capture of [...liveCaptures]) { try { await capture.dispose(); } catch {} }
    liveCaptures.clear();
    try { if (ui && typeof ui.dispose === 'function') await ui.dispose(); } catch {}
    try { await disposeRemote(); } catch {}
  };
  try {
    // The Remote contribution exists only after $mount. Cordis requires
    // `remote.speech` to be injected on the scope that reads that child
    // service (ctx.remote.speech directly on the outer context throws
    // "cannot get property remote.speech without inject").
    ui = ctx.inject(['remote.speech', 'slots', 'locale'], (scope) => {
      scope.effect(() => scope.locale.register(NS, { zh: ZH, en: EN }), 'continuous-voice: locales');
      const VoiceControl = makeVoiceControl(scope, liveCaptures);
      scope.slots.inject('conversation.input.activity', () => scope.slots.register({
        name: 'conversation.input.activity', locale: NS,
      }, VoiceControl));
      const VoiceSettings = makeVoiceSettings(scope);
      scope.slots.inject('plugins.bundle.config', () => scope.slots.register({
        name: 'plugins.bundle.config', key: OWN_BUNDLE, locale: NS,
      }, VoiceSettings));
    });
    await ui;
  } catch (error) {
    await cleanup();
    throw error;
  }
  return cleanup;
}

return { inject: ['remote', 'slots', 'locale'], apply };

  },
});
