<?php

namespace App\Http\Requests\Api\V1;

use Illuminate\Foundation\Http\FormRequest;

class LoginRequest extends FormRequest
{
    public function rules(): array
    {
        return [
            'email' => ['required_without:phone', 'string', 'email', 'max:255'],
            'phone' => ['required_without:email', 'string', 'max:50'],
            'password' => ['required', 'string', 'min:8', 'max:255'],
            'device_name' => ['sometimes', 'string', 'min:1', 'max:255'],
        ];
    }
}
