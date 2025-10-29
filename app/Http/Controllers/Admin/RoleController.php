<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\RoleRequest;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleController extends Controller
{
    public function index()
    {
        $roles = Role::with('permissions')
            ->latest()
            ->paginate(10);

        return inertia('Admin/Roles/Index', compact('roles'));
    }

    public function create()
    {
        $permissions = Permission::latest()->get();

        return inertia('Admin/Roles/Create', compact('permissions'));
    }

    public function store(RoleRequest $request)
    {
        $validateData = $request->validated();

        $role = Role::create($validateData);

        $role->syncPermissions($request->input('permissions'));

        if ($role) {
            return redirect()->route('admin.roles.index')->with(['success' => 'Data Berhasil Disimpan!']);
        } else {
            return redirect()->route('admin.roles.index')->with(['error' => 'Data Gagal Disimpan!']);
        }
    }

    public function edit(Role $role)
    {
        $permissions = Permission::latest()->get();

        $rolePermissions = $role->permissions->pluck('id')->toArray();

        $permissions = $permissions->map(function ($permissions) {
            return [
                'id' => $permissions->id,
                'name' => $permissions->name,
            ];
        });

        return inertia('Admin/Roles/Edit', compact('role', 'permissions', 'rolePermissions'));
    }

    public function update(RoleRequest $request, Role $role)
    {
        $role->name = $request->name;

        $role->permissions()->sync($request->permissions);

        $role->save();

        return redirect()->route('admin.roles.index')->with('success', 'Role updated successfully.');
    }

    public function destroy(Role $role)
    {
        $role->delete();

        return redirect()->route('admin.roles.index')->with('success', 'Role deleted successfully.');
    }
}
