// Module worker keeps model inference off the UI thread. Loaded only after consent.
let generator;
self.onmessage = async ({data}) => {
  try {
    if (!generator) {
      const {pipeline,env} = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js');
      env.allowLocalModels = false;
      env.backends.onnx.wasm.numThreads = 1;
      generator = await pipeline('text-generation','onnx-community/Qwen2.5-0.5B-Instruct',{
        revision:'22942cb7d7ba4cc81bb4673549ca4d4614469b5e',dtype:'q8',device:'wasm',
        progress_callback:p=>{
          if(p.status==='progress' && p.file.endsWith('.onnx'))
            postMessage({progress:Math.floor(p.progress)});
        }
      });
    }
    const result = await generator(data,{max_new_tokens:220,do_sample:false,return_full_text:false});
    const output = result[0].generated_text;
    const answer = typeof output==='string'?output:output.at(-1).content;
    if(!answer?.trim()) throw Error();
    postMessage({answer});
  } catch {
    postMessage({error:true});
  }
};
