<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\Validator;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

class ResourceController extends Controller
{
    private function resourceConfig(Request $request): array
    {
        $resource = (string) $request->route('resource');

        $config = config("api_resources.{$resource}");

        if (! is_array($config)) {
            throw new NotFoundHttpException();
        }

        return $config;
    }

    private function modelClass(array $config): string
    {
        $modelClass = $config['model'] ?? null;

        if (! is_string($modelClass) || ! is_subclass_of($modelClass, Model::class)) {
            throw new NotFoundHttpException();
        }

        return $modelClass;
    }

    public function index(Request $request)
    {
        $config = $this->resourceConfig($request);
        $modelClass = $this->modelClass($config);

        $query = $modelClass::query();

        $filters = Arr::wrap($config['filters'] ?? []);
        foreach ($filters as $field) {
            $value = $request->query($field);
            if ($value !== null && $value !== '') {
                $query->where($field, $value);
            }
        }

        $perPage = min(max((int) $request->query('per_page', 20), 1), 100);
        $items = $query->paginate($perPage);

        return response()->json(['data' => $items]);
    }

    public function store(Request $request)
    {
        $config = $this->resourceConfig($request);
        $modelClass = $this->modelClass($config);

        $rules = (array) ($config['create_rules'] ?? []);
        $validator = Validator::make($request->all(), $rules);
        $data = $validator->validate();

        $model = $modelClass::query()->create($data);

        return response()->json(['data' => $model], 201);
    }

    public function show(Request $request, string $id)
    {
        $config = $this->resourceConfig($request);
        $modelClass = $this->modelClass($config);

        $model = $modelClass::query()->findOrFail($id);

        return response()->json(['data' => $model]);
    }

    public function update(Request $request, string $id)
    {
        $config = $this->resourceConfig($request);
        $modelClass = $this->modelClass($config);

        $rules = (array) ($config['update_rules'] ?? []);
        $validator = Validator::make($request->all(), $rules);
        $data = $validator->validate();

        $model = $modelClass::query()->findOrFail($id);
        $model->fill($data);
        $model->save();

        return response()->json(['data' => $model]);
    }

    public function destroy(Request $request, string $id)
    {
        $config = $this->resourceConfig($request);
        $modelClass = $this->modelClass($config);

        $model = $modelClass::query()->findOrFail($id);
        $model->delete();

        return response()->noContent();
    }
}

